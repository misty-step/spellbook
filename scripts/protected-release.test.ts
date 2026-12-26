import { afterEach, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const roots: string[] = [];
const landmark = process.env.LANDMARK_BIN || Bun.which("landmark") || undefined;


afterEach(() => {
	for (const path of roots.splice(0)) rmSync(path, { recursive: true, force: true });
});

function fixture() {
	const scratch = process.env.TMPDIR ?? join(homedir(), ".cache/tmp");
	mkdirSync(scratch, { recursive: true });
	const repo = mkdtempSync(join(scratch, "protected-release-"));
	roots.push(repo);
	const git = (...args: string[]) => {
		const result = Bun.spawnSync(["git", ...args], { cwd: repo, stdout: "pipe", stderr: "pipe" });
		if (result.exitCode !== 0) throw new Error(result.stderr.toString());
	};
	const commit = (message: string) => {
		git("add", ".");
		git("-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit", "--quiet", "--allow-empty", "-m", message);
	};
	const prepare = () => Bun.spawnSync([
		landmark!, "prepare-protected-release", "--repo-root", repo, "--repository", "owner/repo",
	], { stdout: "pipe", stderr: "pipe" });
	const changelog = join(repo, "CHANGELOG.md");
	const baseline = "# [0.1.0](https://github.com/owner/repo/releases/tag/v0.1.0) (2026-09-25)\n";
	git("init", "--quiet", "-b", "master");
	writeFileSync(changelog, baseline);
	commit("chore: baseline");
	git("tag", "v0.1.0");
	commit("fix: repair an observable defect");
	return { git, commit, prepare, changelog, baseline };
}

// Optional replays against the installed Landmark binary.
test.skipIf(!landmark)("US-015 a docs-only base advance invalidates a candidate before landing; regeneration recovers", () => {
	const { git, commit, prepare, changelog, baseline } = fixture();
	expect(prepare().exitCode).toBe(0);
	const candidate = readFileSync(changelog, "utf8");
	commit("chore(release): 0.1.1");
	expect(prepare().exitCode).toBe(0);

	// Equivalent candidate commit set to a release PR merging after a docs PR.
	commit("docs: clarify the operational census");
	const stale = prepare();
	expect(stale.exitCode).toBe(1);
	expect(readFileSync(changelog, "utf8")).toBe(candidate);

	// Withdraw only the unpublished candidate, then let its owner regenerate.
	writeFileSync(changelog, baseline);
	expect(prepare().exitCode).toBe(0);
	const refreshed = readFileSync(changelog, "utf8");
	expect(refreshed).not.toBe(candidate);
	expect(refreshed.replace(/source=[a-f0-9]+/, "source=DIGEST"))
		.toBe(candidate.replace(/source=[a-f0-9]+/, "source=DIGEST"));
	commit("chore(release): 0.1.1");
	expect(prepare().exitCode).toBe(0);
	git("tag", "v0.1.1");
	commit("fix: the next independently releasable change");
	const next = prepare();
	expect(next.exitCode).toBe(0);
	expect(JSON.parse(next.stdout.toString()).release_tag).toBe("v0.1.2");
});

// v0.2.4: CI failed on the landed release commit, so publish never tagged it.
test.skipIf(!landmark)("US-015 a landed candidate left untagged is stranded by the next change; withdrawing it recovers", () => {
	const { commit, prepare, changelog, baseline } = fixture();
	expect(prepare().exitCode).toBe(0);
	commit("chore(release): 0.1.1");
	commit("fix: land after the untagged release");
	const stranded = prepare();
	expect(stranded.exitCode).toBe(1);
	expect(stranded.stderr.toString()).toContain("protected release changelog differs from classified candidate commits");

	writeFileSync(changelog, baseline);
	commit("fix(release): withdraw the unpublished 0.1.1 changelog entry");
	const regenerated = prepare();
	expect(regenerated.exitCode).toBe(0);
	expect(JSON.parse(regenerated.stdout.toString()).release_tag).toBe("v0.1.1");
	expect(readFileSync(changelog, "utf8")).toContain("land after the untagged release");
});

// v0.7.9: an out-of-band tag landed without a CHANGELOG.md entry above Landmark's marked v0.7.8 section.
test.skipIf(!landmark)("US-015 an out-of-band tag ahead of a marked changelog entry blocks prepare; recording the unmarked entry recovers", () => {
	const { git, commit, prepare, changelog } = fixture();
	expect(prepare().exitCode).toBe(0);
	commit("chore(release): 0.1.1");
	git("tag", "v0.1.1");

	// Out-of-band tag v0.1.2 lands without updating CHANGELOG.md.
	commit("update skill copy outside landmark");
	git("tag", "v0.1.2");
	commit("follow-up non-conventional change");

	const blocked = prepare();
	expect(blocked.exitCode).toBe(1);
	expect(blocked.stderr.toString()).toContain("protected release changelog differs from classified candidate commits");

	// Record the already-tagged v0.1.2 as an unmarked section above the marked v0.1.1 entry.
	const unmarked = "# [0.1.2](https://github.com/owner/repo/compare/v0.1.1...v0.1.2) (2026-09-26)\n\n### Features\n\n* update skill copy outside landmark\n";
	writeFileSync(changelog, unmarked + readFileSync(changelog, "utf8"));
	commit("chore(release): record tagged v0.1.2 in changelog");

	// No conventional bump since v0.1.2: prepare succeeds cleanly with released=false.
	const quiet = prepare();
	expect(quiet.exitCode).toBe(0);
	expect(JSON.parse(quiet.stdout.toString()).released).toBe(false);

	// Next conventional commit prepares v0.1.3 cleanly.
	commit("fix(release): next releasable change");
	const next = prepare();
	expect(next.exitCode).toBe(0);
	expect(JSON.parse(next.stdout.toString()).release_tag).toBe("v0.1.3");
});
