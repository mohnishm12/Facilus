import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, Check, Phone } from "lucide-react";
import {
  serviceSlugs,
  getService,
  getRelatedServices,
} from "@/data/services";
import { serviceIcons } from "@/lib/icons";
import { siteConfig, whatsappLink } from "@/lib/site";
import {
  buildMetadata,
  serviceSchema,
  breadcrumbSchema,
  faqSchema,
} from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { ServiceCard } from "@/components/sections/service-card";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return buildMetadata({ title: "Service not found", noindex: true });
  return buildMetadata({
    title: `${service.title} in Bengaluru`,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = serviceIcons[service.icon];
  const related = getRelatedServices(slug);

  return (
    <>
      <JsonLd
        schema={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.shortTitle, path: `/services/${service.slug}` },
          ]),
          faqSchema(service.faqs),
        ]}
      />

      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.shortTitle, href: `/services/${service.slug}` },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/contact">
              Request this service
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <a href={whatsappLink(`Hi Facilus, I'm interested in ${service.title}.`)} target="_blank" rel="noopener noreferrer">
              Ask on WhatsApp
            </a>
          </Button>
        </div>
      </PageHero>

      <Section surface="surface">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          {/* Main */}
          <div>
            {service.image && (
              <Reveal className="mb-8 overflow-hidden rounded-2xl ring-1 ring-forest/10">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={service.image}
                    alt={`Facilus ${service.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            )}

            <Reveal>
              <span className="grid size-14 place-items-center rounded-2xl bg-forest text-paper">
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <div className="mt-6 space-y-4">
                {service.overview.map((para, i) => (
                  <p
                    key={i}
                    className={i === 0 ? "text-xl leading-relaxed text-ink" : "leading-relaxed text-ink-soft"}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* What we offer */}
            <Reveal className="mt-10">
              <h2 className="text-2xl text-forest">What we offer</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 rounded-xl bg-cream p-4 text-[0.95rem] text-ink-soft"
                  >
                    <Check className="mt-0.5 size-5 shrink-0 text-forest-500" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Tools */}
            {service.tools && service.tools.length > 0 && (
              <Reveal className="mt-12">
                <h2 className="text-2xl text-forest">Tools &amp; equipment we use</h2>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {service.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-ink-soft"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          {/* Aside */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-forest p-7 text-paper shadow-soft">
              <h2 className="text-xl text-paper">Talk to a specialist</h2>
              <p className="mt-2 text-sm leading-relaxed text-paper/75">
                Get a transparent, no-obligation proposal for {service.shortTitle.toLowerCase()} tailored to your property.
              </p>
              <Button asChild variant="light" className="mt-5 w-full">
                <Link href="/contact">Get a quote</Link>
              </Button>
              <a
                href={siteConfig.contact.phoneHref}
                className="mt-4 flex items-center justify-center gap-2 text-sm text-paper/80 transition-colors hover:text-paper"
              >
                <Phone className="size-4 text-teal" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
            </div>

            <div className="mt-6 rounded-2xl bg-surface p-7 ring-hairline">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
                Category
              </h2>
              <Badge variant="sage" size="md" className="mt-3">
                {service.category}
              </Badge>
              <p className="mt-5 text-sm text-ink-soft">
                Part of our integrated facility management offering — combine it
                with other services under a single SLA.
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-forest-600 link-underline"
              >
                Browse all services
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      {/* FAQ */}
      {service.faqs.length > 0 && (
        <Section surface="cream" containerSize="narrow">
          <SectionHeader
            eyebrow="FAQ"
            title={`${service.shortTitle} — common questions`}
            align="center"
            className="mb-8"
          />
          <FaqAccordion items={service.faqs} />
        </Section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <Section surface="surface">
          <SectionHeader
            eyebrow="Related services"
            title="Often combined with"
            className="mb-10"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        title={`Ready to get started with ${service.shortTitle.toLowerCase()}?`}
      />
    </>
  );
}

// Ensure all services are statically generated and unknown slugs 404.
export const dynamicParams = false;
