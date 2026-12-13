import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PullQuoteProps {
  children: ReactNode;
  dir?: "ltr" | "rtl";
}

export function PullQuote({ children, dir = "ltr" }: PullQuoteProps) {
  const isRtl = dir === "rtl";
  return (
    <blockquote
      dir={dir}
      lang={isRtl ? "ar" : "en"}
      className={cn(
        "my-10 border-2 border-ink bg-lime p-6 sm:p-8 text-ink shadow-[6px_6px_0px_#F4F0E8] [&_p]:text-ink [&_p]:my-0 [&_p]:text-xl sm:[&_p]:text-2xl lg:[&_p]:text-3xl [&_p]:font-bold [&_p]:leading-snug",
        isRtl ? "font-ar-display text-right" : "font-display text-left"
      )}
    >
      <div className="text-xl sm:text-2xl lg:text-3xl font-bold leading-snug">
        {children}
      </div>
    </blockquote>
  );
}

interface BidiCalloutProps {
  children: ReactNode;
  dir?: "ltr" | "rtl";
  label?: string;
}

export function BidiCallout({
  children,
  dir = "ltr",
  label = "Z2Z NOTE",
}: BidiCalloutProps) {
  const isRtl = dir === "rtl";
  return (
    <aside
      dir={dir}
      lang={isRtl ? "ar" : "en"}
      className={cn(
        "my-9 border-2 border-electric bg-ink-soft p-5 sm:p-6 text-paper",
        isRtl ? "border-r-8 text-right font-ar-body" : "border-l-8 text-left font-sans"
      )}
    >
      <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-widest text-lime">
        {label}
      </p>
      <div className="text-base sm:text-lg leading-relaxed text-paper/90">
        {children}
      </div>
    </aside>
  );
}

export const mdxComponents = {
  PullQuote,
  BidiCallout,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      {...props}
      className="mt-12 mb-4 font-display text-2xl sm:text-3xl font-bold tracking-tight text-lime"
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      {...props}
      className="mt-8 mb-3 font-display text-xl sm:text-2xl font-bold text-paper"
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      {...props}
      className="my-5 text-base sm:text-lg leading-[1.85] text-paper/85"
    />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul
      {...props}
      className="my-5 list-disc space-y-2.5 ps-6 text-base sm:text-lg text-paper/85"
    />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      {...props}
      className="my-5 list-decimal space-y-2.5 ps-6 text-base sm:text-lg text-paper/85"
    />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li {...props} className="leading-relaxed" />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong {...props} className="font-bold text-paper" />
  ),
  em: (props: React.HTMLAttributes<HTMLElement>) => (
    <em {...props} className="italic text-lime/95" />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      {...props}
      className="underline decoration-lime underline-offset-4 hover:text-lime transition-colors"
    />
  ),
};
