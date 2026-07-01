import { Bebas_Neue, Inter } from "next/font/google";

// Headline face — used for all H1/H2/H3 display text
export const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

// Body face — paragraphs, labels, captions
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

/**
 * Add both variables to the <html> or <body> tag in app/layout.tsx:
 *
 *   <body className={`${bebasNeue.variable} ${inter.variable} font-sans`}>
 *
 * Then in globals.css (Tailwind v4, CSS-first config):
 *
 *   @theme inline {
 *     --font-display: var(--font-bebas);
 *     --font-sans: var(--font-inter);
 *   }
 *
 * Usage in components: className="font-display" for headings,
 * className="font-sans" (default) for body copy.
 */