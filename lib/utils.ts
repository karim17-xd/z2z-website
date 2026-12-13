import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Detects whether a string starts with or is predominantly Arabic script.
 * Used for component-level RTL/LTR text direction and intentional typography.
 */
export function isArabicDominant(text: string): boolean {
  const arabicMatches = text.match(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g) ?? [];
  const latinMatches = text.match(/[A-Za-z]/g) ?? [];
  return arabicMatches.length > latinMatches.length;
}

export function getTextDir(text: string, explicitLang?: "en" | "ar" | "mixed"): "rtl" | "ltr" {
  if (explicitLang === "ar") return "rtl";
  if (explicitLang === "en") return "ltr";
  return isArabicDominant(text) ? "rtl" : "ltr";
}

export function formatEditorialDate(dateStr: string, lang: "en" | "ar" | "mixed" = "en"): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  if (lang === "ar") {
    return new Intl.DateTimeFormat("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  }
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(date);
}
