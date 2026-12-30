"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "ar";
export type Theme = "dark" | "light";

interface AppContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  theme: Theme;
  toggleLang: () => void;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
  mounted: boolean;
}

const AppContext = createContext<AppContextValue>({
  lang: "en",
  dir: "ltr",
  theme: "light",
  toggleLang: () => {},
  setLang: () => {},
  toggleTheme: () => {},
  mounted: false,
});

function persistPreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
  try {
    document.cookie = `${key}=${value}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {}
}

export function AppProvider({
  children,
  initialLang = "en",
  initialTheme = "light",
}: {
  children: React.ReactNode;
  initialLang?: Lang;
  initialTheme?: Theme;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const [theme, setThemeState] = useState<Theme>(initialTheme);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const savedLang = localStorage.getItem("zy_lang");
      if (savedLang === "ar" || savedLang === "en") {
        if (savedLang !== lang) {
          setLangState(savedLang);
        }
        document.documentElement.lang = savedLang;
        document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr";
        document.cookie = `zy_lang=${savedLang}; path=/; max-age=31536000; SameSite=Lax`;
      } else {
        document.cookie = `zy_lang=${lang}; path=/; max-age=31536000; SameSite=Lax`;
      }

      const savedTheme = localStorage.getItem("zy_theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        if (savedTheme !== theme) {
          setThemeState(savedTheme);
        }
        if (savedTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
        document.cookie = `zy_theme=${savedTheme}; path=/; max-age=31536000; SameSite=Lax`;
      } else {
        document.cookie = `zy_theme=${theme}; path=/; max-age=31536000; SameSite=Lax`;
      }
    } catch {
      // ignore storage access issues
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    persistPreference("zy_lang", next);
  };

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");

  const toggleTheme = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setThemeState(next);
    if (next === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    persistPreference("zy_theme", next);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        dir: lang === "ar" ? "rtl" : "ltr",
        theme,
        toggleLang,
        setLang,
        toggleTheme,
        mounted,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
