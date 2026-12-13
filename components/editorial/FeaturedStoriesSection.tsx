import Link from "next/link";
import { ArrowUpRight, Clock, BookOpen } from "lucide-react";
import type { Article } from "@/lib/articles";
import { getCategoryBySlug } from "@/content/categories/categories";
import { formatEditorialDate } from "@/lib/utils";
import { BidiText } from "@/components/ui/BidiText";
import { EditorialArtwork } from "@/components/ui/EditorialArtwork";
import { SITE_CONFIG } from "@/lib/site-config";

interface FeaturedStoriesSectionProps {
  articles: Article[];
}

export function FeaturedStoriesSection({ articles }: FeaturedStoriesSectionProps) {
  const coverStory = articles[0];
  const secondaryStories = articles.slice(1, 4);

  if (!coverStory) return null;

  return (
    <section className="relative bg-ink text-paper border-b-2 border-paper/20 py-16 sm:py-24 z2z-noise">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Magazine Spread Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b-2 border-paper/20 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-electric px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-paper mb-3">
              <BookOpen className="h-3.5 w-3.5" />
              <span>EDITORIAL SPREAD // SECTION 04</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-none">
              FEATURED STORIES
            </h2>
          </div>

          <Link
            href="/magazine"
            className="inline-flex items-center gap-2 border-2 border-lime px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-lime hover:bg-lime hover:text-ink transition-colors self-start sm:self-auto"
          >
            <span>FULL MAGAZINE ARCHIVE</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Cover Story (Full Width Editorial Spread) */}
        <article className="mb-10 grid grid-cols-1 lg:grid-cols-12 border-2 border-paper/25 bg-ink-soft overflow-hidden group">
          <Link
            href={`/magazine/${coverStory.slug}`}
            className="lg:col-span-7 block overflow-hidden border-b-2 lg:border-b-0 lg:border-r-2 border-paper/25"
          >
            <EditorialArtwork
              variant={coverStory.artworkVariant}
              className="h-full border-0 transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-ink">
                  COVER STORY
                </span>
                <span className="border border-paper/30 px-2.5 py-1 font-mono text-[11px] uppercase text-paper/80">
                  {getCategoryBySlug(coverStory.category)?.shortName ?? coverStory.category}
                </span>
              </div>

              <Link href={`/magazine/${coverStory.slug}`} className="block">
                <BidiText
                  as="h3"
                  lang={coverStory.lang}
                  display
                  className="text-3xl sm:text-4xl font-bold leading-[1.08] text-paper group-hover:text-lime transition-colors"
                >
                  {coverStory.title}
                </BidiText>
              </Link>

              <BidiText
                as="p"
                lang={coverStory.lang}
                className="mt-4 text-base text-paper/75 leading-relaxed"
              >
                {coverStory.subtitle}
              </BidiText>
            </div>

            <div className="mt-8 space-y-4 border-t border-paper/15 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-paper/60">
                <span>{coverStory.author.name}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {coverStory.readingTime}
                </span>
                <span>{formatEditorialDate(coverStory.publishedAt, coverStory.lang)}</span>
              </div>

              <Link
                href={`/magazine/${coverStory.slug}`}
                className="inline-flex w-full items-center justify-between bg-paper px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink hover:bg-lime transition-colors"
              >
                <span>READ COVER ESSAY</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>

        {/* Secondary Stories (3-column asymmetric editorial row) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {secondaryStories.map((story) => {
            const cat = getCategoryBySlug(story.category);
            return (
              <article
                key={story.slug}
                className="group flex flex-col justify-between border-2 border-paper/20 bg-ink transition-all hover:border-lime hover:-translate-y-1"
              >
                <div>
                  <Link href={`/magazine/${story.slug}`} className="block">
                    <EditorialArtwork
                      variant={story.artworkVariant}
                      compact
                      className="border-0 border-b-2 border-paper/20"
                    />
                  </Link>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-lime">
                        {cat?.shortName ?? story.category}
                      </span>
                      <span className="font-mono text-[10px] text-paper/50">
                        {formatEditorialDate(story.publishedAt, story.lang)}
                      </span>
                    </div>

                    <Link href={`/magazine/${story.slug}`} className="block">
                      <BidiText
                        as="h3"
                        lang={story.lang}
                        display
                        className="text-xl sm:text-2xl font-bold leading-snug text-paper group-hover:text-lime transition-colors"
                      >
                        {story.title}
                      </BidiText>
                    </Link>

                    <BidiText
                      as="p"
                      lang={story.lang}
                      className="mt-3 text-sm text-paper/70 line-clamp-3"
                    >
                      {story.excerpt}
                    </BidiText>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-paper/15 px-5 py-3.5 font-mono text-[11px] text-paper/60">
                  <span>{story.author.name}</span>
                  <Link
                    href={`/magazine/${story.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-paper group-hover:text-lime"
                  >
                    <span>{story.readingTime}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* Transparent Editorial Preview Notice */}
        <p className="mt-8 border-l-2 border-paper/30 pl-3 font-mono text-[11px] text-paper/50">
          NOTE // {SITE_CONFIG.sampleDisclaimer}
        </p>
      </div>
    </section>
  );
}
