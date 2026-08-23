import { createFileRoute, Link } from "@tanstack/react-router";
import { DoorMark } from "@/components/door-mark";
import { Button } from "@/components/ui/button";
import { hours, money, prettyDate } from "@/lib/format";
import { useDesk } from "@/lib/store";
import { useEffect } from "react";

export const Route = createFileRoute("/jobs/$id/quote")({
  component: QuotePage,
});

function QuotePage() {
  const { id } = Route.useParams();
  const job = useDesk((s) => s.jobs.find((j) => j.id === id));
  const hasHydrated = useDesk((s) => s.hasHydrated);
  const setHasHydrated = useDesk((s) => s.setHasHydrated);

  useEffect(() => {
    const finish = () => setHasHydrated(true);
    const unsub = useDesk.persist.onFinishHydration(finish);
    if (useDesk.persist.hasHydrated()) finish();
    else void useDesk.persist.rehydrate();
    return unsub;
  }, [setHasHydrated]);

  if (!hasHydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-paper text-ink">
        <p className="font-serif text-2xl">Pulling the quote…</p>
      </div>
    );
  }

  if (!job || !job.quote) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-paper px-6 text-ink">
        <p className="font-serif text-2xl">No quote on this job.</p>
        <Button asChild variant="default">
          <Link to="/">Desk</Link>
        </Button>
      </div>
    );
  }

  const q = job.quote;
  const c = job.brief.currency;
  const leak = job.bottlenecks.reduce((s, b) => s + b.monthlyMoneyAtRisk, 0);

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <div className="print-hidden mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
        <Link to="/jobs/$id" params={{ id: job.id }} className="text-sm text-ink/60">
          ← {job.brief.name}
        </Link>
        <Button
          className="bg-ink text-paper hover:opacity-90"
          onClick={() => window.print()}
        >
          Print / PDF
        </Button>
      </div>
      <article className="mx-auto max-w-3xl px-5 py-8 sm:py-14">
        <header className="flex items-start justify-between gap-4 border-b border-ink/15 pb-8">
          <div>
            <div className="flex items-center gap-2">
              <DoorMark className="size-8 rounded-sm" />
              <span className="font-serif text-xl">Walk-In</span>
            </div>
            <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-ink/50">
              Proposal · {job.id} · {prettyDate(job.createdAt)}
            </p>
            <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">
              {job.brief.name}
            </h1>
            <p className="mt-2 text-sm text-ink/60">
              {job.brief.place} · {job.brief.size}
            </p>
          </div>
        </header>

        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed">
          {job.diagnosisNarrative}
        </p>

        <section className="mt-10">
          <h2 className="font-serif text-2xl tracking-tight">The leaks</h2>
          <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
            {job.bottlenecks.map((b) => (
              <li key={b.id} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto]">
                <div>
                  <p className="font-medium">{b.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{b.leak}</p>
                </div>
                <p className="text-sm tabular-nums text-ink/70 sm:text-right">
                  {money(b.monthlyMoneyAtRisk, c)}
                  <span className="block text-[11px] uppercase tracking-wider">
                    {hours(b.weeklyHoursLost)} / week
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink/55">
            Combined at-risk {money(leak, c)} / month — conservative, not a
            sales number.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl tracking-tight">The crew</h2>
          <ol className="mt-4 space-y-5">
            {job.agents.map((a, i) => (
              <li key={a.id} className="grid grid-cols-[2.5rem_1fr] gap-2">
                <span className="font-serif text-ink/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-medium">{a.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{a.role}</p>
                  <p className="mt-2 text-sm">
                    <span className="text-ink/45">Loop · </span>
                    {a.loop.data} → {a.loop.insight} → {a.loop.action}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl tracking-tight">Thirty days</h2>
          <ol className="mt-4 grid gap-4 sm:grid-cols-2">
            {job.rollout.map((w) => (
              <li key={w.week}>
                <p className="text-[11px] uppercase tracking-[0.16em] text-ink/45">
                  Week {w.week}
                </p>
                <p className="mt-1 font-medium">{w.title}</p>
                <ul className="mt-2 space-y-1 text-sm text-ink/65">
                  {w.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 border-t border-ink/15 pt-8">
          <h2 className="font-serif text-2xl tracking-tight">Investment</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Price n={money(q.install, c)} l="Install" />
            <Price
              n={money(q.monthly, c)}
              l={`${q.months} months watch`}
            />
            <Price n={money(q.thenMonthly, c)} l="Then, keep-fitted" />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-ink/70">{q.terms}</p>
          <p className="mt-4 text-sm">
            Conservative recovery {money(q.recoveredMonthly, c)} / month and{" "}
            {hours(q.recoveredHoursWeekly)} / week back to the floor.
          </p>
        </section>

        <footer className="mt-14 border-t border-ink/15 pt-6 text-sm text-ink/50">
          Walk-In · the field kit for the 33 million. You keep the prompts, the
          SOPs, and the logs. We keep the Saturday afternoons.
        </footer>
      </article>
    </div>
  );
}

function Price({ n, l }: { n: string; l: string }) {
  return (
    <div className="border-t border-ink/15 pt-3">
      <p className="font-serif text-2xl tabular-nums">{n}</p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ink/50">
        {l}
      </p>
    </div>
  );
}
