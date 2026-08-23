import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { DoorMark } from "./door-mark";
import { cn } from "@/lib/utils";
import { useDesk } from "@/lib/store";

const NAV = [
  { to: "/", label: "Desk" },
  { to: "/new", label: "New job" },
  { to: "/street", label: "Street card" },
  { to: "/playbook", label: "Playbook" },
  { to: "/trainer", label: "Trainer" },
] as const;

export function Shell({
  children,
  paper = false,
}: {
  children: ReactNode;
  paper?: boolean;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const setHasHydrated = useDesk((s) => s.setHasHydrated);
  const currency = useDesk((s) => s.currency);
  const setCurrency = useDesk((s) => s.setCurrency);

  useEffect(() => {
    const finish = () => setHasHydrated(true);
    const unsub = useDesk.persist.onFinishHydration(finish);
    if (useDesk.persist.hasHydrated()) finish();
    else void useDesk.persist.rehydrate();
    return unsub;
  }, [setHasHydrated]);

  return (
    <div
      className={cn(
        "flex min-h-dvh flex-col",
        paper ? "bg-paper text-ink" : "bg-background text-foreground",
      )}
    >
      <header
        className={cn(
          "print-hidden sticky top-0 z-40 border-b backdrop-blur-md",
          paper
            ? "border-ink/10 bg-paper/90"
            : "border-border/80 bg-background/85",
        )}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:h-16 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <DoorMark className="size-7 rounded-sm" />
            <span className="font-serif text-lg tracking-tight">Walk-In</span>
          </Link>
          <nav className="hidden min-w-0 flex-1 items-center gap-1 md:flex">
            {NAV.map((item) => {
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm transition-colors duration-150",
                    active
                      ? paper
                        ? "bg-ink text-paper"
                        : "bg-primary text-primary-foreground"
                      : paper
                        ? "text-ink/55 hover:text-ink"
                        : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <div
              className={cn(
                "flex rounded-full border p-0.5 text-[11px] font-medium uppercase tracking-wider",
                paper ? "border-ink/15" : "border-border",
              )}
            >
              {(["GBP", "USD"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={cn(
                    "rounded-full px-2.5 py-1",
                    currency === c
                      ? paper
                        ? "bg-ink text-paper"
                        : "bg-primary text-primary-foreground"
                      : paper
                        ? "text-ink/50"
                        : "text-muted-foreground",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2 md:hidden">
          {NAV.map((item) => {
            const active =
              item.to === "/"
                ? pathname === "/"
                : pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-sm",
                  active
                    ? paper
                      ? "bg-ink text-paper"
                      : "bg-primary text-primary-foreground"
                    : paper
                      ? "text-ink/55"
                      : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <div className="flex-1">{children}</div>
    </div>
  );
}
