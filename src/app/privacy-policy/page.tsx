import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/page-hero";
import { LegalBody, type LegalSection } from "@/components/sections/legal-body";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Facilus Facility Management collects, uses and protects your personal information.",
  path: "/privacy-policy",
});

const sections: LegalSection[] = [
  {
    heading: "Introduction",
    body: [
      `This Privacy Policy explains how ${siteConfig.legalName} ("Facilus", "we", "us") collects, uses and safeguards your personal information when you visit this website or engage our services. We are committed to handling your data responsibly and in line with applicable Indian data-protection law.`,
    ],
  },
  {
    heading: "Information we collect",
    body: [
      "We collect information you provide directly when you submit an enquiry, request a quote, subscribe to our newsletter or apply for a role. This may include your name, email address, phone number, organisation and the details of your message.",
      "We also collect limited technical information automatically — such as your device type, browser and pages visited — to operate and improve the site.",
    ],
  },
  {
    heading: "How we use your information",
    body: [
      "We use the information you provide to respond to your enquiries, prepare proposals, deliver our services, process job applications, send you communications you have opted into, and meet our legal and contractual obligations.",
      "We do not sell your personal information to third parties.",
    ],
  },
  {
    heading: "Sharing and disclosure",
    body: [
      "We share personal information only with trusted service providers who help us operate (for example, email and hosting providers), and only to the extent necessary. We may also disclose information where required by law or to protect our legal rights.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "This site uses only essential functionality and may use privacy-respecting analytics to understand aggregate usage. You can control cookies through your browser settings.",
    ],
  },
  {
    heading: "Data retention",
    body: [
      "We retain personal information only for as long as necessary to fulfil the purposes described in this policy, to comply with our legal obligations, and to resolve disputes.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "You may request access to, correction of, or deletion of your personal information, and you may withdraw consent to marketing communications at any time. To exercise these rights, contact us using the details below.",
    ],
  },
  {
    heading: "Security",
    body: [
      "We apply reasonable technical and organisational measures to protect your information against unauthorised access, alteration or disclosure. No method of transmission over the internet is completely secure, however, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We may update this Privacy Policy from time to time. Material changes will be reflected by updating the date on this page.",
    ],
  },
  {
    heading: "Contact us",
    body: [
      `If you have questions about this policy or how we handle your data, contact us at ${siteConfig.contact.email} or ${siteConfig.contact.phone}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your privacy matters. This page explains what we collect and how we use it."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy-policy" },
        ]}
      />
      <LegalBody sections={sections} updated="2024" />
    </>
  );
}
