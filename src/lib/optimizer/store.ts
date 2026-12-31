import { create } from "zustand";
import {
  type BootItem,
  type Finding,
  type HistoryItem,
  type Proc,
  type ProfileId,
  type ViewId,
  SEED_BOOT,
  SEED_FINDINGS,
  SEED_HISTORY,
  SEED_PROCS,
  formatBytes,
  isProfileId,
} from "@/lib/optimizer/engine";

const KEY = "src-bench-v1";

interface Snapshot {
  v: 1;
  profile: ProfileId;
  findings: Finding[];
  processes: Proc[];
  startup: BootItem[];
  history: HistoryItem[];
}

interface BenchState {
  view: ViewId;
  profile: ProfileId;
  findings: Finding[];
  processes: Proc[];
  startup: BootItem[];
  history: HistoryItem[];
  scanStatus: "idle" | "running" | "done";
  scanPhase: number;
  optimizing: boolean;
  toast: string | null;
  setView: (view: ViewId) => void;
  setProfile: (profile: ProfileId) => void;
  toggleFinding: (id: string) => void;
  selectSafe: () => void;
  beginScan: () => void;
  setScanPhase: (phase: number) => void;
  finishScan: () => void;
  beginOptimize: () => void;
  finishOptimize: () => void;
  endProcess: (id: string) => void;
  toggleStartup: (id: string) => void;
  resetBench: () => void;
  clearToast: () => void;
  hydrate: (snap: Snapshot) => void;
}

function cloneSeed() {
  return {
    profile: "balanced" as ProfileId,
    findings: structuredClone(SEED_FINDINGS),
    processes: structuredClone(SEED_PROCS),
    startup: structuredClone(SEED_BOOT),
    history: structuredClone(SEED_HISTORY),
  };
}

function pushHistory(history: HistoryItem[], item: HistoryItem): HistoryItem[] {
  return [item, ...history].slice(0, 8);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object") return null;
  return value as Record<string, unknown>;
}

export function readSnapshot(raw: string): Snapshot | null {
  try {
    const parsed = asRecord(JSON.parse(raw));
    if (!parsed || parsed.v !== 1) return null;
    if (typeof parsed.profile !== "string" || !isProfileId(parsed.profile)) return null;
    const findings = sanitizeFindings(parsed.findings);
    const processes = sanitizeProcs(parsed.processes);
    const startup = sanitizeBoot(parsed.startup);
    const history = sanitizeHistory(parsed.history);
    if (!findings || !processes || !startup || !history) return null;
    return { v: 1, profile: parsed.profile, findings, processes, startup, history };
  } catch {
    return null;
  }
}

function sanitizeFindings(value: unknown): Finding[] | null {
  if (!Array.isArray(value) || value.length !== SEED_FINDINGS.length) return null;
  const out: Finding[] = [];
  for (const seed of SEED_FINDINGS) {
    const item = value.find((entry) => asRecord(entry)?.id === seed.id);
    const row = asRecord(item);
    if (!row) return null;
    const cleared = Boolean(row.cleared);
    out.push({ ...seed, cleared, selected: !cleared && Boolean(row.selected) });
  }
  return out;
}

function sanitizeProcs(value: unknown): Proc[] | null {
  if (!Array.isArray(value)) return null;
  const out: Proc[] = [];
  for (const entry of value) {
    const row = asRecord(entry);
    if (!row || typeof row.id !== "string") return null;
    const seed = SEED_PROCS.find((proc) => proc.id === row.id);
    if (!seed || out.some((proc) => proc.id === seed.id)) return null;
    out.push({ ...seed });
  }
  const missingCore = SEED_PROCS.some(
    (proc) => proc.protected && !out.some((item) => item.id === proc.id),
  );
  if (missingCore) return null;
  return out;
}

function sanitizeBoot(value: unknown): BootItem[] | null {
  if (!Array.isArray(value) || value.length !== SEED_BOOT.length) return null;
  const out: BootItem[] = [];
  for (const seed of SEED_BOOT) {
    const row = asRecord(value.find((entry) => asRecord(entry)?.id === seed.id));
    if (!row) return null;
    out.push({ ...seed, enabled: Boolean(row.enabled) });
  }
  return out;
}

function sanitizeHistory(value: unknown): HistoryItem[] | null {
  if (!Array.isArray(value)) return null;
  const out: HistoryItem[] = [];
  for (const entry of value.slice(0, 8)) {
    const row = asRecord(entry);
    if (!row || typeof row.id !== "string" || typeof row.label !== "string") return null;
    out.push({
      id: row.id.slice(0, 40),
      label: row.label.slice(0, 80),
      detail: typeof row.detail === "string" ? row.detail.slice(0, 80) : "",
    });
  }
  return out.length ? out : structuredClone(SEED_HISTORY);
}

export const useBench = create<BenchState>((set) => ({
  view: "overview",
  scanStatus: "done",
  scanPhase: 0,
  optimizing: false,
  toast: null,
  ...cloneSeed(),
  setView: (view) => set({ view }),
  setProfile: (profile) =>
    set((state) => {
      if (state.profile === profile) return state;
      return {
        profile,
        history: pushHistory(state.history, {
          id: `pw-${profile}-${Date.now()}`,
          label: `Power set to ${profile[0].toUpperCase()}${profile.slice(1)}`,
          detail: "Profile",
        }),
      };
    }),
  toggleFinding: (id) =>
    set((state) => ({
      findings: state.findings.map((finding) =>
        finding.id === id && !finding.cleared
          ? { ...finding, selected: !finding.selected }
          : finding,
      ),
    })),
  selectSafe: () =>
    set((state) => ({
      findings: state.findings.map((finding) =>
        finding.cleared ? finding : { ...finding, selected: finding.safe },
      ),
    })),
  beginScan: () =>
    set((state) => {
      if (state.scanStatus === "running" || state.optimizing) return state;
      return { scanStatus: "running", scanPhase: 0, toast: null };
    }),
  setScanPhase: (scanPhase) => set({ scanPhase }),
  finishScan: () =>
    set((state) => ({
      scanStatus: "done",
      scanPhase: 0,
      history: pushHistory(state.history, {
        id: `sc-${Date.now()}`,
        label: "Rescan finished",
        detail: "Sources confirmed",
      }),
      toast: "Scan finished",
    })),
  beginOptimize: () =>
    set((state) => {
      if (state.optimizing || state.scanStatus === "running") return state;
      if (!state.findings.some((finding) => finding.selected && !finding.cleared)) return state;
      return { optimizing: true, toast: null };
    }),
  finishOptimize: () =>
    set((state) => {
      const picked = state.findings.filter((finding) => finding.selected && !finding.cleared);
      if (!picked.length) return { optimizing: false };
      const bytes = picked.reduce((sum, finding) => sum + finding.bytes, 0);
      const ids = new Set(picked.map((finding) => finding.id));
      const label = `Cleared ${formatBytes(bytes)}`;
      return {
        optimizing: false,
        findings: state.findings.map((finding) =>
          ids.has(finding.id) ? { ...finding, cleared: true, selected: false } : finding,
        ),
        history: pushHistory(state.history, {
          id: `cl-${Date.now()}`,
          label,
          detail: `${picked.length} sources`,
        }),
        toast: label,
      };
    }),
  endProcess: (id) =>
    set((state) => {
      const proc = state.processes.find((item) => item.id === id);
      if (!proc || proc.protected) return state;
      return {
        processes: state.processes.filter((item) => item.id !== id),
        history: pushHistory(state.history, {
          id: `end-${proc.id}`,
          label: `Ended ${proc.name}`,
          detail: "Resident task",
        }),
        toast: `${proc.name} ended`,
      };
    }),
  toggleStartup: (id) =>
    set((state) => ({
      startup: state.startup.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item,
      ),
    })),
  resetBench: () =>
    set({
      ...cloneSeed(),
      view: "overview",
      scanStatus: "done",
      scanPhase: 0,
      optimizing: false,
      toast: "Bench reset",
      history: [{ id: "reset", label: "Bench reset", detail: "Seed restored" }],
    }),
  clearToast: () => set({ toast: null }),
  hydrate: (snap) =>
    set({
      profile: snap.profile,
      findings: snap.findings,
      processes: snap.processes,
      startup: snap.startup,
      history: snap.history,
    }),
}));

export function snapshotOf(state: BenchState): Snapshot {
  return {
    v: 1,
    profile: state.profile,
    findings: state.findings,
    processes: state.processes,
    startup: state.startup,
    history: state.history,
  };
}

export { KEY };
