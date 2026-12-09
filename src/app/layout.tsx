import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fredoka, Pangolin } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/lib/i18n/provider";
import { AuthProvider } from "@/lib/supabase/provider";
import Navbar from "@/components/Navbar";

// Pangolin supplies playful Cyrillic glyphs that Fredoka does not include.
const fredoka = Fredoka({ subsets: ["latin", "latin-ext"], variable: "--font-fredoka", display: "swap" });
const pangolin = Pangolin({
  weight: "400",
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  variable: "--font-pangolin",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Formula Hub",
  description: "Learn, practice and compete with school mathematics formulas.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mn" className={`${fredoka.variable} ${pangolin.variable}`}>
      <body>
        <I18nProvider>
          <AuthProvider>
            <Navbar />
            <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
