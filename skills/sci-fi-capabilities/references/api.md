# Decision CLI and API

Preview a check without sending evidence:

```sh
gemini-decision-2 \
  --boundary proof \
  --dry-run --json
```

[Download the CLI](../../../bin/gemini-decision-2) or use the existing `gemini-decision-1` command. Both default to `google/gemini-decision-2` for text and screenshots.

## Choose a model

Check input support before sending images. Examples:

- `--model liquid/d1.3-ultra`
- `--model cloudflare/clef-2`
- `--model typesafe/jev-1.16` or another versioned `typesafe/jev-*` model

## Which thresholds apply?

Use `--boundary d192` to check a walkthrough against its stated goal or `--boundary design-slop` to check one screenshot. Both checks keep their fitted model, `google/gemini-decision-1` on OpenRouter Decisions. They reject substitutions. Calibrate custom questions, overrides and fallbacks separately.

Exit codes: `0` pass or dry run, `1` failure or error, `2` usage error, `3` escalate for review.

## Direct requests

Use the scoped decisions key to `POST /api/alpha/decisions` on OpenRouter. Supply `model`, evidence in `state` and keyed yes/no `questions` with true/false criteria. Set `type` to `noul` to request a probability rather than prose. Read the yes probability from `answers.<id>.noul`. Expect zero output tokens. Stop on authorization, billing or validation failures.

## System 1 batteries

Diff Smell flags suspicious changes. Pre-Stage Eyes spots visual issues before a demo. The vision taste critic is advisory only. It agreed with the owner on 62.7% of comparisons and falsely flagged 41.9% of clean screens.

[Calibrate](../../eval-engineering/SKILL.md) each task on labeled cases. Keep the truth table in code and escalate uncertain, missing or invalid scores. [Which rules should be judgments?](rule-audit.md)
