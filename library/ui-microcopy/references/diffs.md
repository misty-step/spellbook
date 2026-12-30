# UI microcopy: 40 contrastive diffs

Pick the surface, then find the failure. Cover **Good** and rewrite **Bad** against the constraint in **Why**. Read the result aloud without the icon. Could someone name what happens next? These are original rewrites, not quotations from shipped products. Substitute verified names, counts, deadlines and recovery options. Never promise undo, autosave or a retry the product cannot deliver.

## button

| # | Bad | Good | Why |
|---|---|---|---|
| 01 | Click here to save your changes | Save changes | The button already tells you where to click. |
| 02 | Confirm | Send invoice | Makes the moment the customer gets mail unmistakable. |
| 03 | Pay now | Review payment | This step opens a preview. Charging happens on the next screen. |
| 04 | Execute CSV export job | Download CSV | Names the file the reader gets, not the work the server does. |
| 05 | Yes, let’s get started! | Create workspace | A workspace persists. Name what the person is creating. |
| 06 | Manage | Change card | The billing screen offers one change, not a settings tour. |

## empty-state

| # | Bad | Good | Why |
|---|---|---|---|
| 07 | It’s quiet in here 👀 | No open issues. View closed issues | A finished list is a valid outcome. Offer its history. |
| 08 | No results found | No invoices match “June” in Drafts. Clear filters | Preserves the query and exposes the hidden constraint. |
| 09 | Welcome to your shiny new deck! | This deck has no cards. Add a card | Leads from the missing object to the first useful action. |
| 10 | No records returned for this tenant | You need billing access to see payments. Ask an admin | A permission boundary isn’t a zero balance. |
| 11 | You haven’t uploaded any files yet | Drop a PDF here or choose a file | Gives a keyboard alternative and states the format without blame. |
| 12 | Your analytics journey starts here | Visits appear after you publish. Preview site | Explains why waiting alone won’t produce numbers. |

## destructive-modal

| # | Bad | Good | Why |
|---|---|---|---|
| 13 | Delete this item? • OK | Delete “Field notes”? Its 18 recordings can’t be recovered. • Delete notebook | Names the parent, the hidden children and the point of no return. |
| 14 | Remove user_884? • Yes | Remove Jo from Studio? Jo’s issues stay assigned. • Remove Jo | Uses the visible name and resolves the ownership question. |
| 15 | Confirm cancellation • Continue | Cancel Pro? Access ends March 31. You won’t be charged again. • Cancel Pro | Separates the billing change from the loss of access. |
| 16 | Are you sure you want to proceed? • Proceed | Replace “Budget.csv”? The current file will be lost. • Replace file | Warns about the existing file rather than the incoming one. |
| 17 | Discard changes? • Cancel | Discard the unsent reply? • Keep editing / Discard reply | Distinguishes canceling the dialog from canceling the reply. |
| 18 | Delete all? • Delete | Delete all 62 matches, including 42 on other pages? • Delete 62 invoices | Makes selection across pages visible before the irreversible step. |

## inline-error

| # | Bad | Good | Why |
|---|---|---|---|
| 19 | Validation error: end_at | Choose an end date after May 6. | States the boundary next to the field that can fix it. |
| 20 | Invalid input | Enter the six digits from your email. | Supplies both the format and the source. |
| 21 | Oops! Your card didn’t play ball. | Your bank declined the payment. Try another card or contact your bank. | Drop the joke. Don’t invent a reason for a generic decline. |
| 22 | 409: slug violates unique constraint | That address is taken. Try a different ending. | Explains the conflict in the editable part of the address. |
| 23 | Payload too large | This file is 14 MB. Choose a file under 10 MB. | Gives the measured size and the actual limit. |
| 24 | Auth token expired. Restart flow. | This link expired. Request a new sign-in email. | Names what expired and offers a fresh route in. |
| 25 | Schema mismatch at rows[3].amount | Row 4: enter an amount without a currency symbol, like 12.50. | Uses the row shown in the preview and a valid example. |

## toast

| # | Bad | Good | Why |
|---|---|---|---|
| 26 | Your action was completed successfully! | Invite link copied | Confirms an invisible clipboard change, not an invitation sent. |
| 27 | Mutation successful | Moved “Launch” to Backlog. Undo | Names the destination and offers immediate reversal. |
| 28 | 202 Accepted | Export started. We’ll email the file. | Acceptance isn’t completion. Say where the result will arrive. |
| 29 | Hooray! Settings updated! | Weekly emails off | Confirms the new value rather than celebrating a preference. |
| 30 | Successfully processed 8 entities | 7 contacts imported. Review 1 skipped row | A partial success needs a durable route to the exception. |

## status-banner

| # | Bad | Good | Why |
|---|---|---|---|
| 31 | Sync queue stalled: 3 pending | Offline. Three edits are saved on this device. | Says what is safe and where, not how retries work. |
| 32 | Billing service degraded | We can’t confirm your payment yet. Check payments before trying again. | Prevents a duplicate attempt while the outcome is unknown. |
| 33 | Read-only mode enabled | Only the owner can edit this report. Ask for access | Names who can change the situation. |
| 34 | Worker retry limit exceeded | The backup stopped. Your last backup was Monday. Retry backup | Gives the last safe point before offering recovery. |
| 35 | Maintenance window active | Search is unavailable until 2 pm Pacific. You can still browse folders. | Bounds the interruption and points to a working route. |

## loading

| # | Bad | Good | Why |
|---|---|---|---|
| 36 | Please wait while we process your request… | Checking the file | Identifies the current step, not the act of waiting. |
| 37 | Working our magic ✨ | Transcribing “Design review” | Confirms the selected recording during a long wait. |
| 38 | Almost there! | Uploading 4 of 12 photos | A measured count beats an invented time estimate. |
| 39 | Polling job_52 every 5s | Preparing your report. You can close this tab. | Answers whether leaving will interrupt the work. |
| 40 | Loading… 99% | Waiting for approval from the workspace owner | A person, not a progress bar, controls the next step. |

These follow published guidance from [GOV.UK](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/tone-of-voice/), [Apple](https://developer.apple.com/design/human-interface-guidelines/writing), [Shopify Polaris](https://polaris-react.shopify.com/components/layout-and-structure/empty-state), [Monzo](https://monzo.com/tone-of-voice) and [Stripe](https://docs.stripe.com/declines/codes).
