/**
 * Central source of truth for brand, contact, and SEO configuration.
 * Real public business data for Facilus Facility Management (Bengaluru).
 */

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Facilus",
  legalName: "Facilus Facility Management Private Limited",
  shortDescription:
    "Technology-driven integrated facility management for Bengaluru's most demanding spaces.",
  description:
    "Facilus is an ISO 41001:2018 & ISO 45001:2018 certified integrated facility management company. One partner for housekeeping, engineering, security, water treatment, landscaping and technical audits — engineered around people, process and transparent pricing.",
  url: resolveSiteUrl(),
  locale: "en_IN",
  tagline: "Managing facilities. Building long-term trust.",
  founded: "2018",

  contact: {
    phone: "+91 87470 78508",
    phoneHref: "tel:+918747078508",
    whatsapp: "918747078508",
    whatsappMessage:
      "Hello Facilus, I'd like to know more about your facility management services.",
    email: "info@facilusfms.com",
    careersEmail: "careers@facilusfms.com",
    salesEmail: "sales@facilusfms.com",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
    addressDisplay: "Bengaluru, Karnataka, India",
    mapsQuery: "Facilus Facility Management Private Limited, Bengaluru",
    hours: "Mon–Sat, 9:00 AM – 7:00 PM IST · 24/7 site operations",
  },

  certifications: [
    { code: "ISO 41001:2018", label: "Facility Management Systems" },
    { code: "ISO 45001:2018", label: "Occupational Health & Safety" },
  ],

  stats: {
    rating: 4.9,
    reviews: 267,
    initiatives: "100+",
  },

  socials: {
    facebook: "https://www.facebook.com/profile.php?id=100089245075329",
    youtube: "https://www.youtube.com/@FacilusFMS",
    instagram: "https://instagram.com/facilusfms",
    linkedin:
      "https://www.linkedin.com/company/facilus-facility-management-private-limited/",
    twitter: "https://twitter.com/FacilusFMS",
  },

  apps: {
    employeeLogin: "https://facilusfacility.pagespayroll.app/",
    fmsSoftware: "https://app.trackbot.in/signin",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Build a wa.me deep link with the default enquiry message. */
export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(message ?? siteConfig.contact.whatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${text}`;
}

/** Absolute URL helper for canonical / OG / schema. */
export function absoluteUrl(path = ""): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${clean === "/" ? "" : clean}`;
}
