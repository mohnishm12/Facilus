import type { Metadata } from "next";
import { services } from "@/data/services";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Section } from "@/components/ui/section";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Facility Management Services",
  description:
    "Twelve integrated facility management services — housekeeping, security, engineering, water treatment, landscaping, pest control, audits and more — under one accountable partner in Bengaluru.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <PageHero
        eyebrow="Our services"
        title="Everything your facility needs, integrated"
        description="One partner, one SLA, one helpdesk. Explore the twelve service lines we bring together to keep your property clean, safe, efficient and compliant."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
      />

      <Section surface="surface">
        <ServicesGrid items={services} columns={3} />
      </Section>

      <CtaBand title="Not sure which services you need?" description="Tell us about your property and we'll recommend the right mix — and price it transparently." />
    </>
  );
}
