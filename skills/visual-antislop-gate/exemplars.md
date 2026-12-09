# Calm-restraint exemplars (measured)

These pairs were measured with `audit.mjs` on shipped artifacts (2026-12-09). Before is a field-service office desk after a persona-friction fix pass. After is the same job, rebuilt by the Sculptor pass.

| Metric (`1440×900`) | Before | After |
| --- | --- | --- |
| Eyebrows above headings or figures | 6 | 0 |
| Visible words, whole surface | 500 | 76 |
| Currency and figures in `tabular-nums` | 50% (3 of 5 currency figures proportional) | 100% |
| Inbox top, secondary panel open | 853px (95%); 1491px (177%) on a phone | 96px (11%); 72px (9%) on a phone |
| Nested cards | 10 | 0 |
| CLS / overflow / errors | 0 / 0 / 0 | 0 / 0 / 0 |

Both versions pass the technical checks. Only the structural checks tell them apart.

## Pairs

**Eyebrow + KPI strip → inline suffix**

```
Before  OFFICE DESK · WED DEC 9
        Dispatch queue
        JOBS 5 1 done | BOOKED $5,185 Jake $4,500 · Alex $685 | INVOICED $640 $4,545 to go
After   Inbox  3 missed calls
```

The KPI strip answered "how's the day going" on a screen whose job is "who do I call back". Delete it. The count that matters becomes a muted suffix on the heading's baseline.

**Helper sentence → nothing**

```
Before  Here's everything that needs your attention this morning. We captured every call
        that came in after hours and sorted them by urgency so nothing slips through the cracks.
After   (deleted — the sorted list says it)
```

**Status banner → state word in the row**

```
Before  [EMERGENCY  1 needs your approval · Glen O.  ›]   (dark banner above the list)
After   Burst pipe   Karen M. · Miller Ave, Mill Valley   Urgent   7:42 AM   [Call back]
```

**Badge tag → plain state that changes in place**

```
Before  [NEW] [NEXT] brass outline + "1 new" badge on the Crew button
After   Urgent → Alex en route   (same cell, reserved width, no layout shift)
```

**Proportional sub-figures → one tabular column**

```
Before  $5,185 (28px serif)  Jake $4,500 · Alex $685 (13px proportional)
After   $1,240.00
        $3,580.00          ← one size, one weight, right-aligned, tabular-nums
Paid today  $4,820.00
```

**Crew drawer above the list → rail beside it**

```
Before  [Crew today ▾] opens a 466px board above the inbox (the inbox drops to y = 853px)
After   Desktop: a 320px Crew rail to the right of the Inbox. Phone: a Crew strip after the Inbox.
        Toggling either moves the Inbox top by 0px.
```

## Tells the gate cannot measure (critic territory)

- A heading that restates the page title, or a subtitle that restates the heading.
- Chips or pills used as decoration (`Tank & tankless water heaters` service chips under a hero).
- "Step 1 · …" labels that narrate a pitch instead of letting the regions carry it.
- Big numerals and tiny captions in the same row: hierarchy by size contrast, not by position.
