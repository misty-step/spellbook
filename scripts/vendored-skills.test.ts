import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Upstream skills carry a source pin, hashes for the shipped files, and the upstream licence
// (LICENSE, or LICENSE.md where upstream names it so; the latter is hash-pinned like any shipped file).
const repoRoot = resolve(import.meta.dir, "..");
const PIN = /^- Pinned commit: `([0-9a-f]{40})`$/m;
const ROW = /^\| `([^`]+)` \| `([0-9a-f]{64})` \|$/gm;

const vendored = readdirSync(join(repoRoot, "skills"))
	.filter((name) => existsSync(join(repoRoot, "skills", name, "UPSTREAM.md")))
	.sort();

test("upstream interaction skills record the pinned source commit", () => {
	expect(vendored).toEqual(expect.arrayContaining(["animate", "emil-design-eng", "prototype", "review-animations"]));
	for (const name of ["animate", "emil-design-eng", "prototype", "review-animations"]) {
		const upstream = readFileSync(join(repoRoot, "skills", name, "UPSTREAM.md"), "utf8");
		expect(PIN.exec(upstream)?.[1]).toBe("f2a50de0df80919bea4a498af1c7d2b38bce5ebf");
	}
});

test("socratic-tutor is pinned to its Jane Street commit with the upstream licence hashed", () => {
	const upstream = readFileSync(join(repoRoot, "skills", "socratic-tutor", "UPSTREAM.md"), "utf8");
	expect(PIN.exec(upstream)?.[1]).toBe("45a7e47ad18b692e0df94df5619bc38b482f3d51");
	expect([...upstream.matchAll(ROW)].map(([, file]) => file)).toEqual(["LICENSE.md", "SKILL.md"]);
	expect(readFileSync(join(repoRoot, "skills", "socratic-tutor", "LICENSE.md"), "utf8")).toContain(
		"Copyright (c) 2026 Jane Street Group, LLC <opensource-contacts@janestreet.com>",
	);
});

for (const name of vendored) {
	test(`skills/${name} matches its UPSTREAM.md hashes and ships the upstream licence`, () => {
		const dir = join(repoRoot, "skills", name);
		const upstream = readFileSync(join(dir, "UPSTREAM.md"), "utf8");
		expect(PIN.test(upstream)).toBe(true);
		const licences = ["LICENSE", "LICENSE.md"].filter((file) => existsSync(join(dir, file)));
		expect(licences).toHaveLength(1);
		expect(readFileSync(join(dir, licences[0]), "utf8")).toMatch(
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
