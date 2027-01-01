import { expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const read = (file: string) => readFileSync(join(root, file), "utf8");
const files = (dir: string, suffix: string) =>
	readdirSync(join(root, dir)).filter(name => name.endsWith(suffix)).map(name => `${dir}/${name}`);

test("Spellbook inherits the studio packs and declares one fenced action per automation", () => {
	for (const legacy of ["context.md", "DESIGN.md", "people.md", "automations.toml"]) {
		expect(existsSync(join(root, legacy)), legacy).toBe(false);
	}
	expect(read("intent/design/README.md").trim()).toBeTruthy();
	const packs = "automations/packs.toml";
	expect(Bun.TOML.parse(read(packs)).packs).toEqual(["foundations", "craft"]);
	const orders = files("automations", ".toml").filter(path => path !== packs);
	expect(orders.length).toBeGreaterThan(0);
	for (const path of [...orders, ...files("automations/blueprints", ".toml")]) {
		const order = Bun.TOML.parse(read(path));
		for (const field of ["trigger", "action", "fence", "proof"]) {
			expect(order[field], `${path} ${field}`).toMatch(/\S/);
		}
	}
});

test("scheduled visitors cover every promise and only reference existing IDs", () => {
	const promises = new Set<string>();
	for (const path of files("intent", ".md")) {
		const slug = path.slice("intent/".length, -3);
		const body = read(path);
		expect(body, path).toMatch(/^# \S.+\n\s*\S/m);
		// In Spellbook a top-level dash starts a promise. Prose alone is one promise.
		const count = body.match(/^- \S/gm)?.length ?? 1;
		for (let n = 1; n <= count; n++) promises.add(`${slug}/${n}`);
	}
	expect(promises.has("skill-catalog/1")).toBe(true);
	const covered = new Set<string>();
	for (const path of files("automations/simulacra", ".md")) {
		const parts = /^\+\+\+\n([\s\S]+?)\n\+\+\+\n(# [^\n]+\n\s*\S[\s\S]*?)\n## Observer\n\s*\S/.exec(read(path));
		if (!parts) throw new Error(`${path}: expected TOML, visitor story and separate observer notes`);
		const { schedule, verifies } = Bun.TOML.parse(parts[1]);
		expect(["daily", "every-2d", "weekly"], path).toContain(schedule);
		if (!Array.isArray(verifies) || !verifies.length) throw new Error(`${path}: missing verifies IDs`);
		for (const id of verifies) {
			expect(promises.has(id), `${path}: unknown promise ${id}`).toBe(true);
			covered.add(id);
		}
	}
	expect([...promises].filter(id => !covered.has(id))).toEqual([]);
});
