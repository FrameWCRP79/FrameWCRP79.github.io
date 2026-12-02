"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { ui, type Lang, type UIStrings } from "@/data/content";

interface LanguageContextValue {
  lang: Lang;
  t: UIStrings;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "lang";

function isLang(value: unknown): value is Lang {
  return value === "en" || value === "th";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // On first load: #th / #en in the URL wins, then the visitor's last choice.
  useEffect(() => {
    const fromHash = window.location.hash.slice(1);
    if (isLang(fromHash)) {
      setLangState(fromHash);
      return;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isLang(saved)) setLangState(saved);
    } catch {
      /* storage can be unavailable (private mode) — default to English */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "th" ? "วัชราภรณ์ ประดิษฐ์แท่น — Frontend Developer" : "Watcharaporn Pradidtaen — Frontend Developer";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  return <LanguageContext.Provider value={{ lang, t: ui[lang], setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
