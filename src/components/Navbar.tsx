"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Calculator, Globe, LogOut, Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import type { Key } from "@/lib/i18n/dictionary";
import { useAuth } from "@/lib/supabase/provider";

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
  const { supabase, user } = useAuth();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [authError, setAuthError] = useState("");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("formula-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
      document.documentElement.dataset.theme = savedTheme;
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector<HTMLIFrameElement>('iframe[title="Томьёоны дэвтэр"]')
      ?.contentWindow?.postMessage({ type: "formula-theme", theme }, window.location.origin);
  }, [theme]);

  useEffect(() => {
    document
      .querySelector<HTMLIFrameElement>('iframe[title="Томьёоны дэвтэр"]')
      ?.contentWindow?.postMessage({ type: "formula-language", lang }, window.location.origin);
  }, [lang, path]);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    window.localStorage.setItem("formula-theme", nextTheme);
  }

  async function handleSignOut() {
    if (!supabase) return;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setAuthError(error.message);
        return;
      }
      setAuthError("");
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : t("auth.unexpectedError"));
    }
  }

  const link = (active: boolean) =>
    `nav-link rounded-2xl px-4 py-2 text-sm font-bold transition ${
      active ? "nav-link-active bg-[#E3F8EA] text-[#247A41]" : "text-ink hover:bg-[#F0FAF3]"
    }`;

  return (
    <header className="site-header sticky top-0 z-40 border-b border-[#DCECE1] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-3 sm:gap-3 sm:px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-extrabold text-ink sm:text-xl">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl border-b-4 border-[#29964F] bg-violet-neon text-white">
            <Calculator size={20} aria-hidden />
          </span>
          <span>Formula Hub</span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={link(path === n.href)}>{t(n.key)}</Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            onClick={() => setLang(lang === "mn" ? "en" : "mn")}
            className="btn-ghost !gap-1 !px-2 !py-2 text-xs sm:!px-3 sm:text-sm"
            aria-label={t("lang.switch")}
          >
            <Globe size={14} aria-hidden /> {lang === "mn" ? "MN" : "ENG"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="btn-ghost !px-2 !py-2 text-xs sm:!px-3 sm:text-sm"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            aria-pressed={theme === "dark"}
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
          {user ? (
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="hidden max-w-40 truncate text-sm font-bold text-ink lg:inline" title={user.email ?? undefined}>
                {user.email}
              </span>
              <button type="button" onClick={handleSignOut} className="btn-ghost !gap-1 !px-2 !py-2 text-xs sm:!px-3 sm:text-sm">
                <LogOut size={14} aria-hidden />
                {t("auth.logout")}
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-primary !px-2 !py-2 text-xs sm:!px-3 sm:text-sm">{t("nav.login")}</Link>
          )}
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

      {authError && <p className="px-4 pb-2 text-right text-sm text-[#A4433A]" role="alert">{authError}</p>}

      {open && (
        <nav className="mobile-nav grid gap-1 border-t border-[#DCECE1] bg-white px-4 py-3 lg:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={link(path === n.href)}>
              {t(n.key)}
            </Link>
          ))}
          {user ? (
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="truncate text-sm font-bold text-ink">{user.email}</span>
              <button type="button" onClick={handleSignOut} className="btn-ghost !px-3 !py-2 text-sm">
                <LogOut size={16} aria-hidden />
                {t("auth.logout")}
              </button>
            </div>
          ) : (
            <Link href="/login" onClick={() => setOpen(false)} className="btn-primary mt-2">{t("nav.login")}</Link>
          )}
        </nav>
      )}
    </header>
  );
}
