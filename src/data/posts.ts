export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  author: { name: string; role: string };
  category: string;
  readingTime: number;
  tone: "forest" | "teal" | "azure" | "sage";
  tags: string[];
  body: ContentBlock[];
}

export const posts: Post[] = [
  {
    slug: "integrated-vs-multi-vendor-facility-management",
    title: "Integrated vs. multi-vendor: the real cost of juggling facility partners",
    excerpt:
      "Five vendors, five contracts, five escalation paths — and one building that still isn't running smoothly. Here's why integrated facility management changes the maths.",
    date: "2025-11-18",
    author: { name: "Facilus Operations Desk", role: "Operations" },
    category: "Operations",
    readingTime: 6,
    tone: "forest",
    tags: ["IFM", "Cost", "Operations"],
    body: [
      {
        type: "p",
        text: "Most properties don't choose a multi-vendor model — they accumulate one. A housekeeping contract here, a lift AMC there, a separate security agency, a pool guy who only answers WhatsApp. Each was a sensible decision at the time. Together, they create a facility that is nobody's single responsibility.",
      },
      { type: "h2", text: "The hidden tax of fragmentation" },
      {
        type: "p",
        text: "The visible cost of multiple vendors is the sum of their invoices. The hidden cost is everything that happens between them — and it is usually larger.",
      },
      {
        type: "ul",
        items: [
          "Finger-pointing: when a problem spans two vendors, each blames the other and nothing moves.",
          "Supervision overhead: your team becomes the integration layer, chasing five WhatsApp groups.",
          "Duplicated manpower: every vendor brings its own supervisor, none of whom flex across tasks.",
          "Blind spots: the gaps between scopes are where leaks, failures and complaints live.",
        ],
      },
      { type: "h2", text: "What integration actually changes" },
      {
        type: "p",
        text: "Integrated facility management collapses those contracts into a single mandate with one SLA, one helpdesk and one accountable manager. Supervision is shared. Procurement is pooled. And critically, the gaps between services become someone's explicit job rather than nobody's.",
      },
      {
        type: "quote",
        text: "The goal isn't fewer invoices. It's a single point of accountability — one team that owns the outcome, not just its slice of the scope.",
      },
      { type: "h2", text: "When multi-vendor still makes sense" },
      {
        type: "p",
        text: "Integration isn't dogma. Highly specialised equipment under OEM warranty often belongs with the OEM. The right model keeps those relationships — but holds them accountable through one coordinating partner, so you still have a single number to call.",
      },
      {
        type: "p",
        text: "If your team spends more time managing vendors than improving the building, that's the signal. Integration gives that time back.",
      },
    ],
  },
  {
    slug: "stp-management-bengaluru-staying-within-norms",
    title: "STP management in Bengaluru: staying within norms and saving water",
    excerpt:
      "A sewage treatment plant that drifts out of spec is a compliance risk and a wasted asset. Here's what well-run STP operation looks like — and what it returns.",
    date: "2025-12-02",
    author: { name: "Facilus Engineering Desk", role: "Engineering" },
    category: "Sustainability",
    readingTime: 7,
    tone: "teal",
    tags: ["STP", "Water", "Compliance"],
    body: [
      {
        type: "p",
        text: "In a water-stressed city, the sewage treatment plant in your basement is one of the most under-appreciated assets you own. Run well, it turns waste into a resource and keeps you on the right side of the pollution-control board. Run badly, it's a smell complaint and a compliance notice waiting to happen.",
      },
      { type: "h2", text: "Why STPs drift out of spec" },
      {
        type: "ul",
        items: [
          "Inconsistent dosing that swings the biology between starved and overloaded.",
          "Neglected blowers and pumps that quietly reduce aeration and circulation.",
          "Sludge that is never wasted, until the system chokes on its own load.",
          "No daily testing — so problems are discovered at inspection, not before.",
        ],
      },
      { type: "h2", text: "What good operation looks like" },
      {
        type: "p",
        text: "Reliable STP performance is unglamorous and consistent: trained operators on shift, water tested and logged every day, dosing tuned to the actual incoming load, and mechanical equipment maintained on a preventive schedule rather than to failure.",
      },
      {
        type: "quote",
        text: "A treatment plant doesn't need heroics. It needs the same disciplined attention, every single day — and the records to prove it.",
      },
      { type: "h2", text: "The return: compliance and recycled water" },
      {
        type: "p",
        text: "Beyond staying within discharge norms, a healthy STP produces treated water you can reuse for flushing, landscaping and water features. For many Bengaluru communities, that reclaimed water meaningfully cuts fresh-water demand — and tanker bills — through the dry months.",
      },
      {
        type: "p",
        text: "The economics are simple: the cost of operating the plant properly is almost always lower than the cost of fines, complaints and the fresh water you'd otherwise buy.",
      },
    ],
  },
  {
    slug: "rainwater-harvesting-guide-apartment-communities",
    title: "A practical rainwater harvesting guide for apartment communities",
    excerpt:
      "Bengaluru gets serious rain. Most communities let it run into the drain. Here's how to capture it — for compliance, recharge and real savings.",
    date: "2026-01-15",
    author: { name: "Facilus Sustainability Desk", role: "Sustainability" },
    category: "Sustainability",
    readingTime: 6,
    tone: "azure",
    tags: ["Rainwater", "Sustainability", "Water"],
    body: [
      {
        type: "p",
        text: "Every monsoon, a typical apartment rooftop sheds enough water to supply the community for weeks — and most of it disappears down the storm drain. Rainwater harvesting is the rare sustainability measure that is mandated, affordable and genuinely pays back.",
      },
      { type: "h2", text: "Storage, recharge, or both?" },
      {
        type: "p",
        text: "There are two ways to use captured rain. Storage holds filtered water in tanks for direct non-potable use. Recharge directs it into pits and borewells to replenish the groundwater your community draws from. Most properties benefit from a combination.",
      },
      { type: "h2", text: "The components that matter" },
      {
        type: "ul",
        items: [
          "Catchment: clean rooftop area feeding the system.",
          "First-flush: diverts the dirty initial runoff away from storage.",
          "Filtration: removes silt and debris before water is stored or recharged.",
          "Recharge pits: well-sized and desilted to actually accept water.",
        ],
      },
      { type: "h2", text: "Why systems underperform" },
      {
        type: "quote",
        text: "Most failed rainwater systems aren't badly designed — they're badly maintained. A pit full of silt recharges nothing.",
      },
      {
        type: "p",
        text: "The single highest-value action for most communities is pre-monsoon maintenance: clearing catchments, renewing filters and desilting recharge pits before the first heavy rain. It's inexpensive and it's the difference between a system that works and one that's decorative.",
      },
      {
        type: "p",
        text: "Done properly, harvesting reduces tanker dependence, supports borewell yield and strengthens both your compliance position and your sustainability story.",
      },
    ],
  },
  {
    slug: "what-a-technical-audit-reveals",
    title: "What a technical audit actually reveals about your building",
    excerpt:
      "Whether you're taking over a property or benchmarking a vendor, an independent audit replaces opinion with evidence. Here's what it surfaces.",
    date: "2026-02-09",
    author: { name: "Facilus Advisory Desk", role: "Advisory" },
    category: "Advisory",
    readingTime: 5,
    tone: "sage",
    tags: ["Audit", "Compliance", "Strategy"],
    body: [
      {
        type: "p",
        text: "Buildings are full of quiet liabilities — an undersized earthing system, an AMC that lapsed two years ago, a fire pump nobody has actually tested. A technical audit exists to find them before they find you.",
      },
      { type: "h2", text: "Beyond a walk-through" },
      {
        type: "p",
        text: "A real audit isn't a casual inspection. It's a structured assessment of your mechanical, electrical, plumbing and civil systems against statutory and safety standards, scored for risk, cost and impact.",
      },
      { type: "h2", text: "What it surfaces" },
      {
        type: "ul",
        items: [
          "Compliance gaps that carry legal and insurance exposure.",
          "Assets nearing end-of-life that need capital planning, not patching.",
          "Energy and water inefficiencies quietly inflating your running costs.",
          "Safety risks ranked by severity, so budget goes to what matters first.",
        ],
      },
      {
        type: "quote",
        text: "The value isn't the list of problems. It's the prioritised, costed roadmap that tells you what to fix first — and what can wait.",
      },
      { type: "h2", text: "When to commission one" },
      {
        type: "p",
        text: "The highest-leverage moments are at handover (before you inherit someone else's problems), when benchmarking an incumbent vendor, and ahead of certification. In each case, an independent, vendor-neutral read gives you leverage and a plan.",
      },
    ],
  },
];

export const postSlugs = posts.map((p) => p.slug);

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export const sortedPosts = [...posts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);
