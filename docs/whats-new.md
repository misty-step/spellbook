# What changed

Spellbook is version 0: useful now, still changing. The newest changes come first. Your installed copy changes only when you update it.

## New since 0.7.7

**Find the rules that should be judgments.** Apps fill up with random picks, word lists and cutoffs that decide what something means. One of ours ended a line of a prayer after “St.”. System 1 decisions now has [an audit for them](../skills/system1-decisions/references/rule-audit.md): find each one on a real case, let someone else try to disprove it, then move the judgment to a model and keep the guarantee in code. In its first run, 50 of 68 finds held up, and about half of those needed only a plain fix.

## 0.7.7

**Agents test on a separate machine, never on yours.** Verify now sends all testing, and anything that drives a browser or a desktop, to an isolated [Boat](https://docs.boat.dev) box made for the job. Anywhere else, the agent stops, unless you’ve expressly allowed it for that one task. The ten other skills that open a browser or a desktop app say the same.

**If you don’t use Boat,** expect your agent to stop and ask before it opens a browser.

## 0.7.6

**Nine tenths of the always-on rules are gone.** We gave an agent eight real bugs from our own projects, 48 attempts each with the long rules, a short version and no rules. Every version fixed 47 of 48. So the rules went from 301 words to 23. Two safeguards remain: keep to the budget, and never fake AI. The test couldn’t judge those.

**Reviews ask one plain question.** We hid mistakes in finished work, then checked who noticed. Our review instructions missed just as many as “Review this change”, and turned away more good work. We deleted them.

| Review | Mistakes missed | Good work rejected |
| --- | --- | --- |
| “Review this change” (what we use now) | 2 of 32, at worst 20% | 6 of 32, at worst 35% |
| “Fail it if anything breaks, however minor” (for sign-in, payments and private data) | 0 of 32, at worst 11% | 14 of 32, at worst 61% |
| Our short instructions (not used) | 2 of 32, at worst 20% | 8 of 32, at worst 42% |
| Our long instructions (deleted) | 2 of 32, at worst 20% | 9 of 32, at worst 45% |

**The page checker’s blind spots are written down.** It caught 14 of 24 broken pages, so it could miss up to 61%, and wrongly flagged 0 of 12 good ones, which could still mean up to 24%. It never noticed faint text, overlapping lines, dead links or an empty page.

**Every skill says whether it’s been tested.** So far only Verify’s review question has. We’re keeping the rest, marked “not tested yet”, so nobody loses a skill they use today.

**See it for yourself.** The [evidence page](https://spellbook.mistystep.io/evidence/) shows every result, lists the skills we haven’t tested and tells you how to test your own rules.

**If you relied on the longer rules,** most of their advice on design, writing and proof lives in the design, present and verify skills, which load when a task needs them. Saving visual inspiration to a reference library now happens only when the design skill is in use.

## 0.7.5

**Start with your task.** The home page asks what you’re working on, finds the skill that fits and gives you one command to run. Every skill page opens with the same command.

**Write a clear product brief on the first try.** The [Overmind skill](../skills/overmind/SKILL.md) now teaches by example: a short, complete brief to copy, and a table that turns technical requests into what a person will notice.

**See what good looks like.** The [design](../skills/design/SKILL.md), [presentation](../skills/present/SKILL.md) and [exploration](../skills/design-exploration/SKILL.md) skills each open real finished work and say what to learn from it.

**Know what you’re getting.** [What Spellbook is](../IDENTITY.md) fits on one short page.

**Less to read.** The longest guides are about a quarter shorter, with the same protections:

| Guide | Words before | Words now |
| --- | ---: | ---: |
| Verify | 754 | 569 |
| Animation direction | 723 | 468 |
| Video craft | 627 | 481 |
| Animation review | 461 | 308 |
| Design exploration | 263 | 181 |
| Overmind, with its new worked example | 391 | 695 |
| Design, with links to finished work | 362 | 385 |
| Present, with a link to finished work | 107 | 130 |

Counting every skill and its references, the library went from 17,145 words to 16,045.

**Nothing to change on your side.** Skill names, commands and links still work.

## 0.7.4

Find skills that live in their own projects next to Spellbook’s own, in the library, search and command line. Skills that aren’t ready yet say so and offer no command.

## 0.7.3

Footers are welcome again: the design skill dropped its rule against them. The tool that searches your own design references now matches summaries, colors and fonts.

## 0.7.2

Reviews catch more before release, including broken promises from earlier steps. The film guide settled on one set of tools.

[Every release, with links to the code](https://github.com/misty-step/spellbook/releases)
