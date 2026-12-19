import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { run } from "./references.mjs";

const file = fileURLToPath(new URL("../../../site/src/assets/og-spellbook.png", import.meta.url));
const picture = { title: "Ink [study]", tags: ["ink", "cover"], note: "One sharp edge.", file };
const site = { title: "Example", tags: ["editorial"], note: "A narrow measure.", url: "https://example.org" };

function library(t) {
  const root = mkdtempSync(join(tmpdir(), "library-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
  const origin = pathToFileURL(join(root, "origin.git")).href;
  git("init", "-q", "--bare", "-b", "main", "origin.git");
  const checkout = join(root, "owner");
  git("init", "-q", "-b", "main", checkout);
  const local = (...args) => git("-C", checkout, ...args);
  local("remote", "add", "origin", origin);
  local("config", "user.name", "Test");
  local("config", "user.email", "test@example.org");
  local("config", "commit.gpgsign", "false");
  local("config", "core.hooksPath", "/dev/null");
  mkdirSync(join(checkout, "library"));
  const path = join(checkout, "library/index.json");
  writeFileSync(path, '{"version":1,"items":[]}');
  local("add", ".");
  local("commit", "-qm", "Start library");
  local("push", "-q", "origin", "main");
  writeFileSync(path, "unrelated local edits");
  const config = { checkout, origin, branch: "main", directory: "library", allowSave: true };
  return { config, local, path, shared: (...args) => git("-C", "origin.git", ...args) };
}

test("one share saves original bytes and links, searchable from a stale, dirty checkout", t => {
  const { config, path, shared } = library(t);
  const batch = [picture, site, picture, { ...site, url: site.url + "/" }];
  const { receipts, revision, library: indexLink } = run(config, ["save"], batch);
  assert.equal(indexLink, config.origin.slice(0, -4) + "/blob/main/library/index.json");
  assert.deepEqual(receipts.map(r => r.status), ["saved", "saved", "already present", "already present"]);
  assert.equal(shared("rev-parse", "main"), revision);
  const index = JSON.parse(shared("show", "main:library/index.json"));
  assert.equal(index.items.length, 2);
  assert.equal(index.items[0].width, 1200);
  assert.equal(index.items[0].height, 630);
  assert.equal(index.items[0].status, "reference");
  assert.equal(index.items[0].provenance, "owner_anchor");
  assert.match(shared("show", "main:library/collected.md"), /Ink \\\[study\\\]/);
  const [hit] = run(config, ["find", "INK", "edge"]);
  t.after(() => rmSync(dirname(hit.file), { recursive: true }));
  assert.equal(hit.id, receipts[0].id);
  assert.deepEqual(readFileSync(hit.file), readFileSync(file));
  assert.equal(run(config, ["find", "editorial"])[0].url, site.url + "/");
  assert.deepEqual(run(config, ["find", "irrelevant"]), []);
  assert.equal(run(config, ["save"], batch).revision, revision);
  assert.equal(readFileSync(path, "utf8"), "unrelated local edits");
});

test("tiny originals remain searchable outside the display-asset list", t => {
  const { config, shared } = library(t);
  const tiny = join(config.checkout, "tiny.gif");
  writeFileSync(tiny, Buffer.from("R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==", "base64"));
  run(config, ["save"], [{ ...picture, file: tiny }]);
  const [entry] = JSON.parse(shared("show", "main:library/index.json")).items;
  assert.deepEqual(entry.assets, {});
  assert.match(entry.original, /\.gif$/);
  const [hit] = run(config, ["find", "ink"]);
  t.after(() => rmSync(dirname(hit.file), { recursive: true }));
  assert.deepEqual(readFileSync(hit.file), readFileSync(tiny));
});

test("no partial saves, implicit grants or alternate push destinations", t => {
  const { config, shared, local, path } = library(t);
  const before = shared("rev-parse", "main");
  assert.throws(() => run({ ...config, allowSave: false }, ["save"], [site]), /disabled/);
  assert.throws(() => run(config, ["save"], [site, { ...picture, file: path }]), /originals/);
  for (const suffix of ["?token=private", "?sig=sample", "#access_token=sample", "#/view?%73ig=sample"]) {
    assert.throws(() => run(config, ["save"], [{ ...site, url: site.url + suffix }]), /clean/);
  }
  assert.throws(() => run({ ...config, directory: "../other" }, ["save"], [site]), /configuration/);
  local("remote", "set-url", "--push", "origin", config.origin + ".other");
  assert.throws(() => run(config, ["save"], [site]), /origin mismatch/);
  assert.equal(shared("rev-parse", "main"), before);
});

test("a gallery symlink cannot redirect writes and a rejected batch leaves no worktree", t => {
  const { config, local, path } = library(t);
  symlinkSync(path, join(config.checkout, "library/collected.md"));
  local("add", "library/collected.md");
  local("commit", "-qm", "Unexpected link");
  local("push", "-q", "origin", "main");
  assert.throws(() => run(config, ["save"], [site]), /symlink/);
  assert.equal(readFileSync(path, "utf8"), "unrelated local edits");
  assert.equal(local("worktree", "list").split("\n").length, 1);
});
