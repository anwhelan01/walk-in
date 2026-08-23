import type { ReactNode } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { diagnoseWalkIn, draftDiscovery } from "@/lib/ai";
import { useDesk } from "@/lib/store";
import type { BusinessBrief, Currency, DiscoveryQA, VerticalId } from "@/lib/types";
import { VERTICALS, verticalById } from "@/lib/verticals";
import { cn } from "@/lib/utils";

type Search = { vertical?: VerticalId };

export const Route = createFileRoute("/new")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    vertical:
      typeof s.vertical === "string" &&
      VERTICALS.some((v) => v.id === s.vertical)
        ? (s.vertical as VerticalId)
        : undefined,
  }),
  component: NewJob,
});

const STEPS = ["Street", "Brief", "Questions", "Fit"] as const;

function NewJob() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const currencyPref = useDesk((s) => s.currency);
  const upsertJob = useDesk((s) => s.upsertJob);

  const [step, setStep] = useState(search.vertical ? 1 : 0);
  const [vertical, setVertical] = useState<VerticalId>(
    search.vertical ?? "dental",
  );
  const v = verticalById(vertical);
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [size, setSize] = useState(v.sizeHint);
  const [whatTheyDo, setWhatTheyDo] = useState("");
  const [whatsBroken, setWhatsBroken] = useState(v.brokenPlaceholder);
  const [currency, setCurrency] = useState<Currency>(currencyPref);
  const [questions, setQuestions] = useState<string[]>(v.questions);
  const [answers, setAnswers] = useState<string[]>(() => v.questions.map(() => ""));
  const [busy, setBusy] = useState<string | null>(null);

  const brief: BusinessBrief = useMemo(
    () => ({
      name: name.trim() || "Untitled shop",
      place: place.trim() || "the high street",
      vertical,
      size: size.trim(),
      whatTheyDo: whatTheyDo.trim() || v.blurb,
      whatsBroken: whatsBroken.trim(),
      currency,
    }),
    [name, place, vertical, size, whatTheyDo, whatsBroken, currency, v.blurb],
  );

  function pickVertical(id: VerticalId) {
    const next = verticalById(id);
    setVertical(id);
    setSize(next.sizeHint);
    setWhatsBroken(next.brokenPlaceholder);
    setQuestions(next.questions);
    setAnswers(next.questions.map(() => ""));
    setStep(1);
  }

  async function loadQuestions() {
    setBusy("Writing the six money questions…");
    try {
      const res = await draftDiscovery({ data: { brief } });
      setQuestions(res.questions);
      setAnswers(res.questions.map(() => ""));
    } catch {
      setQuestions(v.questions);
      setAnswers(v.questions.map(() => ""));
    } finally {
      setBusy(null);
      setStep(2);
    }
  }

  async function fit() {
    setBusy("Walking the floor. Mapping leaks. Fitting a crew…");
    setStep(3);
    const discovery: DiscoveryQA[] = questions
      .map((question, i) => ({ question, answer: answers[i]?.trim() ?? "" }))
      .filter((d) => d.answer);
    try {
      const res = await diagnoseWalkIn({ data: { brief, discovery } });
      upsertJob(res.job);
      toast(
        res.source === "ai"
          ? "Crew fitted from the brief."
          : "Crew fitted from the street kit.",
      );
      await navigate({ to: "/jobs/$id", params: { id: res.job.id } });
    } catch (err) {
      toast(err instanceof Error ? err.message : "Fit failed. Try again.");
      setStep(2);
    } finally {
      setBusy(null);
    }
  }

  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          New walk-in
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">
          {STEPS[step]}
        </h1>
        <ol className="mt-6 flex gap-2">
          {STEPS.map((label, i) => (
            <li
              key={label}
              className={cn(
                "h-1 flex-1 rounded-full",
                i <= step ? "bg-primary" : "bg-border",
              )}
            />
          ))}
        </ol>

        {step === 0 ? (
          <div className="mt-10 grid gap-3">
            {VERTICALS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => pickVertical(item.id)}
                className="rounded-xl border border-border bg-card p-5 text-left transition-colors duration-150 hover:border-steel/40"
              >
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {item.street}
                </p>
                <p className="mt-1 font-serif text-2xl tracking-tight">
                  {item.label}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{item.blurb}</p>
              </button>
            ))}
          </div>
        ) : null}

        {step === 1 ? (
          <form
            className="mt-10 grid gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              void loadQuestions();
            }}
          >
            <Field label="Business name">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Riverside Dental"
                required
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Town">
                <Input
                  value={place}
                  onChange={(e) => setPlace(e.target.value)}
                  placeholder="Chorley"
                  required
                />
              </Field>
              <Field label="Currency">
                <div className="flex h-11 gap-2">
                  {(["GBP", "USD"] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurrency(c)}
                      className={cn(
                        "flex-1 rounded-md border text-sm",
                        currency === c
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
            <Field label="Size">
              <Input value={size} onChange={(e) => setSize(e.target.value)} />
            </Field>
            <Field label="What they actually do">
              <Textarea
                value={whatTheyDo}
                onChange={(e) => setWhatTheyDo(e.target.value)}
                placeholder={v.blurb}
              />
            </Field>
            <Field label="What’s broken — in their words">
              <Textarea
                value={whatsBroken}
                onChange={(e) => setWhatsBroken(e.target.value)}
                className="min-h-32"
              />
            </Field>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button type="submit" disabled={!!busy}>
                Ask the money questions
              </Button>
              <Button
                type="button"
                variant="ghost"
                disabled={!!busy}
                onClick={() => void fit()}
              >
                Skip — fit from the brief
              </Button>
            </div>
            {busy ? <p className="shimmer-text text-sm">{busy}</p> : null}
          </form>
        ) : null}

        {step === 2 ? (
          <div className="mt-10 grid gap-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Answer what you know. Blank is fine — a good brief already
              carries the job.
            </p>
            {questions.map((q, i) => (
              <Field key={q} label={`Q${i + 1}`}>
                <p className="mb-2 text-sm text-foreground">{q}</p>
                <Textarea
                  value={answers[i] ?? ""}
                  onChange={(e) => {
                    const next = [...answers];
                    next[i] = e.target.value;
                    setAnswers(next);
                  }}
                  className="min-h-20"
                />
              </Field>
            ))}
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => void fit()} disabled={!!busy}>
                Fit the crew
              </Button>
              <Button variant="ghost" onClick={() => setStep(1)}>
                Back to brief
              </Button>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-16">
            <p className="shimmer-text font-serif text-3xl">
              {busy ?? "Opening the job…"}
            </p>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              We’re rewriting the {v.label.toLowerCase()} kit so it could only
              be about {brief.name}. Named agents. A 30-day fit. A quote the
              owner can pay this quarter.
            </p>
          </div>
        ) : null}
      </main>
    </Shell>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
