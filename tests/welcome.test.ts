import { expect, test } from 'claude-code/testing'

const props = { version: '2.1.0', model: 'Opus', plan: 'Max', cwd: '~/x', agent: null, isLive: true }

test('draws the scene and the logo lines', async $ => {
  const ui = await $.ui.mount({ plugin: 'sisyphus', surface: 'terminal', component: 'Welcome', props })
  expect(await ui.find({ type: 'Text', text: /Claude Code/ })).toBeDefined()
  expect(await ui.find({ type: 'Text', text: /~\/x/ })).toBeDefined()
  expect((await ui.findAll({ type: 'Text', text: /█/, in: 'sisyphus' })).length > 5).toBe(true)
  await ui.unmount()
})
