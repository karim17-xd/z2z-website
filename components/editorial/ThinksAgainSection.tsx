"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Flame } from "lucide-react";
import { EDITORIAL_PRINCIPLES } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function ThinksAgainSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = EDITORIAL_PRINCIPLES[selectedIndex];

  return (
    <section
      id="thinks-again"
      className="relative bg-lime text-ink border-b-2 border-ink py-16 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b-2 border-ink pb-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-ink px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-lime mb-3">
              <Flame className="h-3.5 w-3.5" />
              <span>EDITORIAL PHILOSOPHY // SECTION 05</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95]">
              Z2Z THINKS AGAIN.
            </h2>
          </div>

          <div className="max-w-md space-y-2">
            <p className="font-display text-lg sm:text-xl font-bold leading-snug">
              Not because you&apos;re wrong. Because you can think better.
            </p>
            <Link
              href="/principles"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase underline underline-offset-4 hover:text-chaos transition-colors"
            >
              <span>READ FULL EDITORIAL MANIFESTO</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Interactive 5 Principles Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Bold Kinetic List */}
          <div className="lg:col-span-7 flex flex-col divide-y-2 divide-ink border-y-2 border-ink">
            {EDITORIAL_PRINCIPLES.map((principle, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={principle.slug}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={cn(
                    "group flex items-baseline justify-between gap-4 px-4 py-5 sm:py-6 text-left transition-colors cursor-pointer",
                    isSelected
                      ? "bg-ink text-lime"
                      : "bg-transparent text-ink hover:bg-ink/10"
                  )}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={cn(
                        "font-mono text-xs sm:text-sm font-bold",
                        isSelected ? "text-chaos" : "text-ink/60"
                      )}
                    >
                      {principle.number}
                    </span>
                    <span className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
                      {principle.title}
                    </span>
                  </div>
                  <span
                    dir="rtl"
                    lang="ar"
                    className={cn(
                      "font-ar-display text-sm sm:text-lg font-bold",
                      isSelected ? "text-paper" : "text-ink/70"
                    )}
                  >
                    {principle.titleAr}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Principle Dossier Card */}
          <div className="lg:col-span-5 border-2 border-ink bg-ink text-paper p-6 sm:p-8 z2z-shadow-red space-y-6">
            <div className="flex items-center justify-between border-b border-paper/15 pb-4">
              <span className="bg-chaos px-2.5 py-1 font-mono text-xs font-bold uppercase text-ink">
                RULE #{active.number}
              </span>
              <span
                dir="rtl"
                lang="ar"
                className="font-ar-display text-base font-bold text-lime"
              >
                {active.titleAr}
              </span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-lime">
                {active.title}
              </h3>
              <p className="mt-3 font-display text-lg font-medium text-paper">
                {active.shortLine}
              </p>
            </div>

            <p className="text-sm sm:text-base text-paper/80 leading-relaxed">
              {active.description}
            </p>

            <p
              dir="rtl"
              lang="ar"
              className="border-r-4 border-lime pr-4 font-ar-body text-sm sm:text-base text-paper/85 leading-relaxed"
            >
              {active.descriptionAr}
            </p>

            <div className="border-t border-paper/15 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-paper/50 mb-1">
                IN PRACTICE
              </p>
              <p className="font-mono text-xs text-lime leading-relaxed">
                {active.ruleInPractice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
