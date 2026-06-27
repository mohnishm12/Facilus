/**
 * Real customer reviews from the official Facilus Google Business Profile
 * (4.9★, 267 reviews). Text is preserved from the public profile; only
 * obvious typos/encoding artefacts have been lightly cleaned.
 */

export interface GoogleReview {
  author: string;
  rating: number;
  text: string;
  /** Initials for the avatar chip. */
  initials: string;
}

export const googleProfile = {
  rating: 4.9,
  total: 267,
  /** Public Google Business Profile / Maps listing. */
  url: "https://www.google.com/maps/place/Facilus+Facility+Management+Private+Limited/@13.0001582,77.5519569,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae0f9b038a09b5:0x7a8a50a86a4fcbfd!8m2!3d13.0001582!4d77.5519569!16s%2Fg%2F11k9qdjj2b",
  writeUrl:
    "https://search.google.com/local/writereview?placeid=ChIJtQmKA5sPrjsR_ctPaqhQino",
};

export const reviews: GoogleReview[] = [
  {
    author: "Hoysala Habitat Apartment Owner's Association",
    rating: 5,
    initials: "HH",
    text: "Facilus Facility Management has proven to be a reliable and professional service provider. Their team is responsive, well-organized, and consistently delivers quality service. I appreciate their attention to detail and commitment to maintaining high standards. Overall, it has been a very positive experience working with them, and I would highly recommend their services.",
  },
  {
    author: "Rajini J",
    rating: 5,
    initials: "RJ",
    text: "With a strong focus on efficiency and organization, Facilus stands with us for more innovative solutions. Their team exhibits professionalism, coordination, and a proactive attitude in handling responsibilities, with a lot of hygiene in soft services.",
  },
  {
    author: "Puja Devi",
    rating: 5,
    initials: "PD",
    text: "Facilus Facility Management showcases consistent performance and operational excellence. Their disciplined team and well-coordinated processes ensure seamless execution of facility services with minimal oversight.",
  },
  {
    author: "Dharma Rathod S",
    rating: 5,
    initials: "DR",
    text: "Facilus has consistently delivered dependable and well-structured services. Their team works with strong coordination and maintains a high level of discipline in daily operations. What stands out is their proactive approach and ability to handle tasks efficiently without constant follow-ups. A trustworthy partner for maintaining quality facility standards.",
  },
  {
    author: "Nayan Kumar D R",
    rating: 5,
    initials: "NK",
    text: "Impressed with the efficiency of Facilus Facility Management. The staff is proactive and handles responsibilities with care and professionalism. They ensure everything runs seamlessly with minimal supervision. Reliable and committed service.",
  },
  {
    author: "Subrat Kumar Pallai",
    rating: 5,
    initials: "SP",
    text: "Facilus provides professional and reliable services with a responsive backend support team. Professional team, quick service, and good facility management — very well maintained.",
  },
  {
    author: "Ramashish",
    rating: 5,
    initials: "RA",
    text: "Facilus Facility Management has a dedicated and hardworking team. They focus on maintaining quality and ensure all responsibilities are completed properly. Their professionalism and reliability make them a good choice for facility services.",
  },
  {
    author: "Venkatesh R",
    rating: 5,
    initials: "VR",
    text: "Very satisfied with the services from Facilus Facility Management. Their team is responsive, well-organized, and maintains high standards across all areas. They handle tasks efficiently and ensure a pleasant environment.",
  },
  {
    author: "Prince Moni",
    rating: 5,
    initials: "PM",
    text: "Facilus Facility Management has proven to be a reliable and professional service provider. Their team is responsive, well-organized, and consistently delivers quality service. I would highly recommend their services.",
  },
];
