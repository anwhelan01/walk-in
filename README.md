# Walk-In

<div align="center">

<p align="center">
  <img src="public/og.jpg" alt="Walk-In" width="100%" />
</p>

<p>
  <a href="https://hermes-agent.nousresearch.com/docs/user-guide/bot-mode"><img src="https://img.shields.io/badge/Hermes-Bot_Mode-6d28d9?style=for-the-badge&labelColor=0a0a0a" alt="Hermes Bot Mode" /></a>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&labelColor=0a0a0a&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/license-MIT-fbbf24?style=for-the-badge&labelColor=0a0a0a" alt="MIT" />
  <img src="https://img.shields.io/badge/public-111111?style=for-the-badge&labelColor=0a0a0a" alt="public" />
</p>

</div>


**The field kit for the 33 million.**

Walk into a small business. Find the leak. Fit a crew of agents that close the loop from data → insight → action. Dry-run it on their Tuesday. Leave a quote priced on recovered hours.

Cuban called the job. This is the method.

---

## The thesis

Mark Cuban’s advice to young people in the AI gold rush:

> Learn Claude. Learn agentic workflows. Then walk into underserved businesses and solve their bottlenecks. There are 33 million companies. Nobody to do it for them.

That is the PC-era job, restated. What’s missing is the operating system.

| The tweet | Walk-In |
| --- | --- |
| Learn Claude | Fit a named crew with prompts, tools, guardrails, and a human-in-the-loop |
| Walk in | A street card: opening line, six money questions, a next date — no mention of AI |
| “They need agents” | A leak map with a time and a pound/dollar figure on it |
| Chatbot demo | Dry-run the actual message that would leave the building |
| Day rate | Install + 90-day watch + keep-fitted retainer, priced against recovered hours |

If any part of **data → insight → action** is missing, you have a toy. Night Desk without a calendar is a chatbot. Recare Runner without a send is a spreadsheet.

---

## What it does

1. **Desk** — jobs on the board. Load a sample (Riverside Dental, Hale & Sons Heating) or start a walk-in.
2. **New job** — pick a street (dentist, HVAC, restaurant, estate agency, solicitor, gym, other). Brief the shop. Optionally answer the six money questions. Fit a crew.
3. **Leak map** — demand → convert → deliver → collect → retain → refer. Each leak has severity, hours, money at risk, and which part of the loop is broken.
4. **Crew** — named agents (Night Desk, Quote Runner, Ledger Hound…). SOP, system prompt, tools, guardrails. Copy the prompt. Dry-run on a real inbound.
5. **Quote** — printable proposal: leaks, crew, 30-day fit, investment.
6. **Street card** — phone-in-hand script for the first ten minutes at the counter.
7. **Playbook + trainer** — Cuban’s three prompts, with teeth.

Jobs live in the browser (`localStorage`). No accounts. Currency toggle: GBP / USD.

When `XAI_API_KEY` is present, Grok rewrites the vertical kit so it could only be about *this* shop, and dry-runs produce the actual artifact. When it isn’t, the street kits still stand up.

---

## Streets

| Street | Opening leak |
| --- | --- |
| Dental practice | New-patient DMs sitting overnight |
| HVAC / trades | After-hours boiler calls to voicemail |
| Restaurant | The phone during Saturday service |
| Estate agency | Valuation requests after 6pm |
| Small law firm | Enquiries waiting for a partner |
| Gym / studio | Trial intros rotting in DMs |
| Any other shop | WhatsApp, memory, and a person who “does the admin” |

Kits, questions, and opening lines live in [`src/lib/verticals.ts`](src/lib/verticals.ts).

---

## Stack

- React 19, TanStack Start / Router / Query
- Tailwind v4, Radix, Zustand (persisted desk)
- xAI Chat Completions (`grok-4.5`) for diagnose / dry-run / trainer
- No auth. No database. Jobs are local.

---

## Quick start

```bash
git clone https://github.com/anwhelan01/walk-in.git
cd walk-in
npm install
cp .env.example .env   # optional: set XAI_API_KEY
npm run dev
```

Then open the app, load **Riverside Dental**, dry-run **Night Desk**, open the quote.

| Script | What |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Platform + unit tests |
| `npm run lint` | ESLint |

---

## Docs

- [Architecture](docs/ARCHITECTURE.md) — routes, data, AI, persistence
- [Operator manual](docs/OPERATOR.md) — how to walk in this weekend
- [Vertical kits](docs/VERTICALS.md) — what’s in each street kit

---

## Repo layout

```
src/
  routes/           pages (desk, new job, job workspace, quote, street, playbook, trainer)
  lib/
    verticals.ts    street kits — the product’s brain
    kit.ts          instantiate a kit into a job
    ai.ts           diagnose, discovery, dry-run, trainer (server functions)
    store.ts        Zustand desk
    playbook.ts     in-app playbook copy
  components/       shell, door mark, UI primitives
public/             favicon, share card
docs/               this documentation
```

---

## Licence

MIT. See [LICENSE](LICENSE).

You keep the prompts, the SOPs, and the logs. Walk-In is a field kit, not a hostage login.

---

## Hermes Bot Mode

This desk is a named [Hermes](https://hermes-agent.nousresearch.com/) Bot — own model slot, memory, skills, routines, and `@mentions`.

```bash
# once
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash

# this repo
./scripts/install-hermes-bot.sh
hermes -p walk-in chat
```

In Hermes Desktop the Bot lands under **Bots**. Type `@walk-in` from any chat; group it with the rest of the k3ss roster (`revenue, desks`).

| File | Role |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Project harness Hermes loads at session start |
| [`.hermes/SOUL.md`](.hermes/SOUL.md) | Bot personality |
| [`.hermes/bot.yaml`](.hermes/bot.yaml) | Roster, skills, groups |
| [`.hermes/skills/walk-in/SKILL.md`](.hermes/skills/walk-in/SKILL.md) | Portable skill |

Docs: [Bot Mode](https://hermes-agent.nousresearch.com/docs/user-guide/bot-mode) · [Context files](https://hermes-agent.nousresearch.com/docs/user-guide/features/context-files) · [Skills](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills)
