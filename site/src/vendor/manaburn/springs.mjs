/**
 * Damped harmonic springs, stepped by semi-implicit Euler at a fixed 240Hz
 * substep, and one shared animation frame that runs every active spring task.
 */
export function spring(k, c, x = 0) {
  return { k, c, x, v: 0, t: x }
}

/** Advance `s` by `dt` seconds; true once it has settled on its target. */
export function stepSpring(s, dt) {
  const h = 1 / 240
  let n = Math.max(1, Math.round(dt / h))
  while (n--) {
    const a = -s.k * (s.x - s.t) - s.c * s.v
    s.v += a * h
    s.x += s.v * h
  }
  return Math.abs(s.v) < 0.02 && Math.abs(s.x - s.t) < 0.02
}

export function snapSpring(s, t) {
  s.t = s.x = t
  s.v = 0
}

const tasks = new Set()
let raf = 0
let last = 0

function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000)
  last = now
  for (const task of tasks) if (task(dt)) tasks.delete(task)
  raf = tasks.size ? requestAnimationFrame(tick) : 0
}

/** Run `task` every frame until it returns true. */
export function runSprings(task) {
  tasks.add(task)
  if (!raf) {
    last = performance.now()
    raf = requestAnimationFrame(tick)
  }
}
