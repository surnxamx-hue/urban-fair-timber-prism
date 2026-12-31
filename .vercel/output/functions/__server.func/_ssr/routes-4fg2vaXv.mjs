import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as LayoutDashboard, i as Power, n as Timer, o as Activity, r as ScanSearch } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-4fg2vaXv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SCAN_PHASES = [
	"Walking source trees",
	"Build caches",
	"Temporary files",
	"Startup chain",
	"Resident tasks"
];
var MB = 1048576;
var GB = 1024 * MB;
var PROFILES = [
	{
		id: "balanced",
		name: "Balanced",
		blurb: "Editor, typecheck, and a quiet indexer. The everyday source desk.",
		watts: 46,
		noise: "Low",
		temp: 47
	},
	{
		id: "compile",
		name: "Compile",
		blurb: "All cores for builds. Sync and chat yield until the compile finishes.",
		watts: 128,
		noise: "High",
		temp: 74
	},
	{
		id: "quiet",
		name: "Quiet",
		blurb: "Clocks and fans stay down. Long jobs wait their turn.",
		watts: 27,
		noise: "Near silent",
		temp: 41
	},
	{
		id: "focus",
		name: "Focus",
		blurb: "Source tools stay warm. Browser, chat, and sync drop to idle.",
		watts: 39,
		noise: "Low",
		temp: 45
	}
];
var SEED_FINDINGS = [
	{
		id: "turbo",
		title: "Turbopack cache",
		detail: "Stale dev-server chunks from earlier branches",
		bytes: Math.round(1.62 * GB),
		safe: true,
		selected: true,
		cleared: false
	},
	{
		id: "vite",
		title: "Vite prebundle",
		detail: "optimizeDeps left behind after dependency bumps",
		bytes: 486 * MB,
		safe: true,
		selected: true,
		cleared: false
	},
	{
		id: "temp",
		title: "User temp",
		detail: "Installer unpack folders and aborted extracts",
		bytes: 940 * MB,
		safe: true,
		selected: true,
		cleared: false
	},
	{
		id: "dumps",
		title: "Crash dumps",
		detail: "Old editor and browser minidumps",
		bytes: 214 * MB,
		safe: true,
		selected: true,
		cleared: false
	},
	{
		id: "delivery",
		title: "Delivery cache",
		detail: "Update payloads already applied",
		bytes: 780 * MB,
		safe: true,
		selected: true,
		cleared: false
	},
	{
		id: "shader",
		title: "Shader cache",
		detail: "GPU shader leftovers from the browser",
		bytes: 368 * MB,
		safe: true,
		selected: true,
		cleared: false
	},
	{
		id: "index",
		title: "Stale source index",
		detail: "Search shards for deleted worktrees",
		bytes: 512 * MB,
		safe: true,
		selected: true,
		cleared: false
	},
	{
		id: "setup",
		title: "Installer leftovers",
		detail: "Partial setup rolls. Review before clearing.",
		bytes: 126 * MB,
		safe: false,
		selected: false,
		cleared: false
	},
	{
		id: "hibernate",
		title: "Old hibernation image",
		detail: "Previous sleep image. Clearing needs a reboot model.",
		bytes: Math.round(1.1 * GB),
		safe: false,
		selected: false,
		cleared: false
	}
];
var SEED_PROCS = [
	{
		id: "system",
		name: "System",
		detail: "Kernel",
		pid: 4,
		cpu: 1,
		ramMb: 180,
		kind: "system",
		protected: true
	},
	{
		id: "src",
		name: "SRC Core",
		detail: "Bench agent",
		pid: 1180,
		cpu: 2,
		ramMb: 240,
		kind: "source",
		protected: true
	},
	{
		id: "reg",
		name: "Registry",
		detail: "Config hive",
		pid: 220,
		cpu: .4,
		ramMb: 40,
		kind: "system",
		protected: true
	},
	{
		id: "editor",
		name: "Editor",
		detail: "Source window",
		pid: 4412,
		cpu: 6,
		ramMb: 980,
		kind: "source",
		protected: false
	},
	{
		id: "ts",
		name: "TypeScript",
		detail: "tsserver",
		pid: 4418,
		cpu: 9,
		ramMb: 640,
		kind: "source",
		protected: false
	},
	{
		id: "vite",
		name: "Vite",
		detail: "Dev server",
		pid: 5102,
		cpu: 4,
		ramMb: 420,
		kind: "source",
		protected: false
	},
	{
		id: "index",
		name: "Search indexer",
		detail: "File crawl",
		pid: 902,
		cpu: 14,
		ramMb: 310,
		kind: "user",
		protected: false
	},
	{
		id: "docker",
		name: "Docker",
		detail: "Engine",
		pid: 2304,
		cpu: 7,
		ramMb: 860,
		kind: "user",
		protected: false
	},
	{
		id: "browser",
		name: "Browser",
		detail: "Docs and review",
		pid: 3881,
		cpu: 5,
		ramMb: 1240,
		kind: "user",
		protected: false
	},
	{
		id: "defender",
		name: "Defender",
		detail: "Realtime scan",
		pid: 640,
		cpu: 2,
		ramMb: 220,
		kind: "user",
		protected: false
	},
	{
		id: "sync",
		name: "OneDrive",
		detail: "Cloud sync",
		pid: 2740,
		cpu: 1,
		ramMb: 180,
		kind: "user",
		protected: false
	},
	{
		id: "chat",
		name: "Discord",
		detail: "Overlay",
		pid: 3011,
		cpu: 1,
		ramMb: 260,
		kind: "user",
		protected: false
	}
];
var SEED_BOOT = [
	{
		id: "src",
		name: "SRC Agent",
		publisher: "SRC",
		impact: "high",
		enabled: true,
		bootMs: 1400
	},
	{
		id: "docker",
		name: "Docker",
		publisher: "Docker",
		impact: "high",
		enabled: true,
		bootMs: 2200
	},
	{
		id: "teams",
		name: "Teams",
		publisher: "Microsoft",
		impact: "high",
		enabled: true,
		bootMs: 1800
	},
	{
		id: "sync",
		name: "OneDrive",
		publisher: "Microsoft",
		impact: "medium",
		enabled: true,
		bootMs: 700
	},
	{
		id: "adobe",
		name: "Adobe GC",
		publisher: "Adobe",
		impact: "medium",
		enabled: true,
		bootMs: 640
	},
	{
		id: "spotify",
		name: "Spotify",
		publisher: "Spotify",
		impact: "low",
		enabled: true,
		bootMs: 280
	},
	{
		id: "cloud",
		name: "Cloud clipboard",
		publisher: "System",
		impact: "low",
		enabled: false,
		bootMs: 160
	}
];
var SEED_HISTORY = [{
	id: "seed",
	label: "Bench indexed",
	detail: "Source caches and startup chain"
}];
function formatBytes(n) {
	if (n < MB) return `${Math.round(n / 1024)} KB`;
	if (n < GB) return `${Math.round(n / MB)} MB`;
	const gb = n / GB;
	return gb >= 10 ? `${gb.toFixed(0)} GB` : `${gb.toFixed(1)} GB`;
}
function reclaimable(findings) {
	return findings.filter((f) => !f.cleared).reduce((sum, f) => sum + f.bytes, 0);
}
function selectedBytes(findings) {
	return findings.filter((f) => f.selected && !f.cleared).reduce((sum, f) => sum + f.bytes, 0);
}
function benchScore(findings, startup, processes) {
	const junkGb = reclaimable(findings) / GB;
	const heavy = startup.filter((s) => s.enabled && s.impact === "high").length;
	const medium = startup.filter((s) => s.enabled && s.impact === "medium").length;
	const hogs = processes.filter((p) => !p.protected && p.cpu >= 8).length;
	const score = 98 - Math.min(22, junkGb * 3.4) - heavy * 4 - medium * 1.5 - hogs * 2;
	return Math.max(24, Math.min(99, Math.round(score)));
}
function verdict(score, findings, startup) {
	const junk = reclaimable(findings);
	const heavy = startup.filter((s) => s.enabled && s.impact === "high").length;
	if (score >= 90) return "Lean bench. Source tools have the machine.";
	if (junk > 2 * GB && heavy >= 2) return "Caches and heavy startup items are holding builds back.";
	if (junk > GB) return "Source caches are the main weight on this bench.";
	if (heavy > 0) return "Startup still spends time before the editor is ready.";
	return "A few resident tasks are still louder than they need to be.";
}
function bootSeconds(startup) {
	return 14 + startup.filter((s) => s.enabled).reduce((sum, s) => sum + s.bootMs, 0) / 1e3;
}
function hash(n) {
	const x = Math.sin(n * 12.9898) * 43758.5453;
	return x - Math.floor(x);
}
function liveCpu(processes, profile, tick, live) {
	let value = processes.reduce((total, proc) => {
		let cpu = proc.cpu;
		if (profile === "focus" && proc.kind !== "source" && proc.kind !== "system") cpu *= .22;
		if (profile === "quiet") cpu *= .4;
		if (profile === "compile" && proc.kind === "source") cpu *= 1.7;
		return total + cpu;
	}, 0) * .7;
	if (profile === "compile") value += 40;
	if (profile === "quiet") value = Math.min(value, 15);
	const jitter = live ? (hash(tick + 3) - .5) * 3.2 : 0;
	return Math.max(3, Math.min(99, value + jitter));
}
function liveTemp(profile, tick, live) {
	const spec = PROFILES.find((p) => p.id === profile) ?? PROFILES[0];
	const jitter = live ? (hash(tick + 9) - .5) * 1.6 : 0;
	return Math.round((spec.temp + jitter) * 10) / 10;
}
function memoryGb(processes) {
	const ram = processes.reduce((sum, proc) => sum + proc.ramMb, 0);
	return Math.round((12.4 + ram / 1024) * 10) / 10;
}
function diskFreeGb(findings) {
	const cleared = findings.filter((f) => f.cleared).reduce((sum, f) => sum + f.bytes, 0);
	return Math.round((386 + cleared / GB) * 10) / 10;
}
function isProfileId(value) {
	return PROFILES.some((p) => p.id === value);
}
var KEY = "src-bench-v1";
function cloneSeed() {
	return {
		profile: "balanced",
		findings: structuredClone(SEED_FINDINGS),
		processes: structuredClone(SEED_PROCS),
		startup: structuredClone(SEED_BOOT),
		history: structuredClone(SEED_HISTORY)
	};
}
function pushHistory(history, item) {
	return [item, ...history].slice(0, 8);
}
function asRecord(value) {
	if (!value || typeof value !== "object") return null;
	return value;
}
function readSnapshot(raw) {
	try {
		const parsed = asRecord(JSON.parse(raw));
		if (!parsed || parsed.v !== 1) return null;
		if (typeof parsed.profile !== "string" || !isProfileId(parsed.profile)) return null;
		const findings = sanitizeFindings(parsed.findings);
		const processes = sanitizeProcs(parsed.processes);
		const startup = sanitizeBoot(parsed.startup);
		const history = sanitizeHistory(parsed.history);
		if (!findings || !processes || !startup || !history) return null;
		return {
			v: 1,
			profile: parsed.profile,
			findings,
			processes,
			startup,
			history
		};
	} catch {
		return null;
	}
}
function sanitizeFindings(value) {
	if (!Array.isArray(value) || value.length !== SEED_FINDINGS.length) return null;
	const out = [];
	for (const seed of SEED_FINDINGS) {
		const row = asRecord(value.find((entry) => asRecord(entry)?.id === seed.id));
		if (!row) return null;
		const cleared = Boolean(row.cleared);
		out.push({
			...seed,
			cleared,
			selected: !cleared && Boolean(row.selected)
		});
	}
	return out;
}
function sanitizeProcs(value) {
	if (!Array.isArray(value)) return null;
	const out = [];
	for (const entry of value) {
		const row = asRecord(entry);
		if (!row || typeof row.id !== "string") return null;
		const seed = SEED_PROCS.find((proc) => proc.id === row.id);
		if (!seed || out.some((proc) => proc.id === seed.id)) return null;
		out.push({ ...seed });
	}
	if (SEED_PROCS.some((proc) => proc.protected && !out.some((item) => item.id === proc.id))) return null;
	return out;
}
function sanitizeBoot(value) {
	if (!Array.isArray(value) || value.length !== SEED_BOOT.length) return null;
	const out = [];
	for (const seed of SEED_BOOT) {
		const row = asRecord(value.find((entry) => asRecord(entry)?.id === seed.id));
		if (!row) return null;
		out.push({
			...seed,
			enabled: Boolean(row.enabled)
		});
	}
	return out;
}
function sanitizeHistory(value) {
	if (!Array.isArray(value)) return null;
	const out = [];
	for (const entry of value.slice(0, 8)) {
		const row = asRecord(entry);
		if (!row || typeof row.id !== "string" || typeof row.label !== "string") return null;
		out.push({
			id: row.id.slice(0, 40),
			label: row.label.slice(0, 80),
			detail: typeof row.detail === "string" ? row.detail.slice(0, 80) : ""
		});
	}
	return out.length ? out : structuredClone(SEED_HISTORY);
}
var useBench = create((set) => ({
	view: "overview",
	scanStatus: "done",
	scanPhase: 0,
	optimizing: false,
	toast: null,
	...cloneSeed(),
	setView: (view) => set({ view }),
	setProfile: (profile) => set((state) => {
		if (state.profile === profile) return state;
		return {
			profile,
			history: pushHistory(state.history, {
				id: `pw-${profile}-${Date.now()}`,
				label: `Power set to ${profile[0].toUpperCase()}${profile.slice(1)}`,
				detail: "Profile"
			})
		};
	}),
	toggleFinding: (id) => set((state) => ({ findings: state.findings.map((finding) => finding.id === id && !finding.cleared ? {
		...finding,
		selected: !finding.selected
	} : finding) })),
	selectSafe: () => set((state) => ({ findings: state.findings.map((finding) => finding.cleared ? finding : {
		...finding,
		selected: finding.safe
	}) })),
	beginScan: () => set((state) => {
		if (state.scanStatus === "running" || state.optimizing) return state;
		return {
			scanStatus: "running",
			scanPhase: 0,
			toast: null
		};
	}),
	setScanPhase: (scanPhase) => set({ scanPhase }),
	finishScan: () => set((state) => ({
		scanStatus: "done",
		scanPhase: 0,
		history: pushHistory(state.history, {
			id: `sc-${Date.now()}`,
			label: "Rescan finished",
			detail: "Sources confirmed"
		}),
		toast: "Scan finished"
	})),
	beginOptimize: () => set((state) => {
		if (state.optimizing || state.scanStatus === "running") return state;
		if (!state.findings.some((finding) => finding.selected && !finding.cleared)) return state;
		return {
			optimizing: true,
			toast: null
		};
	}),
	finishOptimize: () => set((state) => {
		const picked = state.findings.filter((finding) => finding.selected && !finding.cleared);
		if (!picked.length) return { optimizing: false };
		const bytes = picked.reduce((sum, finding) => sum + finding.bytes, 0);
		const ids = new Set(picked.map((finding) => finding.id));
		const label = `Cleared ${formatBytes(bytes)}`;
		return {
			optimizing: false,
			findings: state.findings.map((finding) => ids.has(finding.id) ? {
				...finding,
				cleared: true,
				selected: false
			} : finding),
			history: pushHistory(state.history, {
				id: `cl-${Date.now()}`,
				label,
				detail: `${picked.length} sources`
			}),
			toast: label
		};
	}),
	endProcess: (id) => set((state) => {
		const proc = state.processes.find((item) => item.id === id);
		if (!proc || proc.protected) return state;
		return {
			processes: state.processes.filter((item) => item.id !== id),
			history: pushHistory(state.history, {
				id: `end-${proc.id}`,
				label: `Ended ${proc.name}`,
				detail: "Resident task"
			}),
			toast: `${proc.name} ended`
		};
	}),
	toggleStartup: (id) => set((state) => ({ startup: state.startup.map((item) => item.id === id ? {
		...item,
		enabled: !item.enabled
	} : item) })),
	resetBench: () => set({
		...cloneSeed(),
		view: "overview",
		scanStatus: "done",
		scanPhase: 0,
		optimizing: false,
		toast: "Bench reset",
		history: [{
			id: "reset",
			label: "Bench reset",
			detail: "Seed restored"
		}]
	}),
	clearToast: () => set({ toast: null }),
	hydrate: (snap) => set({
		profile: snap.profile,
		findings: snap.findings,
		processes: snap.processes,
		startup: snap.startup,
		history: snap.history
	})
}));
function snapshotOf(state) {
	return {
		v: 1,
		profile: state.profile,
		findings: state.findings,
		processes: state.processes,
		startup: state.startup,
		history: state.history
	};
}
function Overview({ model, history, onScan, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl bg-panel p-4 md:p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Bench score"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, { score: model.score }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted",
									children: model.note
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 font-mono text-sm tabular-nums",
									children: [formatBytes(model.junk), " reclaimable"]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onScan,
							className: "press mt-5 h-11 w-full rounded-sm bg-accent text-sm font-medium text-accent-ink",
							children: "Scan sources"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
							label: "Processor",
							value: `${model.cpu.toFixed(0)}%`,
							series: model.series,
							live: model.live,
							hint: model.spec.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
							label: "Memory",
							value: `${model.ram.toFixed(1)} GB`,
							hint: "of 32 GB"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
							label: "Package",
							value: `${model.temp.toFixed(0)}°C`,
							hint: model.spec.noise
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
							label: "Disk free",
							value: `${model.disk.toFixed(0)} GB`,
							hint: "of 1 TB"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl bg-panel p-4 md:p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-base font-semibold",
								children: "This desk"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onOpen("power"),
								className: "text-sm text-muted hover:text-ink",
								children: "Change"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-lg font-medium",
							children: model.spec.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: model.spec.blurb
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									k: "Draw",
									v: `${model.spec.watts} W`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									k: "Boot",
									v: `${model.boot.toFixed(1)} s`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									k: "Noise",
									v: model.spec.noise
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl bg-panel p-4 md:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-semibold",
							children: "Recent"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onOpen("boot"),
							className: "text-sm text-muted hover:text-ink",
							children: "Startup"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 divide-y divide-line",
						children: history.slice(0, 4).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-baseline justify-between gap-3 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-sm text-faint",
								children: item.detail
							})]
						}, item.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-faint",
				children: "Bench model stored on this device. Nothing here touches a real disk."
			})
		]
	});
}
function ScanView({ findings, scanStatus, scanPhase, optimizing, picked, onScan, onOptimize }) {
	const toggleFinding = useBench((s) => s.toggleFinding);
	const selectSafe = useBench((s) => s.selectSafe);
	const open = findings.filter((f) => !f.cleared);
	const cleared = findings.filter((f) => f.cleared);
	const busy = scanStatus === "running" || optimizing;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold tracking-tight",
					children: "Sources"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted",
					children: "Caches, temp, and index weight on the bench."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: selectSafe,
						disabled: busy || open.length === 0,
						className: "press h-11 rounded-sm border border-line bg-panel px-3 text-sm font-medium disabled:opacity-40",
						children: "Safe only"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onScan,
						disabled: busy,
						className: "press h-11 rounded-sm border border-line bg-panel px-3 text-sm font-medium disabled:opacity-40",
						children: scanStatus === "running" ? "Scanning" : "Rescan"
					})]
				})]
			}),
			scanStatus === "running" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "rounded-xl bg-panel p-4",
				"aria-live": "polite",
				children: SCAN_PHASES.map((phase, index) => {
					const state = index < scanPhase ? "done" : index === scanPhase ? "now" : "wait";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 py-2 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `grid size-6 place-items-center rounded-full font-mono text-xs ${state === "wait" ? "bg-inset text-faint" : "bg-accent text-accent-ink"}`,
								children: index + 1
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: state === "wait" ? "text-faint" : "text-ink",
								children: phase
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-auto text-xs text-faint",
								children: state === "done" ? "Done" : state === "now" ? "Running" : "Queued"
							})
						]
					}, phase);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "overflow-hidden rounded-xl bg-panel",
				children: [open.map((finding) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "border-b border-line last:border-b-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex min-h-14 cursor-pointer items-center gap-3 px-4 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: finding.selected,
								disabled: busy,
								onChange: () => toggleFinding(finding.id),
								className: "size-4 accent-ink"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-medium",
									children: finding.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm text-muted",
									children: finding.detail
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-mono text-sm tabular-nums",
									children: formatBytes(finding.bytes)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `block text-xs ${finding.safe ? "text-ok" : "text-warn"}`,
									children: finding.safe ? "Safe" : "Review"
								})]
							})
						]
					})
				}, finding.id)), open.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "px-4 py-8 text-sm text-muted",
					children: "Nothing left to clear on this bench."
				})]
			}),
			cleared.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm text-faint",
				children: "Cleared"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-2 divide-y divide-line",
				children: cleared.map((finding) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 py-2 text-sm text-faint",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: finding.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono tabular-nums",
						children: formatBytes(finding.bytes)
					})]
				}, finding.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky bottom-20 z-10 flex items-center justify-between gap-3 rounded-xl border border-line bg-panel p-3 md:bottom-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-sm tabular-nums",
					children: [picked > 0 ? formatBytes(picked) : "None", " selected"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onOptimize,
					disabled: busy || picked === 0,
					className: "press h-11 rounded-sm bg-accent px-4 text-sm font-medium text-accent-ink disabled:opacity-40",
					children: optimizing ? "Clearing" : "Clear selected"
				})]
			})
		]
	});
}
function TasksView({ processes, cpu }) {
	const endProcess = useBench((s) => s.endProcess);
	const [query, setQuery] = (0, import_react.useState)("");
	const [pending, setPending] = (0, import_react.useState)(null);
	const q = query.trim().toLowerCase();
	const rows = processes.filter((proc) => !q || proc.name.toLowerCase().includes(q) || proc.detail.toLowerCase().includes(q)).slice().sort((a, b) => b.cpu - a.cpu);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Tasks"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					"Resident load is about ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-mono tabular-nums text-ink",
						children: [cpu.toFixed(0), "%"]
					}),
					". Core tasks stay."
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "sr-only",
					children: "Filter tasks"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (event) => setQuery(event.target.value),
					placeholder: "Filter tasks",
					className: "h-11 w-full rounded-md border border-line bg-panel px-3 text-sm text-ink outline-none placeholder:text-faint"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "overflow-hidden rounded-xl bg-panel",
				children: [rows.map((proc) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-b border-line px-4 py-3 last:border-b-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium",
									children: proc.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate text-sm text-muted",
									children: [
										proc.detail,
										" · pid ",
										proc.pid
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "w-12 text-right font-mono text-sm tabular-nums",
								children: [proc.cpu.toFixed(0), "%"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "w-16 text-right font-mono text-sm tabular-nums text-muted",
								children: proc.ramMb >= 1024 ? `${(proc.ramMb / 1024).toFixed(1)} GB` : `${proc.ramMb} MB`
							}),
							proc.protected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "w-14 text-right text-xs text-faint",
								children: "Core"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setPending(proc.id),
								className: "press h-11 w-14 text-sm text-muted hover:text-ink",
								children: "End"
							})
						]
					}), pending === proc.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-center justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPending(null),
							className: "h-11 px-3 text-sm text-muted",
							children: "Cancel"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								endProcess(proc.id);
								setPending(null);
							},
							className: "press h-11 rounded-sm bg-accent px-3 text-sm font-medium text-accent-ink",
							children: "End task"
						})]
					})]
				}, proc.id)), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "px-4 py-8 text-sm text-muted",
					children: "No tasks match."
				})]
			})
		]
	});
}
function BootView({ startup, boot }) {
	const toggleStartup = useBench((s) => s.toggleStartup);
	const enabled = startup.filter((item) => item.enabled).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-semibold tracking-tight",
			children: "Startup"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-1 text-sm text-muted",
			children: [
				enabled,
				" items · about ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono tabular-nums text-ink",
					children: [boot.toFixed(1), " s"]
				}),
				" to a usable desk."
			]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "overflow-hidden rounded-xl bg-panel",
			children: startup.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-medium",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate text-sm text-muted",
							children: [
								item.publisher,
								" · ",
								(item.bootMs / 1e3).toFixed(1),
								" s"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-xs ${item.impact === "high" ? "text-bad" : item.impact === "medium" ? "text-warn" : "text-ok"}`,
						children: item.impact === "high" ? "High" : item.impact === "medium" ? "Medium" : "Low"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "switch",
						"aria-checked": item.enabled,
						"aria-label": `${item.name} startup`,
						onClick: () => toggleStartup(item.id),
						className: "press grid h-11 w-16 shrink-0 place-items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `relative h-8 w-14 rounded-full ${item.enabled ? "bg-accent" : "bg-inset"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute top-1 size-6 rounded-full transition-transform duration-150 ${item.enabled ? "translate-x-7 bg-accent-ink" : "translate-x-1 bg-ink"}` })
						})
					})
				]
			}, item.id))
		})]
	});
}
function PowerView({ profile }) {
	const setProfile = useBench((s) => s.setProfile);
	const resetBench = useBench((s) => s.resetBench);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Power"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: "How the bench spends watts while you work in source."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				role: "radiogroup",
				"aria-label": "Power profile",
				children: PROFILES.map((item) => {
					const on = item.id === profile;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "radio",
						"aria-checked": on,
						onClick: () => setProfile(item.id),
						className: `press rounded-xl p-4 text-left ${on ? "bg-accent text-accent-ink" : "bg-panel text-ink"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-baseline justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-base font-semibold",
									children: item.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `font-mono text-sm tabular-nums ${on ? "opacity-70" : "text-muted"}`,
									children: [item.watts, " W"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `mt-2 block text-sm ${on ? "opacity-80" : "text-muted"}`,
								children: item.blurb
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `mt-3 block text-xs ${on ? "opacity-70" : "text-faint"}`,
								children: [
									on ? "Active · " : "",
									item.noise,
									" · ",
									item.temp,
									"°C package"
								]
							})
						]
					}, item.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: resetBench,
				className: "press h-11 self-start text-sm text-faint hover:text-ink md:hidden",
				children: "Reset bench"
			})
		]
	});
}
function ScoreRing({ score }) {
	const r = 36;
	const c = 2 * Math.PI * r;
	const offset = c * (1 - score / 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative size-24 shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 88 88",
			className: "size-24 -rotate-90",
			"aria-hidden": true,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "44",
				cy: "44",
				r,
				fill: "none",
				className: "text-line",
				stroke: "currentColor",
				strokeWidth: "6"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "44",
				cy: "44",
				r,
				fill: "none",
				className: "ring-arc text-ink",
				stroke: "currentColor",
				strokeWidth: "6",
				strokeLinecap: "round",
				strokeDasharray: c,
				strokeDashoffset: offset
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 grid place-items-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-2xl font-medium tabular-nums",
				children: score
			})
		})]
	});
}
function Meter({ label, value, hint, series, live }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl bg-panel p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: label
				}), live && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "live-dot size-1.5 rounded-full bg-ok",
					"aria-hidden": true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-mono text-xl font-medium tabular-nums",
				children: value
			}),
			hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-faint",
				children: hint
			}),
			series && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spark, { values: series })
		]
	});
}
function Spark({ values }) {
	const w = 120;
	const h = 28;
	const min = Math.min(...values);
	const max = Math.max(...values);
	const span = Math.max(1, max - min);
	const d = values.map((v, i) => {
		const x = i / (values.length - 1) * w;
		const y = h - (v - min) / span * 24 - 2;
		return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
	}).join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: `0 0 ${w} ${h}`,
		className: "mt-3 h-7 w-full text-muted",
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d,
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.5"
		})
	});
}
function Stat({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs text-faint",
		children: k
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1 font-mono text-sm tabular-nums",
		children: v
	})] });
}
var NAV = [
	{
		id: "overview",
		label: "Overview",
		icon: LayoutDashboard
	},
	{
		id: "scan",
		label: "Sources",
		icon: ScanSearch
	},
	{
		id: "tasks",
		label: "Tasks",
		icon: Activity
	},
	{
		id: "boot",
		label: "Startup",
		icon: Timer
	},
	{
		id: "power",
		label: "Power",
		icon: Power
	}
];
function Console() {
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
	const [live, setLive] = (0, import_react.useState)(false);
	const [tick, setTick] = (0, import_react.useState)(0);
	const [series, setSeries] = (0, import_react.useState)(() => Array(28).fill(22));
	(0, import_react.useEffect)(() => {
		const saved = readSnapshot(localStorage.getItem("src-bench-v1") ?? "");
		if (saved) hydrate(saved);
		return useBench.subscribe((state) => {
			localStorage.setItem(KEY, JSON.stringify(snapshotOf(state)));
		});
	}, [hydrate]);
	(0, import_react.useEffect)(() => {
		setLive(true);
		const id = window.setInterval(() => setTick((n) => n + 1), 900);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		if (scanStatus !== "running") return;
		let phase = 0;
		const id = window.setInterval(() => {
			phase += 1;
			if (phase >= SCAN_PHASES.length) finishScan();
			else setScanPhase(phase);
		}, 520);
		return () => window.clearInterval(id);
	}, [
		scanStatus,
		finishScan,
		setScanPhase
	]);
	(0, import_react.useEffect)(() => {
		if (!optimizing) return;
		const id = window.setTimeout(() => finishOptimize(), 1100);
		return () => window.clearTimeout(id);
	}, [optimizing, finishOptimize]);
	(0, import_react.useEffect)(() => {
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
	(0, import_react.useEffect)(() => {
		setSeries((prev) => [...prev.slice(1), Math.round(cpu)]);
	}, [cpu]);
	const model = (0, import_react.useMemo)(() => ({
		cpu,
		temp,
		ram,
		disk,
		score,
		junk,
		picked,
		boot,
		note,
		spec,
		series,
		live
	}), [
		cpu,
		temp,
		ram,
		disk,
		score,
		junk,
		picked,
		boot,
		note,
		spec,
		series,
		live
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-canvas text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex min-h-dvh w-full max-w-6xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-line bg-canvas px-4 py-6 md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "mt-8 flex flex-col gap-1",
							"aria-label": "Sections",
							children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
								item,
								active: view === item.id,
								onClick: () => setView(item.id)
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-auto border-t border-line pt-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: "Harbor desk"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: "16 cores · 32 GB · 1 TB"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: resetBench,
									className: "press mt-3 text-sm text-faint hover:text-ink",
									children: "Reset bench"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "flex items-center justify-between gap-3 border-b border-line px-4 py-3 md:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { compact: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-sm tabular-nums text-muted",
							children: model.score
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "flex-1 px-4 pt-4 pb-28 md:px-8 md:pt-6 md:pb-10",
						children: [
							view === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overview, {
								model,
								history,
								onScan: () => {
									setView("scan");
									beginScan();
								},
								onOpen: (next) => setView(next)
							}),
							view === "scan" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanView, {
								findings,
								scanStatus,
								scanPhase,
								optimizing,
								picked,
								onScan: beginScan,
								onOptimize: beginOptimize
							}),
							view === "tasks" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TasksView, {
								processes,
								cpu
							}),
							view === "boot" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BootView, {
								startup,
								boot
							}),
							view === "power" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PowerView, { profile })
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-line bg-canvas md:hidden",
				style: { paddingBottom: "env(safe-area-inset-bottom)" },
				"aria-label": "Sections",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-5",
					children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setView(item.id),
						className: `flex h-14 flex-col items-center justify-center gap-1 text-xs ${view === item.id ? "text-ink" : "text-faint"}`,
						"aria-current": view === item.id ? "page" : void 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {
							className: "size-5",
							strokeWidth: 1.75,
							"aria-hidden": true
						}), item.label]
					}, item.id))
				})
			}),
			toast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				className: "fixed right-4 bottom-20 z-30 rounded-md border border-line bg-panel px-4 py-3 text-sm text-ink md:bottom-6",
				children: toast
			})
		]
	});
}
function Brand({ compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-9 place-items-center rounded-sm bg-ink font-mono text-sm font-medium text-accent-ink",
			children: "S"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-base font-semibold leading-none tracking-tight",
			children: "SRC"
		}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-muted",
			children: "PC source bench"
		})] })]
	});
}
function NavButton({ item, active, onClick }) {
	const Icon = item.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		"aria-current": active ? "page" : void 0,
		className: `press flex h-11 items-center gap-3 rounded-md px-3 text-left text-sm font-medium ${active ? "bg-inset text-ink" : "text-muted hover:bg-panel hover:text-ink"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "size-4",
			strokeWidth: 1.75,
			"aria-hidden": true
		}), item.label]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Console, {});
}
export { Home as component };
