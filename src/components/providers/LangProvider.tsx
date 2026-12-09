"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CONTENT, DEFAULT_LOCALE, Locale, SiteContent } from "@/lib/content";

interface Ctx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  c: SiteContent;
}

const LangContext = createContext<Ctx>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  c: CONTENT[DEFAULT_LOCALE],
});

export function useLang() {
  return useContext(LangContext);
}

const KEY = "skay-lang";

/** /fr is the QR-code landing (printed French CV): French on the server, no EN flash. */
const isFrPath = () => window.location.pathname === "/fr" || window.location.pathname.startsWith("/fr/");

export function LangProvider({ children, initialLocale }: { children: React.ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale ?? DEFAULT_LOCALE);

  useEffect(() => {
    // A route that pins its locale (the /fr page) wins over a saved choice, and
    // saves itself, so the case studies a recruiter opens next stay in French.
    if (initialLocale || isFrPath()) {
      const l = initialLocale ?? "fr";
      setLocaleState(l);
      document.documentElement.lang = l;
      try {
        localStorage.setItem(KEY, l);
      } catch {}
      return;
    }
    const fromDom = document.documentElement.lang;
    const saved = (localStorage.getItem(KEY) as Locale) || (fromDom === "fr" ? "fr" : DEFAULT_LOCALE);
    setLocaleState(saved);
    document.documentElement.lang = saved;
  }, [initialLocale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    document.documentElement.lang = l;
    try {
      localStorage.setItem(KEY, l);
    } catch {}
    // Copy changes layout height (FR runs longer than EN), so the motion layer
    // must re-measure every ScrollTrigger. Mirrors ThemeProvider's "themechange".
    window.dispatchEvent(new CustomEvent("langchange", { detail: l }));
  }, []);

  return <LangContext.Provider value={{ locale, setLocale, c: CONTENT[locale] }}>{children}</LangContext.Provider>;
}

/** Pre-paint script — sets <html lang> before hydration to avoid a flash. */
export const langBootScript = `(function(){try{var p=location.pathname;var l=(p==='/fr'||p.indexOf('/fr/')===0)?'fr':localStorage.getItem('${KEY}');if(l){document.documentElement.lang=l;}}catch(e){}})();`;
