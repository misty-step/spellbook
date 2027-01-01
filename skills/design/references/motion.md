# Motion

Use [AI for UI](https://aiforui.dev/) vocabulary to specify what moves, what sets it off and how it settles.

- **Press:** ease the inner face to 0.98 scale in about 90 ms and release to rest. Keep the hit box still so feedback never moves the target. Skip motion for repeated keyboard actions.
- **Drag:** track the pointer directly. On release carry velocity into a critically damped spring (damping = 2√(stiffness × mass)). Settle once, without a novelty bounce. For a simple reveal use a short ease-out instead.
- **Reorder:** preserve identity with 2D FLIP. Read First rectangles by stable key, commit layout, read Last rectangles, then Invert with translate(first − last) and scale(first size / last size) from the top left. Play to identity. Batch reads; animate a wrapper, not text, so labels stay sharp and layout runs once.
- **Interrupt:** on new input sample current rendered bounds before cancelling the old animation. Retarget from there, preserving spring velocity. Never queue clicks behind an exit or let a stale completion hide a reopened panel.
- **Reduced motion:** commit final geometry immediately and keep selection and focus visible. The cue must survive without travel.

[Reverse halfway and replay.](motion-audit.md)
