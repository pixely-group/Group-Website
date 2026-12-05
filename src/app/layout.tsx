import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Fraunces,
  IBM_Plex_Mono,
  Martian_Mono,
  Nunito,
} from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/company";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
});

/**
 * The counter-voice. Fraunces is variable across optical size, SOFT and
 * WONK, so the italic can be tuned sharp and characterful rather than
 * merely decorative — it has to hold its own beside Archivo's cold
 * grotesque at display sizes.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  // Italic only, which is all either place asks for. Worth knowing if that
  // ever changes: `not-italic` against an italic-only family renders italic
  // regardless — the computed style says normal and the screen disagrees.
  style: ["italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

/**
 * The wallet's own typeface. The HeroUI template loads Nunito and styles
 * every weight through it, and the rounded terminals are most of why that
 * app looks the way it does — setting it in Archivo would be a different
 * product wearing its layout.
 */
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700"],
});

/**
 * The clock on the globe's readout, and nothing else.
 *
 * A departure board is not set in a text mono — the figures are square, wide
 * and flat-terminalled so they stay legible on a flap at thirty metres, and
 * that squareness is what makes a row of digits read as an instrument rather
 * than as prose. Martian Mono is the nearest thing to it here. Kept to the
 * one component: it is a face for eight characters, not for a paragraph.
 */
const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-martian",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pixely — AI identity verification and fraud prevention",
  description:
    "Pixely verifies identity and prevents fraud with artificial intelligence, and brings both together with payments in one platform built for Algeria.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Pixely — AI identity verification and fraud prevention",
    description:
      "AI identity verification and fraud prevention, with payments, in one platform built for Algeria.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${fraunces.variable} ${plexMono.variable} ${martianMono.variable} ${nunito.variable} h-full`}
    >
      {/* Extensions commonly stamp attributes onto <body> before React
          hydrates — the reported mismatch was a testing extension adding
          `data-testim-main-word-scripts-loaded`. This suppresses the warning
          for this element's own attributes only, one level deep, so genuine
          mismatches inside the tree are still reported. */}
      <body
        suppressHydrationWarning
        className="grain min-h-full bg-ink text-bone"
      >
        {children}
      </body>
    </html>
  );
}
