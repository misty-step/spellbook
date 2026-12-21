#!/usr/bin/env node
// Read a pinned remote snapshot. Only a configured owner can opt into writing.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { dirname, extname, isAbsolute, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const digest = data => createHash("sha256").update(data).digest("hex");
const scratch = () => mkdtempSync(join(tmpdir(), "design-references-"));
const safePath = path => typeof path === "string" && path.split("/").every(p => /^[a-zA-Z0-9_][a-zA-Z0-9_.-]*$/.test(p));
const text = value => typeof value === "string" && value.trim() && !/[\x00-\x1f]/.test(value);
const escape = value => value.replace(/[\\<>[\]`*_]/g, "\\$&");
const isRegularFile = path => {
  try { return statSync(path).isFile(); }
  catch { return false; }
};

function git(cwd, ...args) {
  return execFileSync("git", args, { cwd, maxBuffer: 100 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
}

function link(value) {
  const url = new URL(value);
  const fragment = new URLSearchParams(url.hash.slice(1).replaceAll("?", "&"));
  const keys = [...url.searchParams.keys(), ...fragment.keys()];
  if (url.protocol !== "https:" || url.username || url.password ||
      keys.some(key => /token|auth|key|signature|secret|credential|password|session|(?:^|[-_])sig(?:n|ned)?$/i.test(key))) {
    throw Error("Use a clean public HTTPS reference URL");
  }
  return url.href;
}

function attachment(file) {
  if (!isAbsolute(file) || !lstatSync(file).isFile()) throw Error("Supply an absolute regular image file");
  const data = readFileSync(file);
  const type = execFileSync("file", ["-b", "-"], { input: data.subarray(0, 32768), encoding: "utf8" });
  const ext = type.startsWith("JPEG image") ? "jpg" : type.startsWith("PNG image") ? "png" :
    type.startsWith("GIF image") ? "gif" : type.startsWith("RIFF ") && /Web\/?P image/.test(type) ? "webp" : null;
  if (!ext) throw Error("Expected PNG, JPEG, GIF or WebP originals");
  const dimensions = type.match(/, (\d+) ?x ?(\d+)(?:,|\s|$)/);
  return { data, ext, sha256: digest(data), width: Number(dimensions?.[1]), height: Number(dimensions?.[2]) };
}

function collect(index, batch, base, directory) {
  if (!Array.isArray(batch) || !batch.length) throw Error("Expected a nonempty JSON array");
  const additions = [];
  const now = new Date().toISOString();
  const receipts = batch.map(({ title, tags, note, file, url, width, height }) => {
    if (!text(title) || !text(note) || !Array.isArray(tags) || !tags.length || !tags.every(text) || !!file === !!url)
      throw Error("Supply title, tags, note and exactly one of file or url");
    const image = file ? attachment(file) : null;
    const source = url && link(url);
    const prior = index.items.find(item => image ? item.sha256 === image.sha256 : new URL(item.url).href === source);
    if (prior) return { id: prior.id, status: "already present", url: prior.url, sha256: prior.sha256 };

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 45).replace(/^-|-$/g, "") || "reference";
    const id = slug + "-" + (image?.sha256 ?? digest(source)).slice(0, 16);
    if (index.items.some(item => item.id === id)) throw Error("Reference ID collision");
    const path = image && "assets/collected/originals/" + id + "." + image.ext;
    const entry = {
      id, title, url: source || base + "/" + path, note, tags, palette: [], fonts: [],
      status: "reference", provenance: "owner_anchor", source: directory + "/collected.md",
      assets: {}, addedAt: now, updatedAt: now,
    };
    if (image) {
      // The v1 display-asset gate excludes GIF and images at or below 2 KiB.
      if (image.ext === "gif" || image.data.length <= 2048) entry.original = path;
      else entry.assets.image = path;
      entry.sha256 = image.sha256;
      entry.bytes = image.data.length;
      entry.width = image.width || width || undefined;
      entry.height = image.height || height || undefined;
    }
    index.updatedAt = now;
    index.items.push(entry);
    additions.push({ entry, path, data: image?.data });
    return { id, status: "saved", url: entry.url, sha256: entry.sha256 };
  });
  return { additions, receipts };
}

function publish({ checkout, directory, branch }, revision, index, additions) {
  const temp = scratch();
  const tree = join(temp, "snapshot");
  git(checkout, "worktree", "add", "--quiet", "--detach", tree, revision);
  try {
    const dir = join(tree, directory);
    // Never follow a repository symlink while writing in the disposable checkout.
    for (const target of [directory, directory + "/index.json", directory + "/collected.md",
                          directory + "/assets/collected/originals"]) {
      let current = tree;
      for (const part of target.split("/")) {
        current = join(current, part);
        if (lstatSync(current, { throwIfNoEntry: false })?.isSymbolicLink()) throw Error("Unexpected library symlink");
      }
    }
    const files = ["index.json", "collected.md"];
    const gallery = join(dir, "collected.md");
    if (!existsSync(gallery)) writeFileSync(gallery, "# Collected references\n", { flag: "wx" });
    for (const { entry, path, data } of additions) {
      if (path) {
        mkdirSync(join(dir, "assets/collected/originals"), { recursive: true });
        writeFileSync(join(dir, path), data, { flag: "wx" });
        files.push(path);
      }
      appendFileSync(gallery, "\n- [" + escape(entry.title) + "](<" + (path || entry.url) + ">) — " + escape(entry.note) + "\n");
    }
    writeFileSync(join(dir, "index.json"), JSON.stringify(index, null, 2) + "\n");
    git(dir, "add", "--", ...files);
    git(dir, "commit", "-m", "docs: collect shared design references");
    git(dir, "push", "origin", "HEAD:refs/heads/" + branch);
  } finally {
    git(checkout, "worktree", "remove", "--force", tree);
    rmSync(temp, { recursive: true });
  }
}

function original(item) {
  const path = item.original || item.assets?.image || item.assets?.desktop || item.assets?.preview;
  if (path && (!safePath(path) || !path.startsWith("assets/") || !/\.(webp|jpe?g|png|gif)$/i.test(path))) {
    throw Error("Unsafe asset");
  }
  return path;
}

function readLocalAsset(rootDir, relPath) {
  if (!safePath(relPath)) throw Error("Unsafe asset");
  let current = rootDir;
  for (const part of relPath.split("/")) {
    current = join(current, part);
    if (lstatSync(current, { throwIfNoEntry: false })?.isSymbolicLink()) throw Error("Unexpected library symlink");
  }
  const real = realpathSync(current);
  if (!real.startsWith(rootDir + sep)) throw Error("Unsafe asset");
  return readFileSync(real);
}

export function discoverIndex({
  home = homedir(),
  cwd = process.cwd(),
  scriptDir = dirname(fileURLToPath(import.meta.url)),
} = {}) {
  const suffix = join("supercortex", "taste", "references", "index.json");
  const candidates = new Set([
    resolve(cwd, "..", suffix),
    resolve(cwd, suffix),
    resolve(cwd, "../..", suffix),
    resolve(scriptDir, "../../../..", suffix),
    join(home, "chief", suffix),
    join(home, suffix),
    join(home, "workspace", suffix),
    join(home, "code", suffix),
    join(home, "repos", suffix),
    join(home, "src", suffix),
  ]);
  for (const candidate of candidates) {
    if (isRegularFile(candidate)) return candidate;
  }
  return null;
}

export function loadConfig({
  home = homedir(),
  cwd = process.cwd(),
  scriptDir = dirname(fileURLToPath(import.meta.url)),
} = {}) {
  const path = join(home, ".config/spellbook/references.json");
  if (existsSync(path)) {
    const config = JSON.parse(readFileSync(path, "utf8"));
    if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\.git$/.test(config.origin)) throw Error("Check library origin");
    return config;
  }
  const indexPath = discoverIndex({ home, cwd, scriptDir });
  if (indexPath) return { indexPath };
  throw Error("No reference library configured");
}

function search(items, args, read, options = {}) {
  const includeRetired = Boolean(options.includeRetired) || args.includes("--include-retired");
  const terms = args.filter(arg => arg !== "--include-retired");
  const words = terms.join(" ").toLowerCase().split(/\s+/).filter(Boolean);
  const eligible = includeRetired ? items : items.filter(item => item.status !== "retired");
  const matches = eligible.map(item => {
    const tags = Array.isArray(item.tags) ? item.tags.map(tag => String(tag).toLowerCase()) : [];
    const palette = Array.isArray(item.palette) ? item.palette.map(color => String(color).toLowerCase()) : [];
    const fonts = Array.isArray(item.fonts) ? item.fonts.map(font => String(font).toLowerCase()) : [];
    const fields = [item.id, item.title, item.summary, item.note, ...tags, ...palette, ...fonts]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    const score = words.reduce((n, word) => n + (tags.includes(word) ? 3 : Number(fields.includes(word))), 0);
    return { item, score };
  }).filter(hit => !words.length || hit.score).sort((a, b) => b.score - a.score).slice(0, 5);
  let temp;
  return matches.map(({ item }, i) => {
    const { id, title, summary, note, tags, palette, fonts, status, assets, url, sha256 } = item;
    const result = { id, title, note, tags, url };
    if (summary) result.summary = summary;
    if (palette?.length) result.palette = palette;
    if (fonts?.length) result.fonts = fonts;
    if (status) result.status = status;
    const path = original(item);
    if (path) {
      const bytes = read(path);
      if (sha256 && digest(bytes) !== sha256) throw Error("Original checksum mismatch");
      temp ??= scratch();
      result.file = join(temp, i + extname(path));
      writeFileSync(result.file, bytes, { flag: "wx", mode: 0o600 });
    } else if (assets?.gallery || assets?.images) result.hosted = assets.gallery || assets.images;
    return result;
  });
}

export function run(config, [action, ...args], batch, options = {}) {
  if (action !== "save" && action !== "find") throw Error("Expected find <terms> or save");
  if (config && typeof config.indexPath === "string") {
    if (action === "save") throw Error("Library capture is disabled");
    if (!isAbsolute(config.indexPath) || !isRegularFile(config.indexPath)) throw Error("Invalid library configuration");
    const index = JSON.parse(readFileSync(config.indexPath, "utf8"));
    if (index.version !== 1 || !Array.isArray(index.items)) throw Error("Expected a version 1 reference index");
    const rootDir = realpathSync(dirname(config.indexPath));
    const read = path => readLocalAsset(rootDir, path);
    return search(index.items, args, read, options);
  }
  if (process.env.GIT_DIR || process.env.GIT_WORK_TREE || process.env.GIT_INDEX_FILE) {
    throw Error("Run outside an inherited Git operation");
  }
  const { checkout, origin, branch, directory, allowSave } = config;
  if (!isAbsolute(checkout) || !safePath(directory) || !safePath(branch)) throw Error("Invalid library configuration");
  if (action === "save" && allowSave !== true) throw Error("Library capture is disabled");
  const repo = (...args) => git(checkout, ...args).toString().trim();
  for (const flags of [[], ["--push"]]) {
    if (repo("remote", "get-url", ...flags, "--all", "origin") !== origin) throw Error("Library origin mismatch");
  }
  const ref = "refs/remotes/origin/" + branch;
  let revision;
  const read = path => git(checkout, "show", revision + ":" + directory + "/" + path);
  function refresh() {
    repo("fetch", "--quiet", "--no-tags", "origin", "refs/heads/" + branch + ":" + ref);
    revision = repo("rev-parse", "--verify", ref);
    const index = JSON.parse(read("index.json"));
    if (index.version !== 1 || !Array.isArray(index.items)) throw Error("Expected a version 1 reference index");
    return index;
  }
  let index = refresh();
  if (action === "find") return search(index.items, args, read, options);
  const base = origin.replace(/\.git$/, "") + "/blob/" + branch + "/" + directory;
  const { additions, receipts } = collect(index, batch, base, directory);
  if (additions.length) {
    publish(config, revision, index, additions);
    index = refresh();
  }
  for (const { id, url, sha256 } of receipts) {
    const item = index.items.find(item => item.id === id);
    if (!item || item.url !== url || (sha256 && (item.sha256 !== sha256 || digest(read(original(item))) !== sha256)))
      throw Error("Cannot verify reference " + id);
  }
  return { revision, library: base + "/index.json", receipts };
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const config = loadConfig();
    const args = process.argv.slice(2);
    const batch = args[0] === "save" && !config.indexPath && config.allowSave === true ? JSON.parse(readFileSync(0)) : undefined;
    console.log(JSON.stringify(run(config, args, batch), null, 2));
  } catch (error) {
    console.error(error.status != null ? "Library operation failed. Check Git, hooks and concurrent pushes." : error.message);
    process.exitCode = 1;
  }
}
