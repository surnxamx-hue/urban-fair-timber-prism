import { useState } from "react";
import { useBench } from "@/lib/optimizer/store";
import {
  PROFILES,
  SCAN_PHASES,
  type BootItem,
  type Finding,
  type HistoryItem,
  type Proc,
  type ProfileId,
  type ViewId,
  formatBytes,
} from "@/lib/optimizer/engine";
import type { BenchModel } from "@/components/optimizer/console";

export function Overview({
  model,
  history,
  onScan,
  onOpen,
}: {
  model: BenchModel;
  history: HistoryItem[];
  onScan: () => void;
  onOpen: (view: ViewId) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <section className="rounded-xl bg-panel p-4 md:p-5">
          <p className="text-sm text-muted">Bench score</p>
          <div className="mt-3 flex items-center gap-4">
            <ScoreRing score={model.score} />
            <div className="min-w-0">
              <p className="text-sm text-muted">{model.note}</p>
              <p className="mt-2 font-mono text-sm tabular-nums">
                {formatBytes(model.junk)} reclaimable
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onScan}
            className="press mt-5 h-11 w-full rounded-sm bg-accent text-sm font-medium text-accent-ink"
          >
            Scan sources
          </button>
        </section>
        <div className="grid grid-cols-2 gap-3">
          <Meter label="Processor" value={`${model.cpu.toFixed(0)}%`} series={model.series} live={model.live} hint={model.spec.name} />
          <Meter label="Memory" value={`${model.ram.toFixed(1)} GB`} hint="of 32 GB" />
          <Meter label="Package" value={`${model.temp.toFixed(0)}°C`} hint={model.spec.noise} />
          <Meter label="Disk free" value={`${model.disk.toFixed(0)} GB`} hint="of 1 TB" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl bg-panel p-4 md:p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold">This desk</h2>
            <button type="button" onClick={() => onOpen("power")} className="text-sm text-muted hover:text-ink">
              Change
            </button>
          </div>
          <p className="mt-3 text-lg font-medium">{model.spec.name}</p>
          <p className="mt-1 text-sm text-muted">{model.spec.blurb}</p>
          <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
            <Stat k="Draw" v={`${model.spec.watts} W`} />
            <Stat k="Boot" v={`${model.boot.toFixed(1)} s`} />
            <Stat k="Noise" v={model.spec.noise} />
          </dl>
        </section>
        <section className="rounded-xl bg-panel p-4 md:p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold">Recent</h2>
            <button type="button" onClick={() => onOpen("boot")} className="text-sm text-muted hover:text-ink">
              Startup
            </button>
          </div>
          <ul className="mt-3 divide-y divide-line">
            {history.slice(0, 4).map((item) => (
              <li key={item.id} className="flex items-baseline justify-between gap-3 py-3">
                <span className="text-sm">{item.label}</span>
                <span className="shrink-0 text-sm text-faint">{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <p className="text-sm text-faint">
        Bench model stored on this device. Nothing here touches a real disk.
      </p>
    </div>
  );
}

export function ScanView({
  findings,
  scanStatus,
  scanPhase,
  optimizing,
  picked,
  onScan,
  onOptimize,
}: {
  findings: Finding[];
  scanStatus: "idle" | "running" | "done";
  scanPhase: number;
  optimizing: boolean;
  picked: number;
  onScan: () => void;
  onOptimize: () => void;
}) {
  const toggleFinding = useBench((s) => s.toggleFinding);
  const selectSafe = useBench((s) => s.selectSafe);
  const open = findings.filter((f) => !f.cleared);
  const cleared = findings.filter((f) => f.cleared);
  const busy = scanStatus === "running" || optimizing;

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Sources</h1>
          <p className="mt-1 text-sm text-muted">Caches, temp, and index weight on the bench.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={selectSafe}
            disabled={busy || open.length === 0}
            className="press h-11 rounded-sm border border-line bg-panel px-3 text-sm font-medium disabled:opacity-40"
          >
            Safe only
          </button>
          <button
            type="button"
            onClick={onScan}
            disabled={busy}
            className="press h-11 rounded-sm border border-line bg-panel px-3 text-sm font-medium disabled:opacity-40"
          >
            {scanStatus === "running" ? "Scanning" : "Rescan"}
          </button>
        </div>
      </header>

      {scanStatus === "running" && (
        <ol className="rounded-xl bg-panel p-4" aria-live="polite">
          {SCAN_PHASES.map((phase, index) => {
            const state = index < scanPhase ? "done" : index === scanPhase ? "now" : "wait";
            return (
              <li key={phase} className="flex items-center gap-3 py-2 text-sm">
                <span
                  className={`grid size-6 place-items-center rounded-full font-mono text-xs ${
                    state === "wait" ? "bg-inset text-faint" : "bg-accent text-accent-ink"
                  }`}
                >
                  {index + 1}
                </span>
                <span className={state === "wait" ? "text-faint" : "text-ink"}>{phase}</span>
                <span className="ml-auto text-xs text-faint">
                  {state === "done" ? "Done" : state === "now" ? "Running" : "Queued"}
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <ul className="overflow-hidden rounded-xl bg-panel">
        {open.map((finding) => (
          <li key={finding.id} className="border-b border-line last:border-b-0">
            <label className="flex min-h-14 cursor-pointer items-center gap-3 px-4 py-3">
              <input
                type="checkbox"
                checked={finding.selected}
                disabled={busy}
                onChange={() => toggleFinding(finding.id)}
                className="size-4 accent-ink"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{finding.title}</span>
                <span className="block truncate text-sm text-muted">{finding.detail}</span>
              </span>
              <span className="text-right">
                <span className="block font-mono text-sm tabular-nums">{formatBytes(finding.bytes)}</span>
                <span className={`block text-xs ${finding.safe ? "text-ok" : "text-warn"}`}>
                  {finding.safe ? "Safe" : "Review"}
                </span>
              </span>
            </label>
          </li>
        ))}
        {open.length === 0 && (
          <li className="px-4 py-8 text-sm text-muted">Nothing left to clear on this bench.</li>
        )}
      </ul>

      {cleared.length > 0 && (
        <section>
          <h2 className="text-sm text-faint">Cleared</h2>
          <ul className="mt-2 divide-y divide-line">
            {cleared.map((finding) => (
              <li key={finding.id} className="flex items-center justify-between gap-3 py-2 text-sm text-faint">
                <span className="truncate">{finding.title}</span>
                <span className="font-mono tabular-nums">{formatBytes(finding.bytes)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="sticky bottom-20 z-10 flex items-center justify-between gap-3 rounded-xl border border-line bg-panel p-3 md:bottom-0">
        <p className="font-mono text-sm tabular-nums">{picked > 0 ? formatBytes(picked) : "None"} selected</p>
        <button
          type="button"
          onClick={onOptimize}
          disabled={busy || picked === 0}
          className="press h-11 rounded-sm bg-accent px-4 text-sm font-medium text-accent-ink disabled:opacity-40"
        >
          {optimizing ? "Clearing" : "Clear selected"}
        </button>
      </div>
    </div>
  );
}

export function TasksView({ processes, cpu }: { processes: Proc[]; cpu: number }) {
  const endProcess = useBench((s) => s.endProcess);
  const [query, setQuery] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const q = query.trim().toLowerCase();
  const rows = processes
    .filter((proc) => !q || proc.name.toLowerCase().includes(q) || proc.detail.toLowerCase().includes(q))
    .slice()
    .sort((a, b) => b.cpu - a.cpu);

  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
        <p className="mt-1 text-sm text-muted">
          Resident load is about <span className="font-mono tabular-nums text-ink">{cpu.toFixed(0)}%</span>.
          Core tasks stay.
        </p>
      </header>
      <label className="block">
        <span className="sr-only">Filter tasks</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter tasks"
          className="h-11 w-full rounded-md border border-line bg-panel px-3 text-sm text-ink outline-none placeholder:text-faint"
        />
      </label>
      <ul className="overflow-hidden rounded-xl bg-panel">
        {rows.map((proc) => (
          <li key={proc.id} className="border-b border-line px-4 py-3 last:border-b-0">
            <div className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{proc.name}</p>
                <p className="truncate text-sm text-muted">
                  {proc.detail} · pid {proc.pid}
                </p>
              </div>
              <p className="w-12 text-right font-mono text-sm tabular-nums">{proc.cpu.toFixed(0)}%</p>
              <p className="w-16 text-right font-mono text-sm tabular-nums text-muted">
                {proc.ramMb >= 1024 ? `${(proc.ramMb / 1024).toFixed(1)} GB` : `${proc.ramMb} MB`}
              </p>
              {proc.protected ? (
                <span className="w-14 text-right text-xs text-faint">Core</span>
              ) : (
                <button
                  type="button"
                  onClick={() => setPending(proc.id)}
                  className="press h-11 w-14 text-sm text-muted hover:text-ink"
                >
                  End
                </button>
              )}
            </div>
            {pending === proc.id && (
              <div className="mt-2 flex items-center justify-end gap-2">
                <button type="button" onClick={() => setPending(null)} className="h-11 px-3 text-sm text-muted">
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    endProcess(proc.id);
                    setPending(null);
                  }}
                  className="press h-11 rounded-sm bg-accent px-3 text-sm font-medium text-accent-ink"
                >
                  End task
                </button>
              </div>
            )}
          </li>
        ))}
        {rows.length === 0 && <li className="px-4 py-8 text-sm text-muted">No tasks match.</li>}
      </ul>
    </div>
  );
}

export function BootView({ startup, boot }: { startup: BootItem[]; boot: number }) {
  const toggleStartup = useBench((s) => s.toggleStartup);
  const enabled = startup.filter((item) => item.enabled).length;
  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Startup</h1>
        <p className="mt-1 text-sm text-muted">
          {enabled} items · about <span className="font-mono tabular-nums text-ink">{boot.toFixed(1)} s</span> to a usable desk.
        </p>
      </header>
      <ul className="overflow-hidden rounded-xl bg-panel">
        {startup.map((item) => (
          <li key={item.id} className="flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.name}</p>
              <p className="truncate text-sm text-muted">
                {item.publisher} · {(item.bootMs / 1000).toFixed(1)} s
              </p>
            </div>
            <span
              className={`text-xs ${
                item.impact === "high" ? "text-bad" : item.impact === "medium" ? "text-warn" : "text-ok"
              }`}
            >
              {item.impact === "high" ? "High" : item.impact === "medium" ? "Medium" : "Low"}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={item.enabled}
              aria-label={`${item.name} startup`}
              onClick={() => toggleStartup(item.id)}
              className="press grid h-11 w-16 shrink-0 place-items-center"
            >
              <span className={`relative h-8 w-14 rounded-full ${item.enabled ? "bg-accent" : "bg-inset"}`}>
                <span
                  className={`absolute top-1 size-6 rounded-full transition-transform duration-150 ${
                    item.enabled ? "translate-x-7 bg-accent-ink" : "translate-x-1 bg-ink"
                  }`}
                />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PowerView({ profile }: { profile: ProfileId }) {
  const setProfile = useBench((s) => s.setProfile);
  const resetBench = useBench((s) => s.resetBench);
  return (
    <div className="flex flex-col gap-4">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Power</h1>
        <p className="mt-1 text-sm text-muted">How the bench spends watts while you work in source.</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Power profile">
        {PROFILES.map((item) => {
          const on = item.id === profile;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setProfile(item.id)}
              className={`press rounded-xl p-4 text-left ${
                on ? "bg-accent text-accent-ink" : "bg-panel text-ink"
              }`}
            >
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-base font-semibold">{item.name}</span>
                <span className={`font-mono text-sm tabular-nums ${on ? "opacity-70" : "text-muted"}`}>
                  {item.watts} W
                </span>
              </span>
              <span className={`mt-2 block text-sm ${on ? "opacity-80" : "text-muted"}`}>{item.blurb}</span>
              <span className={`mt-3 block text-xs ${on ? "opacity-70" : "text-faint"}`}>
                {on ? "Active · " : ""}
                {item.noise} · {item.temp}°C package
              </span>
            </button>
          );
        })}
      </div>
      <button type="button" onClick={resetBench} className="press h-11 self-start text-sm text-faint hover:text-ink md:hidden">
        Reset bench
      </button>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const r = 36;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - score / 100);
  return (
    <div className="relative size-24 shrink-0">
      <svg viewBox="0 0 88 88" className="size-24 -rotate-90" aria-hidden>
        <circle cx="44" cy="44" r={r} fill="none" className="text-line" stroke="currentColor" strokeWidth="6" />
        <circle
          cx="44"
          cy="44"
          r={r}
          fill="none"
          className="ring-arc text-ink"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-mono text-2xl font-medium tabular-nums">{score}</span>
      </div>
    </div>
  );
}

function Meter({
  label,
  value,
  hint,
  series,
  live,
}: {
  label: string;
  value: string;
  hint?: string;
  series?: number[];
  live?: boolean;
}) {
  return (
    <section className="rounded-xl bg-panel p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted">{label}</p>
        {live && <span className="live-dot size-1.5 rounded-full bg-ok" aria-hidden />}
      </div>
      <p className="mt-2 font-mono text-xl font-medium tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-faint">{hint}</p>}
      {series && <Spark values={series} />}
    </section>
  );
}

function Spark({ values }: { values: number[] }) {
  const w = 120;
  const h = 28;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  const d = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / span) * (h - 4) - 2;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-7 w-full text-muted" aria-hidden>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-xs text-faint">{k}</dt>
      <dd className="mt-1 font-mono text-sm tabular-nums">{v}</dd>
    </div>
  );
}
