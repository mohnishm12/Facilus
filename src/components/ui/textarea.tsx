import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, rows = 5, ...props }, ref) => (
  <textarea
    ref={ref}
    rows={rows}
    className={cn(
      "w-full rounded-xl border border-border-strong bg-surface px-4 py-3 text-[0.95rem] text-ink",
      "placeholder:text-faint transition-colors duration-200 resize-y min-h-28",
      "focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15",
      "disabled:cursor-not-allowed disabled:opacity-60",
      "aria-[invalid=true]:border-error aria-[invalid=true]:ring-error/15",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
