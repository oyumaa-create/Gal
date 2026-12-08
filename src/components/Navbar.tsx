"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Calculator, Globe, Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import type { Key } from "@/lib/i18n/dictionary";

export const NAV: { href: string; key: Key }[] = [
  { href: "/", key: "nav.home" },
  { href: "/formulas", key: "nav.formulas" },
  { href: "/daily", key: "nav.daily" },
  { href: "/leaderboard", key: "nav.leaderboard" },
  { href: "/friends", key: "nav.friends" },
  { href: "/battle", key: "nav.battle" },
];

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const link = (active: boolean) =>
    `rounded-2xl px-4 py-2 text-sm font-bold transition ${
      active ? "bg-[#E3F8EA] text-[#247A41]" : "text-ink hover:bg-[#F0FAF3]"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCECE1] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-2xl border-b-4 border-[#29964F] bg-violet-neon text-white">
            <Calculator size={20} aria-hidden />
          </span>
          Formula Hub
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={link(path === n.href)}>{t(n.key)}</Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setLang(lang === "mn" ? "en" : "mn")}
            className="btn-ghost !px-3 !py-2 text-sm"
            aria-label={t("lang.switch")}
          >
            <Globe size={16} aria-hidden /> {lang === "mn" ? "MN" : "EN"}
          </button>
          <Link href="/login" className="btn-primary hidden !py-2 text-sm sm:inline-flex">{t("nav.login")}</Link>
          <button
            className="btn-ghost !p-2 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={t("nav.menu")}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="grid gap-1 border-t border-[#DCECE1] bg-white px-4 py-3 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={link(path === n.href)}>
              {t(n.key)}
            </Link>
          ))}
          <Link href="/login" onClick={() => setOpen(false)} className="btn-primary mt-2">{t("nav.login")}</Link>
        </nav>
      )}
    </header>
  );
}
