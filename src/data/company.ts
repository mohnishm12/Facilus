import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Plan of Action — how an engagement unfolds                          */
/* ------------------------------------------------------------------ */
export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Simple, Clear & Open Communication and Proposal",
    description:
      "Our clients feel at home while we analyse their requirements with complete transparency in prices and deployment — assessing the overall facility, tailoring a suitable and custom service list, and preparing a comprehensive service offer or proposal to cater to all their needs.",
  },
  {
    number: "02",
    title: "On-Boarding and Service Launch",
    description:
      "Allocating an effective dedicated team, ensuring compliance, signing contracts, and sharing credentials for accessing our major turnkey technologies and innovations — enabling our key performance indicators with our clients and empowering them with our premium support network.",
  },
  {
    number: "03",
    title: "Supportive and Qualified Staff",
    description:
      "Our team is always on standby to aid you, with due diligence, technological expertise, and best quality as our norm with ISO standards — along with a 24/7 dedicated support centre and an organised team structure to cater the services effectively.",
  },
  {
    number: "04",
    title: "Advanced Process Optimisation",
    description:
      "Regular improvisation, addressing reported snags, applying the recommended fix, periodic reporting to track the service's progress and commissions, and effective overall budgeting.",
  },
];

/* ------------------------------------------------------------------ */
/* Company profile — preserved verbatim from the existing website      */
/* ------------------------------------------------------------------ */
export const companyOverview: string[] = [
  "Facilus Facility Management provides expert services to ensure your facilities run smoothly. We are an ISO 41001:2018 and ISO 45001:2018 certified, technology-driven Integrated Facility Management (IFM) company.",
  "Facilus is a leading facility management company providing comprehensive services to facilities of all sizes. With years of experience, we pride ourselves on offering top-notch facilities management solutions, including janitorial services, building maintenance, landscaping, and more.",
  "Having over 100+ initiatives in Bengaluru, we are the most trusted FMS company in the city — and we work closely with each client to create customised solutions that meet their unique needs.",
];

export const mission =
  "Our mission is to reach out to one million communities pan-India in providing top-notch facility management services. Working towards sustainability is our motto.";

export const vision =
  "We envision holistic and sustainable facility management services with emerging technological solutions that cater to every requirement of our clients — to delight them with the best quality and affordability.";

export const whyChoose: { title: string; description: string }[] = [
  {
    title: "Client Satisfaction First",
    description:
      "We prioritise client satisfaction in everything we do, building long-term relationships rooted in trust and transparency.",
  },
  {
    title: "Best Quality Services",
    description:
      "ISO-standard processes and technology-driven delivery ensure consistently high-quality services across every facility.",
  },
  {
    title: "Most Reliable Support",
    description:
      "A dedicated team and a 24/7 support system mean help is always on standby — responsive, organised and accountable.",
  },
];

/* ------------------------------------------------------------------ */
/* Core attributes & values                                            */
/* ------------------------------------------------------------------ */
export const coreAttributesIntro: string[] = [
  "Facilus provides people with comprehensive services for facilities, as well as exceptionally inventive and modern IoT solutions that are customized to meet the individual requirements of our clients and the communities we serve.",
  "Facilus Facility Management is a leading facility management company known for delivering exceptional results. With skilled professionals using advanced technologies, we offer personalized services like energy and waste management, landscaping, and housekeeping. We are committed to environmental responsibility — aiming to decrease carbon footprint and improve stakeholder quality of life.",
];

export const attributeTaglines: string[] = [
  "Our services focus on building a happy customer base, freeing them from all problems through our innovative solutions.",
  "Professional integrity is our priority. We believe in our customers, and they believe in us.",
  "United we stand, supportively we grow, and together we succeed. Our teamwork is our strength.",
  "Facilus ensures that you are kept up to date on all relevant details at all times, from start to finish. Transparency and accountability are reflected in every phase of our journey.",
  "We live on the edge to ensure flexibility — staying updated with changing ecosystems and upgrading to trending innovations for sustainable solutions is our way.",
];

export const operationalAttributes: string[] = [
  "Open and honest policies with both clients and staff.",
  "We ensure a minimum attrition rate for the team, with best-in-class contract retention.",
  "Ongoing optimization measures in labour, power, water and supplies to lower CAM costs.",
  "Attendance monitoring via the Face Recognition Application.",
  "SLAs and Standard Operating Procedures set with authentic contract documents.",
  "Inclusive of indigenous GATE and Grievance Redressal mechanisms.",
];

export interface CoreValue {
  title: string;
  description: string;
}

export const coreValues: CoreValue[] = [
  {
    title: "Excellence",
    description:
      "Facilus strives for excellence in every aspect of its business, from delivering exceptional services to exceeding customer expectations.",
  },
  {
    title: "Safety",
    description:
      "The company is committed to maintaining a safe working environment for its employees, clients and the communities it serves.",
  },
  {
    title: "Integrity",
    description:
      "Professional integrity is our priority. We believe in our customers, and they believe in us.",
  },
  {
    title: "Teamwork",
    description:
      "United we stand, supportively we grow, and together we succeed. Our teamwork is our strength.",
  },
];

/* ------------------------------------------------------------------ */
/* Accreditations & registrations                                      */
/* ------------------------------------------------------------------ */
export interface Accreditation {
  code: string;
  label: string;
  image: string;
}

export const accreditations: Accreditation[] = [
  { code: "ISO 41001:2018", label: "Facility Management Systems", image: "/images/certs/iso.webp" },
  { code: "ISO 45001:2018", label: "Occupational Health & Safety", image: "/images/certs/iso.webp" },
  { code: "EPF Registered", label: "Employees' Provident Fund", image: "/images/certs/epf.webp" },
  { code: "ESIC Registered", label: "Employees' State Insurance", image: "/images/certs/esic.webp" },
  { code: "GST Registered", label: "Goods & Services Tax", image: "/images/certs/gst.webp" },
];

/* ------------------------------------------------------------------ */
/* Core attributes — the "Why Facilus" value pillars                   */
/* ------------------------------------------------------------------ */
export type AttributeIcon =
  | "shield"
  | "transparency"
  | "people"
  | "technology"
  | "single"
  | "sustainability";

export interface Attribute {
  icon: AttributeIcon;
  title: string;
  description: string;
}

export const attributes: Attribute[] = [
  {
    icon: "single",
    title: "One integrated partner",
    description:
      "Every service line — soft, hard and specialised — under a single SLA, one helpdesk and one transparent invoice.",
  },
  {
    icon: "transparency",
    title: "Radical transparency",
    description:
      "Open-book pricing and auditable deployment. You always know exactly who is on site and what you're paying for.",
  },
  {
    icon: "shield",
    title: "Certified & compliant",
    description:
      "ISO 41001:2018 and ISO 45001:2018 certified, with safety and statutory compliance built into everyday operations.",
  },
  {
    icon: "people",
    title: "People who care",
    description:
      "Trained, verified and well-treated staff. We invest in our teams because motivated people deliver better facilities.",
  },
  {
    icon: "technology",
    title: "Technology-driven",
    description:
      "A digital helpdesk, asset registers and live dashboards replace guesswork with data you can act on.",
  },
  {
    icon: "sustainability",
    title: "Built to be sustainable",
    description:
      "Water recycling, rainwater harvesting and energy optimisation reduce both your footprint and your running costs.",
  },
];

/* ------------------------------------------------------------------ */
/* Headline statistics                                                 */
/* ------------------------------------------------------------------ */
export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export const stats: Stat[] = [
  { value: "100", suffix: "+", label: "Initiatives across Bengaluru" },
  { value: "4.9", suffix: "★", label: "Average client rating" },
  { value: "12", suffix: "", label: "Integrated service lines" },
  { value: "24/7", suffix: "", label: "Site operations & helpdesk" },
];

/* ------------------------------------------------------------------ */
/* Leadership ethos — role-based, no fabricated identities             */
/* ------------------------------------------------------------------ */
export interface LeadershipPrinciple {
  area: string;
  title: string;
  description: string;
}

export const leadershipPrinciples: LeadershipPrinciple[] = [
  {
    area: "Operations",
    title: "Run by operators, not call centres",
    description:
      "Our leaders have stood on the floor at 6 a.m. Decisions are made by people who understand what running a real facility takes.",
  },
  {
    area: "People & HSE",
    title: "Safety and dignity, by default",
    description:
      "Fair wages, training and ISO 45001-aligned safety aren't a programme — they're how we treat the people who carry our name.",
  },
  {
    area: "Client Success",
    title: "Measured on your outcomes",
    description:
      "Account leadership is accountable for your SLAs, your costs and your satisfaction — reviewed openly, every month.",
  },
];

/* ------------------------------------------------------------------ */
/* Company milestones — timeline                                       */
/* ------------------------------------------------------------------ */
export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const milestones: Milestone[] = [
  {
    year: "2018",
    title: "Founded in Bengaluru",
    description:
      "Facilus is established with a simple conviction: facility management should be integrated, transparent and people-first.",
  },
  {
    year: "2020",
    title: "Integrated model scales",
    description:
      "Soft, hard and specialised services are unified under a single SLA and helpdesk, proving the one-partner approach at scale.",
  },
  {
    year: "2022",
    title: "ISO certification",
    description:
      "Operations are certified to ISO 41001:2018 and ISO 45001:2018, formalising our facility-management and safety systems.",
  },
  {
    year: "2024",
    title: "100+ initiatives, 4.9★",
    description:
      "Facilus crosses 100 active initiatives across Bengaluru with a 4.9-star client rating built on responsiveness and trust.",
  },
];

/* Typed icon registries are resolved in component-level maps, keeping
   this data file free of JSX so it stays usable in any server context. */
export type { LucideIcon };
