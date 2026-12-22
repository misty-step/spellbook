import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { discoverIndex, loadConfig, run } from "./references.mjs";

const scriptPath = fileURLToPath(new URL("./references.mjs", import.meta.url));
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

function localSupercortex(t, root, relativeBase = "supercortex", items) {
  const dir = join(root, relativeBase, "taste/references");
  mkdirSync(join(dir, "assets"), { recursive: true });
  copyFileSync(file, join(dir, "assets/sample.png"));
  const sha = createHash("sha256").update(readFileSync(file)).digest("hex");
  const defaultItems = items ?? [
    {
      id: "cofounder-lab",
      title: "Cofounder Lab",
      url: "https://example.org/cofounder",
      summary: "Stark editorial lab minimalism with live wall-clock and Fig. 1 diagrams.",
      tags: ["editorial", "minimal"],
      palette: ["#ffffff", "#171717", "#c2410c"],
      fonts: ["PP Mondwest", "Space Grotesk"],
      status: "reference",
      assets: { image: "assets/sample.png" },
      sha256: sha,
    },
    {
      id: "slash-light-indigo",
      title: "slash-light-indigo (Retired)",
      url: "https://example.org/retired",
      note: "Historical brand kit superseded in taste review.",
      tags: ["brand-kit", "retired"],
      palette: ["#5b5bf0"],
      fonts: ["Hedvig Letters Serif"],
      status: "retired",
      assets: {},
    },
  ];
  const indexPath = join(dir, "index.json");
  writeFileSync(indexPath, JSON.stringify({ version: 1, items: defaultItems }, null, 2));
  return { dir, indexPath, sha };
}

test("auto-discovers supercortex from sibling and ~/chief, while ~/.config/spellbook/references.json overrides", t => {
  const root = mkdtempSync(join(tmpdir(), "references-discover-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const home = join(root, "home");
  const workspace = join(root, "workspace");
  const repoCwd = join(workspace, "spellbook");
  mkdirSync(home, { recursive: true });
  mkdirSync(repoCwd, { recursive: true });

  // Neither config nor supercortex exists yet.
  assert.equal(discoverIndex({ home, cwd: repoCwd, scriptDir: repoCwd }), null);
  assert.throws(() => loadConfig({ home, cwd: repoCwd, scriptDir: repoCwd }), /No reference library configured/);

  // Discovers ~/chief/supercortex/taste/references/index.json.
  const chief = localSupercortex(t, home, "chief/supercortex");
  assert.equal(loadConfig({ home, cwd: repoCwd, scriptDir: repoCwd }).indexPath, chief.indexPath);

  // Relative sibling ../supercortex takes precedence over ~/chief when both exist.
  const sibling = localSupercortex(t, workspace, "supercortex");
  assert.equal(loadConfig({ home, cwd: repoCwd, scriptDir: repoCwd }).indexPath, sibling.indexPath);

  // ~/.config/spellbook/references.json remains the primary override when present.
  const configDir = join(home, ".config/spellbook");
  mkdirSync(configDir, { recursive: true });
  const overrideConfig = {
    checkout: "/tmp/override",
    origin: "https://github.com/misty-step/supercortex.git",
    branch: "main",
    directory: "taste/references",
    allowSave: false,
  };
  writeFileSync(join(configDir, "references.json"), JSON.stringify(overrideConfig));
  assert.deepEqual(loadConfig({ home, cwd: repoCwd, scriptDir: repoCwd }), overrideConfig);
});

test("search indexes summary, palette and fonts, skips retired by default, and allows explicit opt-in", t => {
  const root = mkdtempSync(join(tmpdir(), "references-search-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const { indexPath } = localSupercortex(t, root);
  const config = { indexPath };

  // Matches summary, palette hex, and font family.
  for (const query of [["wall-clock"], ["#c2410c"], ["PP", "Mondwest"], ["Space", "Grotesk"]]) {
    const hits = run(config, ["find", ...query]);
    assert.equal(hits.length, 1, `expected 1 match for ${query.join(" ")}`);
    assert.equal(hits[0].id, "cofounder-lab");
    assert.equal(hits[0].summary, "Stark editorial lab minimalism with live wall-clock and Fig. 1 diagrams.");
    assert.deepEqual(hits[0].palette, ["#ffffff", "#171717", "#c2410c"]);
    assert.deepEqual(hits[0].fonts, ["PP Mondwest", "Space Grotesk"]);
    t.after(() => rmSync(dirname(hits[0].file), { recursive: true }));
    assert.deepEqual(readFileSync(hits[0].file), readFileSync(file));
  }

  // Excludes status === "retired" by default (even on empty query or direct term match).
  assert.deepEqual(run(config, ["find", "slash-light-indigo"]), []);
  assert.deepEqual(run(config, ["find", "#5b5bf0"]), []);
  assert.deepEqual(run(config, ["find", "Hedvig"]), []);
  const defaultAll = run(config, ["find"]);
  assert.deepEqual(defaultAll.map(h => h.id), ["cofounder-lab"]);
  t.after(() => rmSync(dirname(defaultAll[0].file), { recursive: true }));

  // Explicit CLI flag and option include retired items.
  const viaFlag = run(config, ["find", "--include-retired", "Hedvig"]);
  assert.deepEqual(viaFlag.map(h => h.id), ["slash-light-indigo"]);
  const viaOption = run(config, ["find", "#5b5bf0"], undefined, { includeRetired: true });
  assert.deepEqual(viaOption.map(h => h.id), ["slash-light-indigo"]);
});

test("auto-discovered local index preserves read-only safety, checksums, safe paths and symlink rejection", t => {
  const root = mkdtempSync(join(tmpdir(), "references-safety-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));

  // Read-only safety: save always fails closed.
  const good = localSupercortex(t, root, "good");
  assert.throws(() => run({ indexPath: good.indexPath, allowSave: true }, ["save"], [site]), /disabled/);

  // Checksum mismatch fails closed.
  const badSha = localSupercortex(t, root, "bad-sha", [
    {
      id: "corrupt",
      title: "Corrupt",
      url: "https://example.org/corrupt",
      note: "Bad digest.",
      tags: ["corrupt"],
      assets: { image: "assets/sample.png" },
      sha256: "0".repeat(64),
    },
  ]);
  assert.throws(() => run({ indexPath: badSha.indexPath }, ["find", "corrupt"]), /checksum mismatch/);

  // Unsafe path traversal fails closed.
  const badPath = localSupercortex(t, root, "bad-path", [
    {
      id: "escape",
      title: "Escape",
      url: "https://example.org/escape",
      note: "Traversal attempt.",
      tags: ["escape"],
      assets: { image: "assets/../../outside.png" },
    },
  ]);
  assert.throws(() => run({ indexPath: badPath.indexPath }, ["find", "escape"]), /Unsafe asset/);

  // Symlink inside assets directory fails closed.
  const linked = localSupercortex(t, root, "linked", [
    {
      id: "sym",
      title: "Symlinked",
      url: "https://example.org/sym",
      note: "Symlinked asset.",
      tags: ["sym"],
      assets: { image: "assets/link.png" },
    },
  ]);
  symlinkSync(file, join(linked.dir, "assets/link.png"));
  assert.throws(() => run({ indexPath: linked.indexPath }, ["find", "sym"]), /symlink/);
});

test("CLI runs end-to-end with auto-discovered supercortex when ~/.config/spellbook/references.json is absent", t => {
  const root = mkdtempSync(join(tmpdir(), "references-cli-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const home = join(root, "home");
  const cwd = join(root, "workspace/spellbook");
  mkdirSync(home, { recursive: true });
  mkdirSync(cwd, { recursive: true });
  localSupercortex(t, join(root, "workspace"), "supercortex");

  const env = { ...process.env, HOME: home };
  delete env.GIT_DIR;
  delete env.GIT_WORK_TREE;
  delete env.GIT_INDEX_FILE;

  const out = execFileSync(process.execPath, [scriptPath, "find", "Mondwest"], { cwd, env, encoding: "utf8" });
  const hits = JSON.parse(out);
  assert.equal(hits.length, 1);
  assert.equal(hits[0].id, "cofounder-lab");
  t.after(() => rmSync(dirname(hits[0].file), { recursive: true }));

  const retiredDefault = JSON.parse(execFileSync(process.execPath, [scriptPath, "find", "Hedvig"], { cwd, env, encoding: "utf8" }));
  assert.deepEqual(retiredDefault, []);

  const retiredIncluded = JSON.parse(execFileSync(process.execPath, [scriptPath, "find", "Hedvig", "--include-retired"], { cwd, env, encoding: "utf8" }));
  assert.deepEqual(retiredIncluded.map(h => h.id), ["slash-light-indigo"]);

  assert.throws(
    () => execFileSync(process.execPath, [scriptPath, "save"], { cwd, env, input: "[]", encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] }),
    err => /Library capture is disabled/.test(err.stderr),
  );
});

const observations = {
  composition: "A fixed horizon", material: "Frosted glass", movement: "The surface ripples",
  timing: "A 240 ms hold", application: "Accept a drop",
};

test("one passage per result, five searchable dimensions, one verified copy per shared recording", t => {
  const root = mkdtempSync(join(tmpdir(), "reference-reels-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const bytes = Buffer.from("private test asset");
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const media = { desktop: { path: "assets/cut.mp4", sha256 }, timing: { path: "assets/study.webm", sha256 } };
  const archive = { path: "assets/interactive.zip", sha256 };
  const motion = { firstFrame: 12, endFrameExclusive: 40, fps: 24, timingRow: 2, media, archive };
  const a = { id: "first", ...site, dimensions: observations, motion };
  const b = { ...a, id: "second", dimensions: { ...observations, material: "Metal" }, motion: { ...motion, firstFrame: 40, endFrameExclusive: 80 } };
  const { dir, indexPath } = localSupercortex(t, root, "supercortex", [
    { ...site, id: "still", note: "glass" }, a, b, { ...a, id: "past", status: "retired" },
    { ...site, id: "hosted", assets: { video: "https://example.org/film.mp4" } },
  ]);
  for (const { path } of [...Object.values(media), archive]) writeFileSync(join(dir, path), bytes);
  function find(...terms) {
    const hits = run({ indexPath }, ["find", "--motion", ...terms]);
    const path = hits[0]?.motion?.media.desktop.file;
    if (path) t.after(() => rmSync(dirname(path), { recursive: true }));
    return hits;
  }
  const [first, second, hosted] = find();
  assert.equal(hosted.video, "https://example.org/film.mp4");
  assert.equal(first.motion.media.desktop.file, second.motion.media.desktop.file);
  assert.equal(first.motion.endFrameExclusive, second.motion.firstFrame);
  assert.deepEqual(first.dimensions, observations);
  assert.equal(first.motion.archive.file, undefined);
  assert.deepEqual(readFileSync(first.motion.media.timing.file), bytes);
  assert.deepEqual(readFileSync(find("--with-study")[0].motion.archive.file), bytes);
  for (const [axis, value] of Object.entries(observations)) {
    assert.equal(find(axis + ":" + value.toUpperCase())[0].id, "first");
  }
  assert.deepEqual(find("timing:240ms", "material:glass").map(h => h.id), ["first"]);
  assert.deepEqual(find("ripples", "material:metal").map(h => h.id), ["second"]);
  assert.deepEqual(find("composition:glass"), []);
  assert.equal(find("--include-retired", "application:drop").length, 3);
  assert.throws(() => find("movement:"), /Supply a search term/);
  const change = item => writeFileSync(indexPath, JSON.stringify({ version: 1, items: [item] }));
  for (const path of ["assets/../cut.mp4", "assets/something.js", "/tmp/cut.mp4"]) {
    change({ ...a, motion: { media: { desktop: { path, sha256 } } } });
    assert.throws(() => find(), /Unsafe motion asset/);
  }
  change({ ...a, motion: { media: { desktop: { ...media.desktop, sha256: "0".repeat(64) } } } });
  assert.throws(() => find(), /checksum mismatch/);
});

test("owner-selected movies round-trip through Git with observations, without widening capture permissions", t => {
  const { config, shared } = library(t);
  const file = join(config.checkout, "clip.mp4");
  const bytes = Buffer.from("000000186674797069736f6d0000020069736f6d6d703431", "hex");
  writeFileSync(file, bytes);
  const clip = { ...picture, file, dimensions: observations };
  assert.throws(() => run(config, ["save"], [{ ...clip, dimensions: { other: "unknown" } }]), /dimensions/);
  const saved = run(config, ["save"], [clip, clip]);
  assert.deepEqual(saved.receipts.map(r => r.status), ["saved", "already present"]);
  const [item] = JSON.parse(shared("show", "main:library/index.json")).items;
  assert.match(item.original, /\.mp4$/);
  assert.deepEqual(item.assets, {});
  const [hit] = run(config, ["find", "--motion", "composition:horizon"]);
  t.after(() => rmSync(dirname(hit.file), { recursive: true }));
  assert.deepEqual(hit.dimensions, observations);
  assert.deepEqual(readFileSync(hit.file), bytes);
});
