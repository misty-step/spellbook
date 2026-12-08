# spellbook

Portable craft and philosophy for coding agents. Formerly `mistystack`.

Models keep getting better; procedures rot. Spellbook keeps only what compounds as capability grows: **present-tense intent**, a few **standing invariants**, short skills that state **what and why**, and **deterministic scripts** for anything a machine can check. Everything else is left to the model.

Read it at <https://spellbook.mistystep.io> (agents: [`/llms.txt`](https://spellbook.mistystep.io/llms.txt)) · the reasoning lives in [`docs/philosophy.md`](docs/philosophy.md).

## The idea

- **Intent outlives code.** Spellbook uses Mirari v2. [Intent](intent/overview.md) records observable outcomes and boundaries, and [DESIGN.md](DESIGN.md) records visual intent. Change intent first, reconcile the implementation against it, and use Proof from the running artifact to show that it delivers those outcomes.
- **Say only what is unique.** Universal and surface-class baselines (Web App, Native/Desktop, CLI/Service, Evidence/Artifact) live in Spellbook, so a repository's Folio states only what makes that product itself.
- **Proof beats assertion.** Done means verified on the real running artifact, checked by a verifier from a different model family on two axes — real-path proof and simplicity — never mocks, summaries, or green CI alone.
- **Scripts beat prose.** When a check repeats, it becomes code, not another paragraph.

## What ships

- [`CONSTITUTION.md`](CONSTITUTION.md) — five human-amended articles governing agents and repositories.
- [`rules/core.md`](rules/core.md) — six always-on standing rules.
- [`skills/`](skills/) — portable Agent Skills indexed in the [catalog](catalog.json). See `UPSTREAM.md` alongside each pinned skill for its provenance.
- [`bin/`](bin/) — standalone workstation CLIs (`nano-banana-3`, `gemini-decision-1`, `voice-distill`) with zero external dependencies, exposed via `package.json` `bin`.
- Deterministic scripts — [`misty-check.mjs`](skills/foundations/scripts/misty-check.mjs) (a zero-dependency baseline auditor) and [`extract_conflict_context.py`](skills/resolve-merge-conflicts/scripts/extract_conflict_context.py).
- [`catalog.json`](catalog.json) — generated skill index and curated role presets. Run `node scripts/compose.mjs compose --preset ui-builder --skills verify --json` to append `verify` to the preset and emit the prompt plus exact SHA-256 digests in `file_hashes`. Use `--skills a,b` by itself for an explicit list. Regenerate with `catalog --write` and validate with `catalog --check`.
- [`.githooks/`](.githooks/) — TruffleHog secret scanning on commit and push (`./scripts/bootstrap`).
- [`docs/philosophy.md`](docs/philosophy.md) — the why, for humans; never auto-loaded into agent prompts. [`docs/verification-philosophy.md`](docs/verification-philosophy.md) diagnoses why adversarial critics bloat code and how `verify` fixes it.

## Install

Any Agent Skills harness (Cursor, Codex, Antigravity, pi, OpenCode, …):

```sh
npx skills add misty-step/spellbook -g
```

Then copy [`rules/core.md`](rules/core.md) into your harness's always-on instructions and keep the [Constitution](CONSTITUTION.md) available at the path those instructions reference.

Claude Code:

```sh
claude plugin marketplace add misty-step/spellbook
claude plugin install mistystack@mistystack
```

The plugin keeps its original `mistystack@mistystack` identifier: Claude Code keys installs by that name, and renaming it would orphan every existing install.

### Standalone workstation tools (`workstation-v1` PATH install)

Install `spellbook`, `nano-banana-3`, `gemini-decision-1`, and `voice-distill` directly on `PATH` in `workstation-v1` (Node 20+, zero external dependencies):

```sh
# Option A: install globally via npm (links all package.json bin commands onto PATH)
npm install -g @misty-step/spellbook

# Option B: link from a local checkout (e.g., ~/spellbook)
npm --prefix ~/spellbook link

# Option C: expose bin/ directly on PATH or symlink into ~/.local/bin
export PATH="$HOME/spellbook/bin:$PATH"
# or: ln -sf "$HOME/spellbook/bin/"{nano-banana-3,gemini-decision-1,voice-distill} ~/.local/bin/
```

Quick checks:

```sh
nano-banana-3 --balance --arm default --cap-usd 1.00 --json
gemini-decision-1 --boundary design --mode dry-run --json
voice-distill --input memo.txt --mode local --check-pronunciation
```

Run `misty-check` directly:

```sh
node skills/foundations/scripts/misty-check.mjs /path/to/repo            # scorecard
node skills/foundations/scripts/misty-check.mjs /path/to/repo --json     # machine-readable
node skills/foundations/scripts/misty-check.mjs /path/to/repo --strict-layout
node skills/foundations/scripts/misty-check.mjs /path/to/repo --strict-observability
```

To run it standalone in another repository, copy `misty-check.mjs` together with its sibling `misty-check-observability.mjs`: the script imports that module and will not start without it.

List intentional legacy exceptions in a repo-root `.misty-check.allow` (one path or glob per line, `#` comments allowed). The observability audit applies to web apps, workers, and services; opt a repository out of a rule that does not fit with an `observability:` line such as `observability:client-errors` or `observability:*`. `--strict-observability` also exits `1` when its scan is incomplete (more than 2,000 scannable files, or an unreadable directory or file), and the baseline health check accepts `/healthz` or `/api/health`.

## Stable names

The rename changes the brand, not the contracts people already depend on: the `misty` skill, `misty-check.mjs` and its flags, `.misty-check.allow`, the `mistystack@mistystack` Claude plugin, and old `stack.mistystep.io` links (now permanent redirects to `spellbook.mistystep.io`) all keep working as before. `github.com/misty-step/mistystack` redirects here.

## Verify locally

```sh
./scripts/bootstrap
./scripts/check doctor
./scripts/check fast
node --test skills/foundations/scripts/misty-check.test.mjs
npm --prefix site ci && npm --prefix site run build && npm --prefix site run check
```

## License

MIT — see [LICENSE](LICENSE).
