import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        navy: "bg-navy text-white",
        featured: "border border-white/30 bg-navy-950/90 text-white shadow-sm",
        coolblue: "bg-coolblue-soft text-coolblue",
        available: "bg-emerald-50 text-emerald-800 border border-emerald-200",
        soldOut: "bg-slate-100 text-slate-700 border border-slate-200",
        comingSoon: "bg-gold-soft text-navy border border-gold/30",
        neutral: "bg-lightgrey text-charcoal-muted border border-lightgrey-border",
        outline: "border border-white/30 bg-white/10 text-white backdrop-blur-sm",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
