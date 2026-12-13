"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, SOCIAL_CHANNELS } from "@/lib/site-config";
import { Z2ZWordmark } from "@/components/ui/Z2ZWordmark";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b",
          scrolled || menuOpen
            ? "bg-ink/95 backdrop-blur-md border-paper/20"
            : "bg-ink/75 backdrop-blur-sm border-paper/10"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Wordmark + Live Issue Tag */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 focus-visible:outline-lime"
              aria-label="Z2Z Homepage"
            >
              <Z2ZWordmark size="sm" className="group-hover:-rotate-3 group-hover:scale-105" />
              <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-widest text-paper/70">
                GEN Z WITH GEN Z
              </span>
            </Link>
          </div>

          {/* Center: Minimal Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                !item.href.startsWith("/#") && pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "group relative px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
                    isActive
                      ? "bg-lime text-ink font-bold"
                      : "text-paper/85 hover:text-lime"
                  )}
                >
                  <span className="mr-1.5 text-[10px] opacity-50">{item.code}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Menu Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/magazine"
              className="hidden lg:inline-flex items-center gap-1.5 border border-lime/60 bg-lime/10 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-lime transition-all hover:bg-lime hover:text-ink"
            >
              <span>ISSUE // 01</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="z2z-fullscreen-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={cn(
                "inline-flex items-center gap-2 border-2 px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer",
                menuOpen
                  ? "border-chaos bg-chaos text-ink"
                  : "border-paper/30 bg-ink text-paper hover:border-lime hover:text-lime"
              )}
            >
              <span>{menuOpen ? "CLOSE" : "MENU"}</span>
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Experimental Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="z2z-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink pt-18 pb-6 z2z-grid-bg"
          >
            <div className="mx-auto flex min-h-full max-w-7xl flex-col justify-between px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 pt-4">
                {/* Main Kinetic Navigation Links */}
                <div className="lg:col-span-8 flex flex-col divide-y divide-paper/15 border-y border-paper/15">
                  {NAV_LINKS.map((item, idx) => (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.2 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-baseline justify-between gap-4 py-4 sm:py-5 transition-colors hover:bg-lime hover:px-4"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-mono text-xs sm:text-sm text-lime group-hover:text-ink">
                            /{item.code}
                          </span>
                          <span className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-paper group-hover:text-ink">
                            {item.label}
                          </span>
                        </div>
                        <span
                          dir="rtl"
                          lang="ar"
                          className="font-ar-display text-lg sm:text-2xl font-bold text-paper/60 group-hover:text-ink"
                        >
                          {item.labelAr}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Right Manifesto & Quick Telemetry Panel */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-6 border-2 border-paper/20 bg-ink-soft p-6">
                  <div>
                    <div className="inline-block bg-lime px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-ink">
                      STATUS // BRAIN AWAKE
                    </div>
                    <p className="mt-5 font-display text-2xl font-bold leading-tight text-paper">
                      {SITE_CONFIG.tagline}
                    </p>
                    <p
                      dir="rtl"
                      lang="ar"
                      className="mt-3 font-ar-body text-base text-paper/80 leading-relaxed"
                    >
                      مش جايين نقولك تعمل إيه. جايين نسألك: إنت فكرت ليه بتعمله أصلاً؟
                    </p>
                  </div>

                  <div className="border-t border-paper/15 pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-paper/50 mb-3">
                      SOCIAL CHANNELS (CONFIGURABLE)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SOCIAL_CHANNELS.map((ch) => (
                        <Link
                          key={ch.id}
                          href="/#social-universe"
                          onClick={() => setMenuOpen(false)}
                          className="border border-paper/25 px-2.5 py-1 font-mono text-xs text-paper/80 hover:border-lime hover:text-lime transition-colors"
                        >
                          {ch.platform}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-5 font-mono text-xs text-paper/50">
                <span>{SITE_CONFIG.closingStatement}</span>
                <span>ESC TO CLOSE // GEN Z WITH GEN Z</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
