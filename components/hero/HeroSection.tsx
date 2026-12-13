"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Static3DFallback } from "@/components/3d/Static3DFallback";

const HeroUniverseCanvas = dynamic(
  () =>
    import("@/components/3d/HeroUniverseCanvas").then(
      (mod) => mod.HeroUniverseCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <Static3DFallback
        variant="hero"
        label="LOADING 3D UNIVERSE..."
        className="h-[360px] sm:h-[460px] lg:h-[540px]"
      />
    ),
  }
);

export function HeroSection() {
  return (
    <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-24 border-b-2 border-paper/20 z2z-grid-bg overflow-hidden">
      {/* Accent corner stickers */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Meta Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-paper/20 py-2.5 font-mono text-[11px] uppercase tracking-widest text-paper/70">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-lime px-2 py-0.5 font-bold text-ink">
              <Sparkles className="h-3 w-3" />
              Z2Z // GEN Z WITH GEN Z
            </span>
            <span className="hidden sm:inline">INDEPENDENT DIGITAL MEDIA</span>
          </div>
          <div className="flex items-center gap-4">
            <span dir="rtl" lang="ar" className="font-ar-display text-xs text-lime">
              الإنترنت بتاعك. خد الكنترول.
            </span>
            <span className="hidden md:inline text-paper/40">BILINGUAL // EN + AR</span>
          </div>
        </div>

        {/* Main Asymmetrical Hero Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Typography & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-7">
            <div className="space-y-2">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-chaos font-bold">
                SCROLL AT YOUR OWN RISK // YOUR BRAIN MIGHT WAKE UP
              </p>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-bold uppercase leading-[0.94] tracking-tight text-paper">
                HEY, YOU.
                <br />
                <span className="inline-block bg-lime text-ink px-2.5 py-0.5 -rotate-1 mt-2 z2z-glitch">
                  STILL THINKING?
                </span>
              </h1>
            </div>

            {/* Short Brand Intro (Bilingual) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-l-4 border-electric pl-4 sm:pl-5">
              <p className="text-base sm:text-lg text-paper/85 leading-relaxed">
                Welcome to the internet&apos;s less comfortable corner. Z2Z unpacks tech,
                internet culture, and real life — so you understand the screen instead of
                living inside it.
              </p>
              <p
                dir="rtl"
                lang="ar"
                className="font-ar-body text-base sm:text-lg text-paper/80 leading-relaxed"
              >
                مش جايين نقولك تعمل إيه. جايين نسألك: إنت فكرت ليه بتعمله أصلاً؟
                تكنولوجيا، ثقافة إنترنت، وحياة حقيقية من غير كلام فاضي.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#rabbit-hole"
                className="group inline-flex items-center gap-2.5 border-2 border-ink bg-lime px-6 py-3.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-ink shadow-[5px_5px_0px_#F4F0E8] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#F4F0E8]"
              >
                <span>Explore the Internet</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>

              <Link
                href="/magazine"
                className="group inline-flex items-center gap-2.5 border-2 border-paper bg-ink px-6 py-3.5 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-paper transition-all hover:bg-paper hover:text-ink"
              >
                <span>Read Our Stories</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mini Editorial Telemetry */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-[11px] uppercase tracking-wider text-paper/50">
              <span>01 // UNFILTERED</span>
              <span>02 // EVIDENCE-BASED</span>
              <span>03 // NO BULLSHIT</span>
            </div>
          </div>

          {/* Right 3D Digital Universe Sculpture (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Brutalist offset frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -right-3 inset-0 border-2 border-lime/60"
              />
              <HeroUniverseCanvas />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
