import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import type { VerticalId } from "@/lib/types";
import { VERTICALS, verticalById } from "@/lib/verticals";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/street")({ component: Street });

function Street() {
  const [id, setId] = useState<VerticalId>("dental");
  const v = verticalById(id);

  return (
    <Shell>
      <main className="mx-auto max-w-xl px-4 py-10 sm:px-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          On the street · phone in hand
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight">
          The first ten minutes
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Do not mention AI. Mention the leak. Pick the street you’re standing
          on.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {VERTICALS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setId(item.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm",
                item.id === id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <article className="paper-sheet mt-8 rounded-xl px-6 py-7">
          <p className="text-[11px] uppercase tracking-[0.18em] text-ink/45">
            Opening · then shut up
          </p>
          <p className="mt-3 font-serif text-2xl leading-snug">{v.openingLine}</p>
          <ol className="mt-8 space-y-4">
            {v.questions.map((q, i) => (
              <li key={q} className="grid grid-cols-[2rem_1fr] gap-2">
                <span className="font-serif text-ink/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="leading-relaxed">{q}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[11px] uppercase tracking-[0.18em] text-ink/45">
            Close · a next date, not a proposal
          </p>
          <p className="mt-3 font-serif text-xl leading-snug">{v.closeLine}</p>
        </article>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/new" search={{ vertical: id }}>
              Open a job from this visit
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/playbook">Read the playbook</Link>
          </Button>
        </div>
      </main>
    </Shell>
  );
}
