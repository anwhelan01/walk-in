# Vertical kits

Each street kit is a full job waiting for a shop name. Source of truth: [`src/lib/verticals.ts`](../src/lib/verticals.ts).

Every kit has:

- Opening line (the leak, not “AI”)
- Six money questions
- Close (a next date)
- 4–5 bottlenecks on the demand → refer pipeline
- 4 agents with loop, SOP, prompt, tools, guardrails
- Quote heuristics (install / watch / keep-fitted)
- 30-day rollout

Money figures are conservative and in GBP inside the kit, then scaled for USD.

## Dental — *the high-street dentist*

**Leak:** after-hours new-patient DMs, paper recare, one-way confirmations, treatment plans that die in the car park.

| Agent | Job |
| --- | --- |
| Night Desk | Same-hour reply, two consult slots, emergencies escalated |
| Recare Runner | Overdue hygiene, ranked, messaged, slotted |
| Chair Guard | 48h / 3h confirm; release the chair by 10:00 |
| Plan Closer | Same-day recap, day-3 options, day-7 last look. No invented discounts |

Sample job: **Riverside Dental**, Chorley.

## HVAC / trades — *the van that never stops*

**Leak:** voicemail at 9:40pm, quotes in a notes app until Thursday, silent maybes, Sunday invoicing.

| Agent | Job |
| --- | --- |
| Night Line | Text back in minutes, postcode, on-call or first slot |
| Quote Runner | Same-day quote from the voice note and price book |
| Afterthought | Day-3 useful follow-up. No third chase. No panic discount |
| Ledger Hound | Invoice the day the job is signed off |

Sample job: **Hale & Sons Heating**, Bolton.

## Restaurant — *the room that should be full on Tuesdays*

**Leak:** phone during service, soft midweek, Saturday no-shows, reviews a fortnight late.

| Agent | Job |
| --- | --- |
| Booker | Missed-call bookings, no overbook |
| Midweek | Invite the regulars who actually sit Tue/Wed |
| Cover Guard | Two-way confirm; waitlist at 16:00 |
| Review Steward | Same-night ask, same-day reply. Owner on 1–2 stars |

## Estate agency — *the board on the high street*

**Leak:** valuation requests unread until morning, 72 hours of silence after the sofa chat, tyre-kickers on Saturday.

| Agent | Job |
| --- | --- |
| Night Desk | Two valuation times before breakfast. No fee quotes |
| Instruct | Same night / day 2 / day 3. Then stop |
| Qualifier | Five questions before a viewing is booked |
| Vendor Note | Every vendor, every Sunday, especially if nothing happened |

## Small law firm — *the solicitor who still types every letter*

**Leak:** enquiries waiting for a partner, files with no next action, bills that need courage.

| Agent | Job |
| --- | --- |
| Enquiry Clerk | Same-day useful reply. Never legal advice |
| Matter Chaser | Monday: every file has a dated next action |
| Bill Finisher | Time entries → a narrative a human will send |
| Scope | Same-day scope after a consult, two touches, stop at day 7 |

A bot does not practise law. A clerk closes the loop around the law.

## Gym / studio — *the 6am class that should be waitlisted*

**Leak:** intros in DMs, no second session, week-six fade, empty 10am.

| Agent | Job |
| --- | --- |
| Night Desk | Same-hour answer, two intro slots, rate card only |
| Second Session | Book the next before they leave the first |
| Fade Watch | Swipe drop → coach check-in. Coach always sends |
| Class Filler | Invite people who actually come at that time |

## Other — *the business that still runs on WhatsApp*

Generic professional-services kit: Night Desk, Quote Runner, Ledger Hound, Quiet Flag. Use it only until you have earned a real street.

## Adding a street

1. Add a `Vertical` (label, opening, questions, close).
2. Add a `VerticalKit` (bottlenecks, agents, quote, rollout).
3. Wire `id` into `VerticalId` in `src/lib/types.ts`.
4. Write the opening line as a leak with a time on it. If you cannot, you do not have a street yet.
