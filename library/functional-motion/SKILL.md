---
name: functional-motion
description: "Decide whether an interface should animate, then tune timing, easing and interruption for transitions, gestures and press feedback. Not for: films, video editing, static layout, or typography."
tier: on-demand-specialist
category: design
metadata:
  bucket: positive-craft
  tier: on-demand-specialist
---

# Functional motion

Motion explains a change the eye would otherwise miss. If nothing needs explaining, cut it.

## Whether

| Seen | Do |
| --- | --- |
| Hundreds of times a day, or from the keyboard | No animation. Command menus and shortcuts answer instantly. |
| Often: menus, toggles, tabs | Under 200 ms, or none |
| Occasionally: dialogs, drawers, toasts | 200–300 ms |
| Once: onboarding, a real achievement | Room for delight |

## How

| Weak | Strong | Why |
| --- | --- | --- |
| `transition: all 400ms ease-in` | `transition: transform 180ms cubic-bezier(.2,.8,.2,1)` | Ease-in hides the response in the moment the user is watching. |
| Popover grows from its center, from `scale(0)` | From its trigger, from `scale(.96)` and transparent | Things come from somewhere. Nothing real starts at zero. |
| Keyframes on a toggle | A transition or spring that retargets | A second press mid-flight must reverse from the current position and velocity. |
| Press at `1.0` or `0.9` | Press at about `scale(.97)` | One feels dead, the other mushy. |
| Every row fades up on load | Only the row that changed moves | Staggered entrances make people wait to read. |
| Exit as slow as enter | Exit faster | The user has already decided. |

- Animate transform and opacity. Animating height, top or blur over a large area drops frames on the phone you didn’t test.
- A shared element that moves between two states beats two crossfades.
- Reduced motion removes travel, not information: jump to the result or fade.

## Proof

Record it on a phone-sized viewport and watch at quarter speed. Interrupt halfway, twice. Then remove the animation: if nobody can say what was lost, leave it out.
