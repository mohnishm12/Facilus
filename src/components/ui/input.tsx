import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "h-12 w-full rounded-xl border border-border-strong bg-surface px-4 text-[0.95rem] text-ink",
      "placeholder:text-faint transition-colors duration-200",
      "focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15",
      "disabled:cursor-not-allowed disabled:opacity-60",
      "aria-[invalid=true]:border-error aria-[invalid=true]:ring-error/15",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
