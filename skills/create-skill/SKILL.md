---
name: create-skill
description: "Author, tighten, or prune a skill from recurring task friction by moving mechanical rules into code, deleting zero-lift prose, and enforcing the blinded skill gate. Not for: offline benchmark suites, paired harness evals, building application features, styling user interfaces, or reviewing pull requests."
tier: evolve
category: method
metadata:
  bucket: procedural-nag
  tier: evolve
---

# Create skill

Code, types, and tests enforce mechanics. Skills hold only durable judgment.

## Workflow

1. **Start from real friction.** Author or edit a skill only after a concrete judgment failure recurs in real work. Never pre-write rules for hypothetical mistakes.
2. **Strip mechanics into code.** Before keeping any sentence, ask whether a type, schema, linter, hook, or test can enforce it deterministically. If yes, put it in code and cut it from the skill.
3. **Write the minimal judgment edit.** Keep `SKILL.md` terse and durable. Move deep examples, command recipes, and reference tables into `references/` so they load only on demand.
4. **Run a blinded A/B eval + ablation cut.** Gate every change with `scripts/skill-ab-eval.mjs --base <old> --candidate <new> --tasks <tasks.jsonl>`. Trials randomize A/B arm labels, score only finished task outcomes blind to skill identity, and record the token-budget delta.
5. **Enforce the lift gate.**
   - **PASS:** candidate beats base on blinded outcome score, or ties outcomes with strictly fewer tokens (ablation win).
   - **REJECT (zero-lift):** candidate adds tokens with zero outcome lift, or regresses outcomes.
6. **Delete zero-lift rules.** Periodically ablate existing paragraphs and delete any rule whose removal causes no measurable drop.
