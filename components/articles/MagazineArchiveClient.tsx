"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Clock, Search, X } from "lucide-react";
import type { Article } from "@/lib/articles";
import { CATEGORIES, getCategoryBySlug } from "@/content/categories/categories";
import { cn, formatEditorialDate } from "@/lib/utils";
import { BidiText } from "@/components/ui/BidiText";
import { EditorialArtwork } from "@/components/ui/EditorialArtwork";

interface MagazineArchiveClientProps {
  articles: Article[];
}

const PAGE_SIZE = 4;

export function MagazineArchiveClient({
  articles,
}: MagazineArchiveClientProps) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const catMatch =
        selectedCategory === "all" || article.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.subtitle.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, selectedCategory, query]);

  const featured = selectedCategory === "all" && !query ? filtered[0] : null;
  const gridPool = featured ? filtered.slice(1) : filtered;
  const visibleArticles = gridPool.slice(0, visibleCount);
  const hasMore = visibleCount < gridPool.length;

  return (
    <div className="space-y-12">
      {/* Filter & Search Bar */}
      <div className="border-2 border-paper/20 bg-ink-soft p-4 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-paper/50"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search essays, Arabic or English topics, tags..."
              aria-label="Search articles"
              className="w-full border-2 border-paper/25 bg-ink py-2.5 pl-10 pr-10 font-mono text-xs sm:text-sm text-paper placeholder:text-paper/40 focus:border-lime focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-paper/60 hover:text-lime cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="font-mono text-xs uppercase tracking-widest text-paper/60">
            SHOWING <span className="text-lime font-bold">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "PIECE" : "PIECES"}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter by category"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => {
              setSelectedCategory("all");
              setVisibleCount(PAGE_SIZE);
            }}
            className={cn(
              "border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer",
              selectedCategory === "all"
                ? "border-lime bg-lime text-ink"
                : "border-paper/25 bg-ink text-paper/80 hover:border-lime hover:text-lime"
            )}
          >
            ALL ({articles.length})
          </button>

          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={cn(
                  "border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer",
                  active
                    ? "border-lime bg-lime text-ink"
                    : "border-paper/25 bg-ink text-paper/80 hover:border-lime hover:text-lime"
                )}
              >
                {cat.index} {"//"} {cat.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Issue Cover (when viewing All without search) */}
      {featured && (
        <article className="grid grid-cols-1 lg:grid-cols-12 border-2 border-lime bg-ink-soft z2z-shadow-lime group">
          <Link
            href={`/magazine/${featured.slug}`}
            className="lg:col-span-7 block border-b-2 lg:border-b-0 lg:border-r-2 border-lime/40"
          >
            <EditorialArtwork
              variant={featured.artworkVariant}
              className="h-full border-0"
            />
          </Link>
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-ink">
                  ISSUE LEAD
                </span>
                <span className="border border-paper/30 px-2 py-0.5 font-mono text-[11px] uppercase text-paper/75">
                  {getCategoryBySlug(featured.category)?.shortName}
                </span>
              </div>

              <Link href={`/magazine/${featured.slug}`} className="block">
                <BidiText
                  as="h2"
                  lang={featured.lang}
                  display
                  className="text-3xl sm:text-4xl font-bold leading-tight text-paper group-hover:text-lime transition-colors"
                >
                  {featured.title}
                </BidiText>
              </Link>

              <BidiText
                as="p"
                lang={featured.lang}
                className="mt-4 text-sm sm:text-base text-paper/75 leading-relaxed"
              >
                {featured.excerpt}
              </BidiText>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-paper/15 pt-4 font-mono text-xs text-paper/60">
              <span>{featured.author.name}</span>
              <Link
                href={`/magazine/${featured.slug}`}
                className="inline-flex items-center gap-1 font-bold text-lime hover:underline"
              >
                <span>READ NOW</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Editorial Grid */}
      {visibleArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleArticles.map((article, idx) => {
            const cat = getCategoryBySlug(article.category);
            return (
              <article
                key={article.slug}
                className={cn(
                  "group flex flex-col justify-between border-2 border-paper/20 bg-ink transition-all hover:border-lime hover:-translate-y-1",
                  idx % 3 === 0 ? "md:col-span-2 md:grid md:grid-cols-12" : ""
                )}
              >
                <Link
                  href={`/magazine/${article.slug}`}
                  className={cn(
                    "block",
                    idx % 3 === 0
                      ? "md:col-span-6 border-b-2 md:border-b-0 md:border-r-2 border-paper/20"
                      : "border-b-2 border-paper/20"
                  )}
                >
                  <EditorialArtwork
                    variant={article.artworkVariant}
                    compact
                    className="h-full border-0"
                  />
                </Link>

                <div
                  className={cn(
                    "flex flex-col justify-between p-6",
                    idx % 3 === 0 ? "md:col-span-6" : ""
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="bg-ink-soft border border-paper/25 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-lime">
                        {cat?.shortName ?? article.category}
                      </span>
                      <span className="font-mono text-[11px] text-paper/50">
                        {formatEditorialDate(article.publishedAt, article.lang)}
                      </span>
                    </div>

                    <Link href={`/magazine/${article.slug}`} className="block">
                      <BidiText
                        as="h3"
                        lang={article.lang}
                        display
                        className="text-2xl sm:text-3xl font-bold leading-snug text-paper group-hover:text-lime transition-colors"
                      >
                        {article.title}
                      </BidiText>
                    </Link>

                    <BidiText
                      as="p"
                      lang={article.lang}
                      className="mt-3 text-sm text-paper/75 leading-relaxed"
                    >
                      {article.excerpt}
                    </BidiText>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-paper/15 pt-4 font-mono text-xs text-paper/60">
                    <span>{article.author.name}</span>
                    <span className="inline-flex items-center gap-1.5 text-paper group-hover:text-lime">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readingTime}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="border-2 border-dashed border-paper/30 p-12 text-center space-y-4">
          <p className="font-display text-2xl font-bold text-paper">
            NO MATCHING ESSAYS FOUND.
          </p>
          <p className="text-sm text-paper/65">
            Try clearing your search query or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setQuery("");
            }}
            className="border-2 border-lime bg-lime px-4 py-2 font-mono text-xs font-bold uppercase text-ink cursor-pointer"
          >
            RESET FILTERS
          </button>
        </div>
      )}

      {/* Load More Pagination */}
      {hasMore && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="border-2 border-paper bg-ink px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-paper transition-all hover:border-lime hover:bg-lime hover:text-ink cursor-pointer"
          >
            LOAD MORE STORIES ({gridPool.length - visibleCount} REMAINING)
          </button>
        </div>
      )}
    </div>
  );
}
