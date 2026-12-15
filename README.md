# spellbook

Portable craft and philosophy for coding agents. Formerly `mistystack`.

Models keep getting better; procedures rot. Spellbook keeps only what compounds as capability grows: **present-tense intent**, a few **standing invariants**, short skills that state **what and why**, and **deterministic scripts** for anything a machine can check. Everything else is left to the model.

Read it at <https://spellbook.mistystep.io> (agents: [`/llms.txt`](https://spellbook.mistystep.io/llms.txt)) · the reasoning lives in [`docs/philosophy.md`](docs/philosophy.md).

## Take one piece

[Start over from the goal](skills/misty/references/be-delusional.md) or [simplify the implementation while keeping the experience](skills/misty/references/simplify.md). For a particular symptom, go straight to [a moving button](skills/design/references/polish.md), [a slow first load](skills/design/references/first-load.md) or [a mistake every new agent repeats](skills/reflect/references/commercial-kitchen.md). To learn a user's preferences, [compare their choices](skills/reflect/references/taste.md).

Without an install, find a title or heading in the [content index](https://spellbook.mistystep.io/content-index.json) and fetch just that document at `/source/<id>`, for example [the raw polish guide](https://spellbook.mistystep.io/source/skills/design/references/polish.md).

## The idea

- **Intent outlives code.** [Intent](intent/overview.md) records observable outcomes and boundaries, and [DESIGN.md](DESIGN.md) records visual intent. Change intent first, reconcile the implementation against it, and use Proof from the running artifact to show that it delivers those outcomes.
- **Say only what is unique.** Universal and surface-class baselines (Web App, Native/Desktop, CLI/Service, Evidence/Artifact) live in Spellbook, so a repository's Folio states only what makes that product itself.
- **Proof beats assertion.** Done means verified on the real running artifact, by someone acting as the real user and trying to break what the change promises — never mocks, summaries, or green CI alone.
- **Scripts beat prose.** When a check repeats, it becomes code, not another paragraph.

## What ships

- [`CONSTITUTION.md`](CONSTITUTION.md) — five human-amended articles governing agents and repositories.
- [`rules/core.md`](rules/core.md) — six always-on standing rules.
- [`skills/`](skills/) — fifteen domain skills indexed in the [catalog](catalog.json), each in three levels of progressive disclosure: a sharp YAML `description` that decides when it loads, a lean `SKILL.md` (under 300 lines), and flat `references/` loaded only when the task needs them.

  | Skill | Use it for |
  | --- | --- |
  | `misty` | The core method: Active Folio, Six Foundations, repo health (`misty-check.mjs`), council, cleanup and first-principles redesign |
  | `overmind` | Start one job, steer its lead, recover a receipt and check the running result |
  | `system1-decisions` | Calibrated System 1 decision models with truth tables in code and mid-band escalation |
  | `research` | Pre-design checkpoint, primary-source surveys, single-vector depth |
  | `sci-fi-capabilities-codex` | Capability seeds paired with live discovery |
  | `design` | Visual direction, interaction, loading performance and browser diagnostics (`audit.mjs`) |
  | `design-exploration` | Working alternatives, galleries and optional blind comparison (`arena.mjs`) |
  | `design-extract` | Measuring a visual reference into a Taste Canvas (`measure.mjs`) |
  | `nano-banana-3` | Earned bespoke images with spend caps |
  | `verify` | Goal-driven proof of what the intent promises, delta-scoped blocking, release watch, security review |
  | `eval-engineering` | Evals, paired experiments, harness experiments |
  | `reflect` | Session retros, recurring failures, repository feedback and taste from history |
  | `present` | Reader-first handoffs and project anatomy snapshots |
  | `socratic-tutor` | Teaching to mastery on request |
  | `i-have-adhd` | Output shaped for ADHD readers (manual only) |

  Upstream material is adapted into `references/`; [`ATTRIBUTION.md`](ATTRIBUTION.md) credits it and each skill that carries it ships the upstream `LICENSE`.
- Deterministic scripts — [`misty-check.mjs`](skills/misty/scripts/misty-check.mjs) (a zero-dependency baseline auditor), [`audit.mjs`](skills/design/scripts/audit.mjs) (browser checks for page errors, overflow and requested outcomes) and [`arena.mjs`](skills/design-exploration/scripts/arena.mjs).
- Standalone workstation CLIs ([`bin/`](bin/)) — zero-dependency Node executables (`nano-banana-3`, `gemini-decision-1`, `voice-distill`, `openrouter-tts`) that run directly on `PATH` without Overmind CLI.
- [`catalog.json`](catalog.json) — generated skill index (name, description, category from each `SKILL.md` frontmatter, SHA-256, bytes). Run `node scripts/compose.mjs compose --skills design,verify --json` to emit the composed prompt plus exact SHA-256 digests in `file_hashes`. Regenerate with `catalog --write` and validate with `catalog --check`.
- [`.githooks/`](.githooks/) — TruffleHog secret scanning on commit and push (`./scripts/bootstrap`).
- [`docs/philosophy.md`](docs/philosophy.md) — the why, for humans; never auto-loaded into agent prompts. [`docs/verification-philosophy.md`](docs/verification-philosophy.md) diagnoses why adversarial critics bloat code and why `verify` is one goal instead of a checklist.

## Install

Any Agent Skills harness (Cursor, Codex, Antigravity, OpenCode, …):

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

### Standalone workstation tools (`workstation-v1`)

Install the standalone CLIs (`nano-banana-3`, `gemini-decision-1`, `voice-distill`, `openrouter-tts`) onto `PATH` in `workstation-v1` (Node 22+, zero external dependencies):

```sh
# Option 1: install from this checkout onto global PATH
npm install -g .    # or: npm link

# Option 2: expose bin/ directly on PATH in workstation-v1
export PATH="/path/to/spellbook/bin:$PATH"
```

Verify on `PATH`:

```sh
nano-banana-3 --balance --arm arm-a --json
gemini-decision-1 --boundary proof --mode dry-run --json
voice-distill --transcript - --check-tts --json <<< "Send the brief after review."
openrouter-tts --text "Welcome to the library." --out brief.mp3 --dry-run --json
```

Run `misty-check` directly:

```sh
node skills/misty/scripts/misty-check.mjs /path/to/repo            # scorecard
node skills/misty/scripts/misty-check.mjs /path/to/repo --json     # machine-readable
node skills/misty/scripts/misty-check.mjs /path/to/repo --strict-observability
```

To run it standalone in another repository, copy `misty-check.mjs` together with its sibling `misty-check-observability.mjs`: the script imports that module and will not start without it.

The product check accepts any non-empty `intent/*.md` or `PRODUCT.md`. The legacy `--strict-layout` flag has no effect. The observability audit applies to web apps, workers, and services; opt a repository out of a rule that does not fit with an entry in the repo-root `.misty-check.allow` such as `observability:client-errors` or `observability:*`. `--strict-observability` also exits `1` when its scan is incomplete (more than 2,000 scannable files, or an unreadable directory or file), and the baseline health check accepts `/healthz` or `/api/health`.

## Stable names

The rename changes the brand, not the contracts people already depend on: the `misty` skill, `misty-check.mjs` and its flags (now at `skills/misty/scripts/`), `.misty-check.allow`, `compose.mjs catalog` and `compose --skills`, the `mistystack@mistystack` Claude plugin, and old `stack.mistystep.io` links (now permanent redirects to `spellbook.mistystep.io`) all keep working as before. `github.com/misty-step/mistystack` redirects here.

## Verify locally

```sh
./scripts/bootstrap
./scripts/check doctor
./scripts/check fast
npm --prefix site ci && npm --prefix site run build && npm --prefix site run check
```

## License

MIT — see [LICENSE](LICENSE).
