import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";
import {
	auditPins,
	exitCodeFor,
	type GitHubApi,
	ISSUE_MARKER,
	inSourcePath,
	isLicenseFile,
	isPermissive,
	loadPins,
	parseArgs,
	parseUpstream,
	renderMarkdown,
	SCHEMA,
	type UpstreamPin,
} from "./check-upstream-skills.ts";

const repoRoot = resolve(import.meta.dir, "..");
const PIN = "fba220cc17cf5699e925e6b7eac006c36eed0d00";
const HEAD = "1111111111111111111111111111111111111111";
const NOW = new Date("2026-12-07T06:00:00Z");

const VENDORED_MD = `# Upstream: \`animate\`

Vendored unchanged from [acme/skills@\`fba220c\`](https://github.com/acme/skills/tree/${PIN}/skills/animate) under the MIT licence in [LICENSE](LICENSE).

- Repository: <https://github.com/acme/skills>
- Pinned commit: \`${PIN}\`
- Source path: \`skills/animate/\`
`;

const ADAPTED_NO_REPO_LINE_MD = `# Upstream

Spellbook updates the description. Retained from [g/demolab](https://github.com/g/demolab/blob/${PIN}/skills/x/SKILL.md).

- Pinned commit: \`${PIN}\`
- Source path: \`skills/x/SKILL.md\`
- Upstream licence: [Apache-2.0](LICENSE)
`;

const ROOT_LICENSE_MD = `Vendored unchanged from [j/agent_skills@\`45a7e47\`](https://github.com/j/agent_skills/tree/${PIN}/tutor) under the MIT licence.

- Repository: <https://github.com/j/agent_skills>
- Pinned commit: \`${PIN}\`
- Source path: \`tutor/\` (last changed upstream in \`7c6715c\`)
- Upstream licence: \`LICENSE.md\`, SHA-256 \`abc\`
`;

interface FakeRepo {
	defaultBranch?: string;
	head?: string;
	license?: string | null;
	archived?: boolean;
	compare?: { status: string; ahead_by: number } | 404;
	/** Files at upstream HEAD; the pinned commit always has BASE_TREE. Defaults to BASE_TREE. */
	headTree?: Record<string, string>;
	truncated?: boolean;
}

const BASE_TREE: Record<string, string> = {
	LICENSE: "lic",
	"README.md": "readme",
	"skills/animate/SKILL.md": "a1",
	"skills/b/SKILL.md": "b1",
	"skills/x/SKILL.md": "x1",
};

function ahead(by: number, headTree: Record<string, string>, extra: Partial<FakeRepo> = {}): FakeRepo {
	return { compare: { status: "ahead", ahead_by: by }, headTree, ...extra };
}

function fakeApi(repos: Record<string, FakeRepo>): GitHubApi & { calls: string[] } {
	const calls: string[] = [];
	return {
		calls,
		async get(path) {
			calls.push(path);
			const m = /^\/repos\/([^/]+)\/([^/]+)(\/.*)?$/.exec(path.split("?")[0]);
			const repo = m && repos[`${m[1]}/${m[2]}`];
			if (!m || !repo) return { status: 404, body: { message: "Not Found" } };
			const rest = m[3] ?? "";
			const branch = repo.defaultBranch ?? "main";
			if (rest === "") return { status: 200, body: { default_branch: branch, archived: repo.archived ?? false } };
			if (rest === `/commits/${branch}`) return { status: 200, body: { sha: repo.head ?? HEAD } };
			if (rest === "/license") {
				if (repo.license === undefined) return { status: 200, body: { license: { spdx_id: "MIT" } } };
				if (repo.license === null) return { status: 404, body: { message: "Not Found" } };
				return { status: 200, body: { license: { spdx_id: repo.license } } };
			}
			if (rest.startsWith("/compare/")) {
				const cmp = repo.compare ?? { status: "identical", ahead_by: 0 };
				if (cmp === 404) return { status: 404, body: { message: "No common ancestor" } };
				return { status: 200, body: cmp };
			}
			if (rest.startsWith("/git/trees/")) {
				const files = rest === `/git/trees/${PIN}` ? BASE_TREE : (repo.headTree ?? BASE_TREE);
				const tree = Object.entries(files).map(([path, v]) => {
					const [sha, mode = "100644"] = v.split("@");
					return { path, sha, mode, type: "blob" };
				});
				return { status: 200, body: { tree, truncated: repo.truncated ?? false } };
			}
			return { status: 500, body: { message: `unexpected ${path}` } };
		},
	};
}

function pin(overrides: Partial<UpstreamPin> = {}): UpstreamPin {
	return {
		skill: "animate",
		owner: "acme",
		repo: "skills",
		pinnedSha: PIN,
		sourcePath: "skills/animate",
		recordedLicense: "MIT",
		mode: "vendored",
		...overrides,
	};
}

describe("parseUpstream", () => {
	test("reads repository, pin, source path, licence and mode from a vendored file", () => {
		expect(parseUpstream("animate", VENDORED_MD)).toEqual(pin());
	});

	test("falls back to the pinned GitHub link when there is no Repository line", () => {
		expect(parseUpstream("x", ADAPTED_NO_REPO_LINE_MD)).toEqual(
			pin({ skill: "x", owner: "g", repo: "demolab", sourcePath: "skills/x/SKILL.md", recordedLicense: "Apache-2.0", mode: "adapted" }),
		);
	});

	test("ignores a licence-file reference and keeps the SPDX id from prose", () => {
		const parsed = parseUpstream("tutor", ROOT_LICENSE_MD);
		expect(parsed.sourcePath).toBe("tutor");
		expect(parsed.recordedLicense).toBe("MIT");
		expect(`${parsed.owner}/${parsed.repo}`).toBe("j/agent_skills");
	});

	test("fails closed on a short pin, missing source path, or path traversal", () => {
		expect(() => parseUpstream("a", VENDORED_MD.replace(`\`${PIN}\`\n- Source`, "`fba220c`\n- Source"))).toThrow(/40-hex/);
		expect(() => parseUpstream("a", VENDORED_MD.replace(/^- Source path:.*$/m, ""))).toThrow(/Source path/);
		expect(() => parseUpstream("a", VENDORED_MD.replace("skills/animate/`", "../etc/`"))).toThrow(/invalid source path/);
		expect(() => parseUpstream("a", "- Pinned commit: `x`")).toThrow(/repository/);
	});

	test("every real skills/*/UPSTREAM.md parses to a full pin with a permissive recorded licence", () => {
		const { pins, failures } = loadPins(repoRoot);
		expect(failures).toEqual([]);
		expect(pins.length).toBeGreaterThanOrEqual(11);
		for (const p of pins) {
			expect(p.pinnedSha).toMatch(/^[0-9a-f]{40}$/);
			expect(p.sourcePath.length).toBeGreaterThan(0);
			expect(isPermissive(p.recordedLicense)).toBe(true);
		}
		expect(pins.map((p) => p.skill)).toEqual(expect.arrayContaining(["emil-design-eng", "gemini-frontend-design", "socratic-tutor"]));
	});
});

describe("path helpers", () => {
	test("inSourcePath matches the directory or exact file only", () => {
		expect(inSourcePath("skills/animate/SKILL.md", "skills/animate")).toBe(true);
		expect(inSourcePath("skills/animate-extra/SKILL.md", "skills/animate")).toBe(false);
		expect(inSourcePath("skills/x/SKILL.md", "skills/x/SKILL.md")).toBe(true);
	});

	test("isLicenseFile covers root and in-path licence files only", () => {
		expect(isLicenseFile("LICENSE", "skills/a")).toBe(true);
		expect(isLicenseFile("LICENSE.md", "skills/a")).toBe(true);
		expect(isLicenseFile("skills/a/COPYING", "skills/a")).toBe(true);
		expect(isLicenseFile("skills/b/LICENSE", "skills/a")).toBe(false);
		expect(isLicenseFile("docs/licensing.md", "skills/a")).toBe(false);
	});

	test("isLicenseFile covers a licence beside a single-file pin", () => {
		const gemini = "skills/gemini-frontend-design/SKILL.md";
		for (const name of ["LICENSE", "license", "LICENSE.txt", "LICENSE-APACHE", "LICENSE_MIT", "Licence.md", "COPYING", "copying.lesser", "NOTICE", "notice.md"]) {
			expect(isLicenseFile(`skills/gemini-frontend-design/${name}`, gemini)).toBe(true);
		}
		expect(isLicenseFile(gemini, gemini)).toBe(false);
		expect(isLicenseFile("skills/gemini-frontend-design/README.md", gemini)).toBe(false);
		expect(isLicenseFile("skills/gemini-frontend-design/assets/LICENSE", gemini)).toBe(false);
		expect(isLicenseFile("skills/gemini-frontend-designer/LICENSE", gemini)).toBe(false);
		expect(isLicenseFile("skills/other/LICENSE", gemini)).toBe(false);
	});

	test("isLicenseFile covers a licence in every enclosing ancestor up to the root", () => {
		for (const sourcePath of ["skills/gemini-frontend-design/SKILL.md", "skills/gemini-frontend-design"]) {
			expect(isLicenseFile("skills/LICENSE", sourcePath)).toBe(true);
			expect(isLicenseFile("skills/NOTICE.txt", sourcePath)).toBe(true);
			expect(isLicenseFile("COPYING", sourcePath)).toBe(true);
			expect(isLicenseFile("LICENSE", sourcePath)).toBe(true);
			expect(isLicenseFile("skill/LICENSE", sourcePath)).toBe(false);
			expect(isLicenseFile("docs/LICENSE", sourcePath)).toBe(false);
		}
		expect(isLicenseFile("a/b/c/d/LICENSE", "a/b/c/d/e/f/SKILL.md")).toBe(true);
		expect(isLicenseFile("a/b/LICENSE", "a/b/c/d/e/f/SKILL.md")).toBe(true);
		expect(isLicenseFile("a/b/c/d/e/f/g/LICENSE", "a/b/c/d/e/f")).toBe(true);
		expect(isLicenseFile("a/x/LICENSE", "a/b/c/d/e/f/SKILL.md")).toBe(false);
	});

	test("isPermissive accepts MIT, Apache-2.0 and BSD-* only", () => {
		for (const ok of ["MIT", "Apache-2.0", "BSD-2-Clause", "BSD-3-Clause"]) expect(isPermissive(ok)).toBe(true);
		for (const bad of ["GPL-3.0", "AGPL-3.0", "NOASSERTION", "", null, undefined]) expect(isPermissive(bad)).toBe(false);
	});
});

describe("auditPins", () => {
	test("identical upstream is current and shares API calls across pins in one repo", async () => {
		const api = fakeApi({ "acme/skills": {} });
		const report = await auditPins([pin(), pin({ skill: "b", sourcePath: "skills/b" })], api, NOW);
		expect(report.schema).toBe(SCHEMA);
		expect(report.generatedAt).toBe(NOW.toISOString());
		expect(report.status).toBe("current");
		expect(report.counts.current).toBe(2);
		expect(report.skills[0].headSha).toBe(HEAD);
		expect(report.skills[0].commitsBehind).toBe(0);
		expect(api.calls.length).toBe(4);
	});

	test("commits upstream that miss the source path are a stale pin, not drift", async () => {
		const api = fakeApi({ "acme/skills": ahead(5, { ...BASE_TREE, "skills/other/SKILL.md": "o", "README.md": "readme2" }) });
		const [s] = (await auditPins([pin()], api, NOW)).skills;
		expect(s.status).toBe("stale-pin");
		expect(s.commitsBehind).toBe(5);
		expect(s.sourceChangedFiles).toEqual([]);
		expect(s.otherChangedFileCount).toBe(2);
	});

	test("changed files under the source path are drift with exact counts", async () => {
		const api = fakeApi({
			"acme/skills": ahead(3, { ...BASE_TREE, "skills/animate/SKILL.md": "a2", "skills/animate/NEW.md": "n", "skills/animated/x": "x" }),
		});
		const report = await auditPins([pin()], api, NOW);
		expect(report.status).toBe("drift");
		expect(report.skills[0].sourceChangedFiles).toEqual(["skills/animate/NEW.md", "skills/animate/SKILL.md"]);
		expect(report.skills[0].commitsBehind).toBe(3);
		expect(report.skills[0].otherChangedFileCount).toBe(1);
		expect(report.skills[0].compareUrl).toBe(`https://github.com/acme/skills/compare/${PIN}...${HEAD}`);
	});

	test("a file renamed out of the source path is drift", async () => {
		const { "skills/animate/SKILL.md": moved, ...rest } = BASE_TREE;
		const api = fakeApi({ "acme/skills": ahead(1, { ...rest, "archive/animate/SKILL.md": moved }) });
		const [s] = (await auditPins([pin()], api, NOW)).skills;
		expect(s.status).toBe("drift");
		expect(s.sourceChangedFiles).toEqual(["skills/animate/SKILL.md"]);
	});

	test("source changes are found exactly even when hundreds of other files changed", async () => {
		const head: Record<string, string> = { ...BASE_TREE, "skills/animate/SKILL.md": "a2" };
		for (let i = 0; i < 400; i++) head[`aaa/${i}.md`] = String(i);
		const [s] = (await auditPins([pin()], fakeApi({ "acme/skills": ahead(450, head) }), NOW)).skills;
		expect(s.status).toBe("drift");
		expect(s.sourceChangedFiles).toEqual(["skills/animate/SKILL.md"]);
		expect(s.otherChangedFileCount).toBe(400);
		expect(s.alerts).toEqual([]);
	});

	test("SPDX change between permissive licences is a hard licence-drift alert", async () => {
		const report = await auditPins([pin()], fakeApi({ "acme/skills": { license: "Apache-2.0" } }), NOW);
		expect(report.status).toBe("alert");
		expect(report.skills[0].alerts.map((a) => a.code)).toEqual(["license-drift"]);
	});

	test("non-permissive or missing upstream licence is a hard alert", async () => {
		for (const license of ["GPL-3.0", "NOASSERTION", null]) {
			const report = await auditPins([pin()], fakeApi({ "acme/skills": { license } }), NOW);
			expect(report.skills[0].status).toBe("alert");
			expect(report.skills[0].alerts[0].code).toBe("license-not-permissive");
		}
	});

	test("a touched LICENSE file alerts even when the SPDX id is unchanged", async () => {
		const api = fakeApi({ "acme/skills": ahead(1, { ...BASE_TREE, LICENSE: "lic2" }) });
		const [s] = (await auditPins([pin()], api, NOW)).skills;
		expect(s.status).toBe("alert");
		expect(s.alerts.map((a) => a.code)).toEqual(["license-file-changed"]);
	});

	test("a licence change beside a single-file pin or in an enclosing directory alerts", async () => {
		const single = pin({ skill: "gemini-frontend-design", sourcePath: "skills/animate/SKILL.md" });
		for (const [file, before, after] of [
			["skills/animate/LICENSE", undefined, "new"],
			["skills/animate/LICENSE", "old", "new"],
			["skills/animate/NOTICE.md", "old", undefined],
			["skills/LICENSE", undefined, "new"],
		] as const) {
			const pinned = { ...BASE_TREE, ...(before ? { [file]: before } : {}) };
			const head = { ...BASE_TREE, ...(after ? { [file]: after } : {}) };
			const api = fakeApi({ "acme/skills": ahead(1, head) });
			const realGet = api.get;
			api.get = async (path) => {
				if (path.includes(`/git/trees/${PIN}`)) {
					const tree = Object.entries(pinned).map(([p, sha]) => ({ path: p, sha, mode: "100644", type: "blob" }));
					return { status: 200, body: { tree, truncated: false } };
				}
				return realGet(path);
			};
			const [s] = (await auditPins([single], api, NOW)).skills;
			expect(s.status).toBe("alert");
			expect(s.alerts.map((a) => a.code)).toEqual(["license-file-changed"]);
			expect(s.alerts[0].message).toContain(file);
			expect(s.sourceChangedFiles).toEqual([]);
		}
		const sibling = fakeApi({ "acme/skills": ahead(1, { ...BASE_TREE, "skills/b/LICENSE": "new" }) });
		const [other] = (await auditPins([single], sibling, NOW)).skills;
		expect(other.alerts).toEqual([]);
	});

	test("rewritten or missing upstream history alerts", async () => {
		const diverged = await auditPins([pin()], fakeApi({ "acme/skills": ahead(2, BASE_TREE, { compare: { status: "diverged", ahead_by: 2 } }) }), NOW);
		expect(diverged.skills[0].alerts.map((a) => a.code)).toEqual(["pin-not-ancestor"]);
		const missing = await auditPins([pin()], fakeApi({ "acme/skills": { compare: 404 } }), NOW);
		expect(missing.skills[0].status).toBe("alert");
		expect(missing.skills[0].alerts.map((a) => a.code)).toEqual(["pin-missing"]);
	});

	test("a mode-only change under the source path is drift", async () => {
		const api = fakeApi({ "acme/skills": ahead(1, { ...BASE_TREE, "skills/animate/SKILL.md": "a1@100755" }) });
		const [s] = (await auditPins([pin()], api, NOW)).skills;
		expect(s.status).toBe("drift");
		expect(s.sourceChangedFiles).toEqual(["skills/animate/SKILL.md"]);
	});

	test("unparseable UPSTREAM.md files are reported as errors instead of aborting the audit", async () => {
		const report = await auditPins([pin()], fakeApi({ "acme/skills": {} }), NOW, [{ skill: "broken", error: "no pin" }]);
		expect(report.status).toBe("error");
		expect(report.skills.map((s) => [s.skill, s.status])).toEqual([
			["animate", "current"],
			["broken", "error"],
		]);
		expect(renderMarkdown(report)).toContain("- Error: no pin");
		expect(exitCodeFor(report, "alert")).toBe(1);
	});

	test("archived upstream alerts; a truncated upstream tree is an incomplete-audit alert", async () => {
		const archived = await auditPins([pin()], fakeApi({ "acme/skills": { archived: true } }), NOW);
		expect(archived.skills[0].alerts.map((a) => a.code)).toEqual(["upstream-archived"]);
		const truncated = await auditPins([pin()], fakeApi({ "acme/skills": ahead(400, BASE_TREE, { truncated: true }) }), NOW);
		expect(truncated.skills[0].status).toBe("alert");
		expect(exitCodeFor(truncated, "alert")).toBe(3);
		expect(truncated.skills[0].alerts.map((a) => a.code)).toEqual(["file-list-truncated"]);
	});

	test("an unreachable upstream repo is an error and exits 1 regardless of --fail-on", async () => {
		const report = await auditPins([pin({ owner: "gone" })], fakeApi({}), NOW);
		expect(report.status).toBe("error");
		expect(renderMarkdown(report)).toContain("Overall: **error**");
		expect(report.skills[0].status).toBe("error");
		expect(report.skills[0].error).toMatch(/HTTP 404/);
		expect(exitCodeFor(report, "never")).toBe(1);
	});
});

describe("output", () => {
	test("Markdown carries the dedup marker, a row per pin and a review section for drift", async () => {
		const api = fakeApi({
			"acme/skills": ahead(3, { ...BASE_TREE, "skills/animate/SKILL.md": "a2" }),
			"g/demolab": {},
		});
		const report = await auditPins([pin(), pin({ skill: "x", owner: "g", repo: "demolab", sourcePath: "skills/x/SKILL.md" })], api, NOW);
		const md = renderMarkdown(report);
		expect(md.startsWith(ISSUE_MARKER)).toBe(true);
		expect(md).toContain("| `animate` | vendored |");
		expect(md).toContain("| `x` | vendored |");
		expect(md).toContain("## Needs review");
		expect(md).toContain("- changed: `skills/animate/SKILL.md`");
		expect(md).toContain("Nothing here is merged automatically.");
	});

	test("clean Markdown has no review section and JSON round-trips", async () => {
		const report = await auditPins([pin()], fakeApi({ "acme/skills": {} }), NOW);
		expect(renderMarkdown(report)).not.toContain("Needs review");
		expect(JSON.parse(JSON.stringify(report))).toEqual(report);
	});

	test("exit codes: never=0, drift=2 on drift, alert=3 on alert", async () => {
		const drift = await auditPins([pin()], fakeApi({ "acme/skills": ahead(1, { ...BASE_TREE, "skills/animate/SKILL.md": "a2" }) }), NOW);
		expect(exitCodeFor(drift, "never")).toBe(0);
		expect(exitCodeFor(drift, "alert")).toBe(0);
		expect(exitCodeFor(drift, "drift")).toBe(2);
		const alert = await auditPins([pin()], fakeApi({ "acme/skills": { license: "GPL-3.0" } }), NOW);
		expect(exitCodeFor(alert, "alert")).toBe(3);
		expect(exitCodeFor(alert, "drift")).toBe(3);
		expect(exitCodeFor(alert, "never")).toBe(0);
	});

	test("parseArgs validates flags", () => {
		expect(parseArgs(["--json", "a.json", "--markdown", "b.md", "--fail-on", "alert"])).toEqual({ json: "a.json", markdown: "b.md", failOn: "alert" });
		expect(parseArgs([])).toEqual({ failOn: "never" });
		expect(() => parseArgs(["--json"])).toThrow(/file path/);
		expect(() => parseArgs(["--fail-on", "sometimes"])).toThrow(/never\|drift\|alert/);
		expect(() => parseArgs(["--bogus"])).toThrow(/Unexpected argument/);
	});
});
