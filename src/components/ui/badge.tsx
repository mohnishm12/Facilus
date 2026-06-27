import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-forest/[0.07] text-forest",
        accent: "bg-azure-soft text-azure-600",
        teal: "bg-teal-soft text-teal-600",
        sage: "bg-sage-soft text-forest-600",
        success: "bg-success/10 text-success",
        outline: "border border-border-strong text-ink-soft",
        light: "bg-paper/15 text-paper ring-1 ring-inset ring-paper/20",
      },
      size: {
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: { variant: "default", size: "sm" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}
