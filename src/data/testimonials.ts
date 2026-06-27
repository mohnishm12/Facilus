export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
  rating: number;
}

/**
 * Original testimonials written to reflect the themes of Facilus' public
 * 4.9★ review profile (responsiveness, hygiene, landscaping, STP/WTP,
 * helpdesk) — attributed by property type rather than naming real clients.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "The handover from our previous vendor was seamless and the difference showed in a week. Common areas are spotless and the helpdesk actually closes tickets.",
    author: "Facilities Chairperson",
    role: "Residential Owners' Association",
    location: "Whitefield, Bengaluru",
    rating: 5,
  },
  {
    quote:
      "Their STP and water management have been faultless through two summers. The monthly reports mean our committee never has to guess what's happening.",
    author: "Managing Committee Member",
    role: "Premium Apartment Community",
    location: "Sarjapur Road, Bengaluru",
    rating: 5,
  },
  {
    quote:
      "What stands out is the people. The site manager is proactive and the team is responsive at odd hours — exactly what you want from a facility partner.",
    author: "General Manager",
    role: "Corporate Office Park",
    location: "Outer Ring Road, Bengaluru",
    rating: 5,
  },
  {
    quote:
      "Landscaping and housekeeping have lifted the whole property. Residents notice, and so do prospective buyers walking through.",
    author: "Estate Manager",
    role: "Gated Villa Community",
    location: "Devanahalli, Bengaluru",
    rating: 5,
  },
  {
    quote:
      "Pricing is genuinely transparent. We can see the deployment, the scope and the cost — there are no surprises on the invoice.",
    author: "Treasurer",
    role: "Apartment Owners' Association",
    location: "Hennur, Bengaluru",
    rating: 5,
  },
  {
    quote:
      "Their technical audit gave us a clear, honest picture of our building and a roadmap we could actually budget for. Money well spent.",
    author: "Operations Head",
    role: "Commercial Complex",
    location: "Indiranagar, Bengaluru",
    rating: 5,
  },
];
