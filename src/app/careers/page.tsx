import type { Metadata } from "next";
import { HeartHandshake, GraduationCap, TrendingUp, ShieldCheck } from "lucide-react";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { CareerForm } from "@/components/forms/career-form";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Careers at Facilus",
  description:
    "Build a career with a facility management company that treats its people right. Explore open roles in operations, engineering, housekeeping, security and more across Bengaluru.",
  path: "/careers",
});

const openRoles = [
  "Facility Manager",
  "Housekeeping Supervisor",
  "Security Officer",
  "Electrical / HVAC Technician",
  "STP / WTP Plant Operator",
  "Horticulturist / Gardener",
  "Helpdesk & CRM Executive",
  "Swimming Pool Technician",
];

const perks = [
  { icon: HeartHandshake, title: "Treated with respect", description: "Fair wages, timely pay and dignity on every site — non-negotiable." },
  { icon: GraduationCap, title: "Trained to grow", description: "Structured training in skills, safety and service from day one." },
  { icon: TrendingUp, title: "Room to advance", description: "We promote from within — supervisors and managers start on the floor." },
  { icon: ShieldCheck, title: "Safe by design", description: "ISO 45001-aligned safety means you go home the way you came in." },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />
      <PageHero
        eyebrow="Careers"
        title="Build a career where people come first"
        description="Great facilities are delivered by motivated people. If you take pride in your work and want an employer that takes pride in you, we'd like to hear from you."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Careers", href: "/careers" },
        ]}
      />

      <Section surface="surface">
        <SectionHeader
          eyebrow="Why Facilus"
          title="An employer worth staying with"
          className="mb-12"
        />
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p) => (
            <StaggerItem key={p.title}>
              <div className="h-full rounded-2xl bg-cream p-6 ring-hairline">
                <span className="grid size-12 place-items-center rounded-xl bg-forest/[0.06] text-forest">
                  <p.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg text-forest">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {p.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section surface="cream">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Open roles"
              title="Where we're hiring"
              description="We recruit year-round across operations and specialist functions. Don't see your exact role? Submit a general application — we keep good people in mind."
            />
            <ul className="mt-8 flex flex-col divide-y divide-border overflow-hidden rounded-2xl bg-surface ring-hairline">
              {openRoles.map((role) => (
                <li
                  key={role}
                  className="flex items-center justify-between gap-4 px-6 py-4"
                >
                  <span className="font-medium text-forest">{role}</span>
                  <span className="text-xs font-medium uppercase tracking-wide text-teal-600">
                    Bengaluru
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Reveal>
            <CareerForm roles={openRoles} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
