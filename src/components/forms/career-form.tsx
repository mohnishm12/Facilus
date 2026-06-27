"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { careerSchema, type CareerValues } from "@/lib/validators";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const selectClass =
  "h-12 w-full rounded-xl border border-border-strong bg-surface px-4 text-[0.95rem] text-ink transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15";

export function CareerForm({ roles }: { roles: string[] }) {
  const [submitted, setSubmitted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CareerValues>({
    resolver: zodResolver(careerSchema),
    defaultValues: { role: "", experience: "", message: "" },
  });

  async function onSubmit(values: CareerValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setServerError("Couldn't submit just now. Please try again shortly.");
    }
  }

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center rounded-2xl bg-surface p-10 text-center ring-hairline"
        role="status"
      >
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-2xl text-forest">Application received.</h3>
        <p className="mt-2 max-w-md text-ink-soft">
          Thank you for your interest in joining Facilus. If your profile fits an
          open role, our people team will be in touch.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl bg-surface p-6 ring-hairline sm:p-8"
    >
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="career-company">Company</label>
        <input id="career-company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-name" required>
            Full name
          </Label>
          <Input id="c-name" aria-invalid={!!errors.name} {...register("name")} />
          {errors.name && (
            <p className="text-xs text-error" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-email" required>
            Email
          </Label>
          <Input id="c-email" type="email" aria-invalid={!!errors.email} {...register("email")} />
          {errors.email && (
            <p className="text-xs text-error" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-phone" required>
            Phone
          </Label>
          <Input id="c-phone" type="tel" aria-invalid={!!errors.phone} {...register("phone")} />
          {errors.phone && (
            <p className="text-xs text-error" role="alert">
              {errors.phone.message}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="c-role" required>
            Role you&apos;re applying for
          </Label>
          <select id="c-role" className={selectClass} aria-invalid={!!errors.role} {...register("role")}>
            <option value="">Select a role</option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
            <option value="Other / General application">
              Other / General application
            </option>
          </select>
          {errors.role && (
            <p className="text-xs text-error" role="alert">
              {errors.role.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-1.5">
        <Label htmlFor="c-exp">Relevant experience</Label>
        <Input
          id="c-exp"
          placeholder="e.g. 4 years in facility operations"
          {...register("experience")}
        />
      </div>

      <div className="mt-5 flex flex-col gap-1.5">
        <Label htmlFor="c-msg">Anything you&apos;d like to add</Label>
        <Textarea id="c-msg" rows={4} {...register("message")} />
      </div>

      {serverError && (
        <p className="mt-5 rounded-xl bg-error/8 px-4 py-3 text-sm text-error" role="alert">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-6 w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Submitting…
          </>
        ) : (
          <>
            Submit application
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
