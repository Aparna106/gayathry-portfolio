import type {
  AboutData,
  ContactData,
  PhotographyItem,
  PhotoStory,
  ResumeData,
  Testimonial,
  WritingPiece,
} from "@/types";

/* Editorial photography — warm, moody, art-directed placeholders until CMS is connected */
const img = (id: string, w = 1200, h = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const FALLBACK_PORTRAIT = img("photo-1534528741775-53994a69daeb", 900, 1200);
export const FALLBACK_PORTRAIT_EDITORIAL = img("photo-1488426862026-3ee34a7d66df", 900, 1400);
export const FALLBACK_ABOUT_PORTRAIT = img("photo-1507003211160-1a1dd7228f2d", 800, 1000);

export const FALLBACK_WRITING: WritingPiece[] = [
  {
    _id: "w1",
    title: "The Language of Arrival",
    slug: "the-language-of-arrival",
    excerpt:
      "Luxury begins before the guest crosses the threshold. It lives in the pause between intention and welcome — in the way a brand holds silence as carefully as speech.",
    category: "Luxury",
    tags: ["hospitality", "brand experience", "storytelling"],
    readTime: 8,
    publishedAt: "2025-11-12",
    featured: true,
    coverImage: img("photo-1566073771259-6a8506099945", 1400, 900),
    bodyPlain:
      "Luxury begins before the guest crosses the threshold. It lives in the pause between intention and welcome — in the way a brand holds silence as carefully as speech. I learned this not in a classroom, though my MSc in Luxury Management gave me the vocabulary, but in the lobby of a hotel where every detail had been considered and none of it announced itself.\n\nThe concierge did not perform warmth. She simply was warm — the difference between a brand that instructs its people to smile and one that hires people who already understand the weight of a guest's arrival. That lobby taught me that luxury marketing is not about amplification. It is about calibration.\n\nWhen I write for luxury brands now, I think about that lobby. I think about what the guest feels before they can articulate it. I think about the stories they will tell at dinner, and whether our brand earns a sentence or merely a nod. The best luxury experiences are remembered not as transactions but as atmospheres — and my job, whether in strategy or prose, is to help create atmospheres worth remembering.",
  },
  {
    _id: "w2",
    title: "after the last light",
    slug: "after-the-last-light",
    excerpt:
      "a poem about dusk / and the particular courage / of letting a day end without apology",
    category: "Poetry",
    tags: ["poetry", "reflection"],
    readTime: 3,
    publishedAt: "2025-09-03",
    featured: true,
    coverImage: img("photo-1506905925346-21bda4d32df4", 1200, 800),
    bodyPlain:
      "after the last light\n\nthe city exhales\n\nand I learn again\n\nto hold my own silence\n\nlike something precious\n\nnot borrowed",
  },
  {
    _id: "w3",
    title: "Notes from a Milanese Window",
    slug: "notes-from-a-milanese-window",
    excerpt:
      "From a fourth-floor apartment overlooking Via della Spiga, I watched the city perform its daily ritual of understated elegance — and understood why luxury is as much about restraint as revelation.",
    category: "Travel",
    tags: ["milan", "travel", "luxury retail"],
    readTime: 6,
    publishedAt: "2025-07-18",
    featured: true,
    coverImage: img("photo-1516483638268-f4dbaf036963", 1400, 900),
  },
  {
    _id: "w4",
    title: "On Writing the Room",
    slug: "on-writing-the-room",
    excerpt:
      "The best brand copy does not describe luxury — it performs it. Here is what I mean when I say a strategist must also be a writer.",
    category: "Essays",
    tags: ["writing", "strategy", "luxury marketing"],
    readTime: 10,
    publishedAt: "2025-05-22",
    coverImage: img("photo-1497366216548-37526070297c", 1400, 900),
  },
  {
    _id: "w5",
    title: "Velvet Hours",
    slug: "velvet-hours",
    excerpt:
      "Reflections on the hours between work and rest — when creativity arrives uninvited and demands to be written down.",
    category: "Reflections",
    tags: ["journaling", "creativity"],
    readTime: 5,
    publishedAt: "2025-03-08",
    coverImage: img("photo-1519741497674-611481863552", 1200, 800),
  },
  {
    _id: "w6",
    title: "Guest Experience as Narrative",
    slug: "guest-experience-as-narrative",
    excerpt:
      "Every touchpoint is a sentence in a story the guest will tell themselves later. Marketing's job is to ensure that story is worth repeating.",
    category: "Luxury",
    tags: ["guest experience", "hospitality"],
    readTime: 7,
    publishedAt: "2024-12-01",
    coverImage: img("photo-1551882547-ff40c63fe5fa", 1400, 900),
  },
];

export const FALLBACK_PHOTOGRAPHY: PhotographyItem[] = [
  {
    _id: "p1",
    title: "Lobby Light",
    category: "Hospitality",
    caption: "Golden hour settling into marble — Dubai, 2024",
    alt: "Warm light reflecting off a luxury hotel lobby marble floor",
    location: "Dubai",
    featured: true,
    aspectRatio: "portrait",
    image: img("photo-1566073771259-6a8506099945", 800, 1200),
  },
  {
    _id: "p2",
    title: "Alpine Quiet",
    category: "Travel",
    caption: "Morning mist over the Dolomites",
    alt: "Mountain landscape with morning mist in the Dolomites",
    location: "Italy",
    featured: true,
    aspectRatio: "square",
    image: img("photo-1506905925346-21bda4d32df4", 800, 800),
  },
  {
    _id: "p3",
    title: "Geometric Dawn",
    category: "Architecture",
    caption: "Lines and shadow — Copenhagen waterfront",
    alt: "Modern architecture with strong geometric lines at dawn",
    location: "Copenhagen",
    aspectRatio: "landscape",
    image: img("photo-1487958449943-2429a8be8625", 1200, 800),
  },
  {
    _id: "p4",
    title: "Evening Passage",
    category: "Street",
    caption: "A single figure crossing cobblestones — Paris, late autumn",
    alt: "Street scene with a lone figure on cobblestone at dusk in Paris",
    location: "Paris",
    aspectRatio: "portrait",
    image: img("photo-1502602898657-3e91760cbb34", 800, 1200),
  },
  {
    _id: "p5",
    title: "Forest Floor",
    category: "Nature",
    caption: "Late afternoon light through ancient trees",
    alt: "Sunlight filtering through trees onto a forest floor",
    location: "Black Forest",
    aspectRatio: "square",
    image: img("photo-1448375240366-6d3223750cbe", 800, 800),
  },
  {
    _id: "p6",
    title: "Editorial Still",
    category: "Editorial",
    caption: "Fabric, form, and the art of restraint",
    alt: "Editorial still life with rich fabric textures in warm tones",
    aspectRatio: "wide",
    image: img("photo-1490481651871-ab68de25d43d", 1600, 900),
  },
  {
    _id: "p7",
    title: "Coastal Horizon",
    category: "Travel",
    caption: "Where the sea forgets to be dramatic",
    alt: "Calm coastal horizon at golden hour",
    location: "Amalfi Coast",
    aspectRatio: "landscape",
    image: img("photo-1516483638268-f4dbaf036963", 1200, 800),
  },
  {
    _id: "p8",
    title: "Table for One",
    category: "Lifestyle",
    caption: "The luxury of an unhurried meal",
    alt: "Elegantly set table for one in warm ambient light",
    aspectRatio: "portrait",
    image: img("photo-1414235077428-338989a2e8c0", 800, 1200),
  },
  {
    _id: "p9",
    title: "Milan Facade",
    category: "Architecture",
    caption: "Neoclassical detail, morning shadow",
    alt: "Neoclassical building facade with dramatic morning shadows in Milan",
    location: "Milan",
    aspectRatio: "portrait",
    image: img("photo-1513581166391-887a96ddeafd", 800, 1200),
  },
  {
    _id: "p10",
    title: "Velvet Shadow",
    category: "Editorial",
    caption: "Portrait study — directional light, composed restraint",
    alt: "Moody editorial portrait with directional lighting and rich shadows",
    aspectRatio: "portrait",
    featured: true,
    image: img("photo-1534528741775-53994a69daeb", 800, 1200),
  },
  {
    _id: "p11",
    title: "Rain on Glass",
    category: "Street",
    caption: "London, reflected and softened",
    alt: "Rain droplets on glass reflecting a softened London street scene",
    location: "London",
    aspectRatio: "square",
    image: img("photo-1513635269975-59663e0ac1ad", 800, 800),
  },
  {
    _id: "p12",
    title: "Sanctuary",
    category: "Hospitality",
    caption: "The art of the unspoken welcome",
    alt: "Luxury hotel suite interior with warm ambient lighting",
    aspectRatio: "wide",
    image: img("photo-1582719478250-c89cae4dc85b", 1600, 900),
  },
];

export const FALLBACK_PHOTO_STORY: PhotoStory = {
  _id: "ps1",
  title: "Arriving Slowly",
  slug: "arriving-slowly",
  excerpt:
    "A visual essay on the pace of luxury — how the best destinations ask you to forget the urgency you arrived with.",
  images: FALLBACK_PHOTOGRAPHY.slice(0, 5),
  relatedWritingSlug: "the-language-of-arrival",
};

export const FALLBACK_ABOUT: AboutData = {
  heroHeadline: "About",
  heroSubheadline:
    "A strategist who writes. A writer who understands luxury from the inside.",
  biography: `Gayathry K Menon is a luxury marketing and brand experience professional whose work sits at the intersection of strategy, storytelling, and visual culture. With an MSc in Luxury Management & Marketing and years of client-facing experience across hospitality, retail, and lifestyle brands, she brings a rare combination: the analytical rigor of a strategist and the compositional eye of an artist.

Her career has been shaped by environments where excellence is assumed and attention is the currency — luxury retail floors, five-star guest relations, brand launch events, and editorial content programmes. She does not merely execute campaigns; she translates brand worlds into language that feels native to the house.

Beyond professional practice, Gayathry is a writer and photographer. Her poetry and essays explore themes of arrival, restraint, and the quiet intelligence of luxury culture. Her photography — travel, architecture, editorial — shares the same visual signature: warm tones, generous negative space, and the documentary eye of someone who notices what others walk past.`,
  philosophy: [
    {
      quote:
        "Luxury is not volume. It is the courage to leave space — in a composition, in a sentence, in a guest experience.",
    },
    {
      quote:
        "The best brand voice does not announce itself. It arrives the way good conversation does: precisely, warmly, without hurry.",
    },
    {
      quote:
        "I believe marketing and art are not opposites. They are two dialects of the same language — the language of how things feel before they are understood.",
    },
  ],
  timeline: [
    {
      _id: "t1",
      year: "2024 — Present",
      title: "Luxury Marketing & Brand Strategy",
      organization: "Independent Consultant",
      description:
        "Content strategy, brand storytelling, and marketing consulting for luxury and lifestyle clients.",
    },
    {
      _id: "t2",
      year: "2022 — 2024",
      title: "Guest Experience & Client Relations",
      organization: "Luxury Retail & Hospitality",
      description:
        "Client-facing roles across premium retail environments and hospitality brands, managing VIP relationships and brand events.",
    },
    {
      _id: "t3",
      year: "2021 — 2022",
      title: "MSc Luxury Management & Marketing",
      organization: "International Business School",
      description:
        "Graduate studies in luxury brand strategy, consumer behaviour, and global luxury market dynamics.",
    },
    {
      _id: "t4",
      year: "2018 — 2021",
      title: "Marketing & Communications",
      organization: "Lifestyle & Fashion Brands",
      description:
        "Content creation, event coordination, and digital marketing for emerging and established lifestyle brands.",
    },
  ],
  disciplines: [
    {
      title: "Writing",
      description:
        "Essays, poetry, brand copy, and long-form content — all governed by the same editorial discipline: every word earns its place.",
    },
    {
      title: "Photography",
      description:
        "Travel, architecture, and editorial work with a consistent visual language — warm, restrained, and observational rather than performative.",
    },
    {
      title: "Strategy",
      description:
        "Brand positioning, content strategy, guest experience design, and the translation of luxury values into actionable marketing programmes.",
    },
  ],
  archiveImages: FALLBACK_PHOTOGRAPHY.slice(6, 10),
};

export const FALLBACK_RESUME: ResumeData = {
  summary:
    "Luxury marketing and brand experience professional with an MSc in Luxury Management & Marketing. Combines strategic rigour with exceptional communication skills — writing, client relations, and creative direction. Experienced across hospitality, luxury retail, and lifestyle brands.",
  experience: [
    {
      _id: "e1",
      company: "Independent Practice",
      position: "Luxury Marketing & Brand Consultant",
      duration: "2024 — Present",
      achievements: [
        "Developed content strategies and brand narratives for luxury lifestyle clients",
        "Created editorial campaigns integrating writing, photography, and digital channels",
        "Advised on guest experience touchpoints and brand voice guidelines",
      ],
    },
    {
      _id: "e2",
      company: "Luxury Retail & Hospitality Group",
      position: "Client Experience Specialist",
      duration: "2022 — 2024",
      achievements: [
        "Managed VIP client relationships across premium retail and hospitality portfolios",
        "Coordinated luxury brand events, product launches, and private client experiences",
        "Collaborated with marketing teams on client-facing communications and content",
      ],
    },
    {
      _id: "e3",
      company: "Lifestyle & Fashion Brands",
      position: "Marketing & Communications Coordinator",
      duration: "2018 — 2021",
      achievements: [
        "Produced written content for digital campaigns, social channels, and brand collateral",
        "Supported event planning and on-site coordination for brand activations",
        "Conducted market research and competitive analysis for brand positioning",
      ],
    },
  ],
  education: [
    {
      _id: "ed1",
      institution: "International Business School",
      degree: "MSc Luxury Management & Marketing",
      duration: "2021 — 2022",
      description:
        "Specialisation in luxury brand strategy, consumer behaviour, and global luxury markets.",
    },
    {
      _id: "ed2",
      institution: "University",
      degree: "Bachelor's Degree — Marketing & Communications",
      duration: "2014 — 2018",
    },
  ],
  skills: [
    {
      category: "Brand Strategy",
      skills: [
        "Luxury Brand Positioning",
        "Content Strategy",
        "Guest Experience Design",
        "Market Research",
      ],
    },
    {
      category: "Marketing",
      skills: [
        "Digital Marketing",
        "Campaign Management",
        "Event Coordination",
        "Social Media Strategy",
      ],
    },
    {
      category: "Writing",
      skills: [
        "Brand Copywriting",
        "Editorial Content",
        "Creative Writing",
        "SEO Content",
      ],
    },
    {
      category: "Photography",
      skills: [
        "Editorial Photography",
        "Travel Photography",
        "Visual Storytelling",
        "Content Creation",
      ],
    },
  ],
  awards: [
    "Dean's List — MSc Luxury Management Programme",
  ],
  pdfUrl: "/resume/gayathry-k-menon-resume.pdf",
};

export const FALLBACK_CONTACT: ContactData = {
  intro:
    "Whether you're exploring a full-time opportunity, a freelance collaboration, or simply wish to connect — I'd welcome the conversation. Every enquiry receives a thoughtful reply.",
  closingStatement:
    "Thank you for finding your way here. I look forward to hearing from you.",
};

export const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    _id: "tm1",
    name: "Sophie Laurent",
    title: "Brand Director",
    organization: "Maison Éclat",
    quote:
      "Gayathry understands luxury not as a price point but as a sensibility. Her writing transformed how we speak to our clients — with precision, warmth, and never a wasted word.",
    featured: true,
  },
];

export const HOME_INTRO = {
  narrative: `I am a luxury storyteller who happens to specialize in marketing — trained in the business of luxury, fluent in its culture, and gifted with the rarer ability to translate brand experience into prose and image.

I move between the boardroom and the page with the same composure. My marketing instincts are sharpened by an artist's eye; my writing is sharpened by a strategist's discipline.`,
  tagline: "Luxury Marketing. Brand Experiences. Meaningful Connections.",
  heroEyebrow: "Luxury Storytelling • Writing • Photography",
  heroHeadline: "She speaks the language of luxury — and writes it beautifully.",
  heroSupporting:
    "A strategist, writer, and photographer operating at the intersection of luxury culture, hospitality, and editorial storytelling.",
  closingStatement:
    "Every conversation begins with curiosity. Let's find out what we might create together.",
};

export function getWritingBySlug(slug: string): WritingPiece | undefined {
  return FALLBACK_WRITING.find((w) => w.slug === slug);
}

export function getRelatedWriting(slug: string, limit = 2): WritingPiece[] {
  return FALLBACK_WRITING.filter((w) => w.slug !== slug).slice(0, limit);
}
