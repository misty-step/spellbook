# Decision CLI and API

```sh
gemini-decision-1 --boundary proof --mode dry-run --json
```

Use [gemini-decision-1](../../../bin/gemini-decision-1) with `--help` for inputs and boundaries. Exit codes are `0` for PASS, `1` for FAIL and `3` for ESCALATE. Keep a calibrated boundary on its fitted model. A fallback needs its own calibration.

For direct requests, `POST /api/alpha/decisions` on OpenRouter with the scoped decisions key. Supply `model`, evidence in `state` and keyed `questions` of type `noul` with instructions and true/false criteria. Read the yes probability from `answers.<id>.noul`. Decision models return zero output tokens.

Use supported media only. Stop on authorization, billing or validation failures. Recheck calibration when the question, model or evidence changes.
