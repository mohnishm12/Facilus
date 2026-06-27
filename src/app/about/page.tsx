import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { CompanyOverview } from "@/components/sections/company-overview";
import { MissionVision } from "@/components/sections/mission-vision";
import { StatsBand } from "@/components/sections/stats-band";
import { ClientsGrid } from "@/components/sections/clients-portfolio";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { leadershipPrinciples } from "@/data/company";

export const metadata: Metadata = buildMetadata({
  title: "About Facilus",
  description:
    "Facilus Facility Management is a Bengaluru-based, ISO 41001:2018 & ISO 45001:2018 certified, technology-driven Integrated Facility Management company with 100+ initiatives across the city.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About us"
        title="Effortless facility management, built on trust"
        description="We work closely with every client to create customised solutions that meet their unique needs — because no two facilities are the same."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
      />

      {/* Overview */}
      <Section surface="surface">
        <CompanyOverview />
      </Section>

      {/* Mission / Vision / Why */}
      <Section surface="cream">
        <SectionHeader
          eyebrow="Our purpose"
          title="Mission, vision and what drives us"
          align="center"
          className="mb-12"
        />
        <MissionVision />
      </Section>

      <StatsBand />

      {/* Leadership */}
      <Section surface="surface">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader
            eyebrow="Our leadership"
            title="Led by facility-management experts"
            description="An expert team in Integrated Facility Management, focused on building a happy customer base — freeing clients from all facility-related worries through innovative solutions."
          />
          <Stagger className="grid gap-5 sm:grid-cols-3">
            {leadershipPrinciples.map((p) => (
              <StaggerItem key={p.title}>
                <div className="h-full rounded-2xl bg-cream p-6 ring-hairline">
                  <span className="eyebrow text-teal-600">{p.area}</span>
                  <h3 className="mt-3 text-lg text-forest">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                    {p.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* Clients teaser */}
      <Section surface="cream">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Our clients"
            title="Communities that trust Facilus"
            className="max-w-2xl"
          />
          <Reveal>
            <Button asChild variant="outline">
              <Link href="/gallery">
                View all projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <ClientsGrid limit={8} />
      </Section>

      <CtaBand />
    </>
  );
}
