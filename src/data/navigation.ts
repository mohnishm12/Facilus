import { services } from "./services";

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavLink[];
  /** Renders as a wide mega-menu when true. */
  mega?: boolean;
}

export const primaryNav: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    mega: true,
    children: services.map((s) => ({
      label: s.shortTitle,
      href: `/services/${s.slug}`,
      description: s.tagline,
    })),
  },
  { label: "Industries", href: "/industries" },
  { label: "Why Facilus", href: "/why-choose-us" },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About Us", href: "/about", description: "Who we are and how we work" },
      { label: "Compliance", href: "/compliance", description: "Certifications & standards" },
      { label: "Gallery", href: "/gallery", description: "Spaces we manage" },
      { label: "Careers", href: "/careers", description: "Build a career with us" },
    ],
  },
  { label: "Insights", href: "/blog" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: services
      .slice(0, 8)
      .map((s) => ({ label: s.shortTitle, href: `/services/${s.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Why Facilus", href: "/why-choose-us" },
      { label: "Industries", href: "/industries" },
      { label: "Careers", href: "/careers" },
      { label: "Gallery", href: "/gallery" },
      { label: "Compliance", href: "/compliance" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Insights", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/contact#faq" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];
