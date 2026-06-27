import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/sections/page-hero";
import { ClientsGrid } from "@/components/sections/clients-portfolio";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { clientProjects } from "@/data/clients";

export const metadata: Metadata = buildMetadata({
  title: "Our Projects & Clients",
  description:
    "A portfolio of the residential and commercial communities Facilus proudly manages across Bengaluru — part of 100+ initiatives, from Prestige and Sobha to Casagrand, Godrej and Embassy projects.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/gallery" },
        ])}
      />
      <PageHero
        eyebrow="Our clients & projects"
        title="Spaces we manage. Excellence we deliver."
        description={`From premium residential communities to commercial campuses, here are ${clientProjects.length} of the projects Facilus proudly manages across Bengaluru — a snapshot of our 100+ initiatives in the city.`}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Projects", href: "/gallery" },
        ]}
      />

      <Section surface="surface">
        <ClientsGrid />
        <p className="mt-10 text-center text-sm text-muted">
          Project photography reused from our portfolio. Additional case studies
          and references are shared on request.
        </p>
      </Section>

      <CtaBand title="Want your community managed like these?" description="Tell us about your property and we'll prepare a transparent, tailored proposal." />
    </>
  );
}
