import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n/provider";
import Navbar from "@/components/Navbar";

// Fredoka has no Cyrillic glyphs, so Nunito (rounded, Cyrillic) is the per-glyph fallback for Mongolian.
const fredoka = Fredoka({ subsets: ["latin", "latin-ext"], variable: "--font-fredoka", display: "swap" });
const nunito = Nunito({ subsets: ["latin", "cyrillic"], variable: "--font-nunito", display: "swap" });

export const metadata: Metadata = {
  title: "Formula Hub",
  description: "Learn, practice and compete with school mathematics formulas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mn" className={`${fredoka.variable} ${nunito.variable}`}>
      <body>
        <I18nProvider>
          <Navbar />
          <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
        </I18nProvider>
      </body>
    </html>
  );
}
