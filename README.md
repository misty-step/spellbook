# spellbook

Portable craft for coding agents. Formerly `mistystack`. [What it is and isn’t](IDENTITY.md) · [What changed](docs/whats-new.md)

Maximize ambition, always. Keep prompts exceedingly simple. Give the agent the goal, the real constraints and a way to tell whether it worked.

[Browse the library](https://spellbook.mistystep.io/library/) · [Read the philosophy](docs/philosophy.md) · [Agent index](https://spellbook.mistystep.io/llms.txt)

## Take one piece

- [The master prompt](skills/misty/references/be-delusional.md)
- [Keeping codebases clean](skills/misty/references/cleanup.md)
- [Simplification](skills/misty/references/simplify.md)
- [Opt-in self-critique for architecture or pre-PR review](skills/verify/references/pre-pr-self-review.md)
- [Commercial kitchen](skills/reflect/references/commercial-kitchen.md)
- [100 commandments](skills/reflect/references/taste.md)
- [All 16 AI for UI originals](skills/design/references/ai-for-ui.md)
- [Blind comparison: Moneyball Stats](skills/design/references/anti-slop.md#blind-comparison-moneyball-stats)

The [content index](https://spellbook.mistystep.io/content-index.json) lists every skill, reference, [core rule set](rules/core.md) and the [Constitution](CONSTITUTION.md). Fetch just the Markdown at `/source/<id>`. No install needed.

```sh
curl -fsSL https://spellbook.mistystep.io/source/skills/reflect/references/taste.md
```

## What ships

- [`CONSTITUTION.md`](CONSTITUTION.md) — five human-amended articles governing agents and repositories.
- [`rules/core.md`](rules/core.md) — the always-on guidance: two safeguards.
- [`skills/`](skills/) — 22 domain skills indexed in the [catalog](catalog.json), each in three levels of progressive disclosure: a sharp YAML `description` that decides when it loads, a lean `SKILL.md` (under 300 lines), and flat `references/` loaded only when the task needs them.

  [Review trials](evals/README.md) measured the verification question. Wave 2 tested specific design and safeguard prompts. Keep `verify`, `system1-decisions` and `eval-engineering` available even when rarely used. The catalog and JSON manifests expose their `metadata.usage_pruning` setting as `usage_pruning: never`. Load them when the task calls for them.

  | Skill | Use it for |
  | --- | --- |
  | `misty` | Product intent, first-principles redesign, cleanup and simplification |
  | `overmind` | Write a product intent in plain words, start one run, steer it and check the result |
  | `system1-decisions` | Calibrated System 1 decision models with truth tables in code and mid-band escalation, and an audit for rules that should be judgments |
  | `studio-tools` | Choose Overmind, Marmalade, Exa, Firecrawl, Supercortex Radar, Decision Models or System 1 batteries |
  | `research` | Prior art, primary evidence and decisive experiments |
  | `sci-fi-capabilities-codex` | Radical possibilities tested against current evidence |
  | `design` | Visual direction, interaction, loading performance and browser diagnostics (`audit.mjs`) |
  | `design-exploration` | Six independent Boat builds in one live gallery |
  | `live-feel-probe` | Deployed HTTPS waterfall and click feedback in Chrome |
  | `cf-edge-media` | Direct R2 media and static assets at the Cloudflare edge |
  | `optimistic-action` | Instant HTML and Blood form updates with rollback |
  | `design-extract` | Measuring a visual reference into a Taste Canvas (`measure.mjs`) |
  | `nano-banana-3` | Earned bespoke images with spend caps |
  | `animation-direction` | Plan a scene, stage contact and run a motion test |
  | `animation-review` | Compare takes and find the first broken frame |
  | `video-craft` | Write the spoken hook, time real product proof to the audio and test the finished film blind |
  | `verify` | Independent proof, a measured review question, interaction stability, release watch and security review |
  | `eval-engineering` | Evals, paired experiments, harness experiments |
  | `reflect` | Session retros, recurring failures, repository feedback and taste from history |
  | `present` | Show, don’t tell: medium selection, 5-question catch-ups, trace route maps and project anatomy |
  | `socratic-tutor` | Teaching to mastery on request |
  | `i-have-adhd` | Output shaped for ADHD readers (manual only) |

  Upstream material is adapted into `references/`; [`ATTRIBUTION.md`](ATTRIBUTION.md) credits it and each skill that carries it ships the upstream `LICENSE`.
- Browser checks — [`audit.mjs`](skills/design/scripts/audit.mjs) (browser checks for page errors, overflow and requested outcomes). It caught 14 of 24 planted faults (it could miss up to 61%) and wrongly flagged 0 of 12 good pages (at worst 24%).
- [`evals/`](evals/README.md) — real past bugs that decide which guidance stays, and planted faults that show how often a reviewer misses. [Read the results](https://spellbook.mistystep.io/evidence/).
- Standalone workstation CLIs ([`bin/`](bin/)) — Node executables without npm dependencies (`nano-banana-3`, `gemini-decision-2`, `voice-distill`, `openrouter-tts`, `audio-mix`) that run directly on `PATH` without Overmind CLI.
- [`catalog.json`](catalog.json) — generated skill index (name, description, category and evaluation bucket from each `SKILL.md` frontmatter, SHA-256, bytes). Run `node scripts/compose.mjs compose --skills design,verify --json` to emit the composed prompt plus exact SHA-256 digests in `file_hashes`. Regenerate with `catalog --write` and validate with `catalog --check`.
- [`project-skills.json`](project-skills.json) — declarative project-skill registry indexing canonical project-owned skills directly in their repositories (supporting both root `SKILL.md` and `skills/<name>/SKILL.md`) with zero duplicate `SKILL.md` copies inside Spellbook. Run `spellbook list`, `spellbook search <query>`, or `spellbook registry --resolve <name>` (and `registry --check` to validate) to inspect core and project skills together with live sibling-checkout resolution and `.agents/skills/` mount paths.
- [`.githooks/`](.githooks/) — TruffleHog secret scanning on commit and push (`./scripts/bootstrap`).
- [`docs/philosophy.md`](docs/philosophy.md) — the why, for humans; never auto-loaded into agent prompts. [`docs/verification-philosophy.md`](docs/verification-philosophy.md) diagnoses why adversarial critics bloat code and why `verify` is one goal instead of a checklist.

## Select skills for the Studio Eval Ledger

Read [catalog.json](catalog.json) at one pinned revision. The CLI and [public catalog](https://spellbook.mistystep.io/catalog.json) expose each core skill’s `metadata.bucket` as `skills[].bucket`. The discovery category and usage safeguards remain independent. Project-owned skills have their own registry.

| Bucket | Primary contribution |
| --- | --- |
| `positive-craft` | Shows what good work looks, sounds or reads like, including critique of the artifact itself. |
| `tool-and-primitive-pointers` | Identifies a specific capability, when it helps and where to start. |
| `procedural-nag` | Prescribes how to work or check the work. Its value is an open empirical question. |

Classify mixed skills by their primary job. For example, animation review teaches the eye to see broken contact. Verify directs an independent review process.

For A, inject no skills. For B, select craft and pointers in catalog order. For C, compose the entire catalog, including `verify`. Record the revision, `catalog_sha256`, ordered names and `file_hashes`. Pass only `prompt_markdown` to the model. Keep the same task and harness across arms, with automatic skill loading off.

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

For a launch read, follow [video craft](skills/video-craft/SKILL.md). Send one complete script including any inline direction. Voice settings limit the cascade to ElevenLabs. Optional `--word-timestamps words.json` sends the rendered audio to [Scribe v2](https://openrouter.ai/blog/announcements/elevenlabs-on-openrouter/) for a separate, billable transcription. Confirm access and spend first. If alignment fails, keep the saved take.

Mix aligned stems with `audio-mix --voice voice.wav --music bed.wav --foley clicks.wav --out master.wav --beats grid.json`. Music, pre-balanced Foley and timing output are optional. Use fresh output paths. The JSON report measures the finished WAV; the grid estimates a steady pulse in seconds, not guaranteed downbeats. The speech test uses FFmpeg built with libflite.

Both `gemini-decision-2` and the compatible `gemini-decision-1` command default to `google/gemini-decision-2` for text and screenshots. Use `--model liquid/d1.3-ultra`, `--model cloudflare/clef-2` or a versioned `typesafe/jev-*` slug for supported inputs. The [calibrated checks](skills/system1-decisions/references/api.md) stay on their fitted model.

## From simplification to proof

After installing the CLI, compose [Misty](skills/misty/SKILL.md) with [Verify](skills/verify/SKILL.md) to simplify a product and test the result:

```sh
spellbook compose --skills misty,verify --json
```

The local repository scorecard and its allow file are retired. Remove those steps from automation. For portfolio health, use live evidence in Overmind’s portfolio view and calibrated [decision models](skills/system1-decisions/SKILL.md).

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
