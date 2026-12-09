import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

// Upstream skills carry a source pin, hashes for the shipped files, and the upstream LICENSE.
const repoRoot = resolve(import.meta.dir, "..");
const PIN = /^- Pinned commit: `([0-9a-f]{40})`$/m;
const ROW = /^\| `([^`]+)` \| `([0-9a-f]{64})` \|$/gm;
// Licences a vendored skill may ship, matched on the opening of the upstream licence text.
// MIT and Apache-2.0 are permissive. The Remotion License is source-available, not open source:
// a skill that ships it states the redistribution terms in its UPSTREAM.md.
const LICENCE =
	/^(?:(?:The )?MIT License\n\nCopyright \(c\) | *Apache License\n +Version 2\.0, January 2004\n|# Remotion License\n)/;

/** Every file under a skill directory, as sorted POSIX paths relative to it. */
function shippedFiles(dir: string) {
	return readdirSync(dir, { recursive: true, withFileTypes: true })
		.filter((entry) => !entry.isDirectory())
		.map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join("/"))
		.sort();
}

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

for (const name of vendored) {
	test(`skills/${name} matches its UPSTREAM.md hashes and ships the upstream licence`, () => {
		const dir = join(repoRoot, "skills", name);
		const upstream = readFileSync(join(dir, "UPSTREAM.md"), "utf8");
		expect(PIN.test(upstream)).toBe(true);
		expect(readFileSync(join(dir, "LICENSE"), "utf8")).toMatch(LICENCE);

		const pinned = new Map([...upstream.matchAll(ROW)].map(([, file, sha]) => [file, sha]));
		expect(pinned.has("SKILL.md")).toBe(true);
		const shipped = shippedFiles(dir).filter((file) => file !== "LICENSE" && file !== "UPSTREAM.md");
		expect(shipped).toEqual([...pinned.keys()].sort());
		for (const [file, sha] of pinned) {
			const actual = createHash("sha256").update(readFileSync(join(dir, file))).digest("hex");
			expect({ file, sha256: actual }).toEqual({ file, sha256: sha });
		}
	});
}
