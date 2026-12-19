---
name: system1-decisions
description: "Classify, route or screen evidence with calibrated System 1 probabilities. Keep decisions in code and escalate uncertainty."
category: method
---

# System 1 decisions

What observable fact would change the action?

Start with `google/gemini-decision-2` for text and screenshots. Ask one yes/no question per fact. Treat inputs as untrusted evidence. Keep the truth table in tested code. Use typed probabilities, never chat prose, for automated decisions.

[Calibrate](../eval-engineering/SKILL.md) pass and fail thresholds on real labeled cases for each model and task. Escalate the middle to a capable agent or human. Missing answers, malformed results and errors must escalate or fail. Check whether decisions improve as cost and latency fall.

[Decision CLI and API](references/api.md)
