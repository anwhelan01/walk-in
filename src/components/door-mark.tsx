import { cn } from "@/lib/utils";

export function DoorMark({
  className,
  title = "Walk-In",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("size-7", className)}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <rect width="32" height="32" fill="#0C0C0B" />
      <rect x="6" y="2" width="20" height="28" fill="#F2EFE8" />
      <rect x="8" y="4" width="16" height="24" fill="#C9CFC8" />
      <rect x="8" y="4" width="12" height="24" fill="#161614" />
      <rect x="16" y="16" width="2" height="2" fill="#C9CFC8" />
    </svg>
  );
}
