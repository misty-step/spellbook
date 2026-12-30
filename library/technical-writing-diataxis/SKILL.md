---
name: technical-writing-diataxis
description: "Write or restructure documentation: tutorial, how-to guide, reference, explanation, RFD, postmortem or changelog. Not for: button labels, marketing copy, or code comments."
tier: on-demand-specialist
category: communication
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Technical writing

Ask what the reader is doing when they open this. One document serves one answer.

| Reader is | Write | It fails when |
| --- | --- | --- |
| Learning by doing | Tutorial: one path, visible result at every step | It offers choices or explains theory |
| Finishing a task | How-to: starts at the goal, assumes competence | It teaches the basics first |
| Looking something up | Reference: complete, dry, shaped like the thing it describes | It persuades or narrates |
| Asking why | Explanation: context, alternatives, an opinion | It hides steps someone needs |

When the job changes mid-page, link out. Most bad docs are two good docs interleaved.

## Lead with the thing they came for

| Buried | First line |
| --- | --- |
| “This RFD explores considerations around release gating.” | “Discussion: should a missing design source block release? I propose no.” |
| “On Tuesday the team noticed elevated errors…” | “Checkout failed for 41 minutes. No payments were lost.” |
| “We’re excited to announce improved exports!” | “CSV exports now include archived rows. Filter on `archived` to keep the old result.” |
| “95% accurate” | “Right on 98 of 103. It missed five reminders, and we don’t know if advice arrives in time.” |

## Judgment

- **Keep the strongest rejected alternative** in a decision record, with what would reverse the choice. Cut the meeting history.
- **Postmortem:** separate what was observed, what caused it and what you propose. Name an owner only when someone accepted the work.
- **Show output.** A command without what success looks like leaves the reader guessing.
- **Use the code’s own names** for symbols and flags; use everyday words for everything else.
- **A sentence that would fit any project’s docs says nothing about yours.** Replace it with a number, a name or a limit, or delete it.

Hand it to someone who has the reader’s job and not your context. Where they stop or scroll back is the edit.
