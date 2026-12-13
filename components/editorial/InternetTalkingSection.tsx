import Link from "next/link";
import { ArrowUpRight, Radio } from "lucide-react";
import type { Article } from "@/lib/articles";
import { getCategoryBySlug } from "@/content/categories/categories";
import { BidiText } from "@/components/ui/BidiText";
import { EditorialArtwork } from "@/components/ui/EditorialArtwork";

interface InternetTalkingSectionProps {
  articles: Article[];
}

export function InternetTalkingSection({ articles }: InternetTalkingSectionProps) {
  const lead = articles[0];
  const secondary = articles.slice(1, 4);

  if (!lead) return null;

  return (
    <section
      id="internet-talking"
      className="relative bg-paper text-ink border-b-2 border-ink py-16 sm:py-24 z2z-grid-paper"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-ink pb-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-chaos px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-ink mb-3">
              <Radio className="h-3.5 w-3.5" />
              <span>LIVE PULSE // SECTION 02</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-none">
              THE INTERNET IS TALKING
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm sm:text-base text-ink/80 font-medium">
              Current conversations, algorithmic weirdness, and cultural shifts worth
              unpacking past the 15-second hot take.
            </p>
            <p dir="rtl" lang="ar" className="mt-1.5 font-ar-body text-sm text-ink/70">
              المواضيع اللي شاغلة الإنترنت دلوقتي — بس بنظرة أعمق ومن غير ضوضاء.
            </p>
          </div>
        </div>

        {/* Asymmetrical Editorial Dossier Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Featured Dossier Card */}
          <article className="lg:col-span-7 group flex flex-col border-2 border-ink bg-ink text-paper z2z-shadow-red transition-transform duration-200 hover:-translate-y-1">
            <Link href={`/magazine/${lead.slug}`} className="block">
              <EditorialArtwork variant={lead.artworkVariant} className="border-0 border-b-2 border-paper/20" />
            </Link>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-ink">
                    {getCategoryBySlug(lead.category)?.shortName ?? lead.category}
                  </span>
                  <span className="font-mono text-xs text-paper/60">
                    {lead.readingTime}
                  </span>
                </div>

                <Link href={`/magazine/${lead.slug}`} className="block group-hover:text-lime transition-colors">
                  <BidiText
                    as="h3"
                    lang={lead.lang}
                    display
                    className="text-2xl sm:text-4xl font-bold leading-tight"
                  >
                    {lead.title}
                  </BidiText>
                </Link>

                <BidiText
                  as="p"
                  lang={lead.lang}
                  className="mt-4 text-sm sm:text-base text-paper/75 leading-relaxed"
                >
                  {lead.excerpt}
                </BidiText>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-paper/15 pt-4">
                <span className="font-mono text-xs uppercase text-paper/60">
                  BY {lead.author.name}
                </span>
                <Link
                  href={`/magazine/${lead.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-lime hover:underline"
                >
                  <span>OPEN DOSSIER</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* Right Stacked Editorial Briefs */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {secondary.map((item, idx) => {
              const cat = getCategoryBySlug(item.category);
              return (
                <article
                  key={item.slug}
                  className="group flex flex-col justify-between border-2 border-ink bg-paper p-5 sm:p-6 transition-all hover:bg-lime hover:z2z-shadow-ink"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider border border-ink px-2 py-0.5">
                        0{idx + 2} {"//"} {cat?.shortName ?? item.category}
                      </span>
                      <span className="font-mono text-[11px] text-ink/60">
                        {item.readingTime}
                      </span>
                    </div>

                    <Link href={`/magazine/${item.slug}`} className="block">
                      <BidiText
                        as="h3"
                        lang={item.lang}
                        display
                        className="text-xl sm:text-2xl font-bold leading-snug text-ink"
                      >
                        {item.title}
                      </BidiText>
                    </Link>

                    <BidiText
                      as="p"
                      lang={item.lang}
                      className="mt-2.5 text-sm text-ink/75 line-clamp-2"
                    >
                      {item.excerpt}
                    </BidiText>
                  </div>

                  <div className="mt-4 flex items-center justify-end">
                    <Link
                      href={`/magazine/${item.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase text-ink group-hover:translate-x-1 transition-transform"
                    >
                      <span>READ EXPLORATION</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
