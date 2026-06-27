"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/validators";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const selectClass =
  "h-12 w-full rounded-xl border border-border-strong bg-surface px-4 text-[0.95rem] text-ink transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15";

export function ContactForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: "", propertyType: "", organization: "" },
  });

  async function onSubmit(values: ContactValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      setServerError(
        "Something went wrong sending your message. Please try again, or reach us on WhatsApp.",
      );
    }
  }

  function whatsappHandoff() {
    const v = getValues();
    const msg = [
      "Hello Facilus, I'd like a quote.",
      v.name && `Name: ${v.name}`,
      v.organization && `Organisation: ${v.organization}`,
      v.propertyType && `Property: ${v.propertyType}`,
      v.service && `Service: ${v.service}`,
      v.message && `Details: ${v.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  }

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center rounded-2xl bg-surface p-10 text-center ring-hairline"
        role="status"
      >
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h3 className="mt-4 text-2xl text-forest">Thank you — message sent.</h3>
        <p className="mt-2 max-w-md text-ink-soft">
          We&apos;ve received your enquiry and a member of our team will get back
          to you within two working days. For anything urgent, call us directly.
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
      {/* Honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company-website">Company</label>
        <input
          id="company-website"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.name?.message} required>
          <Input
            placeholder="Jane Doe"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>
        <Field label="Email" error={errors.email?.message} required>
          <Input
            type="email"
            placeholder="jane@company.com"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
        <Field label="Phone" error={errors.phone?.message} required>
          <Input
            type="tel"
            placeholder="+91 ‑‑‑‑‑ ‑‑‑‑‑"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>
        <Field label="Organisation" error={errors.organization?.message}>
          <Input placeholder="Company or association" {...register("organization")} />
        </Field>
        <Field label="Property type" error={errors.propertyType?.message}>
          <select className={selectClass} {...register("propertyType")}>
            <option value="">Select a property type</option>
            {industries.map((i) => (
              <option key={i.slug} value={i.name}>
                {i.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Service of interest" error={errors.service?.message}>
          <select className={selectClass} {...register("service")}>
            <option value="">I&apos;m not sure yet</option>
            {services.map((s) => (
              <option key={s.slug} value={s.shortTitle}>
                {s.shortTitle}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="How can we help?" error={errors.message?.message} required>
          <Textarea
            placeholder="Tell us about your property, size, and what you're looking for…"
            aria-invalid={!!errors.message}
            {...register("message")}
          />
        </Field>
      </div>

      <div className="mt-5 flex items-start gap-3">
        <input
          id="consent"
          type="checkbox"
          className="mt-1 size-4 rounded border-border-strong text-forest focus:ring-forest/30"
          aria-invalid={!!errors.consent}
          {...register("consent")}
        />
        <Label htmlFor="consent" className="text-sm font-normal text-ink-soft">
          I agree to the{" "}
          <a href="/privacy-policy" className="text-forest underline underline-offset-2">
            privacy policy
          </a>{" "}
          and consent to being contacted about my enquiry.
        </Label>
      </div>
      {errors.consent && (
        <p className="mt-1.5 text-xs text-error" role="alert">
          {errors.consent.message}
        </p>
      )}

      {serverError && (
        <p
          className="mt-5 rounded-xl bg-error/8 px-4 py-3 text-sm text-error"
          role="alert"
        >
          {serverError}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" disabled={isSubmitting} className="flex-1">
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <Button
          type="button"
          size="lg"
          variant="secondary"
          onClick={whatsappHandoff}
        >
          Continue on WhatsApp
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactElement<{ id?: string; "aria-describedby"?: string }>;
}) {
  const id = React.useId();
  const errorId = `${id}-error`;
  const control = React.cloneElement(children, {
    id,
    ...(error ? { "aria-describedby": errorId } : {}),
  });
  return (
    <div className={cn("flex flex-col gap-1.5")}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {control}
      {error && (
        <p className="text-xs text-error" role="alert" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
