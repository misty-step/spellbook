# Motion

Name the object and what the user should feel. “The pressed key yields under my thumb and returns on release” tells you more than “make it pop”.

- **Pressure.** Try `scale(.97)` on the inner face, not the hit target. A short CSS transition on the resting rule (try `transform 140ms cubic-bezier(.2,.8,.2,1)`) can reverse on release or cancellation. Never delay the action until it finishes.
- **Inertia.** For a dragged sheet, carry release velocity into a near-critically damped spring. More stiffness shortens the trip; raise damping with it to avoid bounce. A new drag takes over at the current position. Restarting a fixed keyframe causes the snap.
- **Continuity.** For a shared item across views, give it a unique `view-transition-name` and wrap the DOM change with `document.startViewTransition` where supported. Otherwise perform the same update directly. Don't animate a whole list just to show one change.

## 2D FLIP for a live sort

Keep the same keyed elements so focus travels with the item. On an untransformed wrapper:

1. **First:** read all visible rectangles, including any in-flight transforms.
2. **Last:** cancel the old animations, commit the new order, then read all final rectangles. Batch reads and writes to avoid a layout per item.
3. **Invert:** with top-left origin, map each nonempty final box back to its first box: translate by `first.left - last.left` and `first.top - last.top`, then scale by the width and height ratios (first over last). Skip scaling text if it distorts.
4. **Play:** before the next paint, animate that transform to identity. A second sort starts from the visible rectangles, never from the previous destination.

For `prefers-reduced-motion: reduce`, skip travel and scaling, not the state change, focus or selected cue. [Interrupt it twice and watch the result](motion-audit.md). If instant is just as clear, delete the animation.
