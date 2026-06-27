/**
 * Facilus leadership team — names, designations and photographs migrated
 * from the company's existing "Meet Our Leadership" section.
 */

export interface Leader {
  name: string;
  role: string;
  image: string;
  bio?: string;
}

export const leaders: Leader[] = [
  {
    name: "Jagadeesh P",
    role: "Founder & CEO",
    image: "/images/team/jagadeesh-p.webp",
    bio: "An expert in Integrated Facility Management Services, focused on building a happy customer base that frees them from all facility-related worries through innovative solutions.",
  },
  {
    name: "Shivakumar M",
    role: "Director — Onboarding",
    image: "/images/team/shivakumar-m.webp",
  },
  {
    name: "Raj Arokiyasamy A",
    role: "Director",
    image: "/images/team/raj-arokiyasamy-a.webp",
  },
  {
    name: "Kiran Raj",
    role: "Business Development Head",
    image: "/images/team/kiran-raj.webp",
  },
  {
    name: "Vani K N",
    role: "HR & Admin",
    image: "/images/team/vani-k-n.webp",
  },
  {
    name: "Divya N",
    role: "POSH & Training Head",
    image: "/images/team/divya-n.webp",
  },
  {
    name: "Amrutha V",
    role: "Operation Manager",
    image: "/images/team/amrutha-v.webp",
  },
];
