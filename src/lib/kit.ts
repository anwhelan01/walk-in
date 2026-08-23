import { newJobId, todayIso } from "./format";
import type {
  AgentSpec,
  Bottleneck,
  BusinessBrief,
  DiscoveryQA,
  Job,
  Quote,
} from "./types";
import { KITS, scaleQuote, verticalById, type VerticalKit } from "./verticals";

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function personalise(text: string, brief: BusinessBrief) {
  const v = verticalById(brief.vertical);
  return text
    .replaceAll("{name}", brief.name)
    .replaceAll("{place}", brief.place)
    .replaceAll("{street}", v.street);
}

export function jobFromKit(
  brief: BusinessBrief,
  discovery: DiscoveryQA[],
  source: Job["source"],
  kit: VerticalKit = KITS[brief.vertical],
): Job {
  const now = todayIso();
  const id = newJobId();
  const bottlenecks: Bottleneck[] = kit.bottlenecks.map((b, i) => ({
    id: `bn-${i + 1}`,
    stage: b.stage,
    title: personalise(b.title, brief),
    leak: personalise(b.leak, brief),
    evidence: personalise(b.evidence, brief),
    weeklyHoursLost: b.weeklyHoursLost,
    monthlyMoneyAtRisk: b.monthlyMoneyAtRisk,
    severity: b.severity,
    loopGap: b.loopGap,
  }));

  const agents: AgentSpec[] = kit.agents.map((a, i) => {
    const bn = bottlenecks.find(
      (b, idx) => kit.bottlenecks[idx]?.agentName === a.name,
    );
    const agentId = `ag-${slug(a.name) || i}`;
    if (bn) bn.agentId = agentId;
    return {
      id: agentId,
      name: a.name,
      role: personalise(a.role, brief),
      bottleneckId: bn?.id ?? bottlenecks[i]?.id ?? `bn-${i + 1}`,
      trigger: personalise(a.trigger, brief),
      loop: {
        data: personalise(a.loop.data, brief),
        insight: personalise(a.loop.insight, brief),
        action: personalise(a.loop.action, brief),
      },
      sop: a.sop.map((s) => personalise(s, brief)),
      systemPrompt: `${a.systemPrompt}\n\nYou work for ${brief.name} in ${brief.place}. Size: ${brief.size}. They do: ${brief.whatTheyDo}.`,
      tools: a.tools,
      guardrails: a.guardrails,
      humanInTheLoop: a.humanInTheLoop,
      kpi: a.kpi,
      dryRunSample: personalise(a.dryRunSample, brief),
    };
  });

  const scaled = scaleQuote(kit, brief.currency);
  const quote: Quote = {
    ...scaled,
    includedAgentIds: agents.map((a) => a.id),
  };

  const recoveredHours = bottlenecks.reduce((s, b) => s + b.weeklyHoursLost, 0);
  const recoveredMoney = bottlenecks.reduce((s, b) => s + b.monthlyMoneyAtRisk, 0);
  quote.recoveredHoursWeekly = Math.round(recoveredHours * 0.7);
  quote.recoveredMonthly = Math.round((recoveredMoney * 0.35) / 50) * 50;

  return {
    id,
    createdAt: now,
    updatedAt: now,
    status: "quoted",
    source,
    brief,
    discovery,
    diagnosisNarrative: personalise(kit.narrative, brief).replace(
      /A dental practice|A trades firm|A restaurant|An estate agency|A small firm|A gym|Most owner-operated businesses/i,
      brief.name,
    ),
    bottlenecks,
    agents,
    quote,
    rollout: kit.rollout.map((w) => ({
      ...w,
      items: w.items.map((item) =>
        item
          .replaceAll("the practice", brief.name)
          .replaceAll("the firm", brief.name)
          .replaceAll("the restaurant", brief.name)
          .replaceAll("the agency", brief.name)
          .replaceAll("the gym", brief.name)
          .replaceAll("the business", brief.name),
      ),
    })),
    dryRuns: {},
  };
}

export function applyDiagnosis(
  brief: BusinessBrief,
  discovery: DiscoveryQA[],
  payload: {
    diagnosisNarrative: string;
    bottlenecks: Array<{
      stage: Bottleneck["stage"];
      title: string;
      leak: string;
      evidence: string;
      weeklyHoursLost: number;
      monthlyMoneyAtRisk: number;
      severity: Bottleneck["severity"];
      loopGap: Bottleneck["loopGap"];
    }>;
    agents: Array<{
      name: string;
      role: string;
      bottleneckIndex: number;
      trigger: string;
      data: string;
      insight: string;
      action: string;
      sop: string[];
      systemPrompt: string;
      tools: string[];
      guardrails: string[];
      humanInTheLoop: string;
      kpi: string;
      dryRunSample: string;
    }>;
    quote: {
      install: number;
      monthly: number;
      months: number;
      thenMonthly: number;
      recoveredMonthly: number;
      recoveredHoursWeekly: number;
      terms: string;
    };
    rollout: Array<{ week: number; title: string; items: string[] }>;
  },
): Job {
  const now = todayIso();
  const bottlenecks: Bottleneck[] = payload.bottlenecks.map((b, i) => ({
    id: `bn-${i + 1}`,
    ...b,
  }));
  const agents: AgentSpec[] = payload.agents.map((a, i) => {
    const bn = bottlenecks[a.bottleneckIndex] ?? bottlenecks[i];
    const agentId = `ag-${slug(a.name) || i}`;
    if (bn) bn.agentId = agentId;
    return {
      id: agentId,
      name: a.name,
      role: a.role,
      bottleneckId: bn?.id ?? `bn-${i + 1}`,
      trigger: a.trigger,
      loop: { data: a.data, insight: a.insight, action: a.action },
      sop: a.sop,
      systemPrompt: a.systemPrompt,
      tools: a.tools,
      guardrails: a.guardrails,
      humanInTheLoop: a.humanInTheLoop,
      kpi: a.kpi,
      dryRunSample: a.dryRunSample,
    };
  });
  return {
    id: newJobId(),
    createdAt: now,
    updatedAt: now,
    status: "quoted",
    source: "ai",
    brief,
    discovery,
    diagnosisNarrative: payload.diagnosisNarrative,
    bottlenecks,
    agents,
    quote: {
      ...payload.quote,
      includedAgentIds: agents.map((a) => a.id),
    },
    rollout: payload.rollout,
    dryRuns: {},
  };
}
