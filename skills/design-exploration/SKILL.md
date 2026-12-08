---
name: design-exploration
description: "Run distinct design directions through the canonical frontier agent runner, locked assets, cold visual admission and a three-arm blind Design Arena."
expires: 2027-01-20
review_on_model_gen: true
---

# Design exploration

## Brief the problem

Name the user, their job, the real content and the decision the screen must make easy. Before dispatch, table the candidates and their named divergence axes across layout, hierarchy, interaction and visual grammar. Give each direction a craft reference and one focal move. Strip color and imagery to test whether the wireframes still differ. Share an axis only for a declared one-variable control.

Write a short brief with real fixtures, constraints, locked assets and the rubric. Let layout and controls explain the interface. Use verbs for actions and nouns for regions. Keep copy that adds meaning, explains an irreversible action or helps recovery. In empty states, preview the content or offer one next action. For Executive Briefings, synthesize what changed and why it matters to people before drafting. Raw PR-number changelogs are prohibited as briefing input or visible copy.

## Canonical Design Runner Law

Generate every candidate through `overmind design-run`. If the runner is unavailable, stop and report the blocker. Ad-hoc `/tmp/` generator scripts such as `/tmp/gated-arm-worker.sh` and blind single-shot API `fetch()` calls are prohibited. Give each arm a real multi-turn frontier agent loop with tools. Have it build live HTML, inspect the running result in a headed browser, critique its own work, revise and recapture. Use `prototype` for the live build and `animate` and `review-animations` for motion.

- **Models and effort.** Draw from `claude-fable-5-2`, `claude-opus-5-5`, `gpt-6.2-astra`, `gpt-6.2-sol` and `gemini-4-neon`. Use distinct frontier model families across exploration arms, with a shared family inside a declared effort control pair. Explicitly set `high` or `xhigh` reasoning effort on every arm. For Codex use `codex exec -c model_reasoning_effort="high"` or `codex exec -c model_reasoning_effort="xhigh"`. Assert `reasoning effort != none` in each run log and require the effective value to match the requested effort. Fail closed on `none`, missing proof or a mismatch.
- **Automatic context mount.** Before the first turn of every run, mount `taste/owner-taste.md`, `brand/BRAND.md`, `brand/tokens.json` and the canonical SVG mark files verbatim, completed Phase 0 research from `overmind research` or Squint, and the assigned craft skill. Use the same brief, fixtures and locked assets across arms. Block dispatch if a required mount is missing.
- **Asset proof.** Check approved marks, diagrams, icons and tokens into source with checksums. Copy the canonical SVGs from `brand/BRAND.md` verbatim, and verify that the rendered mark uses those locked bytes. Invented or redrawn logos are prohibited. Asset changes reopen approval and update the checksum in the same change.

## Visual pre-critique and Verdict admission

Render each arm at `1440×900` and `390×844` in light and dark. Inspect for clipping, overflow, contrast, focus, broken states and console errors. Run `slop-check` on each built candidate. Pass the cold multimodal gate and calibrated review in [anti-median-gate](../anti-median-gate/SKILL.md) before seeding Verdict. Include restraint, copy economy, typography, motion, real-data fidelity (long, empty, many and error states) and structural distinctness in the review. Fix or drop failures. Judge interactive survivors in Verdict’s full-size instant-flip live iframe view. Use `present` for static comparisons.

## Design Arena

Use three distinct `model+pack` candidates and a blind owner pick for a new UI surface, redesign or visual-system change (tokens, typography, color, grid, shared components or motion). Plain docs or reference pages using locked layout and tokens, page-local refactors and settled-surface fixes or copy edits require `slop-check` and headed-browser proof. Record the arena exemption in the hand-off. A page that adds a token, changes shared styling or bends the locked layout requires the arena.

1. **Dispatch.** Run three isolated Boat sandboxes through the canonical runner with named axes per Verdict’s structural law. Hold the axis fixed within a declared model or effort control. Label each arm `model+pack` in the sealed ledger.
2. **Blind.** Use `node skills/design-exploration/scripts/arena.mjs open --brief <id> --config <arm> --config <arm> --config <arm>` to shuffle slots. Map them to two-word codenames. Give the owner the gated live Verdict deck and **Axes & Tradeoffs** table. Seal model, effort, pack and maker.
3. **Record.** Use `arena.mjs verdict --arena <id> --winner <slot> --ranking 2,1,3 --reason "..."` for the pick, optional ranking and reason before `arena.mjs reveal`. Keep `verdicts.jsonl` in the product repo or operator’s durable store. Late verdicts stay on record as nonblind and never count.
4. **Learn.** Use `arena.mjs tally` to report blind wins and mean ranks by arm and component. Ship the winner through `verify`. Feed repeat wins into `design`, test removing repeat losers through `reflect`, and turn reproducible structural failures into checks with `trace-mining`.

**Ablation.** Record a routine UI ablation as two arms (`--config control --config minus:<rule>`). When an arena is required, use the house configuration, single-variable treatment and distinct challenger within the three-arm arena. A two-arm comparison alone never satisfies admission.

**Gemini effort control.** Pair Gemini 4 Neon `high` with `gemini-4-neon-xhigh` (`agy --model gemini-4-neon-xhigh` or OpenRouter `reasoning: { effort: "xhigh" }`). Keep provider, family, brief, axis, pack, fixtures, assets and all other settings identical. Verify both effort settings before dispatch. Include a distinct third challenger when an arena is required and read the effort result from the blind pair.

**Gen 2+.** Use `prototype`’s `riff <winner>` for fresh crossover and mutation axes. Dispatch exact parent HTML to isolated Boat sandboxes through the canonical runner with brand marks and invariants locked.
