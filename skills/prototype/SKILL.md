---
name: prototype
description: Build multiple genuinely different versions of a UI piece you describe, rendered behind a visual picker so you can flip through them live and promote the one that feels right.
disable-model-invocation: true
---

# Prototyping Variants

## Initial Response

When this skill is first invoked without a specific question, respond only with:

> I'm ready to build several genuinely different versions of a UI piece for you to flip through.

Do not provide any other information until the user asks a question.

Build distinct, shippable answers to one UI brief and let the user flip through them live.

Every variant meets the same craft bar — right easing (`ease-out` on entrances, never `ease-in`), sub-300ms UI motion (modals, drawers, sheets, and toasts excepted), correct `transform-origin`, `transform`/`opacity` preferred (clip-path and measured-height accordions excepted), reduced-motion handled. **Quintessence.** Strip each variant to its defining idea before comparison. Cut ornamental chrome and repeated labels so the layout, hierarchy, or tactile response you meant to test is what the user actually feels.

## Hard Rules

1. **Never touch production code during exploration.** Everything lives in an isolated prototype surface (see Phase 4). Integration happens only in Phase 6, only for the variant the user picked.
2. **Declare divergence before code or sandbox dispatch.** Use the Phase 3 table and keep shared product tokens.
3. **Every variant fully works.** Real interactions, real motion, realistic content — actual product-shaped copy, plausible names and numbers. No lorem ipsum, no dead buttons, no "imagine this part".
4. **The picker is chrome, not a contestant.** Its exact markup, styles, and behavior are specified in [PICKER.md](PICKER.md) — copy them verbatim. Its look is not a design decision and never adapts to the project.
5. **Clean up after the choice.** When a winner is promoted, delete the prototype surface unless the user asks to keep it.

## Workflow

### Phase 1 — Scope

One thing per run. If the description spans multiple components ("the dashboard"), narrow it: pick the single highest-leverage piece, say which and why, and offer the rest as follow-up runs. Restate the brief in one sentence — what the thing is, where it will live, what it must do.

### Phase 2 — Recon

Before designing anything, map the ground the variants must stand on:

- **Stack**: framework, styling system (Tailwind, CSS modules, vanilla), motion library if any.
- **Tokens**: colors, radii, spacing, fonts, easing/duration variables. Variants use these — every variant should look like it could ship in this product tomorrow.
- **Personality**: playful consumer app or crisp dashboard? This bounds how far the boldest variant may go.
- **Context**: where the piece renders — against what background, beside what neighbors, at what sizes.

If there is no project (empty directory, or the user is just exploring), skip to the standalone branch in Phase 4 and choose a restrained default look: neutral grays, one accent, system font stack.

### Phase 3 — Choose directions

Default **3 variants**; up to 5 when the user asks or the design space is genuinely wide. More than 5 dilutes the comparison.

Before code or sandbox dispatch, declare the round’s divergence in a table with one row per candidate.

| Blind codename | Named divergence axis | Structural move |
| --- | --- | --- |
| Quiet Grid | Layout architecture | Persistent work area beside the queue |
| Signal Stack | Density / hierarchy | Prioritized queue with progressive disclosure |
| Fleeting Dock | Interaction model | Commands in a dock that stays within reach |
| Ledger Lines | Visual grammar | Typographic groupings delineate task states |

Each candidate gets a distinct axis. Reuse an axis only for a declared one-variable model or effort control on an identical brief. Accent and copy swaps do not count.

### Phase 4 — Build the picker harness

Two branches, by what exists:

- **In a project with a dev server** — an isolated route or page (`/prototypes/<slug>`, or the framework's equivalent), one file per variant plus a small harness file. Nothing imports from the prototype surface into production code.
- **No project / static context** — a single self-contained HTML file (inline CSS/JS) the user can open directly in a browser.

The picker's markup, styles, keyboard wiring, and placement come from [PICKER.md](PICKER.md), verbatim — load it now and build exactly that. Beyond the picker itself, the harness must render **one variant at a time, full size, in realistic surrounding context** — a toast needs a page behind it, a card needs siblings, a button needs a form. Publish each interactive web candidate as live HTML. Judge in the `verdict-synthesis` full-size live iframe view with a `0ms` A↔B transition and no thumbnails.

### Phase 5 — Verify and hand off

Run the harness. Confirm every variant renders, every interaction responds, and the console is clean — flip through all of them yourself before showing the user. If browser tooling is available, screenshot each variant.

Hand off the live Verdict deck with blind two-word codenames and its **Axes & Tradeoffs** table. Share the picker URL or path and flip keys as a preview. Wait for the user’s choice.

### Phase 6 — Promote on selection

When the user picks: integrate that variant where it belongs, following the project's existing conventions (file layout, naming, token usage), then delete the prototype surface per Hard Rule 5. For another round, keep the harness and run `riff <winner>`.

**Completion criterion:** the winner renders and responds in its production location on the project's tokens, the project's checks pass, and the prototype surface is deleted (or kept on request) with nothing importing from it.

## Gen 2+ — `riff <winner>`

Take the human operator’s selected survivor traits from the winner and other parents, such as Hero/Footer from Parent A × Body/Typography/Craft from Parent B. Record which parent supplies each trait. Before dispatch, declare fresh crossover and mutation axes in the Phase 3 table. Give each isolated Boat sandbox the exact parent HTML and locked brand assets. Preserve locked marks and declared invariants, recombine the assigned traits, and make the stated mutation. Judge the children blind against the incumbent in Verdict.

## Invocation Variants

| Invocation | Behavior |
| --- | --- |
| `<description>` | Full workflow: scope → recon → 3 variants → picker → wait for choice |
| `<description> x5` | Same, with that many variants (capped at 5) |
| `riff <winner>` | Keep the harness and run a Gen 2+ crossover and mutation round |
| `keep <variant>` | Promote that variant into the codebase and delete the prototype surface |
| `keep <variant>, leave the picker` | Promote, but keep the prototype surface around |

## Tone

Sell each variant honestly — one line on when it wins, one on what it costs. Never pre-pick a favorite in the table; if the user asks which you'd choose, answer with a reason rooted in the product's personality and frequency of use, not aesthetics alone. If two variants converged while you built them, cut one and say so: a picker with two truly distinct directions beats one padded to three.
