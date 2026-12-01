// Built-in homepage text that isn't in content/*.json yet. Plain module (no "use client")
// so the page editor's default data can import it on the server.

export type Pillar = {
  ico: string;
  title: string;
  blurb: string;
};


export const defaultPillars: Pillar[] = [
  {
    ico: "🛡️",
    title: "Integrity",
    blurb: "Honest estimates, transparent communication, workmanship we stand behind.",
  },
  {
    ico: "💡",
    title: "Innovation",
    blurb: "Modern materials & smart detailing that elevate performance and style.",
  },
  {
    ico: "🏠",
    title: "Impact",
    blurb: "Spaces that improve daily life and add lasting value to your home.",
  },
];

export const aboutDefaults = {
  badge: "🏅 In Business Since 2003",
  heading: "Full-Service General Construction — From Foundation to Roof",
  paragraphOne:
    "DiFiore Builders Inc. provides quality work from the foundation to the roof of your home. We specialize in kitchens, bathrooms, new additions, basements, decks, roofing & siding, and more.",
  paragraphTwo:
    "As a small, local team, you get personal service and attention to detail. We’re proud of our reputation as your one-call solution for remodeling, roofing, additions, and exterior upgrades. Get in touch for a quote — we’re happy to help.",
  image: "/difiore-leadership-team.jpg",
  imageAlt: "DiFiore Builders leadership team",
  caption: "Our leadership team — committed to personal service and quality craftsmanship.",
};

export const servicesIntroDefaults = {
  heading: "Our Services — Built on Experience Since 2003",
  text: "From roofs to renovations, additions to new builds — we’ve got you covered.",
};
