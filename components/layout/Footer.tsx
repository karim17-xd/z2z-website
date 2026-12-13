import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, SOCIAL_CHANNELS } from "@/lib/site-config";
import { Z2ZWordmark } from "@/components/ui/Z2ZWordmark";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t-2 border-paper/20 bg-ink text-paper overflow-hidden">
      {/* Top Kinetic Ticker */}
      <div className="border-b border-paper/15 bg-lime text-ink py-2.5 overflow-hidden">
        <div className="z2z-marquee-track font-mono text-xs sm:text-sm font-bold uppercase tracking-widest">
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className="mx-6 inline-flex items-center gap-6">
              <span>LESS SCROLLING. MORE LIVING.</span>
              <span>★</span>
              <span>GEN Z WITH GEN Z</span>
              <span>★</span>
              <span dir="rtl" lang="ar" className="font-ar-display">
                الإنترنت بتاعك. خد الكنترول.
              </span>
              <span>★</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Statement */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-block">
              <Z2ZWordmark size="lg" />
            </Link>
            <p className="max-w-md font-display text-2xl sm:text-3xl font-bold leading-tight text-paper">
              {SITE_CONFIG.closingStatement}
            </p>
            <p className="max-w-md text-sm sm:text-base text-paper/70 leading-relaxed">
              {SITE_CONFIG.description}
            </p>
            <p
              dir="rtl"
              lang="ar"
              className="max-w-md font-ar-body text-sm sm:text-base text-lime/90 leading-relaxed"
            >
              منصة إعلامية رقمية من جيل Z لجيل Z — نفهم التكنولوجيا والإنترنت ونعيش الحياة برّه الشاشة.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-lime">
              NAVIGATION // خريطة الموقع
            </h2>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 font-display text-lg font-medium text-paper/85 hover:text-lime transition-colors"
                  >
                    <span className="font-mono text-xs text-paper/40">{link.code}</span>
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-chaos mb-4">
                SOCIAL UNIVERSE
              </h2>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_CHANNELS.map((channel) =>
                  channel.url ? (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-paper/25 px-3 py-1.5 font-mono text-xs text-paper hover:border-lime hover:bg-lime hover:text-ink transition-colors"
                    >
                      <span>{channel.platform}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      key={channel.id}
                      href="/#social-universe"
                      className="inline-flex items-center gap-1.5 border border-paper/20 px-3 py-1.5 font-mono text-xs text-paper/75 hover:border-lime hover:text-lime transition-colors"
                      title={`Placeholder channel — configure URL in lib/site-config.ts`}
                    >
                      <span>{channel.platform}</span>
                      <span className="text-[10px] text-paper/40">TBD</span>
                    </Link>
                  )
                )}
              </div>
            </div>

            <div className="border-2 border-paper/15 bg-ink-soft p-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-paper/50">
                CONTACT / PITCH A STORY
              </p>
              <p className="mt-1.5 font-mono text-sm text-paper break-all">
                {SITE_CONFIG.contactEmailPlaceholder}
              </p>
              <p className="mt-2 text-xs text-paper/60">
                Got an uncomfortable truth, deep dive, or counter-argument? Pitch it with evidence.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-paper/15 pt-6 font-mono text-xs text-paper/50">
          <p>
            © {year} {SITE_CONFIG.fullName}. ALL PERSPECTIVES EXAMINED.
          </p>
          <p className="text-paper/40">
            THE INTERNET IS YOURS. TAKE CONTROL.
          </p>
        </div>
      </div>
    </footer>
  );
}
