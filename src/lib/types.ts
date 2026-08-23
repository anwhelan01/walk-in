export type Currency = "GBP" | "USD";

export type VerticalId =
  | "dental"
  | "hvac"
  | "restaurant"
  | "estate"
  | "law"
  | "gym"
  | "other";

export type JobStatus = "brief" | "diagnosed" | "crewed" | "quoted";

export type LeakSeverity = "critical" | "high" | "medium" | "watch";

export type StageId =
  | "demand"
  | "convert"
  | "deliver"
  | "collect"
  | "retain"
  | "refer";

export type LoopGap = "data" | "insight" | "action" | "all";

export type ArtifactKind = "email" | "sms" | "call" | "note" | "calendar";

export interface BusinessBrief {
  name: string;
  place: string;
  vertical: VerticalId;
  size: string;
  whatTheyDo: string;
  whatsBroken: string;
  currency: Currency;
}

export interface DiscoveryQA {
  question: string;
  answer: string;
}

export interface Bottleneck {
  id: string;
  stage: StageId;
  title: string;
  leak: string;
  evidence: string;
  weeklyHoursLost: number;
  monthlyMoneyAtRisk: number;
  severity: LeakSeverity;
  loopGap: LoopGap;
  agentId?: string;
}

export interface AgentSpec {
  id: string;
  name: string;
  role: string;
  bottleneckId: string;
  trigger: string;
  loop: {
    data: string;
    insight: string;
    action: string;
  };
  sop: string[];
  systemPrompt: string;
  tools: string[];
  guardrails: string[];
  humanInTheLoop: string;
  kpi: string;
  dryRunSample: string;
}

export interface Quote {
  install: number;
  monthly: number;
  months: number;
  thenMonthly: number;
  recoveredMonthly: number;
  recoveredHoursWeekly: number;
  includedAgentIds: string[];
  terms: string;
}

export interface RolloutWeek {
  week: number;
  title: string;
  items: string[];
}

export interface DryRunAction {
  tool: string;
  payload: string;
}

export interface DryRunResult {
  agentId: string;
  input: string;
  at: string;
  thought: string;
  artifactKind: ArtifactKind;
  artifact: string;
  actions: DryRunAction[];
  nextHumanStep: string;
}

export interface Job {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: JobStatus;
  source: "ai" | "kit" | "sample";
  brief: BusinessBrief;
  discovery: DiscoveryQA[];
  diagnosisNarrative: string;
  bottlenecks: Bottleneck[];
  agents: AgentSpec[];
  quote: Quote | null;
  rollout: RolloutWeek[];
  dryRuns: Record<string, DryRunResult>;
}

export const STAGES: { id: StageId; label: string; hint: string }[] = [
  { id: "demand", label: "Demand", hint: "How work finds them" },
  { id: "convert", label: "Convert", hint: "Quote to yes" },
  { id: "deliver", label: "Deliver", hint: "The actual job" },
  { id: "collect", label: "Collect", hint: "Getting paid" },
  { id: "retain", label: "Retain", hint: "Coming back" },
  { id: "refer", label: "Refer", hint: "Telling someone" },
];
