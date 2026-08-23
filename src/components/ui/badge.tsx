import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase",
  {
    variants: {
      variant: {
        default: "border-border bg-secondary text-muted-foreground",
        steel: "border-transparent bg-steel/15 text-steel",
        leak: "border-transparent bg-leak/15 text-leak",
        sage: "border-transparent bg-sage/15 text-sage",
        paper: "border-transparent bg-paper/10 text-paper",
        critical: "border-transparent bg-leak text-primary-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
