export type IndustryIcon =
  | "residential"
  | "commercial"
  | "corporate"
  | "industrial"
  | "institutional"
  | "retail";

export interface Industry {
  slug: string;
  name: string;
  icon: IndustryIcon;
  summary: string;
  points: string[];
}

export const industries: Industry[] = [
  {
    slug: "residential-communities",
    name: "Residential Communities",
    icon: "residential",
    summary:
      "Apartments, gated layouts and villa communities that expect hotel-grade upkeep and responsive resident service.",
    points: [
      "Helpdesk and CRM for resident requests",
      "Housekeeping, security and landscaping under one SLA",
      "STP, pool and tank management",
      "Transparent association reporting",
    ],
  },
  {
    slug: "corporate-workplaces",
    name: "Corporate Workplaces",
    icon: "corporate",
    summary:
      "Offices and tech campuses where uptime, hygiene and a polished front-of-house are non-negotiable.",
    points: [
      "Front-of-house and pantry management",
      "HVAC, electrical and DG upkeep",
      "Visitor and access control",
      "Energy monitoring and MIS",
    ],
  },
  {
    slug: "commercial-properties",
    name: "Commercial & Retail",
    icon: "commercial",
    summary:
      "Malls, high-streets and mixed-use developments that need spotless common areas and dependable footfall management.",
    points: [
      "Common-area deep cleaning",
      "Façade and glass maintenance",
      "Crowd and parking management",
      "Periodic technical audits",
    ],
  },
  {
    slug: "industrial-facilities",
    name: "Industrial Facilities",
    icon: "industrial",
    summary:
      "Plants and warehouses where safety, statutory compliance and equipment reliability come first.",
    points: [
      "HSE-led housekeeping and waste handling",
      "Industrial water and effluent treatment",
      "Preventive engineering maintenance",
      "ISO 45001-aligned safety protocols",
    ],
  },
  {
    slug: "institutional-campuses",
    name: "Institutional Campuses",
    icon: "institutional",
    summary:
      "Schools, hospitals and government campuses that demand hygiene, security and meticulous documentation.",
    points: [
      "Infection-control-grade housekeeping",
      "Campus security and access control",
      "Landscaping and grounds upkeep",
      "Compliance-ready record keeping",
    ],
  },
  {
    slug: "hospitality-clubs",
    name: "Hospitality & Clubs",
    icon: "retail",
    summary:
      "Hotels, clubhouses and amenity blocks where guest experience lives or dies on presentation and pool-perfect detail.",
    points: [
      "Guest-facing housekeeping standards",
      "Swimming pool and spa maintenance",
      "Banquet and event manpower on demand",
      "Discreet, well-groomed security",
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
