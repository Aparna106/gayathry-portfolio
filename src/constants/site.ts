export const SITE = {
  name: "Gayathry K Menon",
  title: "Gayathry K Menon — Luxury Marketing & Brand Storytelling",
  description:
    "Luxury marketing professional, brand strategist, writer, and photographer. Specializing in luxury brand experiences, guest relations, and editorial storytelling.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://gayathrykmenon.com",
  email: "hello@gayathrykmenon.com",
  linkedin: "https://www.linkedin.com/in/gayathrykmenon",
  keywords: [
    "Luxury Marketing Professional",
    "Luxury Brand Strategy",
    "Event Coordination",
    "Client Experience Specialist",
    "Content Marketing Consultant",
  ],
} as const;

export const NAV_ITEMS = [
  { label: "About", href: "/about" },
  { label: "Photography", href: "/photography" },
  { label: "Writing", href: "/writing" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const;

export const WRITING_CATEGORIES = [
  "Essays",
  "Poetry",
  "Luxury",
  "Travel",
  "Reflections",
] as const;

export const PHOTO_CATEGORIES = [
  "Travel",
  "Hospitality",
  "Lifestyle",
  "Editorial",
  "Architecture",
  "Nature",
  "Street",
] as const;

export const EXPERTISE = [
  {
    number: "01",
    title: "Luxury Marketing",
    description:
      "Campaign strategy and brand positioning for fashion, hospitality, and lifestyle brands that speak to discerning audiences.",
  },
  {
    number: "02",
    title: "Brand Storytelling",
    description:
      "Translating brand heritage and guest experience into prose that sounds native to the house — never generic, never loud.",
  },
  {
    number: "03",
    title: "Hospitality Experience",
    description:
      "Guest relations, event coordination, and client-facing excellence honed across luxury retail and five-star environments.",
  },
] as const;

export const SERVICES = [
  "Writing",
  "Content Strategy",
  "Advertising",
  "Business Consulting",
  "Content Marketing",
] as const;
