import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { PLAYBOOK } from "@/lib/playbook";

export const Route = createFileRoute("/playbook")({ component: Playbook });

function Playbook() {
  return (
    <Shell>
      <main className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[16rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Weekend playbook
          </p>
          <h1 className="mt-3 font-serif text-3xl tracking-tight">
            How to walk in
          </h1>
          <nav className="mt-6 hidden flex-col gap-2 text-sm lg:flex">
            {PLAYBOOK.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-muted-foreground hover:text-foreground"
              >
                {s.kicker} · {s.title}
              </a>
            ))}
          </nav>
          <Button asChild className="mt-8">
            <Link to="/street">Take the street card</Link>
          </Button>
        </aside>
        <div className="max-w-2xl space-y-16 pb-16">
          {PLAYBOOK.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {s.kicker}
              </p>
              <h2 className="mt-2 font-serif text-3xl tracking-tight">
                {s.title}
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          <section className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-serif text-2xl tracking-tight">
              Cuban’s three prompts, kept
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              He told people to ask Claude: become an expert at agents for small
              businesses; make study guides that ask questions; correct me as I
              go. That’s the trainer. Use it before you stand at a counter.
            </p>
            <Button asChild className="mt-5" variant="secondary">
              <Link to="/trainer">Open the trainer</Link>
            </Button>
          </section>
        </div>
      </main>
    </Shell>
  );
}
