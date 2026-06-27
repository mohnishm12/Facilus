/**
 * The Facilus service catalogue.
 * Content is migrated verbatim from the existing facilusfms.com service pages,
 * paired with the company's own service photography (/public/images/services).
 */

export type ServiceIcon =
  | "ifm"
  | "water"
  | "rainwater"
  | "housekeeping"
  | "pool"
  | "tank"
  | "gardening"
  | "security"
  | "onDemand"
  | "pest"
  | "engineering"
  | "audit";

export interface ServiceOutcome {
  title: string;
  description: string;
}

export interface ServiceStep {
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Soft Services" | "Hard Services" | "Specialised" | "Advisory";
  icon: ServiceIcon;
  tagline: string;
  /** ≤165 chars — used on cards and meta descriptions. */
  summary: string;
  /** Verbatim descriptive paragraphs from the source site. */
  overview: string[];
  /** What we offer / areas of expertise. */
  features: string[];
  /** Tools & equipment we use (where the source lists them). */
  tools?: string[];
  outcomes?: ServiceOutcome[];
  process?: ServiceStep[];
  faqs: { q: string; a: string }[];
  related: string[];
  image?: string;
  featured?: boolean;
}

export const services: Service[] = [
  {
    slug: "integrated-facility-management",
    title: "Administrative Services",
    shortTitle: "Administrative Services",
    category: "Advisory",
    icon: "ifm",
    tagline:
      "Management and maintenance of an organisation's physical assets.",
    summary:
      "Facility administration manages and maintains your buildings, equipment and utilities — ensuring a safe, comfortable and compliant working environment.",
    overview: [
      "Facility Administration involves the management and maintenance of an organization's physical assets, including buildings, equipment, and utilities, to ensure a safe and comfortable working environment for employees and visitors.",
      "Facility administrative services play a crucial role in the smooth operation of any business or organization. These services include managing and coordinating the day-to-day activities, maintaining the facilities, ensuring compliance with regulations, and managing the budget.",
      "They ensure a clean, safe, and conducive environment to work in while overseeing maintenance, security systems, and regulatory compliance — including health and safety regulations, environmental regulations, and building codes.",
    ],
    features: [
      "Management of all portfolios — housekeeping, security, gardening, electrical/plumbing, STP, WTP and pest control",
      "Management of documentation — building upkeep, vendor management, government paperwork and inventory",
      "Management of clubhouses and amenities — meeting spaces, fitness centres and libraries",
      "Periodic financial management and budgeting",
      "Risk management and policy implementation",
    ],
    image: "/images/services/integrated-facility-management.webp",
    faqs: [
      {
        q: "Can you take over services we already outsource?",
        a: "Yes. We run a structured transition that absorbs or replaces existing vendors with zero service interruption, bringing every portfolio under one administration.",
      },
      {
        q: "Do we get a single point of contact?",
        a: "Yes — administration coordinates every service line, documentation, vendor and budget under one accountable team.",
      },
    ],
    related: ["technical-audit", "engineering-services", "security-services"],
    featured: true,
  },
  {
    slug: "water-treatment-management",
    title: "WTP / STP Management",
    shortTitle: "WTP / STP",
    category: "Hard Services",
    icon: "water",
    tagline:
      "Regular maintenance of WTPs and STPs for safe water and a clean environment.",
    summary:
      "Operation and maintenance of water and sewage treatment plants — preventing breakdowns, risks and non-compliance while ensuring safe, clean water.",
    overview: [
      "Regular maintenance of WTPs and STPs ensures safe drinking water and a clean environment by preventing breakdowns, risks, and non-compliance.",
      "Water treatment plants (WTPs) and sewage treatment plants (STPs) are essential components of urban infrastructure that provide safe and clean water for human consumption and efficient disposal of wastewater.",
    ],
    features: [
      "Routine inspections and cleaning of the treatment plant equipment and structures",
      "Repair and replacement of damaged or worn-out parts and machinery",
      "Chemical treatment and testing of the water and sewage being processed",
      "Monitoring and maintenance of pumps, valves, and motors",
      "Regular calibration of flow meters and other measuring devices",
      "Upgrading or retrofitting aging plant facilities with new technologies and equipment",
      "Training and support services for plant operators to improve their skills and knowledge",
      "Emergency response services in case of equipment failure or system breakdowns",
      "Environmental monitoring and compliance reporting to regulatory agencies",
    ],
    tools: [
      "Chemical testing kits",
      "Multimeters",
      "Gas detectors",
      "Wrenches",
      "Pressure gauges",
      "Cleaning tools",
      "Personal protective equipment (PPE)",
      "Ladders",
      "Industrial vacuums",
      "Lubricants and sealants",
    ],
    image: "/images/services/water-treatment-management.webp",
    faqs: [
      {
        q: "Do you handle pollution-control board documentation?",
        a: "Yes. We maintain environmental monitoring and compliance reporting to the relevant regulatory agencies.",
      },
      {
        q: "Can you revive an underperforming STP?",
        a: "In most cases, yes — through repair, retrofitting, chemical correction and operator training to bring the plant back within norms.",
      },
    ],
    related: [
      "tank-cleaning-services",
      "rainwater-harvesting",
      "engineering-services",
    ],
    featured: true,
  },
  {
    slug: "housekeeping-services",
    title: "Housekeeping Services",
    shortTitle: "Housekeeping",
    category: "Soft Services",
    icon: "housekeeping",
    tagline:
      "Clean, secure and hygienic environments for tenants, employees and visitors.",
    summary:
      "The maintenance of clean, secure and hygienic environments — an essential part of facility management, delivered by trained, tech-enabled staff.",
    overview: [
      "The maintenance of clean, secure, and hygienic environments for tenants, employees, and visitors makes housekeeping an essential part of facility management.",
      "Housekeeping is vital for maintaining a clean and organized environment in any setting. A well-kept space not only creates a pleasant and inviting ambiance but also has health and safety benefits.",
    ],
    features: [
      "Customized training programs giving staff acquaintance with various tech-based approaches in housekeeping",
      "Periodic performance tracking of our staff through our FMS Software dashboard",
      "Maintenance of clean, secure and hygienic interiors, common areas and washrooms",
      "Trained, uniformed and verified housekeeping teams",
    ],
    tools: [
      "Vacuum cleaner",
      "Broom and dustpan",
      "Mop and bucket",
      "Cleaning cloths and rags",
      "Scrub brush",
      "Squeegee and window cleaner",
      "All-purpose cleaner and disinfectant spray",
      "Toilet brush and cleaner",
      "Dusting tools and lint roller",
      "Cleaning gloves",
    ],
    image: "/images/services/housekeeping-services.webp",
    faqs: [
      {
        q: "Are your staff trained and verified?",
        a: "Yes. We run customized training programs and track staff performance periodically through our FMS Software dashboard.",
      },
      {
        q: "Can you handle deep-cleaning on top of daily service?",
        a: "Yes — periodic deep-cleaning and specialised housekeeping can be built into the contract or booked on demand.",
      },
    ],
    related: ["pest-control-services", "gardening-services", "tank-cleaning-services"],
    featured: true,
  },
  {
    slug: "security-services",
    title: "Security Services",
    shortTitle: "Security",
    category: "Soft Services",
    icon: "security",
    tagline:
      "Surveillance, trained personnel and access control — 24/7 peace of mind.",
    summary:
      "Ensuring the safety of facilities through surveillance systems, trained security personnel and access control measures, with 24/7 coverage.",
    overview: [
      "Security services ensure the safety of the facilities through surveillance systems, security personnel, and access control measures.",
      "A facility management agency is the best solution for facility owners looking to secure their property and assets. With trained, experienced, and equipped security personnel, facility management agencies offer an unmatched level of confidence and peace of mind.",
      "We offer cost-effective security solutions that are tailored to meet the specific needs of each facility, and with 24/7 security coverage, someone is always watching over your facility.",
    ],
    features: [
      "Surveillance and scouting — video surveillance, intercom networks and geo-tagging",
      "Regulated access — biometric systems, fingerprint scanning, facial recognition and NFC IDs",
      "Proactive emergency response mechanism with established protocols",
      "Adopting SOPs for safety and security procedures",
    ],
    tools: [
      "CCTV cameras",
      "Access control systems",
      "Intruder alarms",
      "Fire alarms",
      "Intercom systems",
      "Biometric scanners",
      "Trained security personnel",
    ],
    image: "/images/services/security-services.webp",
    faqs: [
      {
        q: "Do you provide 24/7 coverage?",
        a: "Yes. With 24/7 security coverage, someone is always watching over the facility, backed by SOPs and a proactive emergency response mechanism.",
      },
      {
        q: "Can you integrate with our existing systems?",
        a: "Yes — our officers and systems integrate with CCTV, access control, intercom and biometric infrastructure.",
      },
    ],
    related: [
      "integrated-facility-management",
      "services-on-demand",
      "technical-audit",
    ],
    featured: true,
  },
  {
    slug: "engineering-services",
    title: "Engineering Services",
    shortTitle: "Engineering",
    category: "Hard Services",
    icon: "engineering",
    tagline:
      "Technical operations across electrical, mechanical, structural and environmental systems.",
    summary:
      "Managing the technical aspects of building operations — electrical, mechanical, structural and environmental — so buildings perform optimally and safely.",
    overview: [
      "Engineering services play a crucial role in facilities management, ensuring that buildings perform optimally and adhere to environmental and safety regulations.",
      "Our engineering scope covers the technical aspects of building operations like electrical, mechanical, structural, and environmental systems.",
    ],
    features: [
      "Civil audits, earth-pit tests and thermal imaging for electrical equipment",
      "BESCOM name-transfer camps",
      "Project work outside standard contracts",
      "Electrical assets' LT-side thermal scanning report",
      "Energy-saving installation showcases",
      "IoT equipment deployment for asset performance monitoring",
      "Electrical installations — daily component testing, common-area repairs and flat-level issues",
      "Plumbing — shared-premises upkeep, public-space repairs and residential concerns",
      "Fire & safety — daily pump-room inspections, hydrant monitoring, weekly extinguisher checks and simulated exercises",
    ],
    image: "/images/services/engineering-services.webp",
    faqs: [
      {
        q: "Do you manage our existing AMC vendors?",
        a: "Yes. We coordinate specialist vendors and hold them accountable as part of the engineering mandate.",
      },
      {
        q: "Can you help reduce energy consumption?",
        a: "Yes — through energy-saving installations and IoT-based asset performance monitoring.",
      },
    ],
    related: [
      "technical-audit",
      "water-treatment-management",
      "integrated-facility-management",
    ],
    featured: true,
  },
  {
    slug: "pest-control-services",
    title: "Pest Control Services",
    shortTitle: "Pest Control",
    category: "Specialised",
    icon: "pest",
    tagline:
      "Eco-friendly removal and prevention of pests for safe, pleasant spaces.",
    summary:
      "Protecting properties and offices by removing or preventing pests using eco-friendly tools — ongoing protection that saves money in the long term.",
    overview: [
      "Pest control services protect our properties and offices by removing or preventing pests. They use eco-friendly tools to provide ongoing protection and save money in the long term.",
      "Pests can cause health hazards and spread disease, making it essential to prevent them from entering and breeding in facilities. They can also cause damage to property and equipment, leading to costly repairs.",
      "Nothing beats a safe and pleasant environment! Don't let pests win — let the experts handle it.",
    ],
    features: [
      "Insect control",
      "Rodent control",
      "Bird control",
      "Wildlife control",
      "Termite control",
      "Mosquito control",
      "Bed-bugs control",
      "Fly control",
      "Cockroach control",
    ],
    tools: [
      "Classroom training",
      "On-the-job training",
      "Field training",
      "E-learning",
      "Workshops",
    ],
    image: "/images/services/pest-control-services.webp",
    faqs: [
      {
        q: "Are the methods safe around people and food?",
        a: "Yes. We use eco-friendly tools and methods suitable for occupied and food-handling areas, providing ongoing protection.",
      },
      {
        q: "Which pests do you handle?",
        a: "Insects, rodents, birds, wildlife, termites, mosquitoes, bed bugs, flies and cockroaches.",
      },
    ],
    related: ["housekeeping-services", "gardening-services", "tank-cleaning-services"],
  },
  {
    slug: "gardening-services",
    title: "Gardening Services",
    shortTitle: "Gardening",
    category: "Soft Services",
    icon: "gardening",
    tagline: "Gardening nurtures and reconnects us with nature.",
    summary:
      "Design and upkeep of green spaces — nurturing sustainable landscapes that promote wellbeing, social interaction and environmental responsibility.",
    overview: [
      "Gardening nurtures and reconnects us with nature, creating a sustainable space and nourishment for the soul.",
      "Facility gardening promotes physical activity, relaxation, social interaction and environmental responsibility, and serves as a therapeutic activity for mental health.",
      "A professional team has the expertise and experience required to maintain and transform any outdoor space into an appealing and functional landscape.",
    ],
    features: [
      "Themed terrain cultivation — botanical nurseries, culinary yards, plantations, creeper designs, children's parks, floral landscapes, terrace gardens, ecological parks, butterfly habitats, cactus nurseries and bonsai",
      "Zone creation within existing terrain",
      "Tracking the growth of each floral species with tech tags like RFIDs",
    ],
    tools: [
      "Trowel",
      "Pruner",
      "Shovel",
      "Hoe",
      "Watering can",
      "Rake",
      "Wheelbarrow",
      "Gloves",
      "Shears",
      "Cultivator",
    ],
    image: "/images/services/gardening-services.webp",
    faqs: [
      {
        q: "Can you use recycled water for irrigation?",
        a: "Yes. Where an STP is on site, treated water can be reused for irrigation to cut fresh-water consumption.",
      },
      {
        q: "Do you handle themed and terrace gardens?",
        a: "Yes — from botanical nurseries and terrace gardens to butterfly habitats, bonsai and ecological parks.",
      },
    ],
    related: ["housekeeping-services", "rainwater-harvesting", "pest-control-services"],
  },
  {
    slug: "swimming-pool-maintenance",
    title: "Swimming Pool & Water Bodies Maintenance",
    shortTitle: "Pool Maintenance",
    category: "Specialised",
    icon: "pool",
    tagline:
      "Clean, safe, swim-ready water through regular testing and treatment.",
    summary:
      "Ensuring the cleanliness and safety of your pool through regular water testing and treatment and maintenance of its physical components.",
    overview: [
      "Swimming pool maintenance is the process of ensuring the cleanliness and safety of a pool through regular testing and treatment of the water, as well as maintenance of the pool's physical components.",
      "Regular maintenance is key to making your pool a long-lasting investment that you and your family can enjoy for years to come. Our qualified professionals identify and resolve issues while scheduling regular maintenance and cleaning, minimizing downtime and keeping costs manageable.",
    ],
    features: [
      "Regular water testing and chemical balancing",
      "Skimming debris and leaves",
      "Vacuuming and brushing pool surfaces",
      "Filter and pump maintenance",
      "Equipment inspection and repairs",
      "Seasonal pool opening and closing",
      "Tile and grout cleaning",
      "Water-level monitoring",
      "pH-level adjustment",
      "Expert advice to pool owners",
    ],
    tools: [
      "Pool skimmer",
      "Pool vacuum",
      "Pool brush",
      "Chemical testing kit",
      "Chlorine dispenser",
      "Pool cover",
    ],
    image: "/images/services/swimming-pool-maintenance.webp",
    faqs: [
      {
        q: "How often is the water tested?",
        a: "Regularly — water testing and chemical balancing are part of routine maintenance to keep the pool safe and swim-ready.",
      },
      {
        q: "Do you maintain other water bodies?",
        a: "Yes — our scope covers swimming pools and water bodies, including their physical components and equipment.",
      },
    ],
    related: ["water-treatment-management", "tank-cleaning-services", "engineering-services"],
  },
  {
    slug: "tank-cleaning-services",
    title: "Tank Cleaning Services",
    shortTitle: "Tank Cleaning",
    category: "Specialised",
    icon: "tank",
    tagline:
      "Removing contaminants, residues and debris so stored water stays safe.",
    summary:
      "Removal of contaminants, residues and debris from storage tanks — keeping them hygienic, efficient and functioning properly.",
    overview: [
      "Tank cleaning services involve the removal of contaminants, residues, and debris from storage tanks, ensuring they remain hygienic and function properly.",
      "The accumulation of residue, sediment, and bacteria within a tank can compromise the tank material and the quality of the products being stored — making maintenance imperative for optimal equipment functioning, efficiency, and safety.",
      "Overall, our tank cleaning services aim to improve the efficiency and lifespan of tanks while maintaining safety and hygiene in the facility.",
    ],
    features: [
      "Pre-inspection and assessment — to determine the type of cleaning process and equipment needed",
      "Sludge removal — to eliminate waste and debris from the tank",
      "High-pressure washing — to remove stubborn deposits and contaminants",
      "Chemical cleaning — to dissolve scale buildup, rust and stubborn deposits",
      "Vacuuming and suctioning — to remove remaining debris and hazardous materials",
      "Disposal of waste — to ensure safe and proper disposal of all waste materials",
      "Tank disinfection — to remove any remaining bacteria, viruses or harmful microorganisms",
      "Post-cleaning inspection — to ensure the tank is clean, sanitised and safe for use",
    ],
    image: "/images/services/tank-cleaning-services.webp",
    faqs: [
      {
        q: "Do you provide proof of cleaning?",
        a: "Yes. Every job includes a post-cleaning inspection to confirm the tank is clean, sanitised and safe for use.",
      },
      {
        q: "How often should tanks be cleaned?",
        a: "We recommend periodic cleaning to prevent the build-up of residue, sediment and bacteria that compromise water quality.",
      },
    ],
    related: ["water-treatment-management", "housekeeping-services", "swimming-pool-maintenance"],
  },
  {
    slug: "rainwater-harvesting",
    title: "Rain Water Harvesting",
    shortTitle: "Rainwater Harvesting",
    category: "Specialised",
    icon: "rainwater",
    tagline:
      "Collecting, storing and utilising rainwater for a sustainable future.",
    summary:
      "Collecting, storing and utilising rainwater for irrigation and household use — designed, installed and maintained for long-term sustainability.",
    overview: [
      "Rainwater harvesting is the process of collecting, storing, and utilizing rainwater for various purposes, such as irrigation, watering livestock, and household use.",
      "A facility managing team is essential for implementing and maintaining a rainwater harvesting system within a building or complex — knowledgeable in design and installation, and responsible for regular inspections, maintenance, and repairs so the system operates optimally and efficiently.",
      "The benefits include reduced demand on municipal water supply, decreased water bills, and reduced runoff leading to smaller floods and less soil erosion. The success of these systems relies on adequate and continuous maintenance, guaranteed by a competent facility management team.",
    ],
    features: [
      "Consultation and site assessment",
      "Design and installation",
      "Maintenance and repair",
      "Roof and gutter cleaning",
      "Water quality testing",
      "Education and training",
      "Financial assistance",
      "Monitoring and evaluation",
      "Water conservation consulting",
      "Customized solutions",
    ],
    tools: [
      "Gutters",
      "Storage tanks",
      "Filters",
      "Pumps",
      "Irrigation systems",
      "First-flush diverters",
      "Roof washers",
      "Overflow systems",
      "Water-level indicators",
      "Mosquito screens",
    ],
    image: "/images/services/rainwater-harvesting.webp",
    faqs: [
      {
        q: "Will harvesting reduce our water bills?",
        a: "Yes — rainwater harvesting reduces demand on the municipal water supply and decreases water bills, while reducing runoff and soil erosion.",
      },
      {
        q: "Do you maintain existing systems?",
        a: "Yes. We handle regular inspections, roof and gutter cleaning, repairs and water-quality testing to keep systems operating optimally.",
      },
    ],
    related: ["water-treatment-management", "gardening-services", "technical-audit"],
  },
  {
    slug: "technical-audit",
    title: "Technical Audit",
    shortTitle: "Technical Audit",
    category: "Advisory",
    icon: "audit",
    tagline:
      "Evaluating your facility's technical components to pinpoint areas for progress.",
    summary:
      "Evaluating a facility's technical components — HVAC, plumbing, electrical, fire and structural — to enhance effectiveness, compliance, safety and sustainability.",
    overview: [
      "A technical audit evaluates a facility's technical components, like HVAC, plumbing, and security, to pinpoint areas for progress.",
      "It suggests ways to enhance effectiveness, ensure compliance, and improve asset management, safety, security, and environmental sustainability.",
    ],
    features: [
      "Electrical system audit — inspections, load analysis and power-quality evaluation to identify deficiencies and ensure safety",
      "HVAC system audit — checking heating, ventilation and air-conditioning for cooling, heating, temperature and ventilation issues",
      "Plumbing system audit — evaluating pipes, drains and water systems for leaks, blockages and water-quality issues",
      "Fire safety audit — assessing fire suppression systems, alarms and sprinklers",
      "Energy efficiency audit — evaluating consumption patterns and identifying opportunities to reduce wastage",
      "Structural audit — assessing structural integrity and identifying potential hazards",
      "Building automation audit — reviewing automation systems for efficient operation and integration",
    ],
    tools: [
      "BMS software",
      "CMMS software",
      "Infrared thermography",
      "Air-quality monitors",
      "Energy audit instruments",
      "Moisture meters",
      "Inspection checklists",
    ],
    image: "/images/services/technical-audit.webp",
    faqs: [
      {
        q: "What does the audit cover?",
        a: "Electrical, HVAC, plumbing, fire safety, energy efficiency, structural integrity and building automation.",
      },
      {
        q: "What do we get at the end?",
        a: "A clear evaluation with recommendations to enhance effectiveness, ensure compliance and improve asset management, safety and sustainability.",
      },
    ],
    related: [
      "integrated-facility-management",
      "engineering-services",
      "water-treatment-management",
    ],
    featured: true,
  },
  {
    slug: "services-on-demand",
    title: "Services On Demand",
    shortTitle: "Services On Demand",
    category: "Advisory",
    icon: "onDemand",
    tagline: "On-demand facility services, tailored to your immediate needs.",
    summary:
      "License renewal, supply-chain management, background & police verification and corporate facility management — available 24/7 to meet immediate needs.",
    overview: [
      "Our On-Demand Services include License Renewal, Supply Chain Management, Background and Police Verification, and Commercial and Corporate Facility Management.",
      "On-demand solutions for residential and corporate facility management refer to the availability of these services as per the immediate needs of the clients — a 24/7 service model that addresses emergency needs with prompt services tailored to meet their specific requirements.",
    ],
    features: [
      "License Renewal — CEIG inspection, Fire NOC renewal and Pollution Control Board consent renewal",
      "Supply Chain Management — cleaning agents, equipment, storage containers, home-maintenance attachments, water-management consumables and plumbing & electrical tools",
      "Background and Police Verification",
      "Commercial and Corporate Facility Management",
    ],
    faqs: [
      {
        q: "Can we book one-off services without a full contract?",
        a: "Yes. On-demand services are available as per your immediate needs, with a 24/7 model that addresses emergencies.",
      },
      {
        q: "What can you take on?",
        a: "License renewals, supply-chain and procurement support, background and police verification, and commercial facility management.",
      },
    ],
    related: [
      "integrated-facility-management",
      "security-services",
      "housekeeping-services",
    ],
  },
];

export const serviceSlugs = services.map((s) => s.slug);

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slug: string): Service[] {
  const service = getService(slug);
  if (!service) return [];
  return service.related
    .map((rel) => getService(rel))
    .filter((s): s is Service => Boolean(s));
}

export const featuredServices = services.filter((s) => s.featured);
