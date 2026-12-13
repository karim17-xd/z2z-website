export interface SocialChannel {
  id: string;
  platform: string;
  label: string;
  tagline: string;
  taglineAr: string;
  format: string;
  /** Replace with real official URL when launched */
  url: string | null;
  placeholderHandle: string;
  accent: "lime" | "red" | "blue" | "offwhite";
}

export const SITE_CONFIG = {
  name: "Z2Z",
  fullName: "Z2Z — Gen Z with Gen Z",
  tagline: "THE INTERNET IS YOURS. TAKE CONTROL.",
  taglineAr: "الإنترنت بتاعك. خد الكنترول.",
  closingStatement: "LESS SCROLLING. MORE LIVING.",
  description:
    "Z2Z is an independent digital media organization created by Gen Z, for Gen Z — unpacking the internet, technology, culture, and real life without the bullshit.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://z2z.example.com",
  contactEmailPlaceholder: "editorial@[z2z-domain-placeholder]",
  sampleDisclaimer:
    "Editorial preview build: articles below are original Z2Z concept pieces demonstrating format, voice, and bilingual layout.",
} as const;

export const NAV_LINKS = [
  { label: "Explore", labelAr: "استكشف", href: "/#rabbit-hole", code: "01" },
  { label: "Magazine", labelAr: "المجلة", href: "/magazine", code: "02" },
  { label: "About", labelAr: "عن Z2Z", href: "/about", code: "03" },
  { label: "Principles", labelAr: "المبادئ", href: "/principles", code: "04" },
  { label: "Social", labelAr: "السوشيال", href: "/#social-universe", code: "05" },
] as const;

/**
 * Configurable social universe data.
 * Keep `url` as null until official Z2Z channel URLs are provided.
 */
export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: "tiktok",
    platform: "TikTok",
    label: "Short-Form Breakdowns",
    tagline: "60-second reality checks in the middle of your 2AM scroll.",
    taglineAr: "فيديوهات سريعة توقفك ثانية وسط السكرول وتخليك تفكر.",
    format: "VERTICAL VIDEO / ESSAYS",
    url: null,
    placeholderHandle: "[OFFICIAL_TIKTOK_URL_TBD]",
    accent: "lime",
  },
  {
    id: "instagram",
    platform: "Instagram",
    label: "Visual Essays & Carousels",
    tagline: "Saveable slides you actually read instead of hoarding.",
    taglineAr: "كاروسيلز ومقالات بصرية تتقري بجد مش تتحفظ وتتنسي.",
    format: "CAROUSELS / REELS / GRAPHICS",
    url: null,
    placeholderHandle: "[OFFICIAL_INSTAGRAM_URL_TBD]",
    accent: "red",
  },
  {
    id: "youtube",
    platform: "YouTube",
    label: "Deep-Dive Video Essays",
    tagline: "Long-form investigations into the algorithms running our lives.",
    taglineAr: "تحقيقات ومقالات فيديو طويلة عن التكنولوجيا والثقافة والإنترنت.",
    format: "VIDEO ESSAYS / DOCS",
    url: null,
    placeholderHandle: "[OFFICIAL_YOUTUBE_URL_TBD]",
    accent: "blue",
  },
  {
    id: "x",
    platform: "X / Threads",
    label: "Unfiltered Debates",
    tagline: "Devil's advocate threads, live reactions, and open disagreement.",
    taglineAr: "ثريدز ونقاشات مفتوحة وآراء مختلفة من غير فلتر.",
    format: "THREADS / DEBATES",
    url: null,
    placeholderHandle: "[OFFICIAL_X_URL_TBD]",
    accent: "offwhite",
  },
  {
    id: "podcast",
    platform: "Audio / Podcast",
    label: "Z2Z Off-Screen",
    tagline: "Conversations meant for walks, commutes, and looking up.",
    taglineAr: "حوارات تسمعها وإنت بتمشي أو في المواصلات بعيد عن الشاشة.",
    format: "AUDIO SHOWS / INTERVIEWS",
    url: null,
    placeholderHandle: "[OFFICIAL_PODCAST_URL_TBD]",
    accent: "lime",
  },
];

export interface EditorialPrinciple {
  number: string;
  slug: string;
  title: string;
  titleAr: string;
  shortLine: string;
  description: string;
  descriptionAr: string;
  ruleInPractice: string;
  accent: "lime" | "red" | "blue" | "offwhite";
}

export const EDITORIAL_PRINCIPLES: EditorialPrinciple[] = [
  {
    number: "01",
    slug: "unfiltered",
    title: "Unfiltered",
    titleAr: "من غير فلتر",
    shortLine: "No topic is automatically off-limits just because it is uncomfortable.",
    description:
      "We do not dodge awkward questions to keep feeds cozy. If a habit, trend, platform, or cultural assumption is shaping Gen Z, we put it under the light — even when it makes us squirm too.",
    descriptionAr:
      "مفيش موضوع ممنوع لمجرد إنه محرج أو غير مريح. لو فيه ترند أو فكرة أو عادة بتأثر على جيلنا، هنتكلم عنها بوضوح ومن غير تجميل.",
    ruleInPractice:
      "Discomfort is not a reason to kill a story. Lazy provocation without substance is.",
    accent: "red",
  },
  {
    number: "02",
    slug: "evidence-based",
    title: "Evidence-Based",
    titleAr: "مبني على أدلة",
    shortLine: "Facts need evidence and credible sources — not vibes or screenshots.",
    description:
      "Hot takes are cheap. Claims about psychology, tech, economics, or culture must be backed by primary research, transparent data, and readable citations you can verify yourself.",
    descriptionAr:
      "الرأي سهل، بس الحقائق محتاجة مصادر موثوقة وأدلة واضحة. أي معلومة أو رقم بننشره لازم تقدر تراجعه بنفسك.",
    ruleInPractice:
      "Every factual essay ships with a visible Sources & References ledger — and we issue public corrections when we get something wrong.",
    accent: "blue",
  },
  {
    number: "03",
    slug: "devils-advocate",
    title: "Devil's Advocate",
    titleAr: "محامي الشيطان",
    shortLine: "Challenge popular assumptions and explore unconventional perspectives.",
    description:
      "Echo chambers are boring and dangerous. Even when everyone in the comments agrees, we ask: what if the opposite is partly true? We stress-test our own generation's sacred cows.",
    descriptionAr:
      "لما الكل يتفق على نفس الرأي في الكومنتات، إحنا بنسأل: طب إيه اللي ممكن يكون غلط في الفكرة دي؟ بنختبر المسلمات مش بنرددها.",
    ruleInPractice:
      "We deliberately publish arguments that challenge our own audience — including ourselves.",
    accent: "lime",
  },
  {
    number: "04",
    slug: "open-perspectives",
    title: "Open Perspectives",
    titleAr: "مساحة لكل وجهات النظر",
    shortLine: "Give different viewpoints room to be understood before being dismissed.",
    description:
      "Understanding a viewpoint is not the same as endorsing it. We represent opposing sides in their strongest form rather than building convenient strawmen for easy applause.",
    descriptionAr:
      "إنك تفهم وجهة نظر مختلفة مش معناه إنك موافق عليها. بنعرض الآراء المختلفة بأقوى شكل لها مش ككاريكاتير سهل نهاجمه.",
    ruleInPractice:
      "Disagreement is invited. Dogpiling and bad-faith caricatures are left at the door.",
    accent: "offwhite",
  },
  {
    number: "05",
    slug: "no-bullshit",
    title: "No Bullshit",
    titleAr: "مفيش كلام فاضي",
    shortLine: "No fake motivation, empty slogans, or hypocritical advice.",
    description:
      "No 5AM cold-plunge sermons. No corporate 'fellow kids' slang. No pretending we have life figured out. We talk like smart friends trying to figure out a weird century together.",
    descriptionAr:
      "مفيش تنمية بشرية مزيفة، ولا شعارات فاضية، ولا نصائح مثالية محدش بيعمل بيها. بنتكلم بصدق كناس بتحاول تفهم العالم مع بعض.",
    ruleInPractice:
      "If a sentence sounds like a LinkedIn hustle post or a brand press release, we delete it.",
    accent: "lime",
  },
];
