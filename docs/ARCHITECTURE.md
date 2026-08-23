# Architecture

Walk-In is a single-page field kit. One operator, one browser, one high street.

## Request flow

```
Desk  ──new──►  Street picker ──brief──►  Questions (optional) ──fit──►  Job
                                                                          │
                    Map  ·  Crew  ·  30-day fit  ·  Brief  ·  Quote ──────┘
                                                                          │
                                                         Dry-run ◄────────┘
```

## Routes

| Path | File | Role |
| --- | --- | --- |
| `/` | `src/routes/index.tsx` | Desk + thesis + sample jobs |
| `/new` | `src/routes/new.tsx` | Walk-in wizard |
| `/jobs/$id` | `src/routes/jobs.$id.tsx` | Leak map, crew, rollout, brief |
| `/jobs/$id/quote` | `src/routes/jobs.$id.quote.tsx` | Printable proposal (paper) |
| `/street` | `src/routes/street.tsx` | Counter script |
| `/playbook` | `src/routes/playbook.tsx` | Weekend method |
| `/trainer` | `src/routes/trainer.tsx` | Socratic drill |

## Data

Types live in [`src/lib/types.ts`](../src/lib/types.ts).

A **Job** is a brief + discovery answers + diagnosis narrative + bottlenecks + agents + quote + 30-day rollout + dry-run results.

A **Bottleneck** sits on a pipeline stage (`demand | convert | deliver | collect | retain | refer`) with a loop gap (`data | insight | action | all`), hours, and money at risk.

An **AgentSpec** is a callsign, trigger, loop (data / insight / action), SOP, system prompt, tools, guardrails, human-in-the-loop, KPI, and a sample inbound for dry-run.

Jobs are stored with Zustand + `localStorage` (`walk-in-desk`). No `user_id`. No server database. Hydration is skipped on SSR and rehydrated once on the client so a walk-in is not wiped by a late persist snapshot.

## Kits → jobs

[`src/lib/verticals.ts`](../src/lib/verticals.ts) is the product brain: seven streets, each with opening line, six questions, bottlenecks, agents, quote heuristics, and a four-week rollout.

[`src/lib/kit.ts`](../src/lib/kit.ts) instantiates a kit into a Job, substituting the shop name and currency. [`src/lib/samples.ts`](../src/lib/samples.ts) pins two finished jobs (`WI-RIV01`, `WI-HALE1`).

## AI (optional)

[`src/lib/ai.ts`](../src/lib/ai.ts) — TanStack `createServerFn`, xAI Chat Completions, model `grok-4.5`.

| Fn | When | Timeout | Fallback |
| --- | --- | --- | --- |
| `diagnoseWalkIn` | Fit the crew | 18s | Kit with names swapped |
| `draftDiscovery` | Money questions | 8s | Street’s six questions |
| `runDryRun` | Crew → Dry-run | 8s | House-voice SMS + queued actions |
| `tutorTurn` | Trainer send | 10s | Offline drill prompt |

Calls are user-initiated. `max_tokens` is capped. The API key is server-only (`process.env.XAI_API_KEY`). Diagnose uses structured outputs (`json_schema`, strict) so a bad parse falls back to the kit rather than a half-job.

The diagnose prompt treats the kit as a starting point and asks the model to rewrite it so it could only be about *this* business.

## Quotes

Install + 90-day watch monthly + lower keep-fitted monthly. Recovered hours and recovered monthly are conservative (about 70% of listed hours, 35% of listed money at risk). Terms always say: they keep every prompt, SOP, and log.

## UI

Tokens in [`src/styles.css`](../src/styles.css): near-black workshop (`#0c0c0b`), bone (`#f2efe8`), pale steel (`#c9cfc8`). Instrument Serif + Instrument Sans. Quote view is paper-on-ink and print-ready.

## What this is not

- Not a multi-tenant SaaS. One operator’s desk.
- Not an agent runtime. It specifies and dry-runs; wiring to a real inbox/calendar is the install week.
- Not a chatbot factory. If the action does not leave the building, it is not a fitted agent.
