import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Inter,
  JetBrains_Mono,
  Alexandria,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-alexandria",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.fullName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Z2Z — Gen Z with Gen Z. Independent bilingual (English & Arabic) digital culture magazine exploring the internet, AI, attention economy, and real life. منصة إعلامية رقمية من جيل Z لجيل Z عن الإنترنت والتكنولوجيا وثقافة الجيل.",
  keywords: [
    "Z2Z",
    "z2z.site",
    "Gen Z",
    "Gen Z digital media",
    "internet culture magazine",
    "attention economy",
    "critical thinking",
    "AI and Gen Z",
    "جيل Z",
    "ثقافة الإنترنت",
    "مجلة رقمية",
    "اقتصاد الانتباه",
    "التكنولوجيا والحياة",
    "مقالات شبابية",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.fullName,
    title: `${SITE_CONFIG.fullName} — ${SITE_CONFIG.tagline}`,
    description:
      "Independent bilingual digital media by Gen Z, for Gen Z — unpacking the internet, technology, and real life. منصة إعلامية رقمية من جيل Z لجيل Z.",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.fullName,
    description: SITE_CONFIG.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.fullName,
        alternateName: ["Z2Z", "زد تو زد", "Gen Z with Gen Z"],
        url: SITE_CONFIG.url,
        logo: `${SITE_CONFIG.url}/icon.png`,
        description: SITE_CONFIG.description,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.fullName,
        inLanguage: ["en", "ar"],
        publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${alexandria.variable} ${ibmPlexArabic.variable}`}
    >
      <body className="min-h-screen bg-ink text-paper antialiased selection:bg-lime selection:text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-ink"
        >
          SKIP TO CONTENT
        </a>
        <Navbar />
        <main id="main-content" className="relative">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
