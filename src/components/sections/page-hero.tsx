import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  href: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: Crumb[];
  align?: "left" | "center";
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  align = "left",
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-cream pt-32 pb-14 sm:pt-36 sm:pb-16">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(38rem 26rem at 92% -20%, rgba(226,241,246,0.45), transparent 60%)",
        }}
      />
      <Container className="relative">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              {breadcrumbs.map((crumb, i) => {
                const last = i === breadcrumbs.length - 1;
                return (
                  <li key={crumb.href} className="flex items-center gap-1">
                    {last ? (
                      <span className="text-forest" aria-current="page">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link
                        href={crumb.href}
                        className="transition-colors hover:text-forest"
                      >
                        {crumb.name}
                      </Link>
                    )}
                    {!last && (
                      <ChevronRight className="size-3.5 text-faint" aria-hidden="true" />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <Reveal
          className={cn(
            "max-w-3xl",
            align === "center" && "mx-auto text-center",
          )}
        >
          {eyebrow && (
            <span className="eyebrow text-forest-500">{eyebrow}</span>
          )}
          <h1 className="mt-3 text-display-sm text-forest">{title}</h1>
          {description && (
            <p
              className={cn(
                "mt-5 text-lg leading-relaxed text-ink-soft",
                align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl",
              )}
            >
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}
