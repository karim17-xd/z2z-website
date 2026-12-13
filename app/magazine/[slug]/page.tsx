import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowUpRight, BookMarked, Clock, User } from "lucide-react";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";
import { getCategoryBySlug } from "@/content/categories/categories";
import { cn, formatEditorialDate } from "@/lib/utils";
import { BidiText } from "@/components/ui/BidiText";
import { EditorialArtwork } from "@/components/ui/EditorialArtwork";
import { mdxComponents } from "@/components/articles/MdxComponents";
import { ShareBar } from "@/components/articles/ShareBar";
import { SITE_CONFIG } from "@/lib/site-config";

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    alternates: {
      canonical: `/magazine/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `${SITE_CONFIG.url}/magazine/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      tags: article.tags,
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const category = getCategoryBySlug(article.category);
  const related = getRelatedArticles(article.slug, article.category, 3);
  const isRtl = article.lang === "ar";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        datePublished: article.publishedAt,
        inLanguage: article.lang === "ar" ? "ar" : "en",
        mainEntityOfPage: `${SITE_CONFIG.url}/magazine/${article.slug}`,
        keywords: article.tags.join(", "),
        author: {
          "@type": "Organization",
          name: article.author.name,
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.fullName,
          url: SITE_CONFIG.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Z2Z", item: SITE_CONFIG.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Magazine",
            item: `${SITE_CONFIG.url}/magazine`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `${SITE_CONFIG.url}/magazine/${article.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article className="pt-24 pb-20 sm:pt-28 sm:pb-28 bg-ink text-paper min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Back Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-paper/15 pb-4">
          <Link
            href="/magazine"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-paper/75 hover:text-lime transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>BACK TO MAGAZINE</span>
          </Link>

          <div className="flex items-center gap-2">
            {article.isSample && (
              <span className="border border-paper/25 px-2 py-0.5 font-mono text-[10px] uppercase text-paper/55">
                SAMPLE EDITORIAL PIECE
              </span>
            )}
            <Link
              href={`/magazine?category=${article.category}`}
              className="bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-ink"
            >
              {category?.shortName ?? article.category}
            </Link>
          </div>
        </div>

        {/* Article Header */}
        <header
          dir={isRtl ? "rtl" : "ltr"}
          lang={isRtl ? "ar" : "en"}
          className="space-y-6"
        >
          <h1
            className={cn(
              "text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-paper",
              isRtl ? "font-ar-display" : "font-display tracking-tight"
            )}
          >
            {article.title}
          </h1>

          <p
            className={cn(
              "text-lg sm:text-xl text-paper/80 leading-relaxed",
              isRtl ? "font-ar-body" : "font-sans"
            )}
          >
            {article.subtitle}
          </p>

          {/* Metadata Strip */}
          <div
            dir="ltr"
            className="flex flex-wrap items-center justify-between gap-4 border-y-2 border-paper/20 py-4 font-mono text-xs text-paper/70"
          >
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-2 text-paper">
                <User className="h-3.5 w-3.5 text-lime" />
                <span>{article.author.name}</span>
              </span>
              <span className="text-paper/45">{article.author.role}</span>
            </div>

            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-lime" />
                {article.readingTime}
              </span>
              <span>{formatEditorialDate(article.publishedAt, article.lang)}</span>
            </div>
          </div>
        </header>

        {/* Hero Artwork */}
        <figure className="my-10">
          <EditorialArtwork
            variant={article.artworkVariant}
            className="border-2 border-paper/25 shadow-[8px_8px_0px_#D5FF35]"
          />
          <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-wider text-paper/50">
            FIG. 01 // Z2Z EDITORIAL ARTWORK — {article.tags.join(" · ")}
          </figcaption>
        </figure>

        {/* Main Editorial Body */}
        <div
          dir={isRtl ? "rtl" : "ltr"}
          lang={isRtl ? "ar" : "en"}
          className={cn(
            "mx-auto max-w-[68ch]",
            isRtl ? "font-ar-body" : "font-sans"
          )}
        >
          <MDXRemote source={article.content} components={mdxComponents} />
        </div>

        {/* Tags & Share Controls */}
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-y-2 border-paper/20 py-6">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                dir="auto"
                className="border border-paper/25 bg-ink-soft px-2.5 py-1 font-mono text-[11px] uppercase text-paper/75"
              >
                <bdi>#{tag}</bdi>
              </span>
            ))}
          </div>
          <ShareBar title={article.title} />
        </div>

        {/* Sources & References Ledger (Evidence-Based Principle) */}
        {article.sources && article.sources.length > 0 && (
          <section
            aria-labelledby="sources-heading"
            className="mt-12 border-2 border-electric bg-ink-soft p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <BookMarked className="h-5 w-5 text-lime" />
              <h2
                id="sources-heading"
                className="font-mono text-sm font-bold uppercase tracking-widest text-lime"
              >
                SOURCES &amp; REFERENCES // EVIDENCE LEDGER
              </h2>
            </div>

            <ol className="space-y-4">
              {article.sources.map((src, i) => (
                <li
                  key={src.label}
                  className="border-l-2 border-paper/25 pl-4 space-y-1"
                >
                  <p className="font-display text-base font-bold text-paper">
                    <span className="font-mono text-xs text-lime mr-2">
                      [0{i + 1}]
                    </span>
                    {src.label}
                  </p>
                  <p className="font-mono text-xs text-paper/60">
                    {src.publication} · {src.year}
                  </p>
                  {src.note && (
                    <BidiText
                      as="p"
                      className="text-xs sm:text-sm text-paper/75"
                    >
                      {src.note}
                    </BidiText>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>

      {/* Related Stories */}
      {related.length > 0 && (
        <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8 border-t-2 border-paper/20 pt-14">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-lime mb-1">
                KEEP GOING DOWN THE RABBIT HOLE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase">
                RELATED STORIES
              </h2>
            </div>
            <Link
              href="/magazine"
              className="font-mono text-xs font-bold uppercase text-paper/75 hover:text-lime"
            >
              ALL ARTICLES →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/magazine/${item.slug}`}
                className="group flex flex-col justify-between border-2 border-paper/20 bg-ink-soft p-5 hover:border-lime transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase text-lime">
                    {getCategoryBySlug(item.category)?.shortName}
                  </span>
                  <BidiText
                    as="h3"
                    lang={item.lang}
                    display
                    className="mt-2 text-xl font-bold text-paper group-hover:text-lime transition-colors"
                  >
                    {item.title}
                  </BidiText>
                </div>
                <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-paper/55">
                  <span>{item.readingTime}</span>
                  <ArrowUpRight className="h-4 w-4 text-lime" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
