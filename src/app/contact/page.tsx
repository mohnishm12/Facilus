import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { buildMetadata, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { Section, SectionHeader } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig, whatsappLink } from "@/lib/site";
import { generalFaqs } from "@/data/faqs";

export const metadata: Metadata = buildMetadata({
  title: "Contact Facilus",
  description:
    "Get a transparent, no-obligation facility management proposal for your property in Bengaluru. Call +91 87470 78508, message us on WhatsApp, or send an enquiry.",
  path: "/contact",
});

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  siteConfig.contact.mapsQuery,
)}&output=embed`;

export default function ContactPage() {
  const contactItems = [
    {
      icon: Phone,
      label: "Call us",
      value: siteConfig.contact.phone,
      href: siteConfig.contact.phoneHref,
    },
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with our team",
      href: whatsappLink(),
      external: true,
    },
    {
      icon: MapPin,
      label: "Location",
      value: siteConfig.contact.addressDisplay,
    },
    { icon: Clock, label: "Hours", value: siteConfig.contact.hours },
  ];

  return (
    <>
      <JsonLd
        schema={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          faqSchema(generalFaqs),
        ]}
      />
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your property"
        description="Tell us what you're managing and what's not working. We'll come back with a clear, transparent proposal — usually within two working days."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />

      <Section surface="surface">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Contact details */}
          <div>
            <h2 className="text-2xl text-forest">Reach us directly</h2>
            <p className="mt-2 text-ink-soft">
              Prefer a conversation? We&apos;re a phone call or a message away.
            </p>
            <ul className="mt-7 flex flex-col gap-3">
              {contactItems.map((item) => {
                const inner = (
                  <span className="flex items-start gap-4 rounded-2xl bg-cream p-5 ring-hairline transition-colors hover:bg-cream-deep">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-forest text-paper">
                      <item.icon className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-muted">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block font-medium text-forest">
                        {item.value}
                      </span>
                    </span>
                  </span>
                );
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-2xl"
                      >
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Form */}
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      {/* Map */}
      <section aria-label="Our location on the map" className="bg-cream pb-20">
        <Container size="wide">
          <div className="overflow-hidden rounded-2xl ring-1 ring-border shadow-soft">
            <iframe
              title="Facilus location on Google Maps"
              src={mapSrc}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full border-0 grayscale-[0.2]"
            />
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <Section surface="surface" containerSize="narrow" id="faq">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently asked questions"
          align="center"
          className="mb-8"
        />
        <FaqAccordion items={generalFaqs} />
      </Section>
    </>
  );
}
