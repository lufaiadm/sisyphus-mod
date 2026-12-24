// The scene in pixels: 0 empty, 1 Claude, 2 boulder, 3 boulder cracks, 4 mountain.
// Two pixels per terminal row (half blocks), so each one is nearly square.
export const W = 42
export const H = 18

const PUSH = [
  ['.########.', '.##.###.#.', '.#########', '##########', '.########.', '..#.#.#.#.'],
  ['.########.', '.##.###.#.', '.#########', '##########', '.########.', '.#.#.#.#..'],
]
const WALK = [
  ['.########.', '.#.###.##.', '.########.', '##########', '.########.', '..#.#.#.#.'],
  ['.########.', '.#.###.##.', '.########.', '##########', '.########.', '.#.#.#.#..'],
]

const R = 4
const GAP = 13 // from Claude's left edge to the boulder's center
const TOP = W - GAP - R - 1 // Claude's last x

const PUSH_TICKS = TOP * 3
const PAUSE = 8
const ROLL = 20
const WATCH = 6
const DOWN = TOP * 2
const HOP = 8
export const CYCLE = PUSH_TICKS + PAUSE + ROLL + WATCH + DOWN + HOP

// The still frame: halfway up.
export const STILL = Math.round(PUSH_TICKS * 0.6)

const ground = (x: number) => 1 + Math.floor(Math.max(0, Math.min(W - 1, x)) / 5)

type Pose = { x: number; rock: number; lift: number; sprite: readonly string[] }

function pose(tick: number): Pose {
  let t = tick % CYCLE
  const step = (sprites: readonly string[][], n: number) => sprites[n % 2]!

  if (t < PUSH_TICKS) {
    const x = Math.floor(t / 3)
    return { x, rock: x + GAP, lift: 0, sprite: step(PUSH, x) }
  }
  t -= PUSH_TICKS
  if (t < PAUSE) return { x: TOP, rock: TOP + GAP, lift: 0, sprite: PUSH[0]! }
  t -= PAUSE
  if (t < ROLL) {
    const p = (t + 1) / ROLL
    return { x: TOP, rock: TOP + GAP - Math.round(TOP * p * p), lift: 0, sprite: WALK[0]! }
  }
  t -= ROLL
  if (t < WATCH) return { x: TOP, rock: GAP, lift: 0, sprite: WALK[0]! }
  t -= WATCH
  if (t < DOWN) {
    const x = TOP - Math.floor(t / 2)
    return { x, rock: GAP, lift: 0, sprite: step(WALK, x) }
  }
  t -= DOWN
  // A little hop before starting over: one must imagine Sisyphus happy.
  return { x: 0, rock: GAP, lift: t % 4 < 2 ? 1 : 0, sprite: PUSH[0]! }
}

export function scene(tick: number): number[][] {
  const { x, rock, lift, sprite } = pose(tick)
  const px = Array.from({ length: H }, () => new Array<number>(W).fill(0))
  const set = (cx: number, up: number, v: number) => {
    const row = px[H - 1 - up]
    if (row !== undefined && cx >= 0 && cx < W) row[cx] = v
  }

  for (let cx = 0; cx < W; cx++) {
    for (let up = 0; up < ground(cx); up++) set(cx, up, 4)
  }

  const angle = rock / R
  const cy = ground(rock) + R
  for (let dy = -R; dy <= R; dy++) {
    for (let dx = -R; dx <= R; dx++) {
      if (dx * dx + dy * dy > R * R + 2) continue
      // The cracks turn with the boulder, so it visibly rolls.
      const u = dx * Math.cos(angle) - dy * Math.sin(angle)
      const v = dx * Math.sin(angle) + dy * Math.cos(angle)
      const isCrack = Math.hypot(u - 1.8, v - 0.8) < 1.1 || Math.hypot(u + 1.6, v + 1.6) < 0.8
      set(rock + dx, cy + dy, isCrack ? 3 : 2)
    }
  }

  const base = ground(x + 5) + lift
  sprite.forEach((line, i) => {
    for (let i2 = 0; i2 < line.length; i2++) {
      const up = base + sprite.length - 1 - i
      if (line[i2] === '#') set(x + i2, up, 1)
      else if (i === 1 && i2 > 1 && i2 < 8) set(x + i2, up, 0) // eyes
    }
  })
  return px
}
