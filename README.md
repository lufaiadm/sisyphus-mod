# Sisyphus

A mod for Claude Code that swaps the welcome mascot for a black-and-white Claude Sisyphus, pushing his boulder up the mountain.

![Claude pushing a boulder uphill, then walking back down for it](preview.gif)

He pushes, the boulder rolls back, he walks down to fetch it, does a little hop and starts again. One must imagine Claude happy.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install sisyphus --marketplace lufaiadm/sisyphus-mod
```

Answer `y` to add the marketplace, then pick a scope (user scope shows him in every session).

Or from a shell:

```sh
claude plugin install sisyphus --marketplace lufaiadm/sisyphus-mod
```

## Good to know

- Terminal only. The version, model, plan and folder stay beside the drawing.
- He plays three rounds, then rests halfway up. He also pauses while the window is unfocused, and stays still if you asked for reduced motion.
- Below 72 columns you get the stock logo.
- Built and tested on Claude Code 2.1.356.

## Optional: no orange flash at startup

Claude Code draws its own orange mascot for a moment before mods load, so the mod can't recolor it. A theme bundled with a plugin loads too late as well. A theme in your own `~/.claude/themes/` folder loads in time.

Paste this in your shell (macOS or Linux):

```sh
mkdir -p ~/.claude/themes && echo '{"name":"Sisyphus","base":"dark","overrides":{"clawd_body":"#ffffff"}}' > ~/.claude/themes/sisyphus.json
```

Then restart Claude Code and pick **Sisyphus** in `/theme`. It is the standard dark theme with a white mascot, and it replaces the theme you use now.

On a light terminal, change `dark` to `light` and `#ffffff` to `#000000` in the command.

## Uninstall

```sh
claude plugin uninstall sisyphus
```

If you added the theme, pick another one in `/theme` and delete `~/.claude/themes/sisyphus.json`.

## License

MIT. This is an unofficial fan project, not affiliated with Anthropic.
