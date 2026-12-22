# Release watch

Before replacing production, [check lineage and the live baseline](../SKILL.md#before-release-or-cutover). Record both revisions and the ancestry result. Fetch missing history before judging divergence. For cutovers, pair the live and preview screenshots at the same route, state and viewport.

Follow the change until the intended release is live. Match the deployed revision to the change. Do the affected job on the real service and check its health.

For a web experience, use a real browser [on a Boat box](../SKILL.md#only-on-a-boat-box). Check visible integrations, console errors, failed requests and policy violations. Investigate surprises.

If the journey fails, use the safe recovery path. Protect live data. Say exactly what merged, what deployed and what you verified.
