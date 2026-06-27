import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { Section, SectionHeader } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { CompanyOverview } from "@/components/sections/company-overview";
import { MissionVision } from "@/components/sections/mission-vision";
import { Accreditations } from "@/components/sections/accreditations";
import { ServicesGrid } from "@/components/sections/services-grid";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { StatsBand } from "@/components/sections/stats-band";
import { IndustriesGrid } from "@/components/sections/industries-section";
import { ClientsGrid } from "@/components/sections/clients-portfolio";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { services } from "@/data/services";
import { generalFaqs } from "@/data/faqs";
import { faqSchema } from "@/lib/seo";

export default function HomePage() {
  const homeFaqs = generalFaqs.slice(0, 6);

  return (
    <>
      <JsonLd schema={faqSchema(homeFaqs)} />
      <Hero />

      {/* Trust / accreditations strip */}
      <div className="border-y border-border bg-surface/60 py-8">
        <Container size="wide">
          <p className="mb-5 text-center text-sm font-medium text-muted">
            An ISO-certified, technology-driven integrated facility management company
          </p>
          <Accreditations />
        </Container>
      </div>

      {/* Company overview */}
      <Section surface="cream">
        <CompanyOverview />
      </Section>

      {/* Mission / Vision / Why choose */}
      <Section surface="surface">
        <SectionHeader
          eyebrow="Our purpose"
          title="Driven by a clear mission and vision"
          description="Working towards sustainability is our motto — and everything we do is built to delight clients with the best quality and affordability."
          align="center"
          className="mb-12"
        />
        <MissionVision />
      </Section>

      {/* Stats */}
      <StatsBand />

      {/* Services — complete catalogue */}
      <Section surface="cream">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Our services"
              title="A complete facility management catalogue"
              description="Twelve integrated service lines delivered by one accountable partner — keeping your property clean, safe, efficient and compliant."
              className="max-w-2xl"
            />
            <Reveal>
              <Button asChild variant="outline" className="shrink-0">
                <Link href="/services">
                  All services
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </Reveal>
          </div>
          <ServicesGrid items={services} columns={3} className="mt-2" />
        </div>
      </Section>

      {/* Plan of action */}
      <Section surface="surface">
        <SectionHeader
          eyebrow="Our plan of action"
          title="A transparent process, from first call to continuous improvement"
          description="Every engagement follows the same clear path — so you always know what's happening, and why."
          align="center"
          className="mb-14"
        />
        <ProcessTimeline />
      </Section>

      {/* Industries */}
      <Section surface="cream">
        <SectionHeader
          eyebrow="Industries we serve"
          title="Built for the way your property runs"
          description="From residential communities to industrial plants, we tailor the model to the building — not the other way around."
          className="mb-12"
        />
        <IndustriesGrid />
      </Section>

      {/* Our clients */}
      <Section surface="surface">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Our clients"
            title="Trusted across Bengaluru's leading communities"
            description="A selection of the residential and commercial projects we proudly manage — part of 100+ initiatives across the city."
            className="max-w-2xl"
          />
          <Reveal>
            <Button asChild variant="outline" className="shrink-0">
              <Link href="/gallery">
                View all projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </Reveal>
        </div>
        <ClientsGrid limit={12} />
      </Section>

      {/* Google reviews */}
      <GoogleReviews />

      {/* FAQ */}
      <Section surface="surface">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader
            eyebrow="Good to know"
            title="Questions, answered"
            description="A few of the things property owners and associations ask us most."
          >
            <Button asChild variant="outline">
              <Link href="/contact#faq">
                More questions
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </SectionHeader>
          <div>
            <FaqAccordion items={homeFaqs} />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
