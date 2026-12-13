import { cn, getTextDir } from "@/lib/utils";

interface BidiTextProps {
  children: string;
  lang?: "en" | "ar" | "mixed";
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "span" | "div" | "blockquote";
  display?: boolean;
  className?: string;
}

/**
 * Component-level RTL/LTR text container that automatically applies
 * intentional Arabic typography (Alexandria / IBM Plex Sans Arabic)
 * and clean Unicode bidirectional isolation.
 */
export function BidiText({
  children,
  lang,
  as: Component = "p",
  display = false,
  className,
}: BidiTextProps) {
  const dir = getTextDir(children, lang);
  const isRtl = dir === "rtl";

  return (
    <Component
      dir={dir}
      lang={isRtl ? "ar" : "en"}
      className={cn(
        isRtl
          ? display
            ? "font-ar-display text-right"
            : "font-ar-body text-right"
          : display
            ? "font-display text-left"
            : "font-sans text-left",
        className
      )}
    >
      {children}
    </Component>
  );
}
