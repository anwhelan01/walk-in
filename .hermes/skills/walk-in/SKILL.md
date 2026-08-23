---
name: walk-in
description: Fit a Walk-In crew for a shop: leak map, named agents, dry-run, quote priced on recovered hours.
version: 1.0.0
metadata:
  hermes:
    tags: [k3ss, walk-in]
    category: desk
---

# Walk-In

The field kit for the 33 million. Walk in, fit the agents, leave a quote.

## When to use

The operator is working in `walk-in` or @mentions `walk-in`.

## Do

Fit a Walk-In crew for a shop: leak map, named agents, dry-run, quote priced on recovered hours.

## Do not

Violate `.hermes/SOUL.md`. Do not commit secrets. Do not invent live market data, checksums, or Sharpes.

## Project

Load `AGENTS.md` at the repo root. Install the Bot with `./scripts/install-hermes-bot.sh`.

Chat: `hermes -p walk-in chat`
