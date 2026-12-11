# Anti-slop gates

## Visual anti-slop gate

Technical health checks (`CLS = 0`, `0px` overflow, zero errors, tap targets, meta-copy) say nothing about visual density, eyebrow clutter, typographic hierarchy, or whether the primary task still dominates the fold. Fixing usability friction one finding at a time also adds copy: each fix tends to bolt on a helper sentence, status banner, badge, or eyebrow instead of simplifying the layout. This gate measures that rendered structure directly and sends failures to a subtraction pass, not a patch pass.

### 1. Measure the rendered page

```sh
node skills/design/scripts/audit.mjs <url-or-file> --headed --json --out audit.json --screenshot-dir captures \
  [--setup "Office Desk"] [--toggle "Crew"] [--primary 'nav[aria-label=Requests]'] [--primary-max 0.35]
```

It audits `1440×900` and `390×844` in Chrome, in the default state and again after each secondary toggle. By default it toggles `[data-secondary-toggle]`, or else a visible Crew/Team disclosure. It exits `1` on any of these:

| Check | Pass |
| --- | --- |
| `EYEBROW_ABOVE_HEADING`: an uppercase, tracked or small-caps label of ≤14.5px sitting directly above an `h1–h4`, a title, or a large figure | 0 |
| `ABOVE_FOLD_WORD_BUDGET` / `PAGE_WORD_BUDGET`: rendered, unclipped words, after scrolling to reveal lazy content | ≤140 / ≤400 |
| `PRIMARY_TASK_BELOW_FOLD`: top of `[data-primary-task]` (else an Inbox/Requests landmark, else the first action after the `h1`) ÷ viewport height, **in every state** | < 0.40 |
| `TABULAR_NUMS_MISSING` / `CURRENCY_WRAPPED`: every currency and numeric figure uses `tabular-nums` (or `tnum`) and none wraps | 100% / 0 |
| `NESTED_CARD`: a framed box (3+ borders, a blurred shadow, or a filled rounded box) inside another one | 0 |
| `CLS` (no recent input), `HORIZONTAL_OVERFLOW`, `EXTERNAL_FONT`, console, page and HTTP errors | ≤0.01, 0, 0, 0 |

Pass auth with `--header "Name: value"` or with `VISUAL_ANTISLOP_HEADERS` (newline-separated). Headers go only to the audited origin. Mark the product's primary task with `data-primary-task` and its secondary disclosure with `data-secondary-toggle` so the gate never has to guess. Tests: `node --test skills/design/scripts/audit.test.mjs`.

### 2. Cold Sculptor pass (only on failure, or on any first draft)

Hand a fresh agent the captures, `audit.json`, and the source, with the builder's rationale withheld. Its only mandate:

1. Delete at least 40% of the visible words. Remove helper sentences, banners that restate a row, and labels that a value or position already explains.
2. Delete every eyebrow. Fold any meaning it carried into the heading, or into a muted inline suffix on the same baseline (`Inbox  3 missed calls`).
3. Flatten every nested card. Use hairline rows, whitespace and one alignment column instead.
4. Set every figure in `tabular-nums` with one size and weight per column. Right-align amounts, and reserve width so live updates don't shift anything.
5. Move secondary panels beside or after the primary task (a right rail on desktop, a strip below it on a phone), so that opening them can never push the task past 40% (35% for pitch surfaces).

The pass adds no features and no new copy. It logs before/after word counts and both `audit.json` files. Re-run step 1. See [exemplars.md](exemplars.md) for measured before/after pairs.

### 3. Cross-family screenshot critic (veto)

A model family other than the builder's and the Sculptor's inspects the four fold PNGs (`desktop|mobile × default|secondary-open`) and the full-page captures, plus `audit.json`, with builder identity sealed. It answers yes or no to each veto, and must cite a pixel region for every yes:

- **Eyebrow soup**: any kicker, overline, or tracked uppercase label stacked above a title or figure.
- **Wall of text**: a card or panel that explains itself, or a sentence that a value, label, or layout already says.
- **Clumsy currency**: proportional digits, mixed sizes or weights in one column, oversized decimals, ragged right edges, or wrapping figures.
- **Buried primary task**: in either state, the main job is not the first thing the eye lands on.
- **Decoration**: gradients, glows, pills, or badges that carry no state; nested cards; or stripes.

Any yes is a veto, whatever the DOM metrics say. Optionally pre-screen with `gemini-decision-1 --boundary design-slop --input <png>` (the calibrated design-slop battery in `bin/gemini-decision-1`). Its verdict, like `audit.mjs`, never replaces this critic or the [cold multimodal vision critic gate](../../verify/SKILL.md#cold-multimodal-vision-critic-gate). Use it alongside the anti-median gate below, not instead of it.

## Anti-median design gate

Enforce the [Foundations lens](../../misty/references/foundations-lens.md) before admitting a UI candidate to blind review or merging to production.

### 1. Screen the copy

Draft the headline, supporting line, and 2–3 word action labels from the audience, job, and verified product facts before building layout. Use words a customer would say aloud; strip jargon and sales clichés. Have a cold cross-family reader review only the brief and copy, quote anything that rings false, and rewrite until clean.

### 2. Run the deterministic checks

```sh
node skills/design/scripts/slop-check.mjs <built-css-and-html> --json
node skills/design/scripts/audit.mjs <url-or-file> --json --screenshot-dir captures
```

`slop-check.mjs` reads source and built files; `audit.mjs` measures the rendered page (section above). Either exits `1` on a finding. Fix findings and recapture.

### 3. Require cold human-eyes proof at both gates

Before human review and again before production merge, run the [cold multimodal vision critic gate](../../verify/SKILL.md#cold-multimodal-vision-critic-gate) on the exact revision. You may pre-screen candidates with standalone `gemini-decision-1 --boundary design --input <screenshot>` to catch obvious misses early, but clean lint, DOM booleans, or decision-model scores alone never substitute for a fresh cross-family critic inspecting full-page desktop (`1440×900`) and mobile (`390×844`) captures and driving live flows in a headed browser.

### 4. Calibrate review admission

Give the cold critic the brief, both viewport captures, the owner's Top-8 Loved and Bottom-8 Hated exemplars with ranks, `taste/owner-taste.md`, and [vocabulary.md](vocabulary.md) (builder identity hidden; missing exemplars block scoring). Score each viewport 1–10 on originality vs. AI median, copy naturalness, typography and spatial restraint, and emotional resonance, citing a visible detail and nearest loved/hated IDs per axis. Take the lower viewport mean without rounding; admit only with clean lint, passing cold proof, and `>= 8/10`.
