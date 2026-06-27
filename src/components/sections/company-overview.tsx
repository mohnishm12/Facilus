import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { companyOverview } from "@/data/company";

const highlights = [
  "Integrated Facility Management (IFM)",
  "ISO 41001:2018 & 45001:2018 certified",
  "Technology-driven operations",
  "100+ initiatives across Bengaluru",
];

export function CompanyOverview() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <Reveal className="relative">
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl shadow-soft ring-1 ring-forest/10">
          <Image
            src="/images/about.webp"
            alt="A community managed by Facilus Facility Management in Bengaluru"
            fill
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-forest p-5 text-paper shadow-lift sm:block">
          <p className="font-display text-3xl leading-none">100+</p>
          <p className="mt-1 text-xs text-paper/75">Initiatives in Bengaluru</p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <span className="eyebrow text-forest-500">
          Welcome to Facilus Facility Management Pvt. Ltd.
        </span>
        <h2 className="mt-3 text-display-sm text-forest">
          The most trusted facility management company in Bengaluru
        </h2>
        <div className="mt-5 space-y-4">
          {companyOverview.map((para, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-lg leading-relaxed text-ink"
                  : "leading-relaxed text-ink-soft"
              }
            >
              {para}
            </p>
          ))}
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-[0.95rem] text-ink-soft">
              <Check className="mt-0.5 size-5 shrink-0 text-forest-500" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button asChild>
            <Link href="/about">
              More about us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
