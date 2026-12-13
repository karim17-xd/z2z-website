"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { CATEGORIES, type CategoryMeta } from "@/content/categories/categories";
import type { Article } from "@/lib/articles";
import { Static3DFallback } from "@/components/3d/Static3DFallback";
import { BidiText } from "@/components/ui/BidiText";
import { cn } from "@/lib/utils";

const RabbitHoleCanvas = dynamic(
  () =>
    import("@/components/3d/RabbitHoleCanvas").then(
      (mod) => mod.RabbitHoleCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <Static3DFallback
        variant="category"
        label="LOADING 3D ARTIFACT..."
        className="h-[260px] sm:h-[300px]"
      />
    ),
  }
);

interface RabbitHoleSectionProps {
  articles: Article[];
}

export function RabbitHoleSection({ articles }: RabbitHoleSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryMeta>(CATEGORIES[0]);

  const matchingArticles = articles.filter((a) => a.category === activeCategory.slug);
  const previewArticle = matchingArticles[0] ?? articles[0];

  const accentBadgeMap: Record<CategoryMeta["accentToken"], string> = {
    lime: "bg-lime text-ink",
    red: "bg-chaos text-ink",
    blue: "bg-electric text-paper",
    offwhite: "bg-paper text-ink",
  };

  return (
    <section
      id="rabbit-hole"
      className="relative bg-ink text-paper border-b-2 border-paper/20 py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 border border-lime/50 bg-lime/10 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-lime mb-3">
              <Layers className="h-3.5 w-3.5" />
              <span>6 CONTENT DIMENSIONS // SECTION 03</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-none">
              ENTER THE <span className="text-lime">RABBIT HOLE</span>
            </h2>
          </div>

          <p
            dir="rtl"
            lang="ar"
            className="max-w-md font-ar-body text-base text-paper/75"
          >
            ستة عوالم مختلفة جوا Z2Z. اختار الباب اللي يشد فضولك — كل قسم ليه صوته
            وطاقته وشكل تفكيره.
          </p>
        </div>

        {/* Interactive Split Playground: 6 Categories + Live 3D & Content Preview */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: 6 Category Selector Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CATEGORIES.map((cat) => {
              const isActive = cat.slug === activeCategory.slug;
              const count = articles.filter((a) => a.category === cat.slug).length;

              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  onMouseEnter={() => setActiveCategory(cat)}
                  className={cn(
                    "group text-left border-2 p-5 transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[175px]",
                    isActive
                      ? "border-lime bg-ink-soft shadow-[6px_6px_0px_#D5FF35] -translate-y-0.5"
                      : "border-paper/20 bg-ink hover:border-paper/60"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={cn(
                          "px-2 py-0.5 font-mono text-[10px] font-bold uppercase",
                          accentBadgeMap[cat.accentToken]
                        )}
                      >
                        {cat.index} {"//"} {cat.vibeTag}
                      </span>
                      <span className="font-mono text-[11px] text-paper/45">
                        {count} {count === 1 ? "PIECE" : "PIECES"}
                      </span>
                    </div>

                    <h3 className="font-display text-lg sm:text-xl font-bold uppercase leading-tight text-paper group-hover:text-lime transition-colors">
                      {cat.name}
                    </h3>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="mt-1.5 font-ar-display text-sm text-paper/65"
                    >
                      {cat.nameAr}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase text-paper/50">
                    <span>{isActive ? "ACTIVE PORTAL" : "SELECT TO PREVIEW"}</span>
                    <ArrowUpRight
                      className={cn(
                        "h-4 w-4 transition-transform",
                        isActive ? "text-lime translate-x-0.5 -translate-y-0.5" : ""
                      )}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Reactive 3D Artifact + Category Preview Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 border-2 border-paper/25 bg-ink-soft p-5 sm:p-6 space-y-5">
            <RabbitHoleCanvas category={activeCategory} />

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "px-2.5 py-1 font-mono text-[11px] font-bold uppercase",
                    accentBadgeMap[activeCategory.accentToken]
                  )}
                >
                  {activeCategory.shortName}
                </span>
                <Link
                  href={`/magazine?category=${activeCategory.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase text-lime hover:underline"
                >
                  <span>BROWSE ALL</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <p className="text-sm text-paper/80 leading-relaxed">
                {activeCategory.description}
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="font-ar-body text-sm text-paper/65 leading-relaxed"
              >
                {activeCategory.descriptionAr}
              </p>
            </div>

            {previewArticle && (
              <div className="border-t border-paper/15 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-paper/45 mb-2">
                  FEATURED IN THIS RABBIT HOLE
                </p>
                <Link
                  href={`/magazine/${previewArticle.slug}`}
                  className="group block border border-paper/20 bg-ink p-4 hover:border-lime transition-colors"
                >
                  <BidiText
                    as="h4"
                    lang={previewArticle.lang}
                    display
                    className="text-base sm:text-lg font-bold text-paper group-hover:text-lime transition-colors"
                  >
                    {previewArticle.title}
                  </BidiText>
                  <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-paper/55">
                    <span>{previewArticle.readingTime}</span>
                    <span className="text-lime">OPEN →</span>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
