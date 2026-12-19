# Decision CLI and API

```sh
gemini-decision-2 --boundary proof --mode dry-run --json
```

For text and screenshots the default is `google/gemini-decision-2`. The old command name still works. For other models use `--model liquid/d1.3-ultra`, `--model cloudflare/clef-2` or a versioned `typesafe/jev-*` slug such as `typesafe/jev-1.14`. Check input support before sending images.

The `d192` and `design-slop` thresholds were fitted on `google/gemini-decision-1` only. These checks stay on that model via OpenRouter Decisions and reject substitutions. Custom questions and threshold overrides have no such calibration.

Use [gemini-decision-2](../../../bin/gemini-decision-2) with `--help` for inputs and boundaries. Exit codes are `0` for PASS, `1` for FAIL and `3` for ESCALATE. A fallback needs its own calibration.

For direct requests, `POST /api/alpha/decisions` on OpenRouter with the scoped decisions key. Supply `model`, evidence in `state` and keyed `questions` of type `noul` with instructions and true/false criteria. Read the yes probability from `answers.<id>.noul`. Decision models return zero output tokens.

Use supported media only. Stop on authorization, billing or validation failures. Recheck calibration when the question, model or evidence changes.
