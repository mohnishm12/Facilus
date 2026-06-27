import type { Metadata } from "next";
import { ShieldCheck, FileCheck2, Leaf, HardHat } from "lucide-react";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Compliance & Certifications",
  description:
    "Facilus is certified to ISO 41001:2018 and ISO 45001:2018. Learn how safety, statutory compliance and environmental responsibility are built into our daily operations.",
  path: "/compliance",
});

const commitments = [
  {
    icon: FileCheck2,
    title: "Statutory compliance",
    description:
      "Labour, ESI, PF, minimum-wage and licensing obligations are met and documented — so your facility never inherits a compliance liability from its service partner.",
  },
  {
    icon: HardHat,
    title: "Health & safety",
    description:
      "Aligned to ISO 45001:2018: risk assessments, PPE, method statements, drills and incident reporting are part of everyday operations, not an afterthought.",
  },
  {
    icon: Leaf,
    title: "Environmental responsibility",
    description:
      "Water recycling, rainwater harvesting, responsible chemical use and waste segregation reduce both your footprint and your running costs.",
  },
];

export default function CompliancePage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Compliance", path: "/compliance" },
        ])}
      />
      <PageHero
        eyebrow="Compliance"
        title="Certified, compliant and accountable"
        description="Good intentions don't pass an audit. Our certifications and processes give you documented assurance that your facility is run to recognised standards."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Compliance", href: "/compliance" },
        ]}
      />

      <Section surface="surface">
        <SectionHeader
          eyebrow="Certifications"
          title="Independently certified to international standards"
          className="mb-10"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {siteConfig.certifications.map((c) => (
            <Reveal key={c.code}>
              <div className="flex h-full items-start gap-5 rounded-2xl bg-cream p-7 ring-hairline">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-forest text-paper">
                  <ShieldCheck className="size-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-2xl text-forest">{c.code}</h3>
                  <p className="mt-1 font-medium text-forest-600">{c.label}</p>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                    {c.code.startsWith("ISO 41001")
                      ? "The international standard for facility management systems — evidence that our processes for delivering and improving facility services meet a globally recognised benchmark."
                      : "The international standard for occupational health and safety management — proof that protecting the people on your site is systematic, not incidental."}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section surface="cream">
        <SectionHeader
          eyebrow="Our commitments"
          title="Compliance built into the everyday"
          description="Certification is the floor, not the ceiling. These commitments shape how we operate on your site every day."
          className="mb-12"
        />
        <Stagger className="grid gap-5 md:grid-cols-3">
          {commitments.map((c) => (
            <StaggerItem key={c.title}>
              <div className="h-full rounded-2xl bg-surface p-7 ring-hairline">
                <span className="grid size-12 place-items-center rounded-xl bg-teal-soft text-teal-600">
                  <c.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg text-forest">{c.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                  {c.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBand title="Want our compliance documentation?" description="Request our certifications and compliance pack as part of your proposal — we're happy to share." />
    </>
  );
}
