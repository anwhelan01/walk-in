import { jobFromKit } from "./kit";
import type { Job } from "./types";

export const SAMPLE_BRIEFS = {
  riverside: {
    name: "Riverside Dental",
    place: "Chorley",
    vertical: "dental" as const,
    size: "4 chairs, 2 dentists, 1 hygienist, 3 reception",
    whatTheyDo:
      "Private and mixed dental practice on the high street. New patients mostly from Instagram and Google. Hygiene book is the engine.",
    whatsBroken:
      "New-patient DMs sit overnight. Hygiene recalls are a paper list next to the printer. No-shows around 18%. Treatment plans explained once in the chair, never followed up. Reviews only if someone remembers.",
    currency: "GBP" as const,
  },
  hale: {
    name: "Hale & Sons Heating",
    place: "Bolton",
    vertical: "hvac" as const,
    size: "5 vans, two brothers, one who quotes and one who hates the office",
    whatTheyDo:
      "Domestic boilers, breakdowns, and bathroom first-fixes. Google and ‘the lad who did next door’.",
    whatsBroken:
      "After-hours boiler calls go to voicemail. Quotes sit in Dave’s notes app until Thursday. ‘I’ll think about it’ never gets a second touch. Invoices wait until Sunday night. The only Google review this month is about muddy boots.",
    currency: "GBP" as const,
  },
};

export function sampleJobs(): Job[] {
  const riverside = jobFromKit(SAMPLE_BRIEFS.riverside, [], "sample");
  const hale = jobFromKit(SAMPLE_BRIEFS.hale, [], "sample");
  return [
    { ...riverside, id: "WI-RIV01" },
    { ...hale, id: "WI-HALE1" },
  ];
}
