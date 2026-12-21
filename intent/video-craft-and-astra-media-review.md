# Video Craft Skill & Native Audio/Video Review with Astra

Raise Misty Step's video and motion media bar to the same engineering and review rigor as our code and UI, while honoring Spellbook v0.6.0's lean, positive-craft standard (~500 tokens per skill, zero bloated rulebooks).

## User Stories & Experience

1. **Lean `video-craft` skill (`skills/video-craft/SKILL.md`):**
   - Give builders and creative agents a concise, positive-craft guide for producing product launch videos, promos, and teasers that look and feel human-edited.
   - Pair real product footage with frontier video models (Kling motion shots through Higgsfield; other video models through OpenRouter after checking live model IDs and pricing) rather than crude programmatic slideshow exports or monotone synthetic narrations.
   - Teach editorial flow across cuts—opening with an unmistakable visual hook in the first two seconds, carrying motion and sound across transitions (J-cuts/L-cuts, rhythmic beat changes, intentional audio pacing), and referencing our visual/media exemplars rather than rigid ban lists.
   - Require every candidate render to pass an isolated blind critique from **`gpt-6.3-astra`** inspecting the rendered MP4 natively (both video and audio tokens) before publication.

2. **Native video & audio review in `verify` (`skills/verify/SKILL.md`):**
   - Add a crisp, concise note in `verify` instructing reviewers evaluating launch videos, product walkthroughs, and Simulacra recordings to leverage `gpt-6.3-astra`'s native audio+video perception so pacing, sound, motion continuity, and real user friction are judged directly rather than from isolated screenshots alone.

3. **Catalog & site sync (`spellbook.mistystep.io`):**
   - Surface `video-craft` cleanly in Spellbook's skill catalog and website with Light/Dark and mobile parity, bumping the release version cleanly.
