export type CategorySlug =
  | "hot-takes"
  | "internet-deep-dives"
  | "real-life"
  | "tech-unbored"
  | "stories-perspectives"
  | "fun-entertainment";

export interface CategoryMeta {
  slug: CategorySlug;
  index: string;
  name: string;
  shortName: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  accentHex: string;
  accentToken: "lime" | "red" | "blue" | "offwhite";
  geometryType: "octahedron" | "torusKnot" | "icosahedron" | "boxCluster" | "prism" | "torus";
  vibeTag: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "hot-takes",
    index: "01",
    name: "HOT TAKES & UNCOMFORTABLE TRUTHS",
    shortName: "Hot Takes",
    nameAr: "آراء صادمة وحقائق مش مريحة",
    description:
      "Arguments that poke the algorithm, challenge sacred internet consensus, and ask why we defend habits that drain us.",
    descriptionAr:
      "أفكار بتستفز المألوف وتتحدى الإجماع السريع على السوشيال ميديا.",
    accentHex: "#FF5B45",
    accentToken: "red",
    geometryType: "octahedron",
    vibeTag: "SPICY // CHALLENGE",
  },
  {
    slug: "internet-deep-dives",
    index: "02",
    name: "INTERNET DEEP DIVES",
    shortName: "Deep Dives",
    nameAr: "غوص في أعماق الإنترنت",
    description:
      "Forensic breakdowns of attention economies, algorithmic rabbit holes, viral mechanics, and subcultures hiding in plain sight.",
    descriptionAr:
      "تحليلات عميقة لاقتصاد الانتباه، الخوارزميات، والظواهر اللي بتحرك الإنترنت.",
    accentHex: "#526BFF",
    accentToken: "blue",
    geometryType: "torusKnot",
    vibeTag: "INVESTIGATION // SIGNAL",
  },
  {
    slug: "real-life",
    index: "03",
    name: "REAL LIFE & GEN Z PROBLEMS",
    shortName: "Real Life",
    nameAr: "الحياة الواقعية ومشاكل جيلنا",
    description:
      "Burnout, loneliness, career confusion, documenting life vs. living it, and figuring out adulthood without fake self-help.",
    descriptionAr:
      "الاحتراق، التشتت، ضغط التوثيق، ومحاولاتنا نعيش بجد من غير شعارات مزيفة.",
    accentHex: "#D5FF35",
    accentToken: "lime",
    geometryType: "icosahedron",
    vibeTag: "UNFILTERED // HUMAN",
  },
  {
    slug: "tech-unbored",
    index: "04",
    name: "TECH WITHOUT THE BORING STUFF",
    shortName: "Tech Unbored",
    nameAr: "تكنولوجيا من غير ملل",
    description:
      "AI, privacy, devices, and future tools explained like a sharp friend who actually knows how the wires connect.",
    descriptionAr:
      "الذكاء الاصطناعي والخصوصية والأدوات الحديثة بشرح ممتع ومفهوم للكل.",
    accentHex: "#526BFF",
    accentToken: "blue",
    geometryType: "boxCluster",
    vibeTag: "SYSTEMS // DECODED",
  },
  {
    slug: "stories-perspectives",
    index: "05",
    name: "STORIES & PERSPECTIVES",
    shortName: "Perspectives",
    nameAr: "قصص ووجهات نظر",
    description:
      "First-person essays, cultural essays, and honest disagreements from young voices across the Arab world and beyond.",
    descriptionAr:
      "مقالات شخصية، تجارب حقيقية، ووجهات نظر مختلفة بتفتح باب للنقاش.",
    accentHex: "#F4F0E8",
    accentToken: "offwhite",
    geometryType: "prism",
    vibeTag: "ESSAYS // VOICES",
  },
  {
    slug: "fun-entertainment",
    index: "06",
    name: "FUN & ENTERTAINMENT",
    shortName: "Fun & Culture",
    nameAr: "ترفيه وثقافة إنترنت",
    description:
      "Internet humor decoded, weird digital artifacts, cinema, gaming, music, and the joyful absurdity of being online.",
    descriptionAr:
      "ثقافة الميمز، الألعاب، الموسيقى، والجانب الممتع والغريب من عالم الإنترنت.",
    accentHex: "#D5FF35",
    accentToken: "lime",
    geometryType: "torus",
    vibeTag: "PLAYGROUND // CHAOS",
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
