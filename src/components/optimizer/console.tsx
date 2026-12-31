import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  LayoutDashboard,
  Power,
  ScanSearch,
  Timer,
} from "lucide-react";
import {
  PROFILES,
  SCAN_PHASES,
  type ProfileId,
  type ViewId,
  benchScore,
  bootSeconds,
  diskFreeGb,
  liveCpu,
  liveTemp,
  memoryGb,
  reclaimable,
  selectedBytes,
  verdict,
  formatBytes,
} from "@/lib/optimizer/engine";
import { KEY, readSnapshot, snapshotOf, useBench } from "@/lib/optimizer/store";
import { BootView, Overview, PowerView, ScanView, TasksView } from "@/components/optimizer/views";

const NAV: { id: ViewId; label: string; icon: typeof Activity }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "scan", label: "Sources", icon: ScanSearch },
  { id: "tasks", label: "Tasks", icon: Activity },
  { id: "boot", label: "Startup", icon: Timer },
  { id: "power", label: "Power", icon: Power },
];

export function Console() {
  const view = useBench((s) => s.view);
  const setView = useBench((s) => s.setView);
  const profile = useBench((s) => s.profile);
  const findings = useBench((s) => s.findings);
  const processes = useBench((s) => s.processes);
  const startup = useBench((s) => s.startup);
  const history = useBench((s) => s.history);
  const scanStatus = useBench((s) => s.scanStatus);
  const scanPhase = useBench((s) => s.scanPhase);
  const optimizing = useBench((s) => s.optimizing);
  const toast = useBench((s) => s.toast);
  const beginScan = useBench((s) => s.beginScan);
  const setScanPhase = useBench((s) => s.setScanPhase);
  const finishScan = useBench((s) => s.finishScan);
  const beginOptimize = useBench((s) => s.beginOptimize);
  const finishOptimize = useBench((s) => s.finishOptimize);
  const clearToast = useBench((s) => s.clearToast);
  const hydrate = useBench((s) => s.hydrate);
  const resetBench = useBench((s) => s.resetBench);

  const [live, setLive] = useState(false);
  const [tick, setTick] = useState(0);
  const [series, setSeries] = useState<number[]>(() => Array(28).fill(22));

  useEffect(() => {
    const saved = readSnapshot(localStorage.getItem(KEY) ?? "");
    if (saved) hydrate(saved);
    const unsub = useBench.subscribe((state) => {
      localStorage.setItem(KEY, JSON.stringify(snapshotOf(state)));
    });
    return unsub;
  }, [hydrate]);

  useEffect(() => {
    setLive(true);
    const id = window.setInterval(() => setTick((n) => n + 1), 900);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (scanStatus !== "running") return;
    let phase = 0;
    const id = window.setInterval(() => {
      phase += 1;
      if (phase >= SCAN_PHASES.length) finishScan();
      else setScanPhase(phase);
    }, 520);
    return () => window.clearInterval(id);
  }, [scanStatus, finishScan, setScanPhase]);

  useEffect(() => {
    if (!optimizing) return;
    const id = window.setTimeout(() => finishOptimize(), 1100);
    return () => window.clearTimeout(id);
  }, [optimizing, finishOptimize]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => clearToast(), 2400);
    return () => window.clearTimeout(id);
  }, [toast, clearToast]);

  const cpu = liveCpu(processes, profile, tick, live);
  const temp = liveTemp(profile, tick, live);
  const ram = memoryGb(processes);
  const disk = diskFreeGb(findings);
  const score = benchScore(findings, startup, processes);
  const junk = reclaimable(findings);
  const picked = selectedBytes(findings);
  const boot = bootSeconds(startup);
  const note = verdict(score, findings, startup);
  const spec = PROFILES.find((item) => item.id === profile) ?? PROFILES[0];

  useEffect(() => {
    setSeries((prev) => [...prev.slice(1), Math.round(cpu)]);
  }, [cpu]);

  const model = useMemo(
    () => ({ cpu, temp, ram, disk, score, junk, picked, boot, note, spec, series, live }),
    [cpu, temp, ram, disk, score, junk, picked, boot, note, spec, series, live],
  );

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <div className="mx-auto flex min-h-dvh w-full max-w-6xl">
        <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-line bg-canvas px-4 py-6 md:flex">
          <Brand />
          <nav className="mt-8 flex flex-col gap-1" aria-label="Sections">
            {NAV.map((item) => (
              <NavButton key={item.id} item={item} active={view === item.id} onClick={() => setView(item.id)} />
            ))}
          </nav>
          <div className="mt-auto border-t border-line pt-4">
            <p className="text-sm font-medium">Harbor desk</p>
            <p className="mt-1 text-sm text-muted">16 cores · 32 GB · 1 TB</p>
            <button type="button" onClick={resetBench} className="press mt-3 text-sm text-faint hover:text-ink">
              Reset bench
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 md:hidden">
            <Brand compact />
            <p className="font-mono text-sm tabular-nums text-muted">{model.score}</p>
          </header>
          <main className="flex-1 px-4 pt-4 pb-28 md:px-8 md:pt-6 md:pb-10">
            {view === "overview" && (
              <Overview
                model={model}
                history={history}
                onScan={() => {
                  setView("scan");
                  beginScan();
                }}
                onOpen={(next) => setView(next)}
              />
            )}
            {view === "scan" && (
              <ScanView
                findings={findings}
                scanStatus={scanStatus}
                scanPhase={scanPhase}
                optimizing={optimizing}
                picked={picked}
                onScan={beginScan}
                onOptimize={beginOptimize}
              />
            )}
            {view === "tasks" && <TasksView processes={processes} cpu={cpu} />}
            {view === "boot" && <BootView startup={startup} boot={boot} />}
            {view === "power" && <PowerView profile={profile} />}
          </main>
        </div>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-canvas md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="Sections"
      >
        <div className="grid grid-cols-5">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`flex h-14 flex-col items-center justify-center gap-1 text-xs ${
                view === item.id ? "text-ink" : "text-faint"
              }`}
              aria-current={view === item.id ? "page" : undefined}
            >
              <item.icon className="size-5" strokeWidth={1.75} aria-hidden />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-20 z-30 rounded-md border border-line bg-panel px-4 py-3 text-sm text-ink md:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-sm bg-ink font-mono text-sm font-medium text-accent-ink">
        S
      </span>
      <div>
        <p className="text-base font-semibold leading-none tracking-tight">SRC</p>
        {!compact && <p className="mt-1 text-sm text-muted">PC source bench</p>}
      </div>
    </div>
  );
}

function NavButton({
  item,
  active,
  onClick,
}: {
  item: (typeof NAV)[number];
  active: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`press flex h-11 items-center gap-3 rounded-md px-3 text-left text-sm font-medium ${
        active ? "bg-inset text-ink" : "text-muted hover:bg-panel hover:text-ink"
      }`}
    >
      <Icon className="size-4" strokeWidth={1.75} aria-hidden />
      {item.label}
    </button>
  );
}

export interface BenchModel {
  cpu: number;
  temp: number;
  ram: number;
  disk: number;
  score: number;
  junk: number;
  picked: number;
  boot: number;
  note: string;
  spec: (typeof PROFILES)[number];
  series: number[];
  live: boolean;
}

export type { ProfileId };
