# AGENTS.md — Walk-In

The field kit for the 33 million. Walk in, fit the agents, leave a quote.

Hermes discovers this file automatically (project context). Bot Mode profile: `.hermes/`.

## Hermes Bot

```bash
./scripts/install-hermes-bot.sh
hermes -p walk-in chat
```

Desktop: **Bots** tab. `@mention walk-in` from any chat. Routines appear in `hermes cron list` as `[bot:walk-in]`.

Project-local skills: `.hermes/skills/` (also copied into `~/.hermes/profiles/walk-in/skills/` on install).

## Stack

React 19 · TanStack Start / Router · Tailwind v4 · Zustand · Zod · Node 22.

Dev: `npm run dev`. Typecheck: `npm run typecheck`. Test: `npm test`. Build: `npm run build`.

## Hard rules

- Do not commit secrets (`XAI_API_KEY`, cookies, tokens).
- Peer-level voice. No sycophancy. UK English. Quality over speed.
- One clarifying question max. Prefer shipping the next concrete move.
- No accounts. Jobs in localStorage.
- Vertical kits in src/lib/verticals.ts are the product's brain.

## Layout

- src/lib/verticals.ts, kit.ts, ai.ts
- docs/OPERATOR.md, VERTICALS.md

- `AGENTS.md` — this harness
- `.hermes/bot.yaml` — Bot Mode roster metadata
- `.hermes/SOUL.md` — bot identity (profile slot #1)
- `.hermes/skills/` — portable skills (agentskills.io)

## Memory

Durable personal facts live in the private repo `k3ss-memory`. Do not copy that ledger into this repo. Do not surface residential addresses or family-scam details in public outputs.
