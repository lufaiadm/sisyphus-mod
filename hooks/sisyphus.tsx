import type { ClientModule } from 'claude-code'

import { CYCLE, H, STILL, W, scene } from './scene'

type State = { tick: number }

const COLORS = [undefined, 'text', '#9a9a9a', '#5c5c5c', '#6e6e6e'] as const
const CYCLES = 3 // after that he rests halfway up
const LAST = CYCLE * CYCLES + STILL

const Sisyphus: ClientModule<null, State> = (_, surface) => {
  const { Box, Text } = surface.elements

  if (surface.state === undefined) {
    let tick = 0
    surface.setState({ tick })
    const stop = surface.every(90, () => {
      if (surface.isMotionReduced || !surface.isWindowFocused) return
      tick += 1
      surface.setState({ tick })
      if (tick >= LAST) stop()
    })
  }

  const px = scene(surface.isMotionReduced ? STILL : (surface.state?.tick ?? 0))
  const rows = []
  for (let y = 0; y < H; y += 2) {
    const runs: { top: number; bottom: number; n: number }[] = []
    for (let x = 0; x < W; x++) {
      const top = px[y]![x]!
      const bottom = px[y + 1]![x]!
      const last = runs[runs.length - 1]
      if (last !== undefined && last.top === top && last.bottom === bottom) last.n += 1
      else runs.push({ top, bottom, n: 1 })
    }
    rows.push(
      <Text wrap="clip">
        {runs.map(({ top, bottom, n }) => {
          if (top === 0 && bottom === 0) return <Text>{' '.repeat(n)}</Text>
          if (top === bottom) return <Text color={COLORS[top]}>{'█'.repeat(n)}</Text>
          if (top === 0) return <Text color={COLORS[bottom]}>{'▄'.repeat(n)}</Text>
          if (bottom === 0) return <Text color={COLORS[top]}>{'▀'.repeat(n)}</Text>
          return (
            <Text color={COLORS[top]} backgroundColor={COLORS[bottom]}>
              {'▀'.repeat(n)}
            </Text>
          )
        })}
      </Text>,
    )
  }
  return <Box flexDirection="column">{rows}</Box>
}

export default Sisyphus
