#!/usr/bin/env bun
// Read-only upstream freshness audit for every skills/*/UPSTREAM.md pin.
// It reports drift and licence changes; it never fetches or writes upstream bytes.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

export const SCHEMA = "spellbook.upstream-freshness/v1";
export const ISSUE_MARKER = "<!-- spellbook:freshness-watch -->";

export type PinMode = "vendored" | "adapted";
export type SkillStatus = "current" | "stale-pin" | "drift" | "alert" | "error";
export type OverallStatus = "current" | "stale-pin" | "drift" | "error" | "alert";

export interface UpstreamPin {
	skill: string;
	owner: string;
	repo: string;
	pinnedSha: string;
	/** Upstream path without leading or trailing slash; a directory or a single file. */
	sourcePath: string;
	/** SPDX id recorded in UPSTREAM.md, or null when the file does not name one. */
	recordedLicense: string | null;
	mode: PinMode;
}

export interface Alert {
	code:
		| "license-not-permissive"
		| "license-drift"
		| "license-file-changed"
		| "pin-not-ancestor"
		| "pin-missing"
		| "upstream-archived"
		| "file-list-truncated";
	message: string;
}

export interface SkillReport {
	skill: string;
	mode: PinMode;
	repository: string;
	sourcePath: string;
	pinnedSha: string;
	defaultBranch: string | null;
	headSha: string | null;
	compareStatus: string | null;
	commitsBehind: number | null;
	sourceChangedFiles: string[];
	otherChangedFileCount: number;
	recordedLicense: string | null;
	upstreamLicense: string | null;
	compareUrl: string;
	status: SkillStatus;
	alerts: Alert[];
	error?: string;
}

export interface FreshnessReport {
	schema: typeof SCHEMA;
	generatedAt: string;
	status: OverallStatus;
	counts: Record<SkillStatus, number>;
	skills: SkillReport[];
}

/** Minimal GitHub REST surface; tests inject a fake, the CLI uses fetch. */
export interface GitHubApi {
	get(path: string): Promise<{ status: number; body: unknown }>;
}

const SHA = /^[0-9a-f]{40}$/;
const SPDX_ALIASES: Record<string, string> = {
	mit: "MIT",
	"apache-2.0": "Apache-2.0",
	"apache 2.0": "Apache-2.0",
};

/** MIT, Apache-2.0 and every BSD-* variant are the only licences Spellbook vendors. */
export function isPermissive(spdx: string | null | undefined): boolean {
	if (!spdx) return false;
	return spdx === "MIT" || spdx === "Apache-2.0" || /^BSD-[0-9A-Za-z.-]+$/.test(spdx);
}

function recordedLicenseOf(markdown: string): string | null {
	const explicit = /Upstream licen[cs]e:\s*\[?`?([A-Za-z0-9.-]+)/i.exec(markdown)?.[1];
	if (explicit && !/^LICENSE/i.test(explicit)) return SPDX_ALIASES[explicit.toLowerCase()] ?? explicit;
	const prose = /\b(MIT|Apache[- ]2\.0|BSD-[0-9A-Za-z.-]+)\b/.exec(markdown)?.[1];
	if (!prose) return null;
	return SPDX_ALIASES[prose.toLowerCase()] ?? prose;
}

/** Parse one UPSTREAM.md. Throws with the skill name when the pin cannot be read. */
export function parseUpstream(skill: string, markdown: string): UpstreamPin {
	const repoLine = /^- Repository:\s*<?https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?>?\s*$/m.exec(markdown);
	const anyLink = /https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)\/(?:tree|blob)\/[0-9a-f]{7,40}\//.exec(markdown);
	const repoMatch = repoLine ?? anyLink;
	if (!repoMatch) throw new Error(`skills/${skill}/UPSTREAM.md: no upstream GitHub repository found`);

	const pinnedSha = /^- Pinned commit:\s*`([0-9a-f]+)`/m.exec(markdown)?.[1];
	if (!pinnedSha || !SHA.test(pinnedSha)) {
		throw new Error(`skills/${skill}/UPSTREAM.md: missing full 40-hex "- Pinned commit:"`);
	}
	const rawSource = /^- Source path:\s*`([^`]+)`/m.exec(markdown)?.[1];
	if (!rawSource) throw new Error(`skills/${skill}/UPSTREAM.md: missing "- Source path:"`);
	const sourcePath = rawSource.trim().replace(/^\.?\/+/, "").replace(/\/+$/, "");
	if (!sourcePath || sourcePath.split("/").includes("..")) {
		throw new Error(`skills/${skill}/UPSTREAM.md: invalid source path "${rawSource}"`);
	}
	return {
		skill,
		owner: repoMatch[1],
		repo: repoMatch[2],
		pinnedSha,
		sourcePath,
		recordedLicense: recordedLicenseOf(markdown),
		mode: /^Vendored unchanged\b/m.test(markdown) ? "vendored" : "adapted",
	};
}

export interface PinFailure {
	skill: string;
	error: string;
}

/** Read every skills/<name>/UPSTREAM.md under root, sorted; unparseable files become failures, not crashes. */
export function loadPins(root: string): { pins: UpstreamPin[]; failures: PinFailure[] } {
	const skillsDir = join(root, "skills");
	const pins: UpstreamPin[] = [];
	const failures: PinFailure[] = [];
	for (const name of readdirSync(skillsDir).sort()) {
		const file = join(skillsDir, name, "UPSTREAM.md");
		if (!existsSync(file)) continue;
		try {
			pins.push(parseUpstream(name, readFileSync(file, "utf8")));
		} catch (error) {
			failures.push({ skill: name, error: error instanceof Error ? error.message : String(error) });
		}
	}
	return { pins, failures };
}

/** True when an upstream file path is the pinned file or lives under the pinned directory. */
export function inSourcePath(file: string, sourcePath: string): boolean {
	return file === sourcePath || file.startsWith(`${sourcePath}/`);
}

/** LICENSE*, LICENCE*, COPYING* and NOTICE*, in any case. */
const LICENSE_FILE = /^(?:LICEN[CS]E|COPYING|NOTICE)/i;

/**
 * A licence file governs the pin when it sits inside a pinned directory, beside a pinned
 * file, or in any directory that encloses the pinned path, up to the repository root.
 */
export function isLicenseFile(file: string, sourcePath: string): boolean {
	const slash = file.lastIndexOf("/");
	const dir = slash === -1 ? "" : file.slice(0, slash);
	if (!LICENSE_FILE.test(file.slice(slash + 1))) return false;
	return dir === "" || inSourcePath(file, sourcePath) || inSourcePath(sourcePath, dir);
}

interface RepoFacts {
	defaultBranch: string;
	headSha: string;
	license: string | null;
	archived: boolean;
}

interface CompareFacts {
	status: string;
	aheadBy: number;
}

interface TreeFacts {
	/** Blob path -> "mode:sha" for every file in the commit, so mode-only changes count. */
	blobs: Map<string, string>;
	truncated: boolean;
}

function record(value: unknown): Record<string, unknown> {
	return value !== null && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

async function getOk(api: GitHubApi, path: string): Promise<unknown> {
	const res = await api.get(path);
	if (res.status !== 200) {
		const message = typeof record(res.body).message === "string" ? `: ${record(res.body).message}` : "";
		throw Object.assign(new Error(`GET ${path} -> HTTP ${res.status}${message}`), { status: res.status });
	}
	return res.body;
}

async function fetchRepoFacts(api: GitHubApi, owner: string, repo: string): Promise<RepoFacts> {
	const meta = record(await getOk(api, `/repos/${owner}/${repo}`));
	const defaultBranch = String(meta.default_branch ?? "");
	if (!defaultBranch) throw new Error(`${owner}/${repo}: no default branch`);
	const head = record(await getOk(api, `/repos/${owner}/${repo}/commits/${encodeURIComponent(defaultBranch)}`));
	const headSha = String(head.sha ?? "");
	if (!SHA.test(headSha)) throw new Error(`${owner}/${repo}: could not resolve ${defaultBranch} HEAD`);
	let license: string | null = null;
	const lic = await api.get(`/repos/${owner}/${repo}/license`);
	if (lic.status === 200) {
		license = (record(record(lic.body).license).spdx_id as string | undefined) ?? null;
	} else if (lic.status !== 404) {
		throw new Error(`GET /repos/${owner}/${repo}/license -> HTTP ${lic.status}`);
	}
	if (license === "NOASSERTION") license = null;
	return { defaultBranch, headSha, license, archived: meta.archived === true };
}

async function fetchCompare(api: GitHubApi, owner: string, repo: string, base: string, head: string): Promise<CompareFacts> {
	const body = record(await getOk(api, `/repos/${owner}/${repo}/compare/${base}...${head}?per_page=1`));
	return { status: String(body.status ?? "unknown"), aheadBy: Number(body.ahead_by ?? 0) };
}

/** Full recursive file tree of one commit. Compare's file list caps at 300 and hides renames; trees do not. */
async function fetchTree(api: GitHubApi, owner: string, repo: string, sha: string): Promise<TreeFacts> {
	const body = record(await getOk(api, `/repos/${owner}/${repo}/git/trees/${sha}?recursive=1`));
	const blobs = new Map<string, string>();
	for (const entry of Array.isArray(body.tree) ? body.tree : []) {
		const e = record(entry);
		if (e.type === "blob" && typeof e.path === "string") blobs.set(e.path, `${e.mode ?? ""}:${e.sha ?? ""}`);
	}
	return { blobs, truncated: body.truncated === true };
}

/** Paths added, removed or modified between two trees, sorted. A rename shows as both sides. */
export function diffTrees(before: Map<string, string>, after: Map<string, string>): string[] {
	const changed = new Set<string>();
	for (const [path, sha] of before) if (after.get(path) !== sha) changed.add(path);
	for (const path of after.keys()) if (!before.has(path)) changed.add(path);
	return [...changed].sort();
}

function memo<T>(fn: (key: string) => Promise<T>): (key: string) => Promise<T> {
	const cache = new Map<string, Promise<T>>();
	return (key) => {
		let hit = cache.get(key);
		if (!hit) {
			hit = fn(key);
			cache.set(key, hit);
		}
		return hit;
	};
}

/** Classify one pin. Alerts (including an incomplete audit) outrank source drift, which outranks a stale pin. */
export function classify(report: Omit<SkillReport, "status">): SkillStatus {
	if (report.error) return "error";
	if (report.alerts.length > 0) return "alert";
	if (report.sourceChangedFiles.length > 0) return "drift";
	if ((report.commitsBehind ?? 0) > 0) return "stale-pin";
	return "current";
}

/** Audit every pin against upstream HEAD and licence, sharing API calls across pins in one repo. */
export async function auditPins(
	pins: UpstreamPin[],
	api: GitHubApi,
	now = new Date(),
	failures: PinFailure[] = [],
): Promise<FreshnessReport> {
	const repoFacts = memo((key) => {
		const [owner, repo] = key.split("/");
		return fetchRepoFacts(api, owner, repo);
	});
	const compares = memo((key) => {
		const [owner, repo, base, head] = key.split("/");
		return fetchCompare(api, owner, repo, base, head);
	});
	const trees = memo((key) => {
		const [owner, repo, sha] = key.split("/");
		return fetchTree(api, owner, repo, sha);
	});

	const skills: SkillReport[] = [];
	for (const pin of pins) {
		const repository = `${pin.owner}/${pin.repo}`;
		const base: Omit<SkillReport, "status"> = {
			skill: pin.skill,
			mode: pin.mode,
			repository,
			sourcePath: pin.sourcePath,
			pinnedSha: pin.pinnedSha,
			defaultBranch: null,
			headSha: null,
			compareStatus: null,
			commitsBehind: null,
			sourceChangedFiles: [],
			otherChangedFileCount: 0,
			recordedLicense: pin.recordedLicense,
			upstreamLicense: null,
			compareUrl: `https://github.com/${repository}/compare/${pin.pinnedSha}...HEAD`,
			alerts: [],
		};
		try {
			const facts = await repoFacts(repository);
			base.defaultBranch = facts.defaultBranch;
			base.headSha = facts.headSha;
			base.upstreamLicense = facts.license;
			base.compareUrl = `https://github.com/${repository}/compare/${pin.pinnedSha}...${facts.headSha}`;
			if (!isPermissive(facts.license)) {
				base.alerts.push({
					code: "license-not-permissive",
					message: `upstream licence is ${facts.license ?? "missing"}; only MIT, Apache-2.0 or BSD-* may be vendored`,
				});
			} else if (pin.recordedLicense && facts.license !== pin.recordedLicense) {
				base.alerts.push({
					code: "license-drift",
					message: `upstream licence changed from ${pin.recordedLicense} to ${facts.license}`,
				});
			}
			if (facts.archived) {
				base.alerts.push({ code: "upstream-archived", message: `${repository} is archived; the pin can no longer move` });
			}

			let compare: CompareFacts;
			try {
				compare = await compares(`${repository}/${pin.pinnedSha}/${facts.headSha}`);
			} catch (error) {
				if ((error as { status?: number }).status === 404) {
					base.alerts.push({
						code: "pin-missing",
						message: `pinned commit ${pin.pinnedSha} is not reachable upstream (force-push or deleted history)`,
					});
					skills.push({ ...base, status: classify(base) });
					continue;
				}
				throw error;
			}
			base.compareStatus = compare.status;
			base.commitsBehind = compare.aheadBy;
			if (compare.status === "diverged" || compare.status === "behind") {
				base.alerts.push({
					code: "pin-not-ancestor",
					message: `pinned commit is ${compare.status} relative to ${facts.defaultBranch}; upstream history was rewritten`,
				});
			}
			let changed: string[] = [];
			if (compare.status !== "identical") {
				const [before, after] = await Promise.all([
					trees(`${repository}/${pin.pinnedSha}`),
					trees(`${repository}/${facts.headSha}`),
				]);
				changed = diffTrees(before.blobs, after.blobs);
				if (before.truncated || after.truncated) {
					base.alerts.push({
						code: "file-list-truncated",
						message: `upstream tree is too large to list in full, so this audit is incomplete; review ${base.compareUrl} by hand`,
					});
				}
			}
			base.sourceChangedFiles = changed.filter((f) => inSourcePath(f, pin.sourcePath));
			base.otherChangedFileCount = changed.length - base.sourceChangedFiles.length;
			const licenseFiles = changed.filter((f) => isLicenseFile(f, pin.sourcePath));
			if (licenseFiles.length > 0) {
				base.alerts.push({
					code: "license-file-changed",
					message: `licence file(s) changed upstream since the pin: ${licenseFiles.join(", ")}`,
				});
			}
		} catch (error) {
			base.error = error instanceof Error ? error.message : String(error);
		}
		skills.push({ ...base, status: classify(base) });
	}
	for (const f of failures) {
		skills.push({
			skill: f.skill,
			mode: "vendored",
			repository: "unknown",
			sourcePath: "",
			pinnedSha: "",
			defaultBranch: null,
			headSha: null,
			compareStatus: null,
			commitsBehind: null,
			sourceChangedFiles: [],
			otherChangedFileCount: 0,
			recordedLicense: null,
			upstreamLicense: null,
			compareUrl: "",
			alerts: [],
			error: f.error,
			status: "error",
		});
	}
	skills.sort((a, b) => a.skill.localeCompare(b.skill));

	const counts: Record<SkillStatus, number> = { current: 0, "stale-pin": 0, drift: 0, alert: 0, error: 0 };
	for (const s of skills) counts[s.status]++;
	const status: OverallStatus =
		counts.alert > 0
			? "alert"
			: counts.error > 0
				? "error"
				: counts.drift > 0
					? "drift"
					: counts["stale-pin"] > 0
						? "stale-pin"
						: "current";
	return { schema: SCHEMA, generatedAt: now.toISOString(), status, counts, skills };
}

const STATUS_LABEL: Record<SkillStatus, string> = {
	current: "current",
	"stale-pin": "stale pin",
	drift: "**DRIFT**",
	alert: "**ALERT**",
	error: "**ERROR**",
};

function short(sha: string | null): string {
	if (sha === "") return "—";
	return sha ? `\`${sha.slice(0, 7)}\`` : "—";
}

/** Render the report as GitHub-flavoured Markdown with a stable marker for issue dedup. */
export function renderMarkdown(report: FreshnessReport): string {
	const c = report.counts;
	const lines = [
		ISSUE_MARKER,
		"# Vendored skill freshness",
		"",
		`Generated ${report.generatedAt} by \`scripts/check-upstream-skills.ts\`. Overall: **${report.status}**.`,
		"",
		`${report.skills.length} pins · ${c.current} current · ${c["stale-pin"]} stale pin · ${c.drift} drift · ${c.alert} alert · ${c.error} error`,
		"",
		"| Skill | Mode | Upstream | Pin | HEAD | Commits behind | Source files changed | Licence | Status |",
		"| --- | --- | --- | --- | --- | ---: | ---: | --- | --- |",
	];
	for (const s of report.skills) {
		const licence =
			s.recordedLicense && s.upstreamLicense && s.recordedLicense !== s.upstreamLicense
				? `${s.recordedLicense} → ${s.upstreamLicense}`
				: (s.upstreamLicense ?? s.recordedLicense ?? "unknown");
		lines.push(
			`| \`${s.skill}\` | ${s.mode} | [${s.repository}](https://github.com/${s.repository}) \`${s.sourcePath}\` | ${short(s.pinnedSha)} | ${short(s.headSha)} | ${s.commitsBehind ?? "—"} | ${s.sourceChangedFiles.length} | ${licence} | ${STATUS_LABEL[s.status]} |`,
		);
	}
	const flagged = report.skills.filter((s) => s.status !== "current" && s.status !== "stale-pin");
	if (flagged.length > 0) {
		lines.push("", "## Needs review", "");
		for (const s of flagged) {
			lines.push(`### \`${s.skill}\` — ${s.status}`, "", `Compare: ${s.compareUrl}`, "");
			if (s.error) lines.push(`- Error: ${s.error}`);
			for (const a of s.alerts) lines.push(`- \`${a.code}\`: ${a.message}`);
			for (const f of s.sourceChangedFiles) lines.push(`- changed: \`${f}\``);
			lines.push("");
		}
		lines.push(
			"Refresh by re-copying from the new upstream commit in a normal PR, then update the pin, hashes and `ATTRIBUTION.md` together. Adapted skills need their local changes reapplied by hand. Nothing here is merged automatically.",
		);
	}
	return `${lines.join("\n").trimEnd()}\n`;
}

/** fetch-backed client. Uses GITHUB_TOKEN or GH_TOKEN when present for the 5000/h rate limit. */
export function fetchGitHubApi(token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN): GitHubApi {
	return {
		async get(path) {
			const headers: Record<string, string> = {
				accept: "application/vnd.github+json",
				"x-github-api-version": "2022-11-28",
				"user-agent": "spellbook-freshness-watch",
			};
			if (token) headers.authorization = `Bearer ${token}`;
			const res = await fetch(`https://api.github.com${path}`, { headers });
			const text = await res.text();
			let body: unknown = text;
			try {
				body = JSON.parse(text);
			} catch {
				// Non-JSON error bodies stay as text.
			}
			return { status: res.status, body };
		},
	};
}

const USAGE = `Usage: bun scripts/check-upstream-skills.ts [--json <file>] [--markdown <file>] [--fail-on <never|drift|alert>]

Audits every skills/*/UPSTREAM.md pin against upstream HEAD and licence (read-only).
Prints Markdown to stdout. Exits 3 on any alert with --fail-on drift|alert, 1 when an
UPSTREAM.md cannot be parsed or an API call fails, 2 on drift with --fail-on drift, else 0.`;

export function parseArgs(argv: string[]): { json?: string; markdown?: string; failOn: "never" | "drift" | "alert" } {
	const out: { json?: string; markdown?: string; failOn: "never" | "drift" | "alert" } = { failOn: "never" };
	for (let i = 0; i < argv.length; i++) {
		const arg = argv[i];
		const value = argv[i + 1];
		if (arg === "--json" || arg === "--markdown") {
			if (!value || value.startsWith("--")) throw new Error(`${arg} needs a file path\n\n${USAGE}`);
			out[arg === "--json" ? "json" : "markdown"] = value;
			i++;
		} else if (arg === "--fail-on") {
			if (value !== "never" && value !== "drift" && value !== "alert") throw new Error(`--fail-on needs never|drift|alert\n\n${USAGE}`);
			out.failOn = value;
			i++;
		} else if (arg === "-h" || arg === "--help") {
			throw Object.assign(new Error(USAGE), { help: true });
		} else {
			throw new Error(`Unexpected argument: ${arg}\n\n${USAGE}`);
		}
	}
	return out;
}

/** Map a report to the CLI exit code. Alerts fail when asked; errors always fail; drift fails only for --fail-on drift. */
export function exitCodeFor(report: FreshnessReport, failOn: "never" | "drift" | "alert"): number {
	if (failOn !== "never" && report.counts.alert > 0) return 3;
	if (report.counts.error > 0) return 1;
	if (failOn === "drift" && report.counts.drift > 0) return 2;
	return 0;
}

if (import.meta.main) {
	try {
		const args = parseArgs(process.argv.slice(2));
		const root = resolve(import.meta.dir, "..");
		const { pins, failures } = loadPins(root);
		const report = await auditPins(pins, fetchGitHubApi(), new Date(), failures);
		const markdown = renderMarkdown(report);
		if (args.json) writeFileSync(args.json, `${JSON.stringify(report, null, 2)}\n`);
		if (args.markdown) writeFileSync(args.markdown, markdown);
		process.stdout.write(markdown);
		process.exit(exitCodeFor(report, args.failOn));
	} catch (error) {
		const help = (error as { help?: boolean }).help === true;
		(help ? console.log : console.error)(error instanceof Error ? error.message : String(error));
		process.exit(help ? 0 : 1);
	}
}
