# snake-game

The start of a Snake game on [Bun](https://bun.com) and TypeScript. So far `ui/` is a small Bun HTTP server:

| Route | What it returns |
|-------|-----------------|
| `/` | `view/index.html`, a page titled "Snake Game" (no game yet) |
| `/health` | `All fine` |

It adds CORS headers and logs each request's URL and user agent.

## Run it

```bash
cd ui
bun install
bun run dev    # bun run index.ts, on http://localhost:2323
```

For a Go version, see [snake-game.go](https://github.com/AbiXnash/snake-game.go).
