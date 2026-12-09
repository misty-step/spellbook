import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Upstream skills carry a source pin, hashes for the shipped files, and the upstream LICENSE.
const repoRoot = resolve(import.meta.dir, "..");
const PIN = /^- Pinned commit: `([0-9a-f]{40})`$/m;
const ROW = /^\| `([^`]+)` \| `([0-9a-f]{64})` \|$/gm;

const vendored = readdirSync(join(repoRoot, "skills"))
	.filter((name) => existsSync(join(repoRoot, "skills", name, "UPSTREAM.md")))
	.sort();

const EMIL_SKILLS = [
	"animate",
	"animation-performance",
	"emil-design-eng",
	"find-animation-opportunities",
	"improve-animations",
	"interrupt-ui",
	"prototype",
	"remove-animations",
	"review-animations",
];

test("upstream interaction skills record the pinned source commit", () => {
	expect(vendored).toEqual(expect.arrayContaining(EMIL_SKILLS));
	for (const name of EMIL_SKILLS) {
		const upstream = readFileSync(join(repoRoot, "skills", name, "UPSTREAM.md"), "utf8");
		expect(PIN.exec(upstream)?.[1]).toBe("fba220cc17cf5699e925e6b7eac006c36eed0d00");
	}
});

for (const name of vendored) {
	test(`skills/${name} matches its UPSTREAM.md hashes and ships the upstream licence`, () => {
		const dir = join(repoRoot, "skills", name);
		const upstream = readFileSync(join(dir, "UPSTREAM.md"), "utf8");
		expect(PIN.test(upstream)).toBe(true);
		expect(readFileSync(join(dir, "LICENSE"), "utf8")).toMatch(
			/^(?:(?:The )?MIT License\n\nCopyright \(c\) | *Apache License\n +Version 2\.0, January 2004\n)/,
		);

		const pinned = new Map([...upstream.matchAll(ROW)].map(([, file, sha]) => [file, sha]));
		expect(pinned.has("SKILL.md")).toBe(true);
		const shipped = readdirSync(dir).filter((file) => file !== "LICENSE" && file !== "UPSTREAM.md").sort();
		expect(shipped).toEqual([...pinned.keys()].sort());
		for (const [file, sha] of pinned) {
			const actual = createHash("sha256").update(readFileSync(join(dir, file))).digest("hex");
			expect({ file, sha256: actual }).toEqual({ file, sha256: sha });
		}
	});
}
