import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Shell } from "@/components/shell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { tutorTurn } from "@/lib/ai";

export const Route = createFileRoute("/trainer")({ component: Trainer });

const OPENING =
  "Cuban’s three prompts, as a drill. I will quiz you, then mark you, then role-play as a sceptical owner. Pick a street — dentist, van, restaurant, agency, solicitor, gym — and write the opening line you’d actually say at the counter. No ‘AI’. No ‘agents’. A leak with a time on it.";

type Turn = { role: "user" | "assistant"; content: string };

function Trainer() {
  const [history, setHistory] = useState<Turn[]>([
    { role: "assistant", content: OPENING },
  ]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  async function send() {
    const text = message.trim();
    if (!text || busy) return;
    setMessage("");
    const next = [...history, { role: "user" as const, content: text }];
    setHistory(next);
    setBusy(true);
    try {
      const res = await tutorTurn({
        data: { history: next.slice(0, -1), message: text },
      });
      const reply = res.ok ? res.reply : res.error;
      setHistory((h) => [...h, { role: "assistant", content: reply }]);
    } catch (err) {
      setHistory((h) => [
        ...h,
        {
          role: "assistant",
          content: err instanceof Error ? err.message : "Trainer went quiet.",
        },
      ]);
    } finally {
      setBusy(false);
      requestAnimationFrame(() => {
        scroller.current?.scrollTo({
          top: scroller.current.scrollHeight,
          behavior: "smooth",
        });
      });
    }
  }

  return (
    <Shell>
      <main className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-2xl flex-col px-4 py-8 sm:px-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Trainer · Cuban’s prompts, with teeth
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight">Be marked</h1>
        <div
          ref={scroller}
          className="mt-8 flex-1 space-y-6 overflow-y-auto pb-6"
        >
          {history.map((t, i) => (
            <div
              key={i}
              className={
                t.role === "user"
                  ? "ml-8 rounded-xl border border-border bg-card px-4 py-3 text-sm leading-relaxed"
                  : "mr-4 text-[15px] leading-relaxed text-muted-foreground"
              }
            >
              {t.role === "assistant" ? (
                <p className="mb-2 font-serif text-foreground">Trainer</p>
              ) : null}
              <p className="whitespace-pre-wrap">{t.content}</p>
            </div>
          ))}
          {busy ? (
            <p className="shimmer-text font-serif">Marking…</p>
          ) : null}
        </div>
        <form
          className="sticky bottom-0 grid gap-3 border-t border-border bg-background py-4"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your opening line, or an answer."
            className="min-h-24"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send();
              }
            }}
          />
          <Button type="submit" disabled={busy || !message.trim()}>
            Send
          </Button>
        </form>
      </main>
    </Shell>
  );
}
