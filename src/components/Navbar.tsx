"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Languages, ArrowUpRight } from "lucide-react";
import { useApp } from "./AppContext";
import { PROFILE } from "@/data/portfolio";
import { BrandLogo } from "./BrandLogo";

export function Navbar({ onOpenContact }: { onOpenContact: () => void }) {
  const { lang, theme, toggleLang, toggleTheme } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { num: "01", href: "#gallery", label: { en: "Works", ar: "الأعمال" } },
    { num: "02", href: "#films", label: { en: "Cinema", ar: "الأفلام" } },
    { num: "03", href: "#honors", label: { en: "Dossier", ar: "الجوائز" } },
    { num: "04", href: "#services", label: { en: "Book", ar: "التعاون" } },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav py-3"
          : "bg-[#f3f0ea]/75 dark:bg-[#0b0b0c]/75 backdrop-blur-sm border-b border-[#121110]/10 dark:border-white/10 py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Original ZYS Brand Logo + Name */}
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 group focus:outline-none"
          aria-label="Zakaria Yahia Home"
        >
          <BrandLogo
            variant="badge"
            className="group-hover:border-[#d94e28] dark:group-hover:border-[#e85d35] transition-colors"
          />
          <div className="leading-tight min-w-0">
            <span
              className={`block text-xs sm:text-sm font-extrabold tracking-tight truncate ${
                lang === "ar" ? "font-arabicDisplay" : "font-display"
              }`}
            >
              {PROFILE.name[lang]}
            </span>
            <span dir="ltr" className="hidden min-[380px]:block text-[10px] font-mono tracking-wider opacity-65 truncate">
              {PROFILE.handle}
            </span>
          </div>
        </a>

        {/* Indexed Editorial Navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-link text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 text-[#121110] dark:text-[#f2efe9]"
            >
              <span className="font-mono text-[10px] text-[#d94e28] dark:text-[#e85d35]">
                {item.num}
              </span>
              <span>{item.label[lang]}</span>
            </a>
          ))}
        </nav>

        {/* Crisp Square-Rounded Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="h-9 px-3 rounded-lg bg-[#faf8f4] dark:bg-[#141416] arch-btn text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            aria-label={lang === "en" ? "Switch to Arabic" : "Switch to English"}
          >
            <Languages className="w-3.5 h-3.5 text-[#d94e28] dark:text-[#e85d35]" />
            <span className={lang === "en" ? "font-arabic tracking-normal" : ""}>
              {lang === "en" ? "عربي" : "EN"}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="h-9 w-9 rounded-lg bg-[#faf8f4] dark:bg-[#141416] arch-btn flex items-center justify-center cursor-pointer"
            aria-label={theme === "light" ? "Switch to Darkroom mode" : "Switch to Sandstone mode"}
            title={theme === "light" ? "Darkroom Mode" : "Sandstone Light Mode"}
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-[#e85d35]" />
            ) : (
              <Moon className="w-4 h-4 text-[#121110]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden sm:inline-flex h-9 px-4 rounded-lg bg-[#d94e28] dark:bg-[#e85d35] text-white arch-btn text-xs font-bold items-center gap-1.5 cursor-pointer"
          >
            <span>{lang === "en" ? "Commission" : "احجز مشروعك"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden h-9 w-9 rounded-lg bg-[#faf8f4] dark:bg-[#141416] arch-btn flex items-center justify-center cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#121110]/15 dark:border-white/15 bg-[#f3f0ea] dark:bg-[#0b0b0c] px-4 py-5 space-y-3">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 py-2 text-sm font-bold text-[#121110] dark:text-[#f2efe9]"
            >
              <span className="font-mono text-xs text-[#d94e28] dark:text-[#e85d35]">
                {item.num}
              </span>
              <span>{item.label[lang]}</span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="w-full h-11 rounded-lg bg-[#d94e28] text-white arch-btn text-xs font-bold flex items-center justify-center gap-2"
          >
            <span>{lang === "en" ? "Commission" : "احجز مشروعك"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
