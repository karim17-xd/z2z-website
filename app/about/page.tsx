import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutPrismWrapper } from "@/components/editorial/AboutPrismWrapper";
import { CATEGORIES } from "@/content/categories/categories";

export const metadata: Metadata = {
  title: "About Z2Z | عن Z2Z",
  description:
    "We're not here to tell you what to think. We're here to make you think again. Learn what Z2Z is, why it exists, and who it's built for. تعرف على منصة Z2Z من جيل Z لجيل Z.",
  alternates: {
    canonical: "/about",
  },
};

const PERSONALITIES = [
  {
    title: "The Smart Friend",
    titleAr: "الصاحب الذكي",
    text: "Understands you, jokes with you, and tells you the truth when everyone else is just hyping you up.",
  },
  {
    title: "The Internet Rebel",
    titleAr: "المتمرد الرقمي",
    text: "Questions viral consensus, challenges lazy assumptions, and refuses to let an algorithm pick our opinions.",
  },
  {
    title: "The Curious Nerd",
    titleAr: "الفضولي اللي بيفهم",
    text: "Actually investigates how AI, platforms, psychology, and systems work — then explains them without putting you to sleep.",
  },
  {
    title: "The Funny Observer",
    titleAr: "الملاحظ الساخر",
    text: "Gets internet culture and Gen Z humor naturally, without trying too hard or sounding like a brand intern.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-28 bg-ink text-paper min-h-screen z2z-grid-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hero Manifesto */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b-2 border-paper/20 pb-16">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block bg-lime px-3 py-1 font-mono text-xs font-bold uppercase text-ink">
              ABOUT // GEN Z WITH GEN Z
            </span>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.96] tracking-tight">
              WE&apos;RE NOT HERE TO TELL YOU WHAT TO THINK.
              <span className="block text-lime mt-2">
                WE&apos;RE HERE TO MAKE YOU THINK AGAIN.
              </span>
            </h1>

            <p
              dir="rtl"
              lang="ar"
              className="border-r-4 border-chaos pr-4 font-ar-body text-lg sm:text-xl text-paper/85 leading-relaxed"
            >
              إحنا مش منصة بتدي نصايح من فوق، ولا مجلة شركات بتحاول تتكلم بلغة
              الشباب. Z2Z مساحة من جيل Z لجيل Z عشان نفهم الإنترنت والتكنولوجيا
              والحياة — ونرجّع السيطرة على انتباهنا ووقتنا.
            </p>
          </div>

          <div className="lg:col-span-5">
            <AboutPrismWrapper />
          </div>
        </section>

        {/* Why Z2Z Exists & Who It's For */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 border-2 border-paper/25 bg-ink-soft p-7 sm:p-10 space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-chaos">
              01 // WHY WE EXIST
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase">
              UNDERSTAND THE SCREEN. LIVE BEYOND IT.
            </h2>
            <p className="text-base text-paper/80 leading-relaxed">
              Our generation grew up inside the most powerful attention machine in
              human history. Nobody handed us a manual. Instead, we got endless
              feeds, hot takes engineered for outrage, and fake self-help telling us
              to wake up at 4AM and monetize our personalities.
            </p>
            <p className="text-base text-paper/80 leading-relaxed">
              Z2Z exists to slow down the noise just enough to ask better questions:
              How does this technology actually work? Why do we keep falling for this
              trend? What is this doing to our brains — and how do we actually enjoy
              life offline again?
            </p>
          </div>

          <div className="lg:col-span-6 border-2 border-ink bg-paper text-ink p-7 sm:p-10 z2z-shadow-lime space-y-4">
            <span className="inline-block bg-ink px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-lime">
              02 // WHO IT&apos;S FOR
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase">
              ALL GEN Z. NOT JUST TECH NERDS.
            </h2>
            <p className="text-base text-ink/85 leading-relaxed">
              You don&apos;t need to know how to code, run a startup, or read academic
              papers to belong here. Z2Z is built just as much for someone who just
              spent three hours scrolling TikTok and feels weird about it as it is
              for someone obsessed with AI, psychology, or internet subcultures.
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="font-ar-body text-base text-ink/85 leading-relaxed pt-2 border-t border-ink/20"
            >
              لو بتقضي ساعات على السوشيال ميديا، أو مهتم بالذكاء الاصطناعي، أو
              بس حاسس إن فيه حاجة غلط في سرعة العالم ده ومش عارف تحط إيدك عليها —
              المكان ده ليك.
            </p>
          </div>
        </section>

        {/* Brand Personality Grid */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-paper/20 pb-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-lime mb-1">
                03 // THE VOICE
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase">
                HOW Z2Z TALKS
              </h2>
            </div>
            <p className="font-mono text-xs text-paper/55">
              HUMAN. SHARP. OCCASIONALLY CONFRONTATIONAL.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PERSONALITIES.map((p, idx) => (
              <div
                key={p.title}
                className="border-2 border-paper/20 bg-ink-soft p-6 flex flex-col justify-between space-y-4 hover:border-lime transition-colors"
              >
                <div>
                  <span className="font-mono text-xs text-lime">0{idx + 1}</span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-paper">
                    {p.title}
                  </h3>
                  <p dir="rtl" lang="ar" className="font-ar-display text-sm text-chaos mt-1">
                    {p.titleAr}
                  </p>
                  <p className="mt-3 text-sm text-paper/75 leading-relaxed">
                    {p.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What We Publish */}
        <section className="border-2 border-paper/20 bg-ink-soft p-7 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-electric mb-1">
                04 // WHAT WE PUBLISH
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase">
                SIX CORNERS OF THE RABBIT HOLE
              </h2>
            </div>
            <Link
              href="/principles"
              className="inline-flex items-center gap-2 bg-lime px-4 py-2.5 font-mono text-xs font-bold uppercase text-ink hover:bg-paper transition-colors"
            >
              <span>OUR EDITORIAL PRINCIPLES</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/magazine?category=${cat.slug}`}
                className="group border border-paper/20 bg-ink p-4 hover:border-lime transition-colors"
              >
                <span className="font-mono text-[10px] text-lime">{cat.index}</span>
                <h3 className="mt-1 font-display text-base font-bold uppercase group-hover:text-lime transition-colors">
                  {cat.name}
                </h3>
                <p dir="rtl" lang="ar" className="mt-1 font-ar-body text-xs text-paper/65">
                  {cat.nameAr}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
