# Define product

Record outcomes and boundaries in `intent/*.md` or a root `PRODUCT.md`. Add `DESIGN.md` for visual decisions and exact copy. Together these form the **Active Folio**. Keep [shared baselines](foundations.md) in Spellbook; record only what's specific to this product, including domain terms, rules, and non-goals.

**Stories are capabilities, not scripts.** Say who can do what and what is true afterward: “A returning user signs in and reaches their own workspace; the identity provider owns the sign-in panel.” Name external ownership boundaries without prescribing implementation. Describe how people and agents reach the same outcome, including a headless path for automation.

Before creating a new program, check whether an existing or archived tool should own the job. If an assumption decides the scope, [test it](../../research/references/depth.md) against real data.

When intent is missing, start with the user's goal and observed behavior. Ask what a clean-room rebuild must preserve to keep user trust. Cut details that would rule out a simpler solution. Update intent first when it changes, reconcile the product, and confirm before dropping undocumented live behavior.
