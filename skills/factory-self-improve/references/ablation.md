# Harness-rot ablation · monthly blueprint

Ask what today’s model still needs, not what rescued last year’s model.

1. Inventory mounted skills, tool descriptions, rules and individual AGENTS.md lines with age, token cost and original failure. Start with stale expensive overlaps. Exclude safety, privacy, authorization, spend and owner boundaries; respect `usage_pruning: never`. Low usage alone proves nothing.
2. Freeze a representative task set including the motivating failure, rare high-impact cases and unaffected controls. Predeclare attempts, tolerated uncertainty and quality/cost gates. Pair **current harness** against **same harness minus one item** on identical snapshots, model version, tools, seed where supported and budget. Disable implicit reloads; verify the removed text is actually absent. Randomize order and blind grading.
3. For a self-contained skill edit use the real offline gate from Spellbook root:

   ```sh
   node scripts/skill-ab-eval.mjs --base before.md --candidate shorter.md --tasks tasks.jsonl --seed 41 --out comparison.json
   ```

   Use paired isolated worktrees for config, full skill removal or AGENTS.md edits. Run the same hidden checks and calibrated rubric on both. Never promote mock output.
4. Record item, model, task IDs, wins/ties/losses, failures, prompt-token delta, total cost and latency. Delete only on demonstrated lift or supported parity with fewer tokens and no critical regression. Keep on a new miss. Defer underpowered or noisy ties; “not significant” is not equivalence.
5. Submit a reversible deletion for review. Replay combined removals before shipping: two redundant rules can each pass alone. Save the revert SHA and reassess on the next model change or recurrence.
