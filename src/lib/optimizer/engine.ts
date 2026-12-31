export type ViewId = "overview" | "scan" | "tasks" | "boot" | "power";
export type ProfileId = "balanced" | "compile" | "quiet" | "focus";
export type Impact = "low" | "medium" | "high";
export type ProcKind = "system" | "source" | "user";

export interface Finding {
  id: string;
  title: string;
  detail: string;
  bytes: number;
  safe: boolean;
  selected: boolean;
  cleared: boolean;
}

export interface Proc {
  id: string;
  name: string;
  detail: string;
  pid: number;
  cpu: number;
  ramMb: number;
  kind: ProcKind;
  protected: boolean;
}

export interface BootItem {
  id: string;
  name: string;
  publisher: string;
  impact: Impact;
  enabled: boolean;
  bootMs: number;
}

export interface HistoryItem {
  id: string;
  label: string;
  detail: string;
}

export interface ProfileSpec {
  id: ProfileId;
  name: string;
  blurb: string;
  watts: number;
  noise: string;
  temp: number;
}

export const SCAN_PHASES = [
  "Walking source trees",
  "Build caches",
  "Temporary files",
  "Startup chain",
  "Resident tasks",
] as const;

const MB = 1024 * 1024;
const GB = 1024 * MB;

export const PROFILES: ProfileSpec[] = [
  {
    id: "balanced",
    name: "Balanced",
    blurb: "Editor, typecheck, and a quiet indexer. The everyday source desk.",
    watts: 46,
    noise: "Low",
    temp: 47,
  },
  {
    id: "compile",
    name: "Compile",
    blurb: "All cores for builds. Sync and chat yield until the compile finishes.",
    watts: 128,
    noise: "High",
    temp: 74,
  },
  {
    id: "quiet",
    name: "Quiet",
    blurb: "Clocks and fans stay down. Long jobs wait their turn.",
    watts: 27,
    noise: "Near silent",
    temp: 41,
  },
  {
    id: "focus",
    name: "Focus",
    blurb: "Source tools stay warm. Browser, chat, and sync drop to idle.",
    watts: 39,
    noise: "Low",
    temp: 45,
  },
];

export const SEED_FINDINGS: Finding[] = [
  {
    id: "turbo",
    title: "Turbopack cache",
    detail: "Stale dev-server chunks from earlier branches",
    bytes: Math.round(1.62 * GB),
    safe: true,
    selected: true,
    cleared: false,
  },
  {
    id: "vite",
    title: "Vite prebundle",
    detail: "optimizeDeps left behind after dependency bumps",
    bytes: 486 * MB,
    safe: true,
    selected: true,
    cleared: false,
  },
  {
    id: "temp",
    title: "User temp",
    detail: "Installer unpack folders and aborted extracts",
    bytes: 940 * MB,
    safe: true,
    selected: true,
    cleared: false,
  },
  {
    id: "dumps",
    title: "Crash dumps",
    detail: "Old editor and browser minidumps",
    bytes: 214 * MB,
    safe: true,
    selected: true,
    cleared: false,
  },
  {
    id: "delivery",
    title: "Delivery cache",
    detail: "Update payloads already applied",
    bytes: 780 * MB,
    safe: true,
    selected: true,
    cleared: false,
  },
  {
    id: "shader",
    title: "Shader cache",
    detail: "GPU shader leftovers from the browser",
    bytes: 368 * MB,
    safe: true,
    selected: true,
    cleared: false,
  },
  {
    id: "index",
    title: "Stale source index",
    detail: "Search shards for deleted worktrees",
    bytes: 512 * MB,
    safe: true,
    selected: true,
    cleared: false,
  },
  {
    id: "setup",
    title: "Installer leftovers",
    detail: "Partial setup rolls. Review before clearing.",
    bytes: 126 * MB,
    safe: false,
    selected: false,
    cleared: false,
  },
  {
    id: "hibernate",
    title: "Old hibernation image",
    detail: "Previous sleep image. Clearing needs a reboot model.",
    bytes: Math.round(1.1 * GB),
    safe: false,
    selected: false,
    cleared: false,
  },
];

export const SEED_PROCS: Proc[] = [
  { id: "system", name: "System", detail: "Kernel", pid: 4, cpu: 1, ramMb: 180, kind: "system", protected: true },
  { id: "src", name: "SRC Core", detail: "Bench agent", pid: 1180, cpu: 2, ramMb: 240, kind: "source", protected: true },
  { id: "reg", name: "Registry", detail: "Config hive", pid: 220, cpu: 0.4, ramMb: 40, kind: "system", protected: true },
  { id: "editor", name: "Editor", detail: "Source window", pid: 4412, cpu: 6, ramMb: 980, kind: "source", protected: false },
  { id: "ts", name: "TypeScript", detail: "tsserver", pid: 4418, cpu: 9, ramMb: 640, kind: "source", protected: false },
  { id: "vite", name: "Vite", detail: "Dev server", pid: 5102, cpu: 4, ramMb: 420, kind: "source", protected: false },
  { id: "index", name: "Search indexer", detail: "File crawl", pid: 902, cpu: 14, ramMb: 310, kind: "user", protected: false },
  { id: "docker", name: "Docker", detail: "Engine", pid: 2304, cpu: 7, ramMb: 860, kind: "user", protected: false },
  { id: "browser", name: "Browser", detail: "Docs and review", pid: 3881, cpu: 5, ramMb: 1240, kind: "user", protected: false },
  { id: "defender", name: "Defender", detail: "Realtime scan", pid: 640, cpu: 2, ramMb: 220, kind: "user", protected: false },
  { id: "sync", name: "OneDrive", detail: "Cloud sync", pid: 2740, cpu: 1, ramMb: 180, kind: "user", protected: false },
  { id: "chat", name: "Discord", detail: "Overlay", pid: 3011, cpu: 1, ramMb: 260, kind: "user", protected: false },
];

export const SEED_BOOT: BootItem[] = [
  { id: "src", name: "SRC Agent", publisher: "SRC", impact: "high", enabled: true, bootMs: 1400 },
  { id: "docker", name: "Docker", publisher: "Docker", impact: "high", enabled: true, bootMs: 2200 },
  { id: "teams", name: "Teams", publisher: "Microsoft", impact: "high", enabled: true, bootMs: 1800 },
  { id: "sync", name: "OneDrive", publisher: "Microsoft", impact: "medium", enabled: true, bootMs: 700 },
  { id: "adobe", name: "Adobe GC", publisher: "Adobe", impact: "medium", enabled: true, bootMs: 640 },
  { id: "spotify", name: "Spotify", publisher: "Spotify", impact: "low", enabled: true, bootMs: 280 },
  { id: "cloud", name: "Cloud clipboard", publisher: "System", impact: "low", enabled: false, bootMs: 160 },
];

export const SEED_HISTORY: HistoryItem[] = [
  { id: "seed", label: "Bench indexed", detail: "Source caches and startup chain" },
];

export function formatBytes(n: number): string {
  if (n < MB) return `${Math.round(n / 1024)} KB`;
  if (n < GB) return `${Math.round(n / MB)} MB`;
  const gb = n / GB;
  return gb >= 10 ? `${gb.toFixed(0)} GB` : `${gb.toFixed(1)} GB`;
}

export function reclaimable(findings: Finding[]): number {
  return findings.filter((f) => !f.cleared).reduce((sum, f) => sum + f.bytes, 0);
}

export function selectedBytes(findings: Finding[]): number {
  return findings.filter((f) => f.selected && !f.cleared).reduce((sum, f) => sum + f.bytes, 0);
}

export function benchScore(findings: Finding[], startup: BootItem[], processes: Proc[]): number {
  const junkGb = reclaimable(findings) / GB;
  const heavy = startup.filter((s) => s.enabled && s.impact === "high").length;
  const medium = startup.filter((s) => s.enabled && s.impact === "medium").length;
  const hogs = processes.filter((p) => !p.protected && p.cpu >= 8).length;
  const score = 98 - Math.min(22, junkGb * 3.4) - heavy * 4 - medium * 1.5 - hogs * 2;
  return Math.max(24, Math.min(99, Math.round(score)));
}

export function verdict(score: number, findings: Finding[], startup: BootItem[]): string {
  const junk = reclaimable(findings);
  const heavy = startup.filter((s) => s.enabled && s.impact === "high").length;
  if (score >= 90) return "Lean bench. Source tools have the machine.";
  if (junk > 2 * GB && heavy >= 2) {
    return "Caches and heavy startup items are holding builds back.";
  }
  if (junk > GB) return "Source caches are the main weight on this bench.";
  if (heavy > 0) return "Startup still spends time before the editor is ready.";
  return "A few resident tasks are still louder than they need to be.";
}

export function bootSeconds(startup: BootItem[]): number {
  const extra = startup.filter((s) => s.enabled).reduce((sum, s) => sum + s.bootMs, 0);
  return 14 + extra / 1000;
}

function hash(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function liveCpu(processes: Proc[], profile: ProfileId, tick: number, live: boolean): number {
  const sum = processes.reduce((total, proc) => {
    let cpu = proc.cpu;
    if (profile === "focus" && proc.kind !== "source" && proc.kind !== "system") cpu *= 0.22;
    if (profile === "quiet") cpu *= 0.4;
    if (profile === "compile" && proc.kind === "source") cpu *= 1.7;
    return total + cpu;
  }, 0);
  let value = sum * 0.7;
  if (profile === "compile") value += 40;
  if (profile === "quiet") value = Math.min(value, 15);
  const jitter = live ? (hash(tick + 3) - 0.5) * 3.2 : 0;
  return Math.max(3, Math.min(99, value + jitter));
}

export function liveTemp(profile: ProfileId, tick: number, live: boolean): number {
  const spec = PROFILES.find((p) => p.id === profile) ?? PROFILES[0];
  const jitter = live ? (hash(tick + 9) - 0.5) * 1.6 : 0;
  return Math.round((spec.temp + jitter) * 10) / 10;
}

export function memoryGb(processes: Proc[]): number {
  const ram = processes.reduce((sum, proc) => sum + proc.ramMb, 0);
  return Math.round((12.4 + ram / 1024) * 10) / 10;
}

export function diskFreeGb(findings: Finding[]): number {
  const cleared = findings.filter((f) => f.cleared).reduce((sum, f) => sum + f.bytes, 0);
  return Math.round((386 + cleared / GB) * 10) / 10;
}

export function isProfileId(value: string): value is ProfileId {
  return PROFILES.some((p) => p.id === value);
}
