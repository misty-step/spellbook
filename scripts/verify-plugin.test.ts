import { afterEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { lintPlugin } from "./verify-plugin";

const repoRoot = resolve(import.meta.dir, "..");
const tempDirs: string[] = [];

afterEach(() => {
	for (const dir of tempDirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function makeFixture() {
	const scratch = process.env.TMPDIR ?? join(homedir(), ".cache/tmp");
	mkdirSync(scratch, { recursive: true });
	const root = mkdtempSync(join(scratch, "spellbook-plugin-test-"));
	tempDirs.push(root);
	const put = (rel: string, content: string) => {
		const dest = join(root, rel);
		mkdirSync(dirname(dest), { recursive: true });
		writeFileSync(dest, content);
	};
	put("rules/core.md", "---\ntrigger: always_on\nalwaysApply: true\n---\n# Core\n\n- Keep it lean.\n");
	put("skills/misty/SKILL.md", "---\nname: misty\ndescription: \"Core loop.\"\n---\n# Misty\n\nVerify on the real artifact.\n");
	put(
		".claude-plugin/plugin.json",
		JSON.stringify({
			name: "mistystack",
			skills: "./skills",
			hooks: { SessionStart: [{ hooks: [{ type: "command", command: 'cat "${CLAUDE_PLUGIN_ROOT}/rules/core.md"' }] }] },
		}),
	);
	put(
		".claude-plugin/marketplace.json",
		JSON.stringify({
			name: "mistystack",
			owner: { name: "Misty Step" },
			plugins: [{ name: "mistystack", source: "./" }],
		}),
	);
	put(".agents/skills.json", JSON.stringify({ entries: [{ path: "skills" }] }));
	put(".agents/rules.json", JSON.stringify({ entries: [{ path: "rules" }] }));
	put("package.json", JSON.stringify({ name: "mistystack", version: "0.5.7", pi: { skills: ["./skills"] } }));
	return { root, put };
}

test("current lean repository passes strict plugin lint with 35 skills", () => {
	const report = lintPlugin(repoRoot, true);
	expect(report.errors).toEqual([]);
	expect(report.warnings).toEqual([]);
	expect(report.skillCount).toBe(35);
});

test("rejects personal names, external companion packs, oversized core, and broken links", () => {
	const { root, put } = makeFixture();
	put("skills/misty/SKILL.md", "---\nname: misty\ndescription: \"Core.\"\n---\nAsk Ousterhout and read [missing](nope.md).\n");
	put(
		".claude-plugin/marketplace.json",
		JSON.stringify({
			name: "mistystack",
			owner: { name: "Misty Step" },
			plugins: [
				{ name: "mistystack", source: "./" },
				{ name: "pstack", source: { source: "github", repo: "cursor/plugins", sha: "a".repeat(40) } },
			],
		}),
	);
	const report = lintPlugin(root, true);
	expect(report.errors.some((e) => e.includes("personal names"))).toBe(true);
	expect(report.errors.some((e) => e.includes("missing reference"))).toBe(true);
	expect(report.errors.some((e) => e.includes("only the local mistystack plugin"))).toBe(true);
});

test("an email autolink in a vendored licence is not a relative link, while a missing file with @ in its name still is", () => {
	const { root, put } = makeFixture();
	put("skills/misty/LICENSE.md", "The MIT License\n\nCopyright (c) 2026 Example, LLC <opensource@example.com>\n\nSee [mark](logo@2x.png).\n");
	expect(lintPlugin(root, true).errors).toEqual(["skills/misty/LICENSE.md: missing reference skills/misty/logo@2x.png"]);
});

test("rejects the show-don't-tell credit holder's name inside a portable skill", () => {
	const { root, put } = makeFixture();
	put("skills/misty/SKILL.md", "---\nname: misty\ndescription: \"Core.\"\n---\nPresent the way Putri Karunia does.\n");
	const report = lintPlugin(root, true);
	expect(report.errors).toContain("skills/misty/SKILL.md: portable skills and rules must not contain personal names");
});

test("rejects lineage names in portable rules and renaming the stable Claude install identifier", () => {
	const { root, put } = makeFixture();
	put("rules/core.md", "---\ntrigger: always_on\nalwaysApply: true\n---\n# Core\n\n- Decompose like Parnas (1972).\n");
	put(".claude-plugin/marketplace.json", JSON.stringify({ name: "spellbook", owner: { name: "Misty Step" }, plugins: [{ name: "spellbook", source: "./" }] }));
	const report = lintPlugin(root, true);
	expect(report.errors).toContain("rules/core.md: portable skills and rules must not contain personal names");
	expect(report.errors.some((e) => e.includes("marketplace.json: name must stay mistystack"))).toBe(true);
	expect(report.errors.some((e) => e.includes("only the local mistystack plugin"))).toBe(true);
});
