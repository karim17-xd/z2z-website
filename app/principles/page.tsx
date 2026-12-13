import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { EDITORIAL_PRINCIPLES } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Editorial Principles | المبادئ التحريرية",
  description:
    "How Z2Z thinks, researches, argues, and publishes: Unfiltered, Evidence-Based, Devil's Advocate, Open Perspectives, and No Bullshit. المبادئ التحريرية لمنصة Z2Z.",
  alternates: {
    canonical: "/principles",
  },
};

export default function PrinciplesPage() {
  const accentBorder = {
    lime: "border-lime",
    red: "border-chaos",
    blue: "border-electric",
    offwhite: "border-paper",
  };

  const accentBg = {
    lime: "bg-lime text-ink",
    red: "bg-chaos text-ink",
    blue: "bg-electric text-paper",
    offwhite: "bg-paper text-ink",
  };

  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-28 bg-ink text-paper min-h-screen z2z-grid-bg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <header className="border-b-2 border-paper/20 pb-10 space-y-6">
          <div className="inline-flex items-center gap-2 bg-chaos px-3 py-1 font-mono text-xs font-bold uppercase text-ink">
            <ShieldCheck className="h-4 w-4" />
            <span>EDITORIAL RULES // HOW WE WORK</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl font-bold uppercase leading-[0.95] tracking-tight">
            THE Z2Z <span className="text-lime">EDITORIAL CODE</span>
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <p className="text-base sm:text-lg text-paper/85 leading-relaxed">
              Credibility doesn&apos;t come from sounding like a corporate press release.
              It comes from being transparent about how we think, citing our facts,
              and being willing to publish opinions that make even our own audience
              push back.
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="border-r-4 border-lime pr-4 font-ar-body text-base sm:text-lg text-paper/80 leading-relaxed"
            >
              المصداقية مش معناها إننا نلبس بدلة ونتكلم بلغة رسمية مملة.
              المصداقية معناها إننا نفرق بوضوح بين الرأي والحقيقة، نعرض مصادرنا،
              ونحترم عقلك حتى لو اختلفنا معاك.
            </p>
          </div>
        </header>

        {/* Five Core Principles */}
        <section className="space-y-8" aria-label="Five editorial principles">
          {EDITORIAL_PRINCIPLES.map((rule) => (
            <article
              key={rule.slug}
              className={cn(
                "grid grid-cols-1 lg:grid-cols-12 border-2 bg-ink-soft overflow-hidden",
                accentBorder[rule.accent]
              )}
            >
              <div
                className={cn(
                  "lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between",
                  accentBg[rule.accent]
                )}
              >
                <span className="font-mono text-xs font-bold uppercase tracking-widest opacity-80">
                  PRINCIPLE {rule.number}
                </span>
                <div className="mt-6">
                  <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-none">
                    {rule.title}
                  </h2>
                  <p dir="rtl" lang="ar" className="mt-2 font-ar-display text-xl font-bold">
                    {rule.titleAr}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
                <p className="font-display text-xl sm:text-2xl font-bold text-paper">
                  {rule.shortLine}
                </p>
                <p className="text-sm sm:text-base text-paper/80 leading-relaxed">
                  {rule.description}
                </p>
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-ar-body text-sm sm:text-base text-paper/75 leading-relaxed"
                >
                  {rule.descriptionAr}
                </p>
                <div className="border-t border-paper/15 pt-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-lime">
                    HOW WE ENFORCE IT:
                  </span>
                  <p className="mt-1 font-mono text-xs text-paper/85">
                    {rule.ruleInPractice}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Ground Rules on Disagreement & Humility */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 border-2 border-paper/20 bg-paper text-ink p-7 sm:p-10 z2z-shadow-blue">
          <div className="space-y-3">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-chaos">
              DISAGREEMENT POLICY
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase">
              WE DON&apos;T HAVE ALL THE ANSWERS.
            </h2>
            <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
              Opinions are welcome. Disagreement is expected. Popular takes will be
              stress-tested. If you think a Z2Z essay missed a critical angle or
              misread the data, we want to hear the counter-argument — not hide it.
            </p>
          </div>

          <div className="flex flex-col justify-between space-y-4 border-t md:border-t-0 md:border-l-2 border-ink/20 pt-5 md:pt-0 md:pl-8">
            <ul className="space-y-2.5 font-mono text-xs font-bold uppercase text-ink">
              <li>[✓] FACTS REQUIRE VERIFIABLE SOURCES</li>
              <li>[✓] OPINIONS ARE CLEARLY LABELED AS PERSPECTIVES</li>
              <li>[✓] ERRORS GET PUBLIC, VISIBLE CORRECTIONS</li>
              <li>[✓] NO SPONSORED TAKE DISGUISED AS JOURNALISM</li>
            </ul>

            <Link
              href="/magazine"
              className="inline-flex items-center justify-between bg-ink px-5 py-3.5 font-mono text-xs font-bold uppercase text-lime hover:bg-chaos hover:text-ink transition-colors"
            >
              <span>SEE THESE PRINCIPLES IN THE MAGAZINE</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
