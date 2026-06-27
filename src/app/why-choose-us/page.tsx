import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { AttributesGrid } from "@/components/sections/attributes-section";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { StatsBand } from "@/components/sections/stats-band";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { MissionVision } from "@/components/sections/mission-vision";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Why Choose Facilus",
  description:
    "Integrated, transparent and people-first. See the core attributes — single accountability, open-book pricing, ISO certification, technology and sustainability — that make Facilus different.",
  path: "/why-choose-us",
});

export default function WhyChooseUsPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Why Choose Us", path: "/why-choose-us" },
        ])}
      />
      <PageHero
        eyebrow="Why Facilus"
        title="The attributes that set us apart"
        description="Plenty of companies can put people on your site. Far fewer genuinely manage your facility. Here's what that difference is built on."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Why Choose Us", href: "/why-choose-us" },
        ]}
      />

      <Section surface="surface">
        <AttributesGrid />
      </Section>

      <StatsBand />

      <Section surface="cream">
        <SectionHeader
          eyebrow="How we work"
          title="A transparent plan of action"
          description="The same disciplined path on every engagement — so there are no surprises, only steady improvement."
          align="center"
          className="mb-14"
        />
        <ProcessTimeline />
      </Section>

      <Section surface="surface">
        <SectionHeader
          eyebrow="Our purpose"
          title="Mission, vision and the values behind the work"
          align="center"
          className="mb-12"
        />
        <MissionVision />
      </Section>

      <GoogleReviews />

      <CtaBand />
    </>
  );
}
