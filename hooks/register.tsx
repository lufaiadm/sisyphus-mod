import type { Register } from 'claude-code'

import { H, W } from './scene'

export const register: Register = on => {
  on('ui.render', { component: 'Welcome' }, ($, e, next) => {
    // No room for the mountain and the text: keep the stock logo.
    if (e.surface !== 'terminal' || (e.viewport?.columns ?? 80) < W + 30) return next(e)

    const { Box, Client, Text } = $.ui.resolve(e)
    const { version, model, plan, cwd, agent } = e.props

    return (
      <Box flexDirection="row" gap={2} alignItems="center">
        <Client key="sisyphus" module="./sisyphus.tsx" width={W} height={H / 2} />
        <Box flexDirection="column" flexShrink={1}>
          <Text>
            <Text bold>Claude Code</Text>
            <Text dimColor> v{version}</Text>
          </Text>
          <Text dimColor>{[model, plan].filter(Boolean).join(' · ')}</Text>
          {agent !== null && <Text dimColor>@{agent}</Text>}
          <Text dimColor wrap="truncate-start">{cwd}</Text>
        </Box>
      </Box>
    )
  })
}
