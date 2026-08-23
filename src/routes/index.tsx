import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { sampleJobs } from "@/lib/samples";
import { useDesk } from "@/lib/store";
import { money, prettyDate } from "@/lib/format";
import { VERTICALS } from "@/lib/verticals";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const jobs = useDesk((s) => s.jobs);
  const upsertJob = useDesk((s) => s.upsertJob);
  const samples = sampleJobs();
  const navigate = useNavigate();

  function loadSample(job: (typeof samples)[number]) {
    upsertJob({ ...job, source: "sample" });
    void navigate({ to: "/jobs/$id", params: { id: job.id } });
  }

  return (
    <Shell>
      <main>
        <section className="relative overflow-hidden border-b border-border">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,207,200,0.08),transparent_55%)]" />
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <p className="rise text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Field kit · 33 million companies
              </p>
              <h1 className="rise-2 mt-4 font-serif text-[clamp(2.4rem,6.2vw,4.6rem)] leading-[0.96] tracking-[-0.03em]">
                Walk in.
                <br />
                Fit the agents.
                <br />
                Leave a quote.
              </h1>
              <div className="rise-3 mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/new">
                    Start a walk-in
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/street">Open the street card</Link>
                </Button>
              </div>
              <p className="rise-4 mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Every small business is about to need agents. Not a single owner
                will know how to build them. Cuban called it. This is the
                method: diagnose the leak, close the loop, dry-run it on their
                Tuesday.
              </p>
            </div>
            <blockquote className="rise-3 self-end border-l border-steel/40 pl-5 sm:pl-6">
              <p className="font-serif text-xl leading-snug text-foreground/90 sm:text-2xl">
                “Software is dead because everything’s going to be customised to
                your unique utilisation. Who’s going to do it for them? There
                are 33 million companies.”
              </p>
              <footer className="mt-4 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Mark Cuban · the job, not the take
              </footer>
            </blockquote>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="mx-auto grid max-w-6xl gap-3 px-4 py-4 sm:grid-cols-3 sm:px-6">
            {[
              ["33m", "companies. Almost nobody on their street."],
              ["6", "vertical kits, rewritten for the shop you’re in."],
              ["4 wks", "to a fitted crew, a dry-run, and a signed watch."],
            ].map(([n, t]) => (
              <div key={n} className="flex items-baseline gap-3 py-3">
                <span className="font-serif text-3xl tracking-tight tabular-nums">
                  {n}
                </span>
                <span className="text-sm text-muted-foreground">{t}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              What we changed
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">
              The tweet was a posture. This is the operating system.
            </h2>
          </div>
          <ol className="space-y-6">
            {[
              [
                "Don’t sell AI.",
                "Sell the 7:12pm DM that walked to the practice down the road. The leak has a time on it.",
              ],
              [
                "Don’t ship a chatbot.",
                "Fit agents that close data → insight → action. If any one is missing, you have a toy.",
              ],
              [
                "Don’t day-rate.",
                "Quote recovered hours and recovered money. If the retainer isn’t obviously smaller, you picked the wrong leak.",
              ],
              [
                "Don’t demo in a vacuum.",
                "Dry-run the agent on their actual Tuesday, in front of them. That’s the close.",
              ],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3">
                <span className="font-serif text-sm text-muted-foreground">
                  0{i + 1}
                </span>
                <div>
                  <p className="font-medium">{t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-border bg-card/40">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                  The desk
                </p>
                <h2 className="mt-2 font-serif text-3xl tracking-tight">
                  Jobs on the board
                </h2>
              </div>
              <Button asChild variant="secondary" size="sm">
                <Link to="/new">New job</Link>
              </Button>
            </div>

            {jobs.length === 0 ? (
              <p className="mt-6 max-w-xl text-sm text-muted-foreground">
                Empty on purpose. Load a sample to see a finished fit, or start
                from a real shop.
              </p>
            ) : null}

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {jobs.map((job) => (
                <Link
                  key={job.id}
                  to="/jobs/$id"
                  params={{ id: job.id }}
                  className="group rounded-xl border border-border bg-background p-5 transition-colors duration-150 hover:border-steel/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                        {job.id} · {prettyDate(job.createdAt)}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl tracking-tight">
                        {job.brief.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {job.brief.place} · {job.brief.size}
                      </p>
                    </div>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3 text-sm">
                    <span>{job.agents.length} agents</span>
                    <span className="text-border">/</span>
                    <span>
                      {job.quote
                        ? money(job.quote.install, job.brief.currency)
                        : "Unquoted"}{" "}
                      install
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                Sample jobs · instant
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {samples.map((job) => (
                  <div
                    key={job.brief.name}
                    className="rounded-xl border border-dashed border-border p-5"
                  >
                    <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      {job.brief.vertical} · {job.brief.place}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl tracking-tight">
                      {job.brief.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {job.brief.whatsBroken}
                    </p>
                    <Button
                      className="mt-5"
                      variant="secondary"
                      onClick={() => loadSample(job)}
                    >
                      Load onto the desk
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Pick a street
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {VERTICALS.filter((v) => v.id !== "other").map((v) => (
              <Link
                key={v.id}
                to="/new"
                search={{ vertical: v.id }}
                className="rounded-xl border border-border bg-card p-5 transition-colors duration-150 hover:border-steel/40"
              >
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {v.street}
                </p>
                <h3 className="mt-2 font-serif text-xl tracking-tight">
                  {v.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {v.blurb}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Shell>
  );
}
