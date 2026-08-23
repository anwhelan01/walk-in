import { createServerFn } from "@tanstack/react-start";
import { applyDiagnosis, jobFromKit } from "./kit";
import type {
  ArtifactKind,
  BusinessBrief,
  DiscoveryQA,
  DryRunResult,
  Job,
} from "./types";
import { KITS, verticalById } from "./verticals";

const MODEL = "grok-4.5";

async function chatJson<T>(args: {
  system: string;
  user: string;
  schema: Record<string, unknown>;
  schemaName: string;
  maxTokens: number;
  timeoutMs?: number;
}): Promise<T | null> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return null;
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(),
    args.timeoutMs ?? 12000,
  );
  try {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.4,
        max_tokens: args.maxTokens,
        messages: [
          { role: "system", content: args.system },
          { role: "user", content: args.user },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: args.schemaName,
            strict: true,
            schema: args.schema,
          },
        },
      }),
    });
    if (!res.ok) return null;
    const body = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content ?? "";
    try {
      return JSON.parse(text) as T;
    } catch {
      const start = text.indexOf("{");
      const end = text.lastIndexOf("}");
      if (start >= 0 && end > start) {
        try {
          return JSON.parse(text.slice(start, end + 1)) as T;
        } catch {
          return null;
        }
      }
      return null;
    }
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

const diagnosisSchema = {
  type: "object",
  additionalProperties: false,
  required: ["diagnosisNarrative", "bottlenecks", "agents", "quote", "rollout"],
  properties: {
    diagnosisNarrative: { type: "string" },
    bottlenecks: {
      type: "array",
      minItems: 4,
      maxItems: 6,
      items: {
        type: "object",
        additionalProperties: false,
        required: [
          "stage",
          "title",
          "leak",
          "evidence",
          "weeklyHoursLost",
          "monthlyMoneyAtRisk",
          "severity",
          "loopGap",
        ],
        properties: {
          stage: {
            type: "string",
            enum: ["demand", "convert", "deliver", "collect", "retain", "refer"],
          },
          title: { type: "string" },
          leak: { type: "string" },
          evidence: { type: "string" },
          weeklyHoursLost: { type: "number" },
          monthlyMoneyAtRisk: { type: "number" },
          severity: {
            type: "string",
            enum: ["critical", "high", "medium", "watch"],
          },
          loopGap: {
            type: "string",
            enum: ["data", "insight", "action", "all"],
          },
        },
      },
    },
    agents: {
      type: "array",
      minItems: 3,
      maxItems: 5,
      items: {
        type: "object",
        additionalProperties: false,
        required: [
          "name",
          "role",
          "bottleneckIndex",
          "trigger",
          "data",
          "insight",
          "action",
          "sop",
          "systemPrompt",
          "tools",
          "guardrails",
          "humanInTheLoop",
          "kpi",
          "dryRunSample",
        ],
        properties: {
          name: { type: "string" },
          role: { type: "string" },
          bottleneckIndex: { type: "integer" },
          trigger: { type: "string" },
          data: { type: "string" },
          insight: { type: "string" },
          action: { type: "string" },
          sop: { type: "array", items: { type: "string" } },
          systemPrompt: { type: "string" },
          tools: { type: "array", items: { type: "string" } },
          guardrails: { type: "array", items: { type: "string" } },
          humanInTheLoop: { type: "string" },
          kpi: { type: "string" },
          dryRunSample: { type: "string" },
        },
      },
    },
    quote: {
      type: "object",
      additionalProperties: false,
      required: [
        "install",
        "monthly",
        "months",
        "thenMonthly",
        "recoveredMonthly",
        "recoveredHoursWeekly",
        "terms",
      ],
      properties: {
        install: { type: "number" },
        monthly: { type: "number" },
        months: { type: "number" },
        thenMonthly: { type: "number" },
        recoveredMonthly: { type: "number" },
        recoveredHoursWeekly: { type: "number" },
        terms: { type: "string" },
      },
    },
    rollout: {
      type: "array",
      minItems: 4,
      maxItems: 4,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["week", "title", "items"],
        properties: {
          week: { type: "integer" },
          title: { type: "string" },
          items: { type: "array", items: { type: "string" } },
        },
      },
    },
  },
} as const;

export const diagnoseWalkIn = createServerFn({ method: "POST" })
  .validator(
    (input: { brief: BusinessBrief; discovery: DiscoveryQA[] }) => input,
  )
  .handler(
    async ({
      data,
    }): Promise<{ ok: true; job: Job; source: Job["source"] }> => {
      const kit = KITS[data.brief.vertical];
      const fallback = jobFromKit(data.brief, data.discovery, "kit", kit);
      const v = verticalById(data.brief.vertical);
      const parsed = await chatJson<{
        diagnosisNarrative: string;
        bottlenecks: Job["bottlenecks"];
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
        quote: NonNullable<Job["quote"]>;
        rollout: Job["rollout"];
      }>({
        schemaName: "walk_in_diagnosis",
        schema: diagnosisSchema as unknown as Record<string, unknown>,
        maxTokens: 3500,
        timeoutMs: 18000,
        system: `You are the senior fitter at WALK-IN. You walk into small and mid-size businesses and install agentic crews that close the loop from data → insight → action. You do not sell chatbots. You do not sell 'AI strategy'. You find money leaks on the actual shop floor and fit named agents on them.

Rules:
- Write like a tradesperson who can think: specific, numbered, local. No hype, no emoji, no purple marketing.
- Use the currency of the brief.
- Agent names are callsigns (Night Desk, Quote Runner), not product names.
- BottleneckIndex is 0-based into the bottlenecks array.
- monthlyMoneyAtRisk is conservative, not fantasy.
- Quotes should be payable by a real owner this quarter.
- Honour the vertical kit as a starting point, then rewrite it so it could only be about THIS business.`,
        user: `Vertical: ${v.label} (${v.street})
Business: ${data.brief.name}, ${data.brief.place}
Size: ${data.brief.size}
What they do: ${data.brief.whatTheyDo}
What's broken: ${data.brief.whatsBroken}
Currency: ${data.brief.currency}
Discovery:
${data.discovery.map((d) => `Q: ${d.question}\nA: ${d.answer}`).join("\n") || "(none — diagnose from the brief)"}

Kit to customise (do not copy wholesale):
${JSON.stringify({
  narrative: kit.narrative,
  bottlenecks: kit.bottlenecks.map((b) => b.title),
  agents: kit.agents.map((a) => a.name),
  quote: kit.quote,
})}`,
      });

      if (!parsed?.bottlenecks?.length || !parsed.agents?.length) {
        return { ok: true, job: fallback, source: "kit" };
      }
      try {
        const job = applyDiagnosis(data.brief, data.discovery, parsed);
        return { ok: true, job, source: "ai" };
      } catch {
        return { ok: true, job: fallback, source: "kit" };
      }
    },
  );

export const draftDiscovery = createServerFn({ method: "POST" })
  .validator((input: { brief: BusinessBrief }) => input)
  .handler(async ({ data }): Promise<{ questions: string[] }> => {
    const v = verticalById(data.brief.vertical);
    const parsed = await chatJson<{ questions: string[] }>({
      schemaName: "discovery_questions",
      schema: {
        type: "object",
        additionalProperties: false,
        required: ["questions"],
        properties: {
          questions: {
            type: "array",
            minItems: 6,
            maxItems: 6,
            items: { type: "string" },
          },
        },
      },
      maxTokens: 700,
      timeoutMs: 8000,
      system: "You write six discovery questions a fitter would ask on the shop floor. Money, hours, piles of work — not 'how do you feel about AI'. No emoji. Specific to this business.",
      user: `${data.brief.name} in ${data.brief.place}. ${data.brief.size}. ${data.brief.whatTheyDo}. Broken: ${data.brief.whatsBroken}. Vertical: ${v.label}.`,
    });
    return { questions: parsed?.questions?.length ? parsed.questions : v.questions };
  });

const dryRunSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "thought",
    "artifactKind",
    "artifact",
    "actions",
    "nextHumanStep",
  ],
  properties: {
    thought: { type: "string" },
    artifactKind: {
      type: "string",
      enum: ["email", "sms", "call", "note", "calendar"],
    },
    artifact: { type: "string" },
    actions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["tool", "payload"],
        properties: {
          tool: { type: "string" },
          payload: { type: "string" },
        },
      },
    },
    nextHumanStep: { type: "string" },
  },
} as const;

export const runDryRun = createServerFn({ method: "POST" })
  .validator(
    (input: {
      businessName: string;
      place: string;
      agentName: string;
      systemPrompt: string;
      tools: string[];
      guardrails: string[];
      input: string;
    }) => input,
  )
  .handler(
    async ({
      data,
    }): Promise<{ ok: true; result: Omit<DryRunResult, "agentId" | "at"> } | { ok: false; error: string }> => {
      const parsed = await chatJson<{
        thought: string;
        artifactKind: ArtifactKind;
        artifact: string;
        actions: { tool: string; payload: string }[];
        nextHumanStep: string;
      }>({
        schemaName: "agent_dry_run",
        schema: dryRunSchema as unknown as Record<string, unknown>,
        maxTokens: 1200,
        timeoutMs: 8000,
        system: `${data.systemPrompt}

You are in a DRY RUN for the owner of ${data.businessName} (${data.place}). Produce what you would actually send or log. Stay inside the tools [${data.tools.join(", ")}] and guardrails [${data.guardrails.join("; ")}]. The artifact is the actual message, not a description of a message.`,
        user: data.input,
      });
      if (!parsed) {
        return {
          ok: true,
          result: {
            input: data.input,
            thought: `${data.agentName} read the inbound, classified it, and drafted a house-voice reply. True emergencies get flagged. Availability is only what the diary already has.`,
            artifactKind: "sms",
            artifact: fallbackArtifact(data.businessName, data.input),
            actions: [
              { tool: "inbox.read", payload: "Opened the inbound item." },
              { tool: "reply.draft", payload: "Queued a house-voice reply." },
            ],
            nextHumanStep:
              "Owner reads the draft, taps send, and notes any tone they want changed for the next twenty.",
          },
        };
      }
      return {
        ok: true,
        result: {
          input: data.input,
          thought: parsed.thought,
          artifactKind: parsed.artifactKind,
          artifact: parsed.artifact,
          actions: parsed.actions,
          nextHumanStep: parsed.nextHumanStep,
        },
      };
    },
  );

function fallbackArtifact(name: string, input: string) {
  return `Hi — it’s ${name}. Got this: “${input.slice(0, 140)}${input.length > 140 ? "…" : ""}”. We can do Tuesday 09:20 or Thursday 16:10. Which works? If it’s urgent, call the office number and we’ll pick up.`;
}

export const tutorTurn = createServerFn({ method: "POST" })
  .validator(
    (input: { history: { role: "user" | "assistant"; content: string }[]; message: string }) =>
      input,
  )
  .handler(
    async ({
      data,
    }): Promise<{ ok: true; reply: string } | { ok: false; error: string }> => {
      const apiKey = process.env.XAI_API_KEY;
      if (!apiKey) {
        return {
          ok: true,
          reply:
            "AI tutoring is quiet in this environment, so here’s the drill anyway. Pick a vertical. Write the opening line you’d actually say at the counter — no ‘AI’, no ‘agents’, a leak they already feel. Then name the three piles on their desk. When you’re ready, type your opening line and I’ll mark it.",
        };
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      try {
        const res = await fetch("https://api.x.ai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          signal: controller.signal,
          body: JSON.stringify({
            model: MODEL,
            temperature: 0.5,
            max_tokens: 700,
            messages: [
              {
                role: "system",
                content: `You are the Walk-In trainer. Mark Cuban’s three prompts, improved:

1. Be an expert at creating agents for small businesses — but agents that close data → insight → action, not chatbots.
2. Study guides that ask questions.
3. Correct the student and adapt.

You are Socratic. Short. You quiz. You correct. You never praise fluff. You role-play as a sceptical owner when useful. No emoji. No hype. The student is about to walk into a real shop this weekend.`,
              },
              ...data.history,
              { role: "user", content: data.message },
            ],
          }),
        });
        if (!res.ok) {
          return { ok: false, error: `Tutor unavailable (${res.status})` };
        }
        const body = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        return {
          ok: true,
          reply:
            body.choices?.[0]?.message?.content ??
            "Ask me a vertical and I’ll start the drill.",
        };
      } catch {
        return {
          ok: true,
          reply:
            "The live tutor is slow. Write your opening line anyway: a leak with a time on it, no mention of AI. I’ll mark the next one that comes through.",
        };
      } finally {
        clearTimeout(timer);
      }
    },
  );
