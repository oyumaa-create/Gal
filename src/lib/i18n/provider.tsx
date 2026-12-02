"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { dictionary, Key, Lang } from "./dictionary";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: Key, vars?: Record<string, string | number>) => string };
const I18n = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("mn"); // Mongolian is the default
  useEffect(() => {
    try {
      const saved = localStorage.getItem("fh-lang");
      if (saved === "mn" || saved === "en") setLangState(saved);
    } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("fh-lang", l); } catch {}
  }, []);
  const t = useCallback<Ctx["t"]>((k, vars) => {
    let s: string = dictionary[lang][k] ?? dictionary.en[k] ?? k;
    for (const [n, v] of Object.entries(vars ?? {})) {
      s = s.replaceAll(`{${n}}`, String(v));
    }
    return s;
  }, [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

export const useI18n = () => {
  const c = useContext(I18n);
  if (!c) throw new Error("useI18n must be used inside I18nProvider");
  return c;
};
