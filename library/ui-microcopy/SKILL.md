---
name: ui-microcopy
description: "Write or fix interface copy: button labels, empty states, inline errors, confirmation dialogs, toasts and loading text. Not for: documentation, marketing pages, or visual layout."
tier: on-demand-specialist
category: communication
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# UI microcopy

Read the words without the icon or the layout. Can someone say what happens next?

| Bad | Good | Why |
| --- | --- | --- |
| Confirm | Send invoice | The button names the consequence. |
| Pay now *(opens a preview)* | Review payment | Never promise the step after this one. |
| No results found | No invoices match “June” in Drafts. Clear filters | Shows the hidden constraint and the way out. |
| Are you sure? • OK | Delete “Field notes”? Its 18 recordings can’t be recovered. • Delete notebook | Object, hidden cost, matching verb. |
| 409: slug violates unique constraint | That address is taken. Try a different ending. | The fix, in the reader’s words. |
| Oops! Your card didn’t play ball. | Your bank declined the payment. Try another card. | No jokes when money or data is at stake. |
| Your action was completed successfully! | Invite link copied | Report the new fact, not the success. |
| 202 Accepted | Export started. We’ll email the file. | Accepted isn’t finished. |

## Judgment

- **Delete first.** Copy that explains a control usually means the control is wrong. Try the screen with the sentence gone.
- **One name per thing**, everywhere. If the menu says Archive, the toast doesn’t say Moved.
- **Errors: what happened, what is safe, what to do.** State only what the system knows. “Declined” and “not confirmed yet” need different advice; the second must stop a double payment.
- **An empty list can be success.** Separate first use, filtered to nothing, no permission, and all done.
- **Never offer an undo, autosave or retry the product doesn’t have.** Check the code before writing the promise.
- **No internals.** IDs, queues, status codes, table names and worker states stay off the screen.

[Forty pairs by surface](references/diffs.md)
