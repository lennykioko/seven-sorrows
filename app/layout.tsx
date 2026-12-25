import type { Metadata, Viewport } from "next";
import { Lora, Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
  weight: ["400", "600", "700", "800"],
});

const lora = Lora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-lora",
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://seven-sorrows-rosary.vercel.app";
const siteName = "The Seven Sorrows Rosary";
const siteDescription =
  "Pray the Rosary of the Seven Sorrows of Mary, revived through Our Lady of Kibeho — the seven sorrows with scripture and prayers, guided videos, a printable prayer booklet, and the promises of the devotion.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s — Seven Sorrows Rosary`,
  },
  description: siteDescription,
  applicationName: "Seven Sorrows Rosary",
  keywords: [
    "Seven Sorrows Rosary",
    "Chaplet of the Seven Sorrows",
    "Seven Dolors of Mary",
    "Our Lady of Sorrows",
    "Our Lady of Kibeho",
    "Mother of the Word",
    "Nyina wa Jambo",
    "Catholic prayer",
    "Marian devotion",
  ],
  authors: [{ name: "Seven Sorrows Rosary" }],
  category: "religion",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: siteName,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#1D4589",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description: siteDescription,
  inLanguage: "en-US",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${nunito.variable} ${lora.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main id="main" className="flex-1">
            <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
              {children}
            </div>
          </main>
          <footer className="border-t border-border bg-surface-alt">
            <div className="mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-12 text-center">
              <div aria-hidden="true" className="text-gold text-xl leading-none mb-3">
                ✠
              </div>
              <blockquote className="mx-auto max-w-2xl font-serif text-[clamp(1.25rem,1.6vw+0.75rem,1.625rem)] leading-snug text-text">
                <em>“Look and see: is there any sorrow like my sorrow?”</em>
              </blockquote>
              <div className="mt-2 text-[13px] font-bold uppercase tracking-[0.14em] text-text-muted">
                — Lamentations 1:12
              </div>
              <p className="mt-8 text-[11px] leading-relaxed text-text-muted max-w-2xl mx-auto">
                Scripture excerpts adapted from the New American Bible, Revised
                Edition (NABRE). Sacred art by Giotto and Caravaggio, public
                domain, via Wikimedia Commons. Videos linked from their original
                publishers on YouTube.
              </p>
            </div>
          </footer>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
