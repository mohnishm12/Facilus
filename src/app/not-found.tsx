import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

export default function NotFound() {
  const quickLinks = [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-cream pt-32 pb-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="pointer-events-none absolute -right-32 -top-24 size-[28rem] rounded-full bg-teal-soft/40 blur-3xl" />
      <Container className="relative text-center">
        <p className="font-display text-[6rem] leading-none text-forest-500 sm:text-[8rem]">
          404
        </p>
        <h1 className="mt-2 text-display-sm text-forest">
          This page seems to be off the floor plan
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-ink-soft">
          The page you&apos;re looking for has moved or never existed. Let&apos;s
          get you back to solid ground.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">
              <Home className="size-4" aria-hidden="true" />
              Back home
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="/contact">
              Contact us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-12">
          <p className="text-sm font-medium text-muted">Popular pages</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-surface-soft"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`/services/${services[0].slug}`}
              className="rounded-full border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-surface-soft"
            >
              {services[0].shortTitle}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
