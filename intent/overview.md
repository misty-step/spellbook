# Spellbook

Spellbook distributes fifteen portable, domain-cohesive skills for coding agents. Each skill discloses itself in three levels: a one-line trigger that decides when it loads, a lean `SKILL.md`, and flat references and deterministic scripts loaded only when the task needs them. The static reader lets people browse the library and each skill's references, select any skills, and copy a command that reproduces that selection with the local CLI. The catalog and CLI share that inventory and composition workflow. The composer previews the selected files’ SHA-256 digests. The CLI verifies local bytes and emits Markdown or a JSON manifest.

An agent anywhere can take a single prompt, skill or reference and get to work. Spellbook preserves a contributed prompt in the author’s words, including its ambition. Long originals stay available by choice. A remote agent can reach the Constitution and each piece directly as Markdown.

Give agents the full outcome, how to tell whether it worked, the real limits and the freedom to surprise us. Make the work easy to try, measure and improve without waiting on a human for routine decisions. When work stalls, question the premise and cut instructions before adding any. This applies across the library and supersedes older procedural quotas, templates and examples as defaults.

Design extraction turns a visual reference into measured evidence and a portable Taste Canvas. Builders can compare the reconstructed signature and a new application against the source before carrying its rules into a product or Design Arena deck.

An agent uses Overmind to turn one product intent into one traceable run. The operator can steer, judge working alternatives and inspect the evidence from that run.

Agents can ship verified releases and provision the minimum credentials needed for authorized work without another approval round. The operator controls who gets access, to what, and when existing access can be disrupted.

Ground every user-facing design, briefing, and verification in the actual person reading or using it (with zero checklists, persona schemas, or duplicate lawbooks):
- In `skills/design/SKILL.md`: speak in the user's mental model rather than the machine's internals; show only what is needed upfront and keep citations, controls, and secondary detail behind progressive disclosure.
- In `skills/present/SKILL.md`: write for a smart reader outside the domain — explain what something is in plain language before using shorthand or acronyms, break prose with visual structure, and keep citations and raw depth on demand.
- In `skills/verify/SKILL.md` (`## Proof`): read every screen as a smart outsider seeing it cold — unexplained jargon, leaked implementation internals, or unreadable copy is a `BLOCKING` defect alongside broken flows and visual glitches.
- Keep `skills/overmind/SKILL.md` unchanged. Rebuild the catalog and static site digests, pass tests and isolated verification, merge to `master`, deploy live to `https://spellbook.mistystep.io`, and verify `/release.json` and the updated skill routes.
