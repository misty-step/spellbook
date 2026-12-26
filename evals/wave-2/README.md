# Wave 2 · Visual diversity and craft

Both generators avoided broadsheet styling with the updated prompts. Both
chose light layouts for the studio and brief, then a dark instrument for the
voice console. That gives us two visual families across six builds.
Variety rose for Astra and edged down for Sol. Each gained a third of a
point in blind visual craft. The sample is too small to claim a general gain.

| Generator | Variety /100 | Craft /10 | Scan /10 | Newspaper flags |
| --- | ---: | ---: | ---: | ---: |
| GPT-6.2 Sol | 70.4 → 68.7 | 7.67 → 8.00 | 8.33 → 8.33 | 0 → 0 |
| GPT-6.3 Astra | 41.2 → 57.5 | 8.00 → 8.33 | 8.67 → 9.00 | 1 → 0 |

Each row compares the previous prompts with the current ones across three
tasks. The original experiment required a 1.5-point craft gain or a 30-point
drop in mean newspaper score without a craft loss, alongside layout checks.
Neither model met that improvement rule.

The old Astra brief (P11) scored 43 for its Georgia heading, italic emphasis
and uppercase label. The current one (P01) scored 10 for the label alone.
Both got 8 for craft. The reviewer still called the old design a light software
interface, so treat the flag as a warning about style cues.

I searched for Jetty, opened its details and went back, changed the chart
metric and expanded the method, then tried the voice modes and glossary.
No page overflowed at either width during these checks. The grader counted
23 visible controls under 32 pixels in at least one dimension across the six
current phone screens. Ten came from Astra's studio console alone.

## What the screenshots missed

The critic gave each current voice console one more craft point than its
predecessor. Sol's new version (P09) looked convincing but the wave stood
still. I reproduced the failure on three fresh loads at each width. Drawing
started before the resize callback supplied dimensions, so the first gradient
threw and stopped the animation loop. Distill and Glossary still responded.
The earlier Sol capture (P05) had an empty desktop field at first, but particles
moved after a mode change.

Keep the scores for all completed pages. For future comparisons, check two
frames of a moving control and exercise its state changes alongside the
first-screen review. A high still-image score can hide a broken interaction.

## What ran

We shuffled the model, version and task combinations and kept the first
complete page for each. Of 14 attempts, one timed out after five minutes
(P04) and one process stopped early (P12). Neither returned HTML. Both
were retried with identical inputs.

The tasks adapt the studio console, decision brief and voice console from
the original anti-newspaper experiment. Project names, figures and wording
changed. The paired builds use identical [tasks](tasks.json) and differ only in
the composed guidance. The brief uses `design,present`. The two consoles use
`design`. No family was assigned in the task. The experiment isolates Spellbook
without an injected Manaburn stylesheet, brand reference or editorial default.

- Before is `ef0eef1`, immediately before the visual routing change. Current is
  `f362a8d`, which includes `b4f3744`. Both use the catalog-checked composer.
- Each build used Codex CLI in an empty directory, with a read-only,
  ephemeral session at low effort. Web search and subagents were disabled.
  The session logs showed no tool calls.
  The HTML hash covers the returned doctype through the closing HTML tag.
  Model input prefix caching is possible. No previous HTML was supplied.
- The grader from research commit `34c8246` caught all four planted faults
  and cleared four controls. Its `gradeHtmlFiles` opened each standalone page
  in Chrome, light preference, at 1440 × 900 and 390 × 844. The browser blocked
  external requests. A desktop score of 30/100 flags newspaper styling.
- `visualDiversityIndex` averages the three pairwise distances **within** each
  model and version. It weights background (25%), accent (22%), declared
  display font (18%), light/dark (15%), radius (10%) and DOM layout (10%).
  The first button can stand in for the accent and a declared font can fall
  back. Read the captures alongside this measure.
- A separate GPT-6.1 Terra session per build saw only the task label and the two
  first-screen captures under opaque IDs. Craft covers hierarchy, finish,
  responsive execution and originality. Scan covers clarity of the first
  decision or state. This is one same-provider model judgment per page,
  with no human preference measurement.

## Repeat the comparison

From Spellbook, extract the two catalog snapshots into an empty directory.
The helper writes one JSON line per prompt and never calls a model.

```sh
work=$(mktemp -d)
for rev in ef0eef1 f362a8d; do
  mkdir "$work/$rev"
  git archive "$rev" catalog.json skills | tar -x -C "$work/$rev"
  node evals/wave-2/prompts.mjs "$work/$rev" > "$work/$rev.jsonl"
done
```

Omit the path to use the current checkout. Check each SHA-256 against
[the trial records](results.json) to reproduce this run's inputs. Use a fresh
output directory per run because the original runner reuses files by arm ID.
Keep each model, task and version separate. Grade the new HTML with
`evals/spellbook-compositional/lib/grade-newspaper.mjs` and aggregate with
`lib/stats.mjs` from the research repository. The records include the exact
critic prompt. Do not compare numerical scores directly to Wave 1, where the
generator, reviewer, tasks and prompt construction differed.
