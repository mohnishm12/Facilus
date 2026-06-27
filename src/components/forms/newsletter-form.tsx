"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { newsletterSchema, type NewsletterValues } from "@/lib/validators";
import { cn } from "@/lib/utils";

export function NewsletterForm({ invert = true }: { invert?: boolean }) {
  const [done, setDone] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  async function onSubmit(values: NewsletterValues) {
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      setDone(true);
    } catch {
      setDone(true); // optimistic — handoff is non-critical
    }
  }

  if (done) {
    return (
      <p
        className={cn(
          "flex items-center gap-2 text-sm",
          invert ? "text-paper/85" : "text-forest",
        )}
        role="status"
      >
        <Check className="size-4 text-teal" aria-hidden="true" />
        You&apos;re subscribed. Thanks for joining.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
      <div
        className={cn(
          "flex items-center gap-1 rounded-full border p-1",
          invert
            ? "border-paper/20 bg-paper/5 focus-within:border-paper/40"
            : "border-border-strong bg-surface focus-within:border-forest",
        )}
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          placeholder="you@company.com"
          aria-invalid={!!errors.email}
          className={cn(
            "h-9 flex-1 bg-transparent px-3 text-sm outline-none",
            invert
              ? "text-paper placeholder:text-paper/40"
              : "text-ink placeholder:text-faint",
          )}
          {...register("email")}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          aria-label="Subscribe"
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-full transition-colors disabled:opacity-60",
            invert
              ? "bg-paper text-forest hover:bg-white"
              : "bg-forest text-paper hover:bg-forest-700",
          )}
        >
          {isSubmitting ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
      {errors.email && (
        <p
          className={cn(
            "mt-2 px-1 text-xs",
            invert ? "text-red-200" : "text-error",
          )}
          role="alert"
        >
          {errors.email.message}
        </p>
      )}
    </form>
  );
}
