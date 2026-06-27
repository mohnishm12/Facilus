import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { IndustriesGrid } from "@/components/sections/industries-section";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "Facilus tailors integrated facility management to residential communities, corporate workplaces, commercial and retail, industrial plants, institutional campuses and hospitality across Bengaluru.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ])}
      />
      <PageHero
        eyebrow="Industries"
        title="Built for the way your sector actually runs"
        description="A hospital isn't a tech park, and a villa community isn't a warehouse. We shape the model — staffing, SLAs, protocols — around the realities of your space."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
        ]}
      />

      <Section surface="surface">
        <IndustriesGrid detailed />
      </Section>

      <Section surface="cream">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeader
            eyebrow="One model, many spaces"
            title="Why an integrated partner suits every sector"
            description="Whatever the building, the principle is the same: fewer vendors, one accountable team, and complete transparency. The difference is in the details — and we get the details right for your context."
          >
            <Button asChild>
              <Link href="/contact">
                Discuss your property
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </SectionHeader>
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              "Sector-specific SOPs and compliance",
              "Right-sized, verified manpower",
              "Single SLA across every service",
              "Helpdesk, CRM and monthly MIS",
              "HSE built into daily operations",
              "Transparent, open-book pricing",
            ].map((item) => (
              <li
                key={item}
                className="rounded-xl bg-surface p-5 text-[0.95rem] text-ink-soft ring-hairline"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
