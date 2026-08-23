# Contributing

Walk-In is a field kit. Changes should make someone better at standing at a counter on a Saturday, not better at talking about AI.

## Before you write code

- If the change is a new agent, it must close **data → insight → action**. Missing any one is a toy.
- If the change is copy, read it out loud. Would you say it to a sceptical owner?
- If the change is a new street, write the opening line first. A leak with a time on it.

## Working on the repo

```bash
npm install
npm run dev
npm run typecheck
```

Street kits: [`src/lib/verticals.ts`](src/lib/verticals.ts). Types: [`src/lib/types.ts`](src/lib/types.ts). Server AI: [`src/lib/ai.ts`](src/lib/ai.ts).

Do not add auth or a database unless the product actually needs accounts. Jobs belong on the operator’s desk.

## Pull requests

Short. What leak this fixes. How you checked (sample job, dry-run, quote print).
