"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

interface ShareBarProps {
  title: string;
}

export function ShareBar({ title }: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title,
          url: window.location.href,
        });
      } catch {
        // User cancelled
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 border border-paper/30 bg-ink px-3.5 py-2 font-mono text-xs font-bold uppercase text-paper hover:border-lime hover:text-lime transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-lime" />
            <span className="text-lime">LINK COPIED</span>
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" />
            <span>COPY LINK</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-2 border border-lime bg-lime px-3.5 py-2 font-mono text-xs font-bold uppercase text-ink hover:bg-paper hover:border-paper transition-colors cursor-pointer"
      >
        <Share2 className="h-3.5 w-3.5" />
        <span>SHARE ESSAY</span>
      </button>
    </div>
  );
}
