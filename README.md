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

Claude Code draws its own mascot for a moment before mods load. To make that one white too, save this as `~/.claude/themes/sisyphus.json`, then pick **Sisyphus** in `/theme`:

```json
{
  "name": "Sisyphus",
  "base": "dark",
  "overrides": { "clawd_body": "#ffffff" }
}
```

On a light terminal, use `"base": "light"` and a dark color instead.

## Uninstall

```sh
claude plugin uninstall sisyphus
```

## License

MIT. This is an unofficial fan project, not affiliated with Anthropic.
