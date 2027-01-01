# spellbook

Portable craft for coding agents. Formerly `mistystack`. [What it is and isn’t](IDENTITY.md) · [What changed](docs/whats-new.md)

Maximize ambition, always. Keep prompts exceedingly simple. Give the agent the goal, the real constraints and a way to tell whether it worked.

[Browse the library](https://spellbook.mistystep.io/library/) · [Read the philosophy](docs/philosophy.md) · [Agent index](https://spellbook.mistystep.io/llms.txt)

## Take one piece

- [All 16 AI for UI originals](skills/design/references/ai-for-ui.md)
- [Blind comparison: Moneyball Stats](skills/design/references/anti-slop.md#blind-comparison-moneyball-stats)

The [content index](https://spellbook.mistystep.io/content-index.json) lists every skill, reference, [core rule set](rules/core.md) and the [Constitution](CONSTITUTION.md). Fetch just the Markdown at `/source/<id>`. No install needed.

```sh
curl -fsSL https://spellbook.mistystep.io/source/skills/design/references/first-load.md
```

## What ships

- [`CONSTITUTION.md`](CONSTITUTION.md) — five human-amended articles governing agents and repositories.
- [`rules/core.md`](rules/core.md) — the always-on guidance: two safeguards.
- [`skills/`](skills/) — 15 tiered skills indexed in the [catalog](catalog.json): the **3-Tier Elemental Skills Stack** (6 ultra-terse durable judgment skills across `decide`, `ship`, and `evolve`) plus 9 **on-demand specialist packs** (`tier: on-demand-specialist`, never loaded always-on). Each skill uses three levels of progressive disclosure: a sharp YAML `description`, a lean `SKILL.md` (under 300 lines), and flat `references/` loaded only when needed.

  [Review trials](evals/README.md) measured the verification question. Wave 2 tested specific design and safeguard prompts. Keep `sci-fi-capabilities` and `eval-engineering` available even when rarely used (`usage_pruning: never`).

  | Tier | Skill | Use it for |
  | --- | --- | --- |
  | `decide` | [`design-principles`](skills/design-principles/SKILL.md) | Headless-first defaults, MCP-by-default, Manaburn/Cantrip/Teenage Engineering craft, serialized `master` merges, delete > add |
  | `decide` | [`project-goals`](skills/project-goals/SKILL.md) | Real studio outcome metrics (approval→live median, first-pass rate, `INFRA_BROKEN`, live Simulacra MP4 proof, zero-work guards, blinded eval lift) |
  | `decide` | [`empirical-research`](skills/empirical-research/SKILL.md) | Primary sources over memory, falsifying prototypes, controlled paired/ABBA measurements, honest uncertainty |
  | `ship` | [`code-review`](skills/code-review/SKILL.md) | Blinded cross-model review, live issue audit, block only on live repros, 1–2 rounds max |
  | `ship` | [`perf-analysis`](skills/perf-analysis/SKILL.md) | Live hardware/runtime counters, interleaved ABBA runs, memory/cold-load gates, Perf Demon discipline |
  | `evolve` | [`create-skill`](skills/create-skill/SKILL.md) | Real friction to minimal judgment edit, strip mechanics into code, blinded A/B eval + ablation cut (`scripts/skill-ab-eval.mjs`) |
  | `on-demand-specialist` | [`sci-fi-capabilities`](skills/sci-fi-capabilities/SKILL.md) | Colab GPUs, OpenRouter Decision Models, Exa, Firecrawl, Fal, Marmalade, Blood, Manaburn, live waterfall probe |
  | `on-demand-specialist` | [`design`](skills/design/SKILL.md) | Interface craft, Marmalade MCP stochastic seeding, Manaburn imports + `manaburn-audit`, `audit.mjs` |
  | `on-demand-specialist` | [`visual-communicator`](skills/visual-communicator/SKILL.md) | Decision-first executive briefs, visual evidence above the fold and a [three-view publication rubric](skills/visual-communicator/references/rubric.md) |
  | `on-demand-specialist` | [`design-exploration`](skills/design-exploration/SKILL.md) | Six independent Boat builds seeded via Marmalade MCP in one live gallery |
  | `on-demand-specialist` | [`nano-banana-3`](skills/nano-banana-3/SKILL.md) | Earned bespoke images with spend caps |
  | `on-demand-specialist` | [`explainer-video`](skills/explainer-video/SKILL.md) | Three-beat jade-comet decision videos, deterministic [Playwright + FFmpeg renderer](skills/explainer-video/render-template.mjs) and Stage playback |
  | `on-demand-specialist` | [`statechart-formal`](skills/statechart-formal/SKILL.md) | Model concurrent boundaries before coding; break and repair a lease invariant with TLC |
  | `on-demand-specialist` | [`factory-self-improve`](skills/factory-self-improve/SKILL.md) | Pre-exit complaints, trace-to-eval replays and harness-rot ablation |
  | `on-demand-specialist` | [`eval-engineering`](skills/eval-engineering/SKILL.md) | Offline benchmarks, judge calibration, paired experiments |

  Upstream material is adapted into `references/`; [`ATTRIBUTION.md`](ATTRIBUTION.md) credits it and each skill that carries it ships the upstream `LICENSE`.
- **Blinded A/B Skill Gate** — [`scripts/skill-ab-eval.mjs`](scripts/skill-ab-eval.mjs) runs paired blinded trials (`--base`, `--candidate`, `--tasks`) with randomized A/B labels, a blind outcome judge, and token-budget delta enforcement (`PASS` only on outcome lift or strictly fewer tokens via ablation cut; `REJECT (zero-lift)` otherwise).
- **Spellbook MCP** — [`bin/spellbook-mcp`](bin/spellbook-mcp) serves MCP `2025-06-18` over stdio exposing `spellbook_list` (grouped by tier), `spellbook_get`, and `spellbook_eval_status`.
- [`library/`](library/) — ten candidate skills that nothing installs. An orchestrator reads the routing metadata, loads one with `compose` or `spellbook_get`, and unrelated work pays nothing for the rest: `browser-live-feel`, `explorable-visuals`, `factory-craft`, `functional-motion`, `simulacra-walkthrough`, `state-machine-verification`, `strategic-simplicity`, `technical-writing-diataxis`, `ui-microcopy` and `video-production`. None has been evaluated yet.
- [`routing.json`](routing.json) and [`mcps/catalog.json`](mcps/catalog.json) — when to mount each skill or MCP server, when not to, and what it costs in tokens. `spellbook_capabilities` returns both with project skills in one list. [How a skill earns `proven`](evals/README.md#eval-status).
- [Agent MCP registry](mcps/README.md) — [launch settings](mcps/registry.json) for Manaburn, Marmalade, Exa, Playwright and Chrome DevTools. Servers stay in their projects.
- [Factory blueprints](automations/blueprints/README.md) — opt-in friction capture, trace-to-eval triage, harness ablation, AGENTS.md corrections and merge-queue repair.
- Browser checks — [`audit.mjs`](skills/design/scripts/audit.mjs) (browser checks for page errors, overflow and requested outcomes). It caught 14 of 24 planted faults (it could miss up to 61%) and wrongly flagged 0 of 12 good pages (at worst 24%).
- [`evals/`](evals/README.md) — real past bugs that decide which guidance stays, and planted faults that show how often a reviewer misses. [Read the results](https://spellbook.mistystep.io/evidence/).
- Standalone workstation CLIs ([`bin/`](bin/)) — Node executables without npm dependencies (`nano-banana-3`, `gemini-decision-2`, `voice-distill`, `openrouter-tts`, `audio-mix`) that run directly on `PATH` without Overmind CLI.
- [`catalog.json`](catalog.json) — generated skill index (name, description, category and evaluation bucket from each `SKILL.md` frontmatter, SHA-256, bytes). Run `node scripts/compose.mjs compose --skills design-exploration,design --json` to emit the composed prompt plus exact SHA-256 digests in `file_hashes`. Regenerate with `catalog --write` and validate with `catalog --check`.
- [`project-skills.json`](project-skills.json) — declarative project-skill registry indexing canonical project-owned skills directly in their repositories (supporting both root `SKILL.md` and `skills/<name>/SKILL.md`) with zero duplicate `SKILL.md` copies inside Spellbook. Run `spellbook list`, `spellbook search <query>`, or `spellbook registry --resolve <name>` (and `registry --check` to validate) to inspect core and project skills together with live sibling-checkout resolution and `.agents/skills/` mount paths.
- [`.githooks/`](.githooks/) — TruffleHog secret scanning on commit and push (`./scripts/bootstrap`).
- [`docs/philosophy.md`](docs/philosophy.md) — the why, for humans; never auto-loaded into agent prompts. [`docs/verification-philosophy.md`](docs/verification-philosophy.md) diagnoses why adversarial critics bloat code and describes a simpler review.

## Select skills for the Studio Eval Ledger

Read [catalog.json](catalog.json) at one pinned revision. The CLI and [public catalog](https://spellbook.mistystep.io/catalog.json) expose each core skill’s `metadata.bucket` as `skills[].bucket`. The discovery category and usage safeguards remain independent. Project-owned skills have their own registry.

| Bucket | Primary contribution |
| --- | --- |
| `positive-craft` | Shows what good work looks, sounds or reads like, including critique of the artifact itself. |
| `tool-and-primitive-pointers` | Identifies a specific capability, when it helps and where to start. |
| `procedural-nag` | Prescribes how to work or check the work. Its value is an open empirical question. |

Classify mixed skills by their primary job.

For A, inject no skills. For B, select craft and pointers in catalog order. For C, compose the entire catalog. Record the revision, `catalog_sha256`, ordered names and `file_hashes`. Pass only `prompt_markdown` to the model. Keep the same task and harness across arms, with automatic skill loading off.

```sh
node scripts/compose.mjs catalog --check
node scripts/compose.mjs compose --skills "$(jq -r '[.skills[] | select(.bucket == "positive-craft" or .bucket == "tool-and-primitive-pointers") | .name] | join(",")' catalog.json)" --json
node scripts/compose.mjs compose --skills "$(jq -r '[.skills[].name] | join(",")' catalog.json)" --json
```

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

Install the standalone CLIs (`nano-banana-3`, `gemini-decision-2`, `voice-distill`, `openrouter-tts`, `audio-mix`) onto `PATH` in `workstation-v1` (Node 22+; audio-mix also needs FFmpeg):

```sh
# Option 1: install from this checkout onto global PATH
npm install -g .    # or: npm link

# Option 2: expose bin/ directly on PATH in workstation-v1
export PATH="/path/to/spellbook/bin:$PATH"
```

Verify on `PATH`:

```sh
nano-banana-3 --balance --arm arm-a --json
gemini-decision-2 --boundary proof --mode dry-run --json
voice-distill --transcript - --check-tts --json <<< "Send the brief after review."
openrouter-tts --text "Welcome to the library." --out brief.mp3 --dry-run --json
```

For a launch read, send one complete script including any inline direction. Voice settings limit the cascade to ElevenLabs. Optional `--word-timestamps words.json` sends the rendered audio to [Scribe v2](https://openrouter.ai/blog/announcements/elevenlabs-on-openrouter/) for a separate, billable transcription. Confirm access and spend first. If alignment fails, keep the saved take.

Mix aligned stems with `audio-mix --voice voice.wav --music bed.wav --foley clicks.wav --out master.wav --beats grid.json`. Music, pre-balanced Foley and timing output are optional. Use fresh output paths. The JSON report measures the finished WAV; the grid estimates a steady pulse in seconds, not guaranteed downbeats. The speech test uses FFmpeg built with libflite.

Both `gemini-decision-2` and the compatible `gemini-decision-1` command default to `google/gemini-decision-2` for text and screenshots. Use `--model liquid/d1.3-ultra`, `--model cloudflare/clef-2` or a versioned `typesafe/jev-*` slug for supported inputs. The [calibrated checks](skills/sci-fi-capabilities/references/api.md) stay on their fitted model.

## Simplify an interface

After installing the CLI, compose [Design exploration](skills/design-exploration/SKILL.md) with [Design](skills/design/SKILL.md) to compare alternatives and refine the interface:

```sh
spellbook compose --skills design-exploration,design --json
```

The local repository scorecard and its allow file are retired. Remove those steps from automation. For portfolio health, use live evidence in Overmind’s portfolio view and calibrated [decision models](skills/sci-fi-capabilities/SKILL.md).

## Stable names

The rename changes the brand, not the contracts people already depend on: the `misty` skill, `compose.mjs catalog` and `compose --skills`, the `mistystack@mistystack` Claude plugin, and old `stack.mistystep.io` links (now permanent redirects to `spellbook.mistystep.io`) all keep working as before. `github.com/misty-step/mistystack` redirects here.

## Verify locally

```sh
./scripts/bootstrap
./scripts/check doctor
./scripts/check fast
npm --prefix site ci && npm --prefix site run build && npm --prefix site run check
```

## License

MIT — see [LICENSE](LICENSE).
