# Which rules should be judgments?

Somewhere in this app a random pick, a word list or a cutoff is deciding what something means. It passes its tests, and a person can see that it’s wrong.

A study app split a prayer after “St.” because a full stop ends a sentence. It also chose at random which words to hide. Both rules shipped.

## Find them

Read every file of the area. Searching for suspicious patterns finds only the rules you already suspect.

Look for code that decides **meaning, quality, relevance, difficulty, taste or what this person needs** by:

- a random pick, a fixed order or the first of a list
- a regular expression, word list or shared letters
- a length, a count or a threshold nobody fitted
- canned text

Run the real function on an input a real person would have. A find needs that input, the rule’s actual output and what a person would have wanted.

Look for the reverse too: a model call that plain code would do as well, sooner and for less.

## Try to disprove each one

Give the finds to someone who didn’t make them. They assume each is wrong, collect at least eight ordinary cases, count how often the rule fails and put the same cases to the proposed model. A rare or harmless mistake is refuted, however silly the rule looks.

In the first audit, 50 of 68 finds held up. Many of the 50 were ordinary bugs: a wrong starting index, a clause missing from a sort. About half needed only code. Check for that before adding a model.

## Move the judgment, keep the guarantee

| Decided by | What |
| --- | --- |
| Code | Money, permissions, limits, arithmetic, exact text, and checking what a model returns |
| A [decision model](../SKILL.md) | Yes or no, one of a few, how much |
| A small writer | Short text or structure drawn from what’s in front of it |
| A reasoning agent | Work that needs sources, tools or several steps |
| A fitted statistical model | What this person’s own history predicts |

Choose the moment as carefully as the model. A judgment made once, when the content is created, can be stored and used instantly and offline. The model picks where a prayer’s lines break; code checks that the pieces still join into the exact text.

Say what happens when the model is slow, unsure or away. Today’s rule is often a good fallback.

## Finish

Every file in the area has been read. Every find is confirmed, refuted or unproven, with its cases. Fix the confirmed ones that hurt people, file the rest, and record which naive-looking rules are right and why, so the next audit can skip them.

Repeat it on apps that have changed since their last audit.
