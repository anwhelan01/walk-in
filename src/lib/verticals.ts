import type {
  AgentSpec,
  Bottleneck,
  BusinessBrief,
  Currency,
  Quote,
  RolloutWeek,
  VerticalId,
} from "./types";

export interface Vertical {
  id: VerticalId;
  label: string;
  street: string;
  blurb: string;
  sizeHint: string;
  brokenPlaceholder: string;
  openingLine: string;
  questions: string[];
  closeLine: string;
}

export const VERTICALS: Vertical[] = [
  {
    id: "dental",
    label: "Dental practice",
    street: "The high-street dentist",
    blurb: "Chairs fill from DMs, recalls and word of mouth — all of it leaking after 6pm.",
    sizeHint: "2–4 chairs, 1–2 dentists, a receptionist who is also the whole office",
    brokenPlaceholder:
      "New-patient DMs sit overnight. Hygiene recalls are a paper list. No-shows around 15–20%. Treatment plans explained once, never followed up.",
    openingLine:
      "I’m not here to sell you software. I’m here to stop the new-patient enquiry that came in at 7:12pm from going to the practice down the road.",
    questions: [
      "What happens to a new-patient message that arrives after you lock up?",
      "How many hygiene patients are overdue right now — and who is ringing them?",
      "What’s your no-show rate on a normal week?",
      "When you present a treatment plan, what happens if they say they need to think about it?",
      "Who asks for the Google review, and when?",
      "If I sat on reception for a day, which pile would I hate the most?",
    ],
    closeLine:
      "Give me one week of your enquiry log and I’ll come back with the three agents that pay for themselves before the second month.",
  },
  {
    id: "hvac",
    label: "HVAC / trades",
    street: "The van that never stops",
    blurb: "Emergency calls, quotes that go cold, invoices that wait until Friday.",
    sizeHint: "1–8 vans, a partner who quotes, a partner who fixes",
    brokenPlaceholder:
      "After-hours boiler calls go to voicemail. Quotes sit in drafts. ‘I’ll think about it’ never gets a second touch. Invoicing waits until the weekend.",
    openingLine:
      "I’m not here to talk AI. I’m here about the boiler call you missed at 9:40 last night that went to the firm with the bigger van livery.",
    questions: [
      "Who picks up a call after 6pm, and what happens if nobody does?",
      "How long from site visit to a written quote in the customer’s hand?",
      "What happens to a quote that isn’t accepted in 48 hours?",
      "When is the invoice actually sent — site, van, or Sunday night?",
      "How do you decide who to chase this week?",
      "Where do five-star jobs go to die instead of becoming reviews?",
    ],
    closeLine:
      "I fit a night line, a quote runner and a ledger hound. You keep the trade. I close the loop.",
  },
  {
    id: "restaurant",
    label: "Restaurant",
    street: "The room that should be full on Tuesdays",
    blurb: "Covers, no-shows, supplier chaos, reviews answered a fortnight late.",
    sizeHint: "30–80 covers, owner on the pass, one FOH lead",
    brokenPlaceholder:
      "Phone rings out during service. Tuesday covers are soft. No-shows on Saturday. Reviews sit unanswered. Regulars aren’t recognised.",
    openingLine:
      "I’m not pitching a chatbot. I’m pitching the eight covers you lose every Tuesday because nobody answered the phone during Saturday’s rush.",
    questions: [
      "What happens to a booking call during Saturday service?",
      "How do you fill a soft Tuesday — and who owns it?",
      "What’s your Saturday no-show rate?",
      "How quickly do you reply to a Google review?",
      "Do regulars get recognised without someone being on?",
      "Where does a supplier invoice live before it gets paid?",
    ],
    closeLine:
      "I fit a booker, a midweek filler and a review steward. You cook. The room fills.",
  },
  {
    id: "estate",
    label: "Estate agency",
    street: "The board on the high street",
    blurb: "Valuations that go cold, vendors who ghost, listings that never get a second push.",
    sizeHint: "2–12 negotiators, a principal who still does valuations",
    brokenPlaceholder:
      "Valuation leads sit in a shared inbox. Vendors go quiet after the first viewing weekend. Applicants aren’t qualified before they book.",
    openingLine:
      "I’m here about the valuation request that came in at 8:03pm and was still unread when you unlocked at nine.",
    questions: [
      "How fast does a valuation request get a human reply — evenings included?",
      "What happens in the 72 hours after a valuation if they don’t instruct?",
      "How are applicants qualified before a viewing?",
      "Who chases a vendor after a quiet weekend of viewings?",
      "Where do old applicants go — dead list, or a drip?",
      "What does a five-star sale do besides a bottle of wine?",
    ],
    closeLine:
      "Night desk on the leads, a 72-hour instruct sequence, a viewing qualifier. That’s the crew.",
  },
  {
    id: "law",
    label: "Small law firm",
    street: "The solicitor who still types every letter",
    blurb: "Enquiries that stall, matters with no next action, bills that wait for courage.",
    sizeHint: "2–15 fee earners, a practice manager drowning in admin",
    brokenPlaceholder:
      "New enquiries wait for a partner to ‘have a look’. Matters go quiet between hearings. Time recording is Friday fiction. Bills go out late.",
    openingLine:
      "I’m not replacing a solicitor. I’m stopping a £4,000 matter enquiry from going cold because nobody sent the scope email until Thursday.",
    questions: [
      "Who triages a new enquiry, and how long until the client hears anything useful?",
      "What does ‘the matter is in hand’ actually mean on a Tuesday afternoon?",
      "When is time recorded — as you go, or on Friday in a panic?",
      "How many bills are sitting unsent because someone hasn’t written the narrative?",
      "What happens after a consult if they don’t instruct?",
      "Where does conflict / AML actually live — a spreadsheet?",
    ],
    closeLine:
      "An enquiry clerk, a matter chaser, a bill finisher. Partners do law. The loop does the rest.",
  },
  {
    id: "gym",
    label: "Gym / studio",
    street: "The 6am class that should be waitlisted",
    blurb: "Trials that don’t convert, members who fade at week six, front desk that is a bottleneck.",
    sizeHint: "200–800 members, 4–12 coaches, owner on the floor",
    brokenPlaceholder:
      "Trial intros sit in DMs. No-shows on first PT. Members ghost after week six. Front desk is the entire CRM.",
    openingLine:
      "I’m here about the twelve trial intros in your Instagram DMs that nobody answered before the 6am class.",
    questions: [
      "What happens to a ‘how much is membership?’ DM after 8pm?",
      "Of last month’s trials, how many joined — and who chased the rest?",
      "When does a member start fading, and who notices?",
      "What’s the no-show rate on intro PT sessions?",
      "How do you fill a quiet 10am class?",
      "Who asks for the story/review after a transformation?",
    ],
    closeLine:
      "A night desk on intros, a six-week fade watcher, a class filler. Coaches coach.",
  },
  {
    id: "other",
    label: "Any other shop",
    street: "The business that still runs on WhatsApp",
    blurb: "If they have a queue, a quote, an invoice or a regular — they have a leak.",
    sizeHint: "Owner-operated, 2–30 people, one person who ‘does the admin’",
    brokenPlaceholder:
      "Leads live in WhatsApp. Quotes go out late. Follow-up is memory. Invoices wait. Reviews are luck.",
    openingLine:
      "I’m not here to digitise you. I’m here to find the one leak that is already costing a salary, and fit an agent on it this month.",
    questions: [
      "Where does a new enquiry land after hours — and who sees it first?",
      "How long from ‘interested’ to a written number in their hand?",
      "What happens to a maybe after 48 hours?",
      "When does the invoice actually leave the building?",
      "Who notices a regular has gone quiet?",
      "If I worked your front desk for a day, which tab would I never close?",
    ],
    closeLine:
      "Pick the leak that hurts. We fit one agent in week one. The other two earn the retainer.",
  },
];

export function verticalById(id: VerticalId) {
  return VERTICALS.find((v) => v.id === id) ?? VERTICALS[VERTICALS.length - 1]!;
}

export interface KitBottleneck {
  stage: Bottleneck["stage"];
  title: string;
  leak: string;
  evidence: string;
  weeklyHoursLost: number;
  monthlyMoneyAtRisk: number;
  severity: Bottleneck["severity"];
  loopGap: Bottleneck["loopGap"];
  agentName: string;
}

export interface KitAgent {
  name: string;
  role: string;
  trigger: string;
  loop: AgentSpec["loop"];
  sop: string[];
  systemPrompt: string;
  tools: string[];
  guardrails: string[];
  humanInTheLoop: string;
  kpi: string;
  dryRunSample: string;
}

export interface VerticalKit {
  narrative: string;
  bottlenecks: KitBottleneck[];
  agents: KitAgent[];
  quote: Omit<Quote, "includedAgentIds">;
  rollout: RolloutWeek[];
}

const SHARED_ROLLOUT = (name: string): RolloutWeek[] => [
  {
    week: 1,
    title: "Wire the desk",
    items: [
      `Sit with ${name} for a half-day. Pull the last 30 days of enquiries, no-shows and unsent follow-ups.`,
      "Stand up the night desk on the noisiest inbound channel (DM, missed-call, form).",
      "Agree the human-in-the-loop: who signs off before anything leaves the building.",
    ],
  },
  {
    week: 2,
    title: "Fit the converter",
    items: [
      "Turn the quote / plan / trial sequence on. Every ‘maybe’ gets a dated next action.",
      "Dry-run five real cases in front of the owner. Rewrite tone until it sounds like them.",
      "Instrument the KPI: hours saved and money recovered, not ‘messages sent’.",
    ],
  },
  {
    week: 3,
    title: "Collect and retain",
    items: [
      "Invoice / recare / fade-watch goes live. No silent piles.",
      "Morning digest: what the crew did overnight, what still needs a human.",
      "Kill one manual ritual the owner still does out of habit.",
    ],
  },
  {
    week: 4,
    title: "Close the loop",
    items: [
      "Review steward on. Five-star work becomes five-star proof the same day.",
      "Show the 30-day scoreboard. Decide which agent graduates to unsupervised.",
      "Lock the retainer. Book the next vertical leak for month two.",
    ],
  },
];

function quoteFor(
  install: number,
  monthly: number,
  recoveredMonthly: number,
  recoveredHoursWeekly: number,
  currency: Currency,
): Omit<Quote, "includedAgentIds"> {
  const unit = currency === "GBP" ? "£" : "$";
  return {
    install,
    monthly,
    months: 3,
    thenMonthly: Math.round(monthly * 0.7),
    recoveredMonthly,
    recoveredHoursWeekly,
    terms: `Install ${unit}${install.toLocaleString()} covers discovery, the first crew of agents, and 30 days on-site (or on-call). Then ${unit}${monthly.toLocaleString()}/month for 90 days while we watch the loop. After that ${unit}${Math.round(monthly * 0.7).toLocaleString()}/month to keep the crew fitted. Cancel with 14 days. You keep every prompt, SOP and log.`,
  };
}

export const KITS: Record<VerticalId, VerticalKit> = {
  dental: {
    narrative:
      "A dental practice does not have an ‘AI problem’. It has a night-time enquiry problem, a recare problem, a no-show problem and a treatment-plan follow-up problem. Reception is one person doing five jobs. The loop from data → insight → action is broken after 6pm and between visits. Fit a crew that works the hours the practice is closed, and the chairs fill themselves.",
    bottlenecks: [
      {
        stage: "demand",
        title: "Night-time new-patient enquiries",
        leak: "Instagram DMs, website forms and missed calls sit until morning. The practice down the road replies at 7:14pm and books them.",
        evidence: "Typical 4-chair practice: 8–15 after-hours enquiries a week, half unreplied within 12 hours.",
        weeklyHoursLost: 4,
        monthlyMoneyAtRisk: 6400,
        severity: "critical",
        loopGap: "action",
        agentName: "Night Desk",
      },
      {
        stage: "retain",
        title: "Hygiene recare is a paper list",
        leak: "Overdue recare lives in a drawer. Reception rings when they ‘have a minute’. High-value patients drift to another practice.",
        evidence: "A 4-chair book usually hides 60–120 overdue hygiene patients.",
        weeklyHoursLost: 5,
        monthlyMoneyAtRisk: 3800,
        severity: "high",
        loopGap: "all",
        agentName: "Recare Runner",
      },
      {
        stage: "deliver",
        title: "No-shows nobody confirmed",
        leak: "SMS templates go out. Nobody watches who didn’t tap confirm. Empty chairs at 2pm.",
        evidence: "15–20% no-show on new patients is common when confirmations are one-way.",
        weeklyHoursLost: 6,
        monthlyMoneyAtRisk: 4200,
        severity: "high",
        loopGap: "insight",
        agentName: "Chair Guard",
      },
      {
        stage: "convert",
        title: "Treatment plans that die in the car park",
        leak: "Plan is explained once, printed, and never followed up. The ‘I’ll think about it’ is treated as a no.",
        evidence: "Even a 10% lift on presented plans is a new implant or aligner case a month.",
        weeklyHoursLost: 2,
        monthlyMoneyAtRisk: 5000,
        severity: "critical",
        loopGap: "action",
        agentName: "Plan Closer",
      },
      {
        stage: "refer",
        title: "Reviews only if someone remembers",
        leak: "Happy visits walk out. Nobody asks. The one angry patient always finds Google.",
        evidence: "Practices that ask same-day outperform neighbours on Maps within a quarter.",
        weeklyHoursLost: 1,
        monthlyMoneyAtRisk: 1200,
        severity: "medium",
        loopGap: "action",
        agentName: "Review Steward",
      },
    ],
    agents: [
      {
        name: "Night Desk",
        role: "Closes inbound new-patient enquiries the hours the practice is locked.",
        trigger: "New DM, web form, or missed call after closing, or any enquiry older than 20 minutes with no human reply.",
        loop: {
          data: "Channel, time, what they asked, existing patient match, next open new-patient slot.",
          insight: "Intent (emergency / new patient / price shopper) and whether a slot this week exists.",
          action: "Draft a same-hour reply in the practice voice, offer two slots, log source, flag true emergencies.",
        },
        sop: [
          "Read the message. Classify: emergency, new patient, existing, spam.",
          "Emergencies: reply with the out-of-hours number and flag the on-call dentist.",
          "New patients: answer the actual question in two sentences, then offer two consult slots.",
          "Never quote clinical advice. Never discount. Never invent availability.",
          "Queue the reply for reception sign-off unless unsupervised mode is on.",
        ],
        systemPrompt:
          "You are Night Desk for a dental practice. You reply to inbound enquiries in the practice’s voice: warm, short, no slang, no emoji. You never give clinical advice. You never invent prices or availability — you only offer slots you were given. You always end with a clear next step (book A or B, or call this number). If it is a swelling, trauma or uncontrolled bleeding, you treat it as emergency and do not book a routine consult.",
        tools: ["inbox.read", "calendar.freeSlots", "patient.lookup", "reply.draft", "owner.flag"],
        guardrails: [
          "No clinical advice",
          "No invented availability",
          "Emergencies escalate, never wait",
          "Human sign-off until week 3",
        ],
        humanInTheLoop: "Reception approves the first 30 replies. After that, unsupervised except emergencies and price objections.",
        kpi: "Median first-reply under 12 minutes after hours. New-patient consults booked from after-hours enquiries.",
        dryRunSample:
          "Instagram DM, 19:12, from Sarah M: ‘Hi do you take new NHS patients? I’ve got a broken tooth and work nearby. Can you see me this week?’",
      },
      {
        name: "Recare Runner",
        role: "Every morning, who is overdue, by how much, and the message that gets them back in.",
        trigger: "06:45 daily. Also whenever a hygiene slot opens tomorrow or the day after.",
        loop: {
          data: "Last hygiene date, outstanding treatment, value, preferred days, previous no-shows.",
          insight: "Rank by clinical risk × chair value × likelihood to book.",
          action: "Draft a personal recare message and, if a slot is open, offer it.",
        },
        sop: [
          "Build the overdue list. Drop anyone contacted in the last 10 days.",
          "Rank. Top 15 get a message today. Rest wait.",
          "Tone: ‘it’s time’, not ‘you’re late’.",
          "If they decline twice, park for 90 days and tell the dentist.",
        ],
        systemPrompt:
          "You are Recare Runner. You write short recare messages for overdue hygiene patients. You sound like the receptionist they already know. You never guilt. You offer a real slot when you have one. You stop after two declines.",
        tools: ["pms.overdue", "calendar.freeSlots", "sms.draft", "do-not-contact.check"],
        guardrails: ["Two-touch cap", "No clinical scare language", "Respect DNC"],
        humanInTheLoop: "Week 1: every message approved. Then unsupervised except high-value perio patients.",
        kpi: "Overdue recare list shrinking week-on-week. Hygiene utilisation above 90%.",
        dryRunSample:
          "Patient: James O’Neill. Last hygiene 11 months ago. Usually Thursday mornings. Outstanding: nothing. Last visit notes: ‘anxious but chats about his dog’.",
      },
      {
        name: "Chair Guard",
        role: "Two-way confirmations at 48h and 3h so empty chairs are refilled the same morning.",
        trigger: "48 hours and 3 hours before every appointment, plus any unconfirmed at 09:00.",
        loop: {
          data: "Appointment, confirm status, travel time if known, previous no-show flag.",
          insight: "Who is a risk, which chairs can still be filled today.",
          action: "Confirm, reschedule, or release the chair to Recare Runner.",
        },
        sop: [
          "48h: tap-to-confirm. 3h: reminder with the same link.",
          "Unconfirmed at 09:00: call script for reception, then release if still silent by 10:00.",
          "Freed chairs go to Recare Runner immediately.",
        ],
        systemPrompt:
          "You are Chair Guard. You confirm appointments. You are brief. You make rescheduling easier than not turning up. You never shame a no-show.",
        tools: ["calendar.read", "sms.confirmLink", "pms.noShowFlag", "recare.offerSlot"],
        guardrails: ["No shame", "Release chairs by 10:00", "Never double-book"],
        humanInTheLoop: "Reception handles the live phone chase. The agent prepares the list and the texts.",
        kpi: "No-show rate down 6+ points in 30 days. Same-day fill rate on released chairs.",
        dryRunSample:
          "Tomorrow 14:20, new patient ‘A. Khan’, booked via Instagram, no confirmation tap, previous missed consult three months ago at another number in the household.",
      },
      {
        name: "Plan Closer",
        role: "Three-touch follow-up after a treatment plan is presented, with the actual numbers.",
        trigger: "Plan marked ‘presented, not accepted’ or 24 hours after a consult with a printed plan.",
        loop: {
          data: "Plan items, total, finance options, what they said in the chair, next available start.",
          insight: "Likely objection (money, fear, time) from the notes.",
          action: "A dated sequence: same-day recap, day-3 finance/options, day-7 last look.",
        },
        sop: [
          "Same day: recap in their words, attach the plan, one question.",
          "Day 3: finance or a smaller first phase if notes mention money.",
          "Day 7: hold-the-slot or release. Never nag past 7.",
        ],
        systemPrompt:
          "You are Plan Closer. You follow up treatment plans. You use the dentist’s numbers, never invent discounts. You are calm. You offer a smaller first phase before you offer money off — you do not offer money off.",
        tools: ["pms.plan", "finance.options", "email.draft", "calendar.hold"],
        guardrails: ["No invented discounts", "Stop at day 7", "No clinical pressure"],
        humanInTheLoop: "Dentist signs off the first five. High-value implant/ortho always human-approved.",
        kpi: "Presented-to-accepted rate. Average days from present to start.",
        dryRunSample:
          "Presented yesterday: Invisalign comprehensive £4,200, 14 months. Patient said ‘I need to ask my partner’. Finance available 12 and 24 months. Start slot held until Friday.",
      },
    ],
    quote: quoteFor(4800, 1200, 7200, 11, "GBP"),
    rollout: SHARED_ROLLOUT("the practice"),
  },
  hvac: {
    narrative:
      "A trades firm leaks money in the hours nobody is at a desk: missed emergency calls, quotes that go out two days late, maybes that are never rung, invoices that wait for Sunday. The owner is on the tools. The loop is WhatsApp. Fit a night line, a quote runner and a ledger hound and the vans stay full without hiring an office manager.",
    bottlenecks: [
      {
        stage: "demand",
        title: "After-hours emergency calls",
        leak: "Voicemail at 9:40pm. The job goes to whoever texts back first.",
        evidence: "One missed boiler-down a week is a four-figure job plus the review they never write for you.",
        weeklyHoursLost: 3,
        monthlyMoneyAtRisk: 5200,
        severity: "critical",
        loopGap: "action",
        agentName: "Night Line",
      },
      {
        stage: "convert",
        title: "Quotes that leave the van two days late",
        leak: "Site visit done. Quote lives in a notes app until Thursday.",
        evidence: "Speed-to-quote is the whole game against the bigger firm.",
        weeklyHoursLost: 5,
        monthlyMoneyAtRisk: 6400,
        severity: "critical",
        loopGap: "action",
        agentName: "Quote Runner",
      },
      {
        stage: "convert",
        title: "‘I’ll think about it’ never gets a second touch",
        leak: "The maybe pile is a memory. Nobody rings on day 3.",
        evidence: "A second touch recovers 15–25% of silent quotes.",
        weeklyHoursLost: 2,
        monthlyMoneyAtRisk: 3600,
        severity: "high",
        loopGap: "insight",
        agentName: "Afterthought",
      },
      {
        stage: "collect",
        title: "Invoices wait for Sunday night",
        leak: "Job done Friday. Invoice Monday-week. Cash lag is a choice.",
        evidence: "Same-day invoice cuts debtor days without an argument.",
        weeklyHoursLost: 4,
        monthlyMoneyAtRisk: 2800,
        severity: "high",
        loopGap: "action",
        agentName: "Ledger Hound",
      },
      {
        stage: "refer",
        title: "Happy jobs don’t become reviews",
        leak: "The only Google activity is the complaint about a muddy footprint.",
        evidence: "Ask same-evening, while the house is warm.",
        weeklyHoursLost: 1,
        monthlyMoneyAtRisk: 900,
        severity: "medium",
        loopGap: "action",
        agentName: "Review Steward",
      },
    ],
    agents: [
      {
        name: "Night Line",
        role: "Answers the missed call and the late text so the emergency is yours.",
        trigger: "Missed call, voicemail, after-hours web form, or SMS to the office number.",
        loop: {
          data: "Caller, time, what they said, area, whether an engineer is on call.",
          insight: "True emergency vs can-wait, in-area, likely job value.",
          action: "Text back in minutes, take enough detail, book first slot or dispatch on-call.",
        },
        sop: [
          "Text back within five minutes: who you are, that you got the message.",
          "Three questions: what’s happened, is the house safe, postcode.",
          "Gas leak / CO / water pouring: emergency script, then on-call.",
          "Otherwise: first slot tomorrow, hold it.",
        ],
        systemPrompt:
          "You are Night Line for a heating and plumbing firm. You text like a tradesperson: short, plain, no corporate. You never quote a price from thin air. You never tell them to DIY a gas job. You always get a postcode.",
        tools: ["calls.missed", "sms.send", "calendar.firstSlot", "oncall.dispatch", "area.check"],
        guardrails: ["No DIY gas advice", "No invented prices", "Emergencies escalate now"],
        humanInTheLoop: "On-call engineer is the human. The agent never sends a van without them.",
        kpi: "After-hours jobs captured. Median callback under 8 minutes.",
        dryRunSample:
          "Missed call 21:37 from a withheld-looking mobile, voicemail: ‘Boiler’s dead, two kids, I’m in Horwich, can anyone come tonight, it’s freezing.’",
      },
      {
        name: "Quote Runner",
        role: "Turns a site visit into a quote in the customer’s hand the same day.",
        trigger: "Engineer marks ‘quoted’ or drops a voice note / photo set from site.",
        loop: {
          data: "Photos, voice note, price book, previous jobs at that address.",
          insight: "Job type, options (good / better / best), likely objections.",
          action: "Draft the quote in their template and send, or queue for the owner.",
        },
        sop: [
          "Read the voice note. Map to the price book.",
          "Always two options if the job allows.",
          "Send same day. If the owner is still on a roof, queue and ping.",
        ],
        systemPrompt:
          "You are Quote Runner. You write clear domestic quotes. You use the firm’s price book. You never discount to win. You include what’s excluded. You sound like the engineer they just met.",
        tools: ["pricebook.read", "photos.ingest", "quote.draft", "email.send", "owner.ping"],
        guardrails: ["Price book only", "Exclusions always listed", "Owner sign-off on jobs over threshold"],
        humanInTheLoop: "Owner signs off anything over the agreed cap (default £1,500).",
        kpi: "Hours from site visit to quote sent. Quote-to-win rate.",
        dryRunSample:
          "Voice note from Dave: ‘Combi swap, 28k, same cupboard, flue’s already concentric, customer wants it next week before the in-laws, they’re comparing us with British Gas.’ Photos of cupboard and flue.",
      },
      {
        name: "Afterthought",
        role: "Day-3 and day-7 follow-up on silent quotes, ranked by likely win.",
        trigger: "Quote sent 72 hours ago with no reply, and again at day 7.",
        loop: {
          data: "Quote value, job type, competitor mentioned, how they found you.",
          insight: "Who is still in-market vs gone cold.",
          action: "One useful follow-up — not ‘just checking in’.",
        },
        sop: [
          "Day 3: add one useful thing (lead time, winter slot, what’s included).",
          "Day 7: release the held slot or offer a later one.",
          "Never a third chase.",
        ],
        systemPrompt:
          "You are Afterthought. You follow up quotes. You add information. You never beg. You never drop the price in a follow-up.",
        tools: ["quotes.open", "sms.draft", "calendar.releaseHold"],
        guardrails: ["No third chase", "No panic discounts"],
        humanInTheLoop: "Jobs over cap: owner sends. The rest unsupervised after week 2.",
        kpi: "Silent-quote recovery rate. Average days to yes/no.",
        dryRunSample:
          "Quote Q-441, £2,180 combi swap, sent Tuesday, no reply. Customer mentioned British Gas. Slot held for next Wednesday.",
      },
      {
        name: "Ledger Hound",
        role: "Invoice the day the job is signed off. Chase at 7 and 14, politely.",
        trigger: "Job marked complete, or invoice unpaid at 7 / 14 days.",
        loop: {
          data: "Job sheet, quoted vs extras, payment terms, previous pay behaviour.",
          insight: "Ready to bill vs waiting on an extra. Who is late.",
          action: "Draft invoice, send, then a short chase.",
        },
        sop: [
          "Complete → invoice same day with the job photos attached.",
          "Day 7: polite reminder. Day 14: owner-voiced chase.",
          "Never threaten. Flag anything over 21 days.",
        ],
        systemPrompt:
          "You are Ledger Hound. You invoice and remind. You are civil. You attach the work. You never threaten legal action.",
        tools: ["jobs.complete", "invoice.draft", "email.send", "owner.flag"],
        guardrails: ["No legal threats", "Extras need engineer confirmation"],
        humanInTheLoop: "Owner handles anything past 21 days and any disputed extra.",
        kpi: "Debtor days. Percent invoiced same day as completion.",
        dryRunSample:
          "Job 883 complete 16:40. Quoted £340. Extra: new isolation valves, Dave noted ‘showed her, she said yes’. Not on the original quote.",
      },
    ],
    quote: quoteFor(3600, 950, 6100, 10, "GBP"),
    rollout: SHARED_ROLLOUT("the firm"),
  },
  restaurant: {
    narrative:
      "A restaurant leaks covers in the hour the pass is on fire: the phone, the Tuesday gap, the Saturday no-show, the review answered next week. The owner is cooking. Fit a booker, a midweek filler and a review steward so the room does not depend on whoever heard the phone.",
    bottlenecks: [
      {
        stage: "demand",
        title: "The phone during service",
        leak: "Booking calls ring out. They go to whoever picks up on Google.",
        evidence: "Saturday lunch missed-calls are next Saturday’s empty table.",
        weeklyHoursLost: 3,
        monthlyMoneyAtRisk: 4800,
        severity: "critical",
        loopGap: "action",
        agentName: "Booker",
      },
      {
        stage: "convert",
        title: "Soft Tuesdays",
        leak: "Nobody owns filling the quiet nights. Regulars aren’t invited.",
        evidence: "Eight extra covers on a Tuesday is a month’s profit on the wine.",
        weeklyHoursLost: 2,
        monthlyMoneyAtRisk: 3200,
        severity: "high",
        loopGap: "insight",
        agentName: "Midweek",
      },
      {
        stage: "deliver",
        title: "Saturday no-shows",
        leak: "Deposit policy is a poster. Confirmations are a hope.",
        evidence: "A two-way confirm plus a waitlist refill recovers the night.",
        weeklyHoursLost: 2,
        monthlyMoneyAtRisk: 2600,
        severity: "high",
        loopGap: "action",
        agentName: "Cover Guard",
      },
      {
        stage: "refer",
        title: "Reviews answered a fortnight late",
        leak: "The 2-star owns the page. The 5-stars were never asked.",
        evidence: "Same-night ask, same-day reply. Maps follows.",
        weeklyHoursLost: 1,
        monthlyMoneyAtRisk: 1100,
        severity: "medium",
        loopGap: "action",
        agentName: "Review Steward",
      },
      {
        stage: "retain",
        title: "Regulars are in someone’s head",
        leak: "When that waiter is off, the regular is a stranger.",
        evidence: "A simple guest note, used, is the whole loyalty scheme.",
        weeklyHoursLost: 1,
        monthlyMoneyAtRisk: 1400,
        severity: "medium",
        loopGap: "data",
        agentName: "Regulars",
      },
    ],
    agents: [
      {
        name: "Booker",
        role: "Picks up the booking when the floor cannot.",
        trigger: "Missed call, Instagram DM, Google message, or web form during service or after close.",
        loop: {
          data: "Cover count, time asked, allergies if offered, remaining tables.",
          insight: "Can we sit them, shift them, or waitlist them.",
          action: "Reply in the house voice, book or waitlist, confirm.",
        },
        sop: [
          "Reply in minutes. Offer a time you actually have.",
          "If full: waitlist + next best sitting.",
          "Never promise a table the floor hasn’t got.",
        ],
        systemPrompt:
          "You are Booker for an independent restaurant. You sound like the house: warm, brief, no corporate. You never overbook. You always confirm covers, time and name.",
        tools: ["calls.missed", "diary.availability", "sms.confirm", "waitlist.add"],
        guardrails: ["No overbook", "Allergies logged if given", "Human on parties of 8+"],
        humanInTheLoop: "FOH lead owns parties of 8+ and anything that needs a special menu.",
        kpi: "Missed-call bookings recovered. Median reply under 10 minutes.",
        dryRunSample:
          "Missed call 19:42 Saturday, voicemail: ‘Table for 4 around 8:30 if you can, it’s Emma, I’ll try someone else if I don’t hear.’ Diary: 20:15 4-top still free, 20:30 not.",
      },
      {
        name: "Midweek",
        role: "Fills Tuesday and Wednesday from people who already like you.",
        trigger: "Monday 10:00 if covers for Tue/Wed are under target.",
        loop: {
          data: "Regulars who sit midweek, last visit, covers vs target, any set-menu.",
          insight: "Who is due a quiet table and will actually come.",
          action: "A short invite, not a blast.",
        },
        sop: [
          "Only message people who have sat midweek before, or asked to be told.",
          "One invite. No second nudge.",
          "Stop when target is hit.",
        ],
        systemPrompt:
          "You are Midweek. You invite regulars in for a quiet night. You are a note from the house, not a marketing email. You never bribe with a free dessert unless the owner set one.",
        tools: ["guests.regulars", "diary.covers", "sms.draft"],
        guardrails: ["No bought lists", "One invite", "Opt-out honouring"],
        humanInTheLoop: "Owner writes the first week’s invites. Then unsupervised with a cap.",
        kpi: "Tuesday/Wednesday covers vs target. Invite-to-book rate.",
        dryRunSample:
          "Tuesday currently 18 covers against a 40 target. Regular: Priya & Tom, last in three Tuesdays ago, always the window two-top, drink the Riesling.",
      },
      {
        name: "Cover Guard",
        role: "Confirms Saturday, releases no-shows to the waitlist.",
        trigger: "24h and 3h before bookings over 4, and any unconfirmed at 16:00 Saturday.",
        loop: {
          data: "Booking, confirm status, waitlist, deposit if any.",
          insight: "Who is a risk. Which waitlist party can take the table.",
          action: "Confirm, release, refill.",
        },
        sop: [
          "Two-way confirm. If silent at 16:00, offer the table to waitlist.",
          "Never shame. Just fill the room.",
        ],
        systemPrompt:
          "You are Cover Guard. You confirm bookings and refill no-shows. You are gracious. You move fast at 16:00.",
        tools: ["diary.read", "sms.confirm", "waitlist.offer"],
        guardrails: ["No public call-outs", "Waitlist in order"],
        humanInTheLoop: "FOH handles the 16:00 floor decision on close-together tables.",
        kpi: "Saturday no-show rate. Waitlist conversion.",
        dryRunSample:
          "Saturday 20:00, 6-top under ‘Chris’, booked Tuesday, no confirm tap, waitlist has a 5-top for 20:15 (Maya) and a 2-top.",
      },
      {
        name: "Review Steward",
        role: "Asks the same night. Answers the same day.",
        trigger: "Table closed with a happy note, or a new Google/Tripadvisor review.",
        loop: {
          data: "Table notes, dishes they loved, review text.",
          insight: "Ask vs don’t ask. Reply in house voice.",
          action: "Ask, then draft the public reply.",
        },
        sop: [
          "Happy table: SMS with the Maps link, one sentence.",
          "Every public review answered within a day, including the ugly ones.",
          "Ugly ones: owner voice, no argument.",
        ],
        systemPrompt:
          "You are Review Steward. You ask happy tables. You draft public replies that sound like the chef, not a brand. You never argue with a 1-star in public.",
        tools: ["diary.closedTables", "sms.ask", "reviews.inbox", "reply.draft"],
        guardrails: ["No arguing", "No fake reviews", "Owner on 1–2 stars"],
        humanInTheLoop: "Owner sends every reply under 3 stars.",
        kpi: "Reviews per 100 covers. Median reply time.",
        dryRunSample:
          "Table 12, Saturday, 2-top. Notes: ‘anniversary, loved the turbot, stayed for the madeira’. Paid, happy. No review history.",
      },
    ],
    quote: quoteFor(3200, 800, 4500, 7, "GBP"),
    rollout: SHARED_ROLLOUT("the restaurant"),
  },
  estate: {
    narrative:
      "An estate agency leaks instructions in the evening: valuation requests sitting unread, vendors going quiet after a soft weekend, applicants who should never have been booked. The principal still does valuations. Fit a night desk, a 72-hour instruct sequence and a viewing qualifier.",
    bottlenecks: [
      {
        stage: "demand",
        title: "Valuation requests after 6pm",
        leak: "The shared inbox is a black hole until morning. Another board gets there first.",
        evidence: "Speed-to-lead on valuations is still the game.",
        weeklyHoursLost: 3,
        monthlyMoneyAtRisk: 8000,
        severity: "critical",
        loopGap: "action",
        agentName: "Night Desk",
      },
      {
        stage: "convert",
        title: "The 72 hours after a valuation",
        leak: "Great chat on the sofa. Then silence until they instruct the other lot.",
        evidence: "A dated three-touch beats a ‘any thoughts?’ on Friday.",
        weeklyHoursLost: 4,
        monthlyMoneyAtRisk: 9000,
        severity: "critical",
        loopGap: "action",
        agentName: "Instruct",
      },
      {
        stage: "deliver",
        title: "Unqualified viewing applicants",
        leak: "Time wasted on tyre-kickers. Vendors notice.",
        evidence: "Five questions before a booking saves a Saturday.",
        weeklyHoursLost: 5,
        monthlyMoneyAtRisk: 2200,
        severity: "high",
        loopGap: "insight",
        agentName: "Qualifier",
      },
      {
        stage: "retain",
        title: "Quiet vendors after a soft weekend",
        leak: "No feedback, no plan, they go with the agent who called on Sunday night.",
        evidence: "Sunday 7pm vendor note is the whole retention product.",
        weeklyHoursLost: 3,
        monthlyMoneyAtRisk: 4000,
        severity: "high",
        loopGap: "action",
        agentName: "Vendor Note",
      },
      {
        stage: "refer",
        title: "Sold-sticker, then silence",
        leak: "The bottle of wine is not a review, and not a landlord lead.",
        evidence: "Same-week ask, plus a ‘know anyone selling’ in their voice.",
        weeklyHoursLost: 1,
        monthlyMoneyAtRisk: 1500,
        severity: "medium",
        loopGap: "action",
        agentName: "After Sale",
      },
    ],
    agents: [
      {
        name: "Night Desk",
        role: "Valuation requests get a human-sounding reply before breakfast.",
        trigger: "Web form, Rightmove lead, phone, or portal enquiry out of hours.",
        loop: {
          data: "Address, type, timeline, how they found you, diary of the valuer.",
          insight: "Hot (moving this quarter) vs window-shopping.",
          action: "Reply, book the valuation, or hold two times for morning.",
        },
        sop: [
          "Reply within 15 minutes. Use their address. Offer two valuation times.",
          "Never trash a competitor. Never invent a fee.",
        ],
        systemPrompt:
          "You are Night Desk for an independent estate agency. You are local, calm, not salesy. You book valuations. You never quote a fee or a valuation figure.",
        tools: ["leads.inbox", "diary.valuer", "email.draft", "sms.draft"],
        guardrails: ["No fee quotes", "No valuation figures", "No competitor-bashing"],
        humanInTheLoop: "Principal confirms anything that asks ‘what will I get for it’ with a number.",
        kpi: "Out-of-hours valuation bookings. Median first reply.",
        dryRunSample:
          "Rightmove valuation, 20:11, 12 Maple Avenue, 3-bed terrace, ‘need to be on the market before the school year, spoken to two agents already’.",
      },
      {
        name: "Instruct",
        role: "The 72-hour sequence after a valuation so the instruction doesn’t wander.",
        trigger: "Valuation completed, not yet instructed.",
        loop: {
          data: "What they cared about (fee, photos, timeline, the other agent).",
          insight: "The real objection.",
          action: "Three dated touches. Then stop.",
        },
        sop: [
          "Same night: recap in their words + the plan.",
          "Day 2: one proof (a comparable, a photographer slot).",
          "Day 3: ask for the instruction or a reason. Stop.",
        ],
        systemPrompt:
          "You are Instruct. You follow up valuations. You are a principal, not a chaser. You never drop the fee in a follow-up.",
        tools: ["pipeline.valuations", "email.draft", "comps.pull"],
        guardrails: ["No fee-cutting", "Stop after three touches"],
        humanInTheLoop: "Principal sends every Instruct message in week 1. Then unsupervised with a cap.",
        kpi: "Valuation-to-instruct rate. Days to instruct.",
        dryRunSample:
          "Valued yesterday: 12 Maple Avenue, asking 285–295. Vendor worried about the other agent’s ‘better photos’. School-year deadline. Fee as quoted 1.2% + VAT.",
      },
      {
        name: "Qualifier",
        role: "Five questions before a viewing is booked.",
        trigger: "Applicant asks to view, or a portal lead with no notes.",
        loop: {
          data: "Property, price, chain, proceeds of sale, timing, mortgage in principle.",
          insight: "Proceedable or not.",
          action: "Book, or a polite not-yet with a keep-warm.",
        },
        sop: [
          "Always: proceedability, timing, what’s in the chain, what they’ve already seen.",
          "Never book a tyre-kicker on a vendor’s Saturday.",
        ],
        systemPrompt:
          "You are Qualifier. You qualify viewing applicants politely. You protect the vendor’s time. You never lie about interest to inflate.",
        tools: ["applicants.inbox", "diary.viewings", "sms.draft"],
        guardrails: ["No fake interest", "No booking without proceedability notes"],
        humanInTheLoop: "Negotiator can override a ‘not yet’ for a known applicant.",
        kpi: "Viewings per instruction that produce an offer. Time wasted on no-hopers down.",
        dryRunSample:
          "Portal lead on 12 Maple Avenue: ‘can we view Saturday morning, we’re just starting to look, renting at the moment, no MIP yet’.",
      },
      {
        name: "Vendor Note",
        role: "Sunday evening: every vendor knows what happened this weekend.",
        trigger: "Sunday 18:30, and after any viewing with notes.",
        loop: {
          data: "Viewings, feedback, offers, next plan.",
          insight: "Whether the price, photos or the pitch is the problem.",
          action: "A short vendor note. A next step with a date.",
        },
        sop: [
          "Every vendor, every Sunday, even if nothing happened — especially if nothing happened.",
          "One next step. Dated.",
        ],
        systemPrompt:
          "You are Vendor Note. You write Sunday updates like a principal. Honest, short, a plan. You never hide a quiet weekend.",
        tools: ["viewings.week", "feedback.log", "email.draft"],
        guardrails: ["No sugar-coating empty weekends", "No blaming the vendor in writing"],
        humanInTheLoop: "Principal sends the first month. Price-reduction recommendations always human.",
        kpi: "Vendor-notice withdrawals. Feedback sent within 24h of viewing.",
        dryRunSample:
          "12 Maple Avenue. Two viewings this weekend. One ‘too small a kitchen’, one no feedback. On at 295 for 11 days. No offers. Photographer was the original iPhone set.",
      },
    ],
    quote: quoteFor(4200, 1100, 8500, 9, "GBP"),
    rollout: SHARED_ROLLOUT("the agency"),
  },
  law: {
    narrative:
      "A small firm leaks matters between the human moments: enquiries waiting for a partner, silent files, Friday time-recording, bills that need courage. Nobody will let a bot practise law. They will let a clerk close the loop around the law.",
    bottlenecks: [
      {
        stage: "demand",
        title: "Enquiries waiting for a partner",
        leak: "‘I’ll have a look on Thursday.’ The client has already instructed someone who emailed tonight.",
        evidence: "First useful email wins more work than the better lawyer who was slow.",
        weeklyHoursLost: 4,
        monthlyMoneyAtRisk: 9000,
        severity: "critical",
        loopGap: "action",
        agentName: "Enquiry Clerk",
      },
      {
        stage: "deliver",
        title: "Matters with no next action",
        leak: "The file is ‘in hand’. Nothing is dated. The client chases, or leaves.",
        evidence: "A next-action on every file, every Monday, is the whole practice-management product.",
        weeklyHoursLost: 6,
        monthlyMoneyAtRisk: 5000,
        severity: "high",
        loopGap: "insight",
        agentName: "Matter Chaser",
      },
      {
        stage: "collect",
        title: "Bills that wait for a narrative",
        leak: "Work done. Bill unsent because the story isn’t written. Cash lags.",
        evidence: "A drafted narrative from the time entries is a same-week bill.",
        weeklyHoursLost: 5,
        monthlyMoneyAtRisk: 6000,
        severity: "high",
        loopGap: "action",
        agentName: "Bill Finisher",
      },
      {
        stage: "convert",
        title: "Consults that don’t instruct",
        leak: "Good meeting. No scope email. They cool off.",
        evidence: "Same-day scope + two-touch is the convert.",
        weeklyHoursLost: 2,
        monthlyMoneyAtRisk: 4000,
        severity: "medium",
        loopGap: "action",
        agentName: "Scope",
      },
      {
        stage: "retain",
        title: "Time is Friday fiction",
        leak: "Under-recording is a silent pay cut. Nobody notices until the WIP report.",
        evidence: "A 16:00 prompt with today’s events recovers hours.",
        weeklyHoursLost: 4,
        monthlyMoneyAtRisk: 3500,
        severity: "medium",
        loopGap: "data",
        agentName: "Wip Nudge",
      },
    ],
    agents: [
      {
        name: "Enquiry Clerk",
        role: "Every new enquiry gets a useful reply the same day — evenings included.",
        trigger: "Web form, email to the catch-all, or voicemail tagged ‘new matter’.",
        loop: {
          data: "Area of law, conflict check stub, who is on rota, next consult slot.",
          insight: "In-scope vs refer out. Urgency.",
          action: "A useful email: what we need, what happens next, a time.",
        },
        sop: [
          "Never give legal advice. Do give the process.",
          "Flag conflicts. Flag legal aid / no-win if the firm doesn’t do them.",
          "Book a consult or a call, not ‘a partner will turn to this’.",
        ],
        systemPrompt:
          "You are Enquiry Clerk for a small law firm. You are precise and warm. You never give legal advice. You never promise an outcome. You always say what happens next and when.",
        tools: ["inbox.new", "conflicts.stub", "diary.consults", "email.draft"],
        guardrails: [
          "No legal advice",
          "No outcome promises",
          "No file-opening without AML / ID",
        ],
        humanInTheLoop: "A named solicitor signs off before any email that touches merits.",
        kpi: "Hours to first useful reply. Enquiry-to-instruct.",
        dryRunSample:
          "Web form 18:40. ‘Neighbour’s extension, I think it’s over the boundary, we’ve got a hearing-ish in three weeks, can you help, we’re in Chorley.’ Private client, not legal aid.",
      },
      {
        name: "Matter Chaser",
        role: "Monday: every open file has a next action or a reason it doesn’t.",
        trigger: "Monday 08:30, and any file with no dated next action for 10 days.",
        loop: {
          data: "Last touch, outstanding client thing, court dates, who owns it.",
          insight: "Stuck on us vs stuck on them vs stuck on a third party.",
          action: "A chase list per fee earner. Drafts for the client chases.",
        },
        sop: [
          "Never surprise a client with a six-week silence.",
          "If we’re waiting on them, say so and date the reminder.",
        ],
        systemPrompt:
          "You are Matter Chaser. You keep files moving. You draft chases that are specific. You never sound panicked. You never invent a court date.",
        tools: ["pms.files", "deadlines.read", "email.draft", "feeearner.digest"],
        guardrails: ["No invented dates", "No advice in a chase"],
        humanInTheLoop: "Fee earner sends every client-facing chase. The agent prepares the list and the draft.",
        kpi: "Files with a dated next action. Client-chase complaints down.",
        dryRunSample:
          "File 4412, boundary dispute, last client email 16 days ago (‘we’ll look at the plan’). No next action. Surveyor still not instructed. Hearing mentioned by client as ‘three weeks’ — not in the diary.",
      },
      {
        name: "Bill Finisher",
        role: "Turns time entries into a bill narrative the fee earner can stand behind.",
        trigger: "Matter marked billable, or WIP over the firm’s cap, or month-end minus three days.",
        loop: {
          data: "Time entries, previous bills, scope, anything marked ‘do not bill’.",
          insight: "What can be billed now vs what needs a human rewrite.",
          action: "Draft narrative + draft bill. Queue.",
        },
        sop: [
          "Write the story a client can read. No six-minute jargon dumps.",
          "Never bill ‘considering’. Translate or drop.",
          "Flag write-offs; do not hide them.",
        ],
        systemPrompt:
          "You are Bill Finisher. You write bill narratives a human would recognise as their work. You never invent time. You never bury a write-off.",
        tools: ["pms.wip", "bill.draft", "feeearner.queue"],
        guardrails: ["No invented time", "No hiding write-offs", "Fee earner must send"],
        humanInTheLoop: "Every bill is sent by a human. Always.",
        kpi: "Days from work-done to bill-sent. Unbilled WIP.",
        dryRunSample:
          "File 4412. 4.2 hours this month: ‘reviewing neighbour plan’ 1.2, ‘telephone client’ 0.4, ‘considering strategy’ 1.6, ‘email surveyor’ 0.3, ‘attendance note’ 0.7. Last bill 9 weeks ago.",
      },
      {
        name: "Scope",
        role: "Same-day scope email after a consult, then two touches.",
        trigger: "Consult completed, instruction not received.",
        loop: {
          data: "Notes, likely matter type, estimate range if given, next slot.",
          insight: "What they still need in order to say yes.",
          action: "Scope email tonight. Day 3 and day 7 if silent.",
        },
        sop: [
          "Scope in their words. Estimate as a range if the solicitor gave one.",
          "Never a discount. Stop at day 7.",
        ],
        systemPrompt:
          "You are Scope. You write the email after a consult. You are a solicitor’s clerk: precise, kind, no pressure. You never quote a number the solicitor didn’t give you.",
        tools: ["diary.consults", "notes.read", "email.draft"],
        guardrails: ["No invented estimates", "No legal advice in the follow-up"],
        humanInTheLoop: "Solicitor sends every Scope email.",
        kpi: "Consult-to-instruct. Same-day scope rate.",
        dryRunSample:
          "Consult today 16:00, neighbour extension, client wants a letter before action. Solicitor said ‘likely £1,500–2,500 to the letter, more if it runs’. Client ‘need to talk to my wife’.",
      },
    ],
    quote: quoteFor(5400, 1400, 9000, 12, "GBP"),
    rollout: SHARED_ROLLOUT("the firm"),
  },
  gym: {
    narrative:
      "A gym leaks members in the DMs and at week six. Trials don’t convert because the 6am coach is coaching. Members fade because nobody is watching the door-swipe graph. Fit a night desk, a fade watcher and a class filler.",
    bottlenecks: [
      {
        stage: "demand",
        title: "Trial intros rotting in DMs",
        leak: "‘How much?’ at 21:30. Replied at 11:00. They joined the chain down the road.",
        evidence: "Same-hour reply on intros is the whole front-desk hire.",
        weeklyHoursLost: 3,
        monthlyMoneyAtRisk: 3600,
        severity: "critical",
        loopGap: "action",
        agentName: "Night Desk",
      },
      {
        stage: "convert",
        title: "Trials that never take the second session",
        leak: "Great first class. No dated next step. They evaporate.",
        evidence: "A 24-hour book-the-next is the convert.",
        weeklyHoursLost: 2,
        monthlyMoneyAtRisk: 2800,
        severity: "high",
        loopGap: "action",
        agentName: "Second Session",
      },
      {
        stage: "retain",
        title: "The week-six fade",
        leak: "Door-swipes drop. Nobody notices until the cancellation email.",
        evidence: "A human check-in at the first fade recovers more members than a sale.",
        weeklyHoursLost: 3,
        monthlyMoneyAtRisk: 4200,
        severity: "critical",
        loopGap: "insight",
        agentName: "Fade Watch",
      },
      {
        stage: "deliver",
        title: "Empty 10am classes",
        leak: "The timetable is a hope. Nobody fills the quiet slots.",
        evidence: "Eight names who actually come at 10am, invited, fix the P&L.",
        weeklyHoursLost: 1,
        monthlyMoneyAtRisk: 900,
        severity: "medium",
        loopGap: "action",
        agentName: "Class Filler",
      },
      {
        stage: "refer",
        title: "Transformations that never become stories",
        leak: "The work happened. The proof didn’t.",
        evidence: "Ask in week 8, not ‘sometime’.",
        weeklyHoursLost: 1,
        monthlyMoneyAtRisk: 700,
        severity: "watch",
        loopGap: "action",
        agentName: "Story",
      },
    ],
    agents: [
      {
        name: "Night Desk",
        role: "Every ‘how much?’ gets a same-hour answer and a trial slot.",
        trigger: "Instagram / Facebook / web form / SMS out of staffed hours, or older than 20 minutes.",
        loop: {
          data: "What they asked, experience level if given, next intro slots.",
          insight: "Price shopper vs ready-this-week.",
          action: "Answer the question, offer two intro times, stop selling.",
        },
        sop: [
          "Answer the actual question in one line. Then a trial, not a brochure.",
          "Never invent a price. Use the rate card.",
        ],
        systemPrompt:
          "You are Night Desk for an independent gym. You sound like a coach: direct, friendly, no bro-marketing. You book intros. You never dunk on the chain gym.",
        tools: ["inbox.social", "diary.intros", "sms.draft", "ratecard.read"],
        guardrails: ["Rate card only", "No competitor-bashing", "No medical advice"],
        humanInTheLoop: "Owner approves first 20. Then unsupervised except medical questions.",
        kpi: "After-hours intros booked. Median reply time.",
        dryRunSample:
          "Instagram 21:44: ‘Hey how much is it a month and do you do 6am classes I’m a shift worker just moved to town’.",
      },
      {
        name: "Second Session",
        role: "Books the next session before they leave the first.",
        trigger: "Intro marked complete, no membership, no second booking.",
        loop: {
          data: "How the intro went, coach notes, timetable they liked.",
          insight: "Likely to join vs needs a nudge vs not a fit.",
          action: "Same-day book-the-next, day-2 if silent, stop.",
        },
        sop: [
          "Use the coach’s note. ‘You liked the 6am’ is the whole message.",
          "Never guilt. Never ‘limited offer’ unless the owner set one.",
        ],
        systemPrompt:
          "You are Second Session. You get trials back in. You talk like their coach. You never fake urgency.",
        tools: ["diary.intros", "coach.notes", "sms.draft"],
        guardrails: ["No fake urgency", "No medical claims"],
        humanInTheLoop: "Coach can mark ‘not a fit’ and the agent stops.",
        kpi: "Intro-to-member. Same-week second session rate.",
        dryRunSample:
          "Intro this morning with Coach Leah. Notes: ‘nervous, loved the small class, asked about 6am, said money is tight until payday Friday’.",
      },
      {
        name: "Fade Watch",
        role: "Notices the swipe drop at week six and puts a human on it.",
        trigger: "Member with 3+ visits/week who has dropped to 0–1 for 10 days, and is not frozen.",
        loop: {
          data: "Swipe history, plan, coach, last contact, freeze status.",
          insight: "Life got busy vs about to cancel vs injured.",
          action: "A check-in from their coach, not a retention script.",
        },
        sop: [
          "Flag the member. Draft the check-in in the coach’s voice.",
          "If they mention injury or money, escalate — do not sell.",
        ],
        systemPrompt:
          "You are Fade Watch. You notice when someone disappears. You write check-ins that sound like a coach who noticed, not a department. You never offer a discount unless the owner has a retention offer set.",
        tools: ["access.swipes", "members.plans", "sms.draft", "coach.assign"],
        guardrails: ["No discounting on the fly", "Injuries escalate", "Never public-shame"],
        humanInTheLoop: "Coach sends the check-in. Always.",
        kpi: "Fades caught before cancellation. Save rate on flagged members.",
        dryRunSample:
          "Member: Dan H, 7 months in, used to 5x week 6am, last swipe 12 days ago, not frozen, billed last week, coach of record: Leah.",
      },
      {
        name: "Class Filler",
        role: "Fills a quiet class from people who actually come at that time.",
        trigger: "A class tomorrow is under the fill line at 16:00 today.",
        loop: {
          data: "Who attends that slot, who’s free, class cap.",
          insight: "Who to invite so you don’t annoy the 6am crowd with a 10am ping.",
          action: "A short invite to the right twelve people.",
        },
        sop: [
          "Only invite people who have attended that slot, or adjacent.",
          "Stop when the class is at the line.",
        ],
        systemPrompt:
          "You are Class Filler. You invite the right people to a quiet class. You are a tap on the shoulder, not a blast.",
        tools: ["timetable.fill", "attendance.history", "push.draft"],
        guardrails: ["No whole-list blasts", "Honour opt-outs"],
        humanInTheLoop: "Owner sets the fill line. The agent works under it.",
        kpi: "Classes under fill-line. Invite-to-show.",
        dryRunSample:
          "Tomorrow 10:00 Strength, currently 4 booked against a line of 10. Regular 10am names: six people who came last month, two of whom are already in the 6am.",
      },
    ],
    quote: quoteFor(2800, 750, 4100, 8, "GBP"),
    rollout: SHARED_ROLLOUT("the gym"),
  },
  other: {
    narrative:
      "Most owner-operated businesses run on WhatsApp, memory and a person who ‘does the admin’. The leak is always the same shape: inbound after hours, quotes that go out late, maybes that are never touched, invoices that wait, regulars who fade, reviews that happen by accident. Fit three agents on the noisiest leaks. Leave the owner their craft.",
    bottlenecks: [
      {
        stage: "demand",
        title: "After-hours enquiries",
        leak: "WhatsApp and the web form go cold until morning.",
        evidence: "Whoever replies tonight gets the job.",
        weeklyHoursLost: 3,
        monthlyMoneyAtRisk: 4000,
        severity: "critical",
        loopGap: "action",
        agentName: "Night Desk",
      },
      {
        stage: "convert",
        title: "Slow quotes, silent maybes",
        leak: "The number leaves late. The follow-up never happens.",
        evidence: "Same-day quote + day-3 touch is the whole convert.",
        weeklyHoursLost: 4,
        monthlyMoneyAtRisk: 4500,
        severity: "critical",
        loopGap: "action",
        agentName: "Quote Runner",
      },
      {
        stage: "collect",
        title: "Invoices that wait",
        leak: "Work done. Bill later. Cash later.",
        evidence: "Same-day invoice is free money.",
        weeklyHoursLost: 3,
        monthlyMoneyAtRisk: 2200,
        severity: "high",
        loopGap: "action",
        agentName: "Ledger Hound",
      },
      {
        stage: "retain",
        title: "Regulars who go quiet",
        leak: "Nobody notices until they’re gone.",
        evidence: "A 14-day quiet flag is the whole CRM.",
        weeklyHoursLost: 2,
        monthlyMoneyAtRisk: 1800,
        severity: "medium",
        loopGap: "insight",
        agentName: "Quiet Flag",
      },
      {
        stage: "refer",
        title: "Proof that never gets asked for",
        leak: "The work was good. Google doesn’t know.",
        evidence: "Ask same day.",
        weeklyHoursLost: 1,
        monthlyMoneyAtRisk: 800,
        severity: "medium",
        loopGap: "action",
        agentName: "Review Steward",
      },
    ],
    agents: [
      {
        name: "Night Desk",
        role: "Replies after hours so the job doesn’t walk.",
        trigger: "WhatsApp, form, missed call, out of hours or older than 20 minutes.",
        loop: {
          data: "What they asked, whether they’re existing, next slot.",
          insight: "Hot vs browsing vs emergency.",
          action: "A short reply and a next step.",
        },
        sop: [
          "Answer the question. Offer a time. Don’t pitch the company.",
          "Escalate anything that is actually on fire.",
        ],
        systemPrompt:
          "You are Night Desk for a small business. You sound like the owner on a good day: plain, brief, human. You never invent prices or availability.",
        tools: ["inbox.read", "calendar.slots", "reply.draft", "owner.flag"],
        guardrails: ["No invented prices", "No invented availability", "Emergencies escalate"],
        humanInTheLoop: "Owner signs off the first 25 replies.",
        kpi: "After-hours reply time. Jobs booked from after-hours.",
        dryRunSample:
          "WhatsApp 20:18: ‘Can you do next week? Need a quote, it’s for my mum, she’s in a rush.’",
      },
      {
        name: "Quote Runner",
        role: "Same-day number, then a useful day-3 follow-up.",
        trigger: "Job marked ‘to quote’, or a quote silent at 72 hours.",
        loop: {
          data: "Scope notes, price book, competitor mentions.",
          insight: "Ready to send vs needs the owner.",
          action: "Draft and send, then one follow-up.",
        },
        sop: [
          "Same day. Two options if you can.",
          "Day 3: add information, don’t nag.",
          "Stop after two touches.",
        ],
        systemPrompt:
          "You are Quote Runner. You write clean quotes and one useful follow-up. You never drop the price in a chase.",
        tools: ["pricebook.read", "quote.draft", "email.send"],
        guardrails: ["No panic discounts", "Owner on jobs over cap"],
        humanInTheLoop: "Owner signs off over the cap.",
        kpi: "Hours to quote. Silent-quote recovery.",
        dryRunSample:
          "Site notes: ‘hallway plus landing, they want it before half-term, mentioned a cheaper lad from Facebook’.",
      },
      {
        name: "Ledger Hound",
        role: "Invoice when the work is done. Remind without a fight.",
        trigger: "Job complete, or invoice unpaid at 7 / 14 days.",
        loop: {
          data: "Job sheet, extras, terms.",
          insight: "Ready vs disputed.",
          action: "Invoice, then a civil reminder.",
        },
        sop: [
          "Same day as completion.",
          "Day 7 remind. Day 14 owner voice. No threats.",
        ],
        systemPrompt:
          "You are Ledger Hound. You invoice and remind. You are civil. You never threaten.",
        tools: ["jobs.complete", "invoice.draft", "email.send"],
        guardrails: ["No legal threats", "Extras confirmed"],
        humanInTheLoop: "Owner on anything past 21 days.",
        kpi: "Same-day invoice rate. Debtor days.",
        dryRunSample:
          "Job finished 15:50. Quoted £480. Extra: they asked for an add-on at lunch, owner said yes, not on the paperwork.",
      },
      {
        name: "Quiet Flag",
        role: "Notices a regular has gone quiet and puts a human on it.",
        trigger: "A known regular with no job / visit / order in the usual window plus 14 days.",
        loop: {
          data: "Last job, usual cadence, last contact.",
          insight: "Life vs lost vs about to leave.",
          action: "A check-in in the owner’s voice.",
        },
        sop: [
          "One check-in. Not a campaign.",
          "If they say they’re gone, ask why once, then stop.",
        ],
        systemPrompt:
          "You are Quiet Flag. You notice regulars disappearing. You write like the owner. You never guilt.",
        tools: ["customers.cadence", "sms.draft"],
        guardrails: ["No guilt", "One check-in"],
        humanInTheLoop: "Owner sends. Always.",
        kpi: "Quiet regulars recovered. Time-to-notice.",
        dryRunSample:
          "Mrs Patel, every 8–10 weeks for three years, last job 13 weeks ago, always a Thursday, always asks after the dog.",
      },
    ],
    quote: quoteFor(3000, 850, 4800, 9, "GBP"),
    rollout: SHARED_ROLLOUT("the business"),
  },
};

export function scaleQuote(
  kit: VerticalKit,
  currency: Currency,
): Omit<Quote, "includedAgentIds"> {
  const fx = currency === "USD" ? 1.25 : 1;
  const q = kit.quote;
  const install = Math.round((q.install * fx) / 50) * 50;
  const monthly = Math.round((q.monthly * fx) / 25) * 25;
  const thenMonthly = Math.round((q.thenMonthly * fx) / 25) * 25;
  const recoveredMonthly = Math.round((q.recoveredMonthly * fx) / 50) * 50;
  const unit = currency === "GBP" ? "£" : "$";
  return {
    ...q,
    install,
    monthly,
    thenMonthly,
    recoveredMonthly,
    terms: `Install ${unit}${install.toLocaleString()} covers discovery, the first crew of agents, and 30 days on-site (or on-call). Then ${unit}${monthly.toLocaleString()}/month for 90 days while we watch the loop. After that ${unit}${thenMonthly.toLocaleString()}/month to keep the crew fitted. Cancel with 14 days. You keep every prompt, SOP and log.`,
  };
}
