import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Shell } from "@/components/shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { runDryRun } from "@/lib/ai";
import { hours, loopLabel, money, prettyDate, severityLabel } from "@/lib/format";
import { useDesk } from "@/lib/store";
import { STAGES, type AgentSpec, type Job } from "@/lib/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/jobs/$id")({ component: JobPage });

function JobPage() {
  const { id } = Route.useParams();
  const job = useDesk((s) => s.jobs.find((j) => j.id === id));
  const hasHydrated = useDesk((s) => s.hasHydrated);
  const removeJob = useDesk((s) => s.removeJob);
  const navigate = useNavigate();

  if (!hasHydrated) {
    return (
      <Shell>
        <main className="mx-auto max-w-6xl px-6 py-24">
          <p className="shimmer-text font-serif text-2xl">Opening the job…</p>
        </main>
      </Shell>
    );
  }

  if (!job) {
    return (
      <Shell>
        <main className="mx-auto max-w-xl px-6 py-24 text-center">
          <h1 className="font-serif text-3xl">No job on the desk</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            It may have been cleared from this browser.
          </p>
          <Button asChild className="mt-6">
            <Link to="/">Back to desk</Link>
          </Button>
        </main>
      </Shell>
    );
  }

  const recovered = job.quote;
  const leakTotal = job.bottlenecks.reduce((s, b) => s + b.monthlyMoneyAtRisk, 0);

  return (
    <Shell>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {job.id} · {prettyDate(job.createdAt)} · {job.source === "ai" ? "Fitted" : job.source === "sample" ? "Sample" : "Kit"}
            </p>
            <h1 className="mt-1 font-serif text-3xl tracking-tight sm:text-4xl">
              {job.brief.name}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {job.brief.place} · {job.brief.size}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/jobs/$id/quote" params={{ id: job.id }}>
                Open the quote
              </Link>
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                removeJob(job.id);
                void navigate({ to: "/" });
              }}
            >
              Remove
            </Button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <Stat
            label="At risk / month"
            value={money(leakTotal, job.brief.currency)}
          />
          <Stat
            label="Install"
            value={recovered ? money(recovered.install, job.brief.currency) : "—"}
          />
          <Stat
            label="Hours back / week"
            value={recovered ? hours(recovered.recoveredHoursWeekly) : "—"}
          />
        </div>

        <Tabs defaultValue="map" className="mt-8">
          <TabsList className="h-auto min-h-11 w-max max-w-full flex-wrap justify-start">
            <TabsTrigger value="map">Map</TabsTrigger>
            <TabsTrigger value="crew">Crew</TabsTrigger>
            <TabsTrigger value="fit">30-day fit</TabsTrigger>
            <TabsTrigger value="brief">Brief</TabsTrigger>
          </TabsList>
          <TabsContent value="map">
            <Narrative text={job.diagnosisNarrative} />
            <Pipeline job={job} />
          </TabsContent>
          <TabsContent value="crew">
            <Crew job={job} />
          </TabsContent>
          <TabsContent value="fit">
            <Rollout job={job} />
          </TabsContent>
          <TabsContent value="brief">
            <Brief job={job} />
          </TabsContent>
        </Tabs>
      </main>
    </Shell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card px-5 py-4">
      <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-serif text-2xl tabular-nums tracking-tight">
        {value}
      </p>
    </div>
  );
}

function Narrative({ text }: { text: string }) {
  return (
    <p className="max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
      {text}
    </p>
  );
}

function Pipeline({ job }: { job: Job }) {
  return (
    <div className="mt-8">
      <div className="mb-5 flex flex-wrap gap-2">
        {STAGES.map((stage) => {
          const n = job.bottlenecks.filter((b) => b.stage === stage.id).length;
          return (
            <span
              key={stage.id}
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] uppercase tracking-wider",
                n
                  ? "border-steel/35 text-foreground"
                  : "border-border text-muted-foreground/60",
              )}
            >
              {stage.label}
              {n ? ` · ${n}` : ""}
            </span>
          );
        })}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {job.bottlenecks.map((b) => (
          <article
            key={b.id}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                {STAGES.find((s) => s.id === b.stage)?.label} · {loopLabel(b.loopGap)}
              </p>
              <Badge
                variant={
                  b.severity === "critical" || b.severity === "high"
                    ? "leak"
                    : "steel"
                }
              >
                {severityLabel(b.severity)}
              </Badge>
            </div>
            <h3 className="mt-2 font-serif text-xl tracking-tight">{b.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {b.leak}
            </p>
            <p className="mt-3 text-sm tabular-nums">
              {money(b.monthlyMoneyAtRisk, job.brief.currency)} at risk ·{" "}
              {hours(b.weeklyHoursLost)} / week
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {b.evidence}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Crew({ job }: { job: Job }) {
  const [open, setOpen] = useState<AgentSpec | null>(null);
  return (
    <>
      <div className="grid gap-4 lg:grid-cols-2">
        {job.agents.map((a, i) => {
          const bn = job.bottlenecks.find((b) => b.id === a.bottleneckId);
          const dry = job.dryRuns[a.id];
          return (
            <article
              key={a.id}
              className="rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="font-serif text-sm text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </p>
                {bn ? (
                  <Badge variant={bn.severity === "critical" ? "leak" : "steel"}>
                    {severityLabel(bn.severity)}
                  </Badge>
                ) : null}
              </div>
              <h3 className="mt-2 font-serif text-2xl tracking-tight">{a.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {a.role}
              </p>
              <dl className="mt-5 space-y-3 text-sm">
                <Row k="Trigger" v={a.trigger} />
                <Row k="Data" v={a.loop.data} />
                <Row k="Insight" v={a.loop.insight} />
                <Row k="Action" v={a.loop.action} />
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button size="sm" onClick={() => setOpen(a)}>
                  Dry-run
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    await navigator.clipboard.writeText(a.systemPrompt);
                    toast("Prompt copied — paste it into your own model.");
                  }}
                >
                  Copy prompt
                </Button>
              </div>
              {dry ? (
                <p className="mt-3 text-xs text-sage">
                  Last dry-run {prettyDate(dry.at)} · {dry.artifactKind}
                </p>
              ) : null}
            </article>
          );
        })}
      </div>
      {open ? (
        <DryRunDialog job={job} agent={open} onClose={() => setOpen(null)} />
      ) : null}
    </>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[5.5rem_1fr]">
      <dt className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        {k}
      </dt>
      <dd className="leading-relaxed">{v}</dd>
    </div>
  );
}

function DryRunDialog({
  job,
  agent,
  onClose,
}: {
  job: Job;
  agent: AgentSpec;
  onClose: () => void;
}) {
  const saveDryRun = useDesk((s) => s.saveDryRun);
  const existing = job.dryRuns[agent.id];
  const [input, setInput] = useState(existing?.input ?? agent.dryRunSample);
  const [busy, setBusy] = useState(false);
  const result = existing;

  async function run() {
    setBusy(true);
    try {
      const res = await runDryRun({
        data: {
          businessName: job.brief.name,
          place: job.brief.place,
          agentName: agent.name,
          systemPrompt: agent.systemPrompt,
          tools: agent.tools,
          guardrails: agent.guardrails,
          input,
        },
      });
      if (!res.ok) {
        toast(res.error);
        return;
      }
      saveDryRun(job.id, {
        ...res.result,
        agentId: agent.id,
        at: new Date().toISOString(),
      });
    } catch (err) {
      toast(err instanceof Error ? err.message : "Dry-run failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{agent.name} · dry-run</DialogTitle>
          <DialogDescription>
            Put a real Tuesday in front of the owner. The artifact is the thing
            that would actually leave the building.
          </DialogDescription>
        </DialogHeader>
        <label className="grid gap-2">
          <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            What just happened
          </span>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-24"
          />
        </label>
        <Button onClick={() => void run()} disabled={busy || !input.trim()}>
          {busy ? "Running the loop…" : "Run the loop"}
        </Button>
        {busy ? (
          <p className="shimmer-text text-sm">Reading · judging · acting</p>
        ) : null}
        {result ? (
          <div className="space-y-4 border-t border-border pt-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {result.thought}
            </p>
            <div className="paper-sheet rounded-lg px-5 py-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-ink/50">
                {result.artifactKind}
              </p>
              <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                {result.artifact}
              </pre>
            </div>
            <ul className="space-y-1.5 text-sm">
              {result.actions.map((a, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-muted-foreground">{a.tool}</span>
                  <span>{a.payload}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm">
              <span className="text-muted-foreground">Human next · </span>
              {result.nextHumanStep}
            </p>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function Rollout({ job }: { job: Job }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {job.rollout.map((w) => (
        <li key={w.week} className="rounded-xl border border-border bg-card p-5">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Week {w.week}
          </p>
          <h3 className="mt-1 font-serif text-2xl tracking-tight">{w.title}</h3>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {w.items.map((item) => (
              <li key={item} className="border-l border-border pl-3">
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function Brief({ job }: { job: Job }) {
  const q = job.quote;
  const payback =
    q && q.recoveredMonthly > 0
      ? Math.max(1, Math.ceil((q.install + q.monthly) / q.recoveredMonthly))
      : null;
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-4 text-sm leading-relaxed">
        <p>
          <span className="text-muted-foreground">They do · </span>
          {job.brief.whatTheyDo}
        </p>
        <p>
          <span className="text-muted-foreground">Broken · </span>
          {job.brief.whatsBroken}
        </p>
        {job.discovery.length ? (
          <dl className="space-y-3">
            {job.discovery.map((d) => (
              <div key={d.question}>
                <dt className="text-muted-foreground">{d.question}</dt>
                <dd className="mt-1">{d.answer}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-muted-foreground">No discovery answers — fitted from the brief.</p>
        )}
      </div>
      {q ? (
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Investment
          </p>
          <p className="mt-2 font-serif text-3xl tabular-nums">
            {money(q.install, job.brief.currency)} install
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            then {money(q.monthly, job.brief.currency)}/mo for {q.months} months, then{" "}
            {money(q.thenMonthly, job.brief.currency)}/mo.
          </p>
          <p className="mt-4 text-sm">
            Conservative recovery {money(q.recoveredMonthly, job.brief.currency)}/mo
            {payback ? ` · payback ~${payback} month${payback === 1 ? "" : "s"}` : ""}.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {q.terms}
          </p>
        </div>
      ) : null}
    </div>
  );
}
