import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllArticles } from "@/lib/articles";
import { MagazineArchiveClient } from "@/components/articles/MagazineArchiveClient";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Magazine | المجلة",
  description:
    "Explore Z2Z's bilingual editorial archive: internet deep dives, hot takes, real-life Gen Z essays, AI & tech decoded. أرشيف مقالات Z2Z عن الإنترنت والتكنولوجيا وثقافة جيل Z.",
  alternates: {
    canonical: "/magazine",
  },
};

export default function MagazinePage() {
  const articles = getAllArticles();

  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-28 bg-ink text-paper z2z-grid-bg min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Magazine Masthead */}
        <header className="mb-12 border-b-2 border-paper/20 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 font-mono text-xs uppercase tracking-widest text-paper/60">
            <span className="bg-lime px-2.5 py-1 font-bold text-ink">
              Z2Z MAGAZINE // ARCHIVE
            </span>
            <span>ISSUE 01 // BILINGUAL EDITION (EN + AR)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <h1 className="lg:col-span-8 font-display text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.95]">
              READ SOMETHING THAT{" "}
              <span className="text-lime">TALKS BACK.</span>
            </h1>
            <div className="lg:col-span-4 space-y-2">
              <p className="text-sm sm:text-base text-paper/75">
                Essays, investigations, and uncomfortable truths about the internet,
                technology, and actually living your life.
              </p>
              <p dir="rtl" lang="ar" className="font-ar-body text-sm text-paper/65">
                مقالات وتحقيقات وآراء صريحة عن الإنترنت والتكنولوجيا وحياتنا اليومية.
              </p>
            </div>
          </div>
        </header>

        <Suspense
          fallback={
            <div className="border-2 border-paper/20 bg-ink-soft p-8 font-mono text-xs uppercase text-paper/60">
              LOADING ARCHIVE...
            </div>
          }
        >
          <MagazineArchiveClient articles={articles} />
        </Suspense>

        <p className="mt-12 border-l-2 border-paper/30 pl-3 font-mono text-[11px] text-paper/50">
          EDITORIAL NOTE // {SITE_CONFIG.sampleDisclaimer}
        </p>
      </div>
    </div>
  );
}
