import { ArrowUpRight, Globe } from "lucide-react";
import { SOCIAL_CHANNELS } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function SocialUniverseSection() {
  const accentClasses = {
    lime: "border-lime/50 hover:border-lime hover:shadow-[6px_6px_0px_#D5FF35]",
    red: "border-chaos/50 hover:border-chaos hover:shadow-[6px_6px_0px_#FF5B45]",
    blue: "border-electric/50 hover:border-electric hover:shadow-[6px_6px_0px_#526BFF]",
    offwhite: "border-paper/40 hover:border-paper hover:shadow-[6px_6px_0px_#F4F0E8]",
  };

  const badgeClasses = {
    lime: "bg-lime text-ink",
    red: "bg-chaos text-ink",
    blue: "bg-electric text-paper",
    offwhite: "bg-paper text-ink",
  };

  return (
    <section
      id="social-universe"
      className="relative bg-ink text-paper py-16 sm:py-24 z2z-grid-bg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 border border-electric bg-electric/15 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-paper mb-3">
              <Globe className="h-3.5 w-3.5 text-lime" />
              <span>MULTI-PLATFORM MEDIA // SECTION 06</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-none">
              THE SOCIAL <span className="text-lime">UNIVERSE</span>
            </h2>
          </div>

          <div className="max-w-md space-y-1.5">
            <p className="text-sm sm:text-base text-paper/80">
              Z2Z lives where Gen Z actually hangs out — built for video essays,
              sharp carousels, and honest comment-section debates.
            </p>
            <p className="font-mono text-[11px] text-paper/50">
              CHANNEL LINKS ARE CONFIGURABLE IN LIB/SITE-CONFIG.TS
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SOCIAL_CHANNELS.map((channel) => {
            const inner = (
              <div
                className={cn(
                  "flex h-full flex-col justify-between border-2 bg-ink-soft p-5 transition-all duration-150 hover:-translate-y-1",
                  accentClasses[channel.accent]
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={cn(
                        "px-2 py-0.5 font-mono text-[10px] font-bold uppercase",
                        badgeClasses[channel.accent]
                      )}
                    >
                      {channel.platform}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-paper/50" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-paper">
                    {channel.label}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-paper/75 leading-relaxed">
                    {channel.tagline}
                  </p>
                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-2 font-ar-body text-xs text-paper/60 leading-relaxed"
                  >
                    {channel.taglineAr}
                  </p>
                </div>

                <div className="mt-5 border-t border-paper/15 pt-3 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-paper/45">
                    {channel.format}
                  </p>
                  <p className="font-mono text-[10px] text-lime/80 truncate">
                    {channel.url ? channel.url : channel.placeholderHandle}
                  </p>
                </div>
              </div>
            );

            return channel.url ? (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full"
              >
                {inner}
              </a>
            ) : (
              <div
                key={channel.id}
                className="h-full"
                aria-label={`${channel.platform} channel placeholder`}
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
