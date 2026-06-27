import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { LegalBody, type LegalSection } from "@/components/sections/legal-body";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "The terms governing your use of the Facilus Facility Management website.",
  path: "/terms",
});

const sections: LegalSection[] = [
  {
    heading: "Acceptance of terms",
    body: [
      `By accessing or using this website operated by ${siteConfig.legalName} ("Facilus"), you agree to be bound by these Terms of Use. If you do not agree, please do not use the site.`,
    ],
  },
  {
    heading: "Use of the website",
    body: [
      "You may use this site for lawful purposes only. You agree not to misuse the site, attempt to gain unauthorised access, interfere with its operation, or use it in any way that could damage or impair its availability.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      "All content on this site — including text, design, graphics, logos and layout — is the property of Facilus or its licensors and is protected by applicable intellectual-property laws. You may not reproduce, distribute or create derivative works without our prior written consent.",
    ],
  },
  {
    heading: "Services and proposals",
    body: [
      "Information on this site about our services is provided for general guidance. Specific scope, pricing and terms are governed by the individual proposal and service agreement entered into between Facilus and the client.",
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "This site may contain links to third-party websites, including employee and client portals. We are not responsible for the content, policies or practices of those external sites.",
    ],
  },
  {
    heading: "Disclaimer of warranties",
    body: [
      "This website is provided on an “as is” and “as available” basis. While we strive for accuracy, we make no warranties that the site will be uninterrupted, error-free, or free of harmful components.",
    ],
  },
  {
    heading: "Limitation of liability",
    body: [
      "To the fullest extent permitted by law, Facilus shall not be liable for any indirect, incidental or consequential damages arising from your use of, or inability to use, this website.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      "These Terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `For questions about these Terms, contact us at ${siteConfig.contact.email} or ${siteConfig.contact.phone}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description="The terms that govern your use of this website."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Terms of Use", href: "/terms" },
        ]}
      />
      <LegalBody sections={sections} updated="2024" />
    </>
  );
}
