"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Camera,
  Check,
  Clapperboard,
  Copy,
  Instagram,
  Layers,
  Mail,
  MessageCircle,
  Music2,
  Smartphone,
  Tv,
  X,
} from "lucide-react";
import { PROFILE, SERVICES } from "@/data/portfolio";
import { useApp } from "./AppContext";
import { BrandLogo } from "./BrandLogo";

export function ContactModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { lang, dir } = useApp();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      dir={dir}
      className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-modal-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-2xl bg-[#f3f0ea] dark:bg-[#141416] text-[#121110] dark:text-[#f2efe9] border-2 border-[#121110] dark:border-white/30 shadow-[5px_5px_0_#d94e28] sm:shadow-[8px_8px_0_#d94e28] p-5 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo variant="badge" className="h-10 px-2.5" />
            <div>
              <p
                className={`text-[11px] font-semibold text-[#d94e28] dark:text-[#e85d35] ${
                  lang === "en" ? "uppercase tracking-widest" : ""
                }`}
              >
                {lang === "en" ? "DIRECT BOOKING" : "التواصل والحجز"}
              </p>
              <h3
                className={`text-xl font-extrabold mt-0.5 ${
                  lang === "ar" ? "font-arabicDisplay" : "font-display"
                }`}
              >
                {lang === "en" ? "Work with Zakaria" : "احجز مشروعك الآن"}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 w-9 rounded-lg bg-[#faf8f4] dark:bg-[#0b0b0c] arch-btn flex items-center justify-center cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[#43403b] dark:text-[#c2bdb3] leading-relaxed">
          {lang === "en"
            ? "Available across Egypt for smartphone camera campaigns, street & event coverage, commercial shoots, and press video work."
            : "متاح في جميع أنحاء مصر لتجارب كاميرات الموبايل، تغطية الإيفنتات، تصوير المنتجات والأماكن، وتصوير الفيديو الصحفي."}
        </p>

        <div className="space-y-2.5">
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 px-4 rounded-lg bg-[#d94e28] text-white arch-btn font-bold text-sm flex items-center justify-between"
          >
            <span className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4" />
              <span>
                {lang === "en" ? "WhatsApp" : "واتساب"}{" "}
                <span dir="ltr" className="text-xs opacity-90">
                  {PROFILE.whatsappNumber}
                </span>
              </span>
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 px-4 rounded-lg bg-[#faf8f4] dark:bg-[#0b0b0c] arch-btn font-bold text-sm flex items-center justify-between"
          >
            <span className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-[#d94e28]" />
              <span>
                {lang === "en" ? "Instagram" : "إنستجرام"}{" "}
                <span dir="ltr" className="text-xs opacity-80">
                  {PROFILE.handle}
                </span>
              </span>
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 px-4 rounded-lg bg-[#faf8f4] dark:bg-[#0b0b0c] arch-btn font-bold text-sm flex items-center justify-between"
          >
            <span className="flex items-center gap-2.5">
              <Music2 className="w-4 h-4 text-[#d94e28]" />
              <span>
                {lang === "en" ? "TikTok" : "تيك توك"}{" "}
                <span dir="ltr" className="text-xs opacity-80">
                  {PROFILE.tiktokHandle}
                </span>
              </span>
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.tahyaMisrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 px-4 rounded-lg bg-[#faf8f4] dark:bg-[#0b0b0c] arch-btn font-bold text-sm flex items-center justify-between"
          >
            <span className="flex items-center gap-2.5">
              <Tv className="w-4 h-4 text-[#1e40af] dark:text-[#6085f7]" />
              <span>
                {lang === "en"
                  ? "Tahya Misr Website (Press)"
                  : "صفحة موقع تحيا مصر"}
              </span>
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="w-full h-11 px-4 rounded-lg bg-[#faf8f4] dark:bg-[#0b0b0c] border border-[#121110]/20 dark:border-white/20 text-xs font-medium flex items-center justify-between cursor-pointer hover:border-[#d94e28]"
          >
            <span className="flex items-center gap-2 truncate">
              <Mail className="w-3.5 h-3.5 text-[#d94e28] shrink-0" />
              <span className="truncate">{PROFILE.email}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-[#d94e28] shrink-0">
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>{lang === "en" ? "Copied" : "تم النسخ"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{lang === "en" ? "Copy Email" : "نسخ"}</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

const SERVICE_ICONS = [Smartphone, Camera, Layers, Clapperboard];

export function BookingFooter({ onOpenContact }: { onOpenContact: () => void }) {
  const { lang, dir } = useApp();
  const [copied, setCopied] = useState(false);
  const ArrowDir = dir === "rtl" ? ArrowLeft : ArrowRight;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <>
      <section
        id="services"
        className="scroll-mt-20 py-10 md:py-14 border-t border-[#121110]/15 dark:border-white/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Architectural 4-Discipline Bento Strip */}
          <div className="space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2
                  className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
                    lang === "ar" ? "font-arabicDisplay" : "font-display"
                  }`}
                >
                  {lang === "en"
                    ? "How We Can Work Together"
                    : "ممكن نشتغل مع بعض في إيه؟"}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#121110]/20 dark:border-white/20 rounded-2xl overflow-hidden bg-[#faf8f4] dark:bg-[#141416]">
              {SERVICES.map((srv, idx) => {
                const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
                return (
                  <div
                    key={srv.num}
                    className={`p-5 sm:p-7 flex flex-col justify-between space-y-6 sm:space-y-8 transition-colors hover:bg-[#e8e2d7]/55 dark:hover:bg-white/[0.04] border-[#121110]/15 dark:border-white/15 ${
                      idx < 3 ? "border-b" : ""
                    } ${idx < 2 ? "sm:border-b" : "sm:border-b-0"} lg:border-b-0 ${
                      idx % 2 === 0 ? "sm:border-e" : "sm:border-e-0"
                    } ${idx < 3 ? "lg:border-e" : "lg:border-e-0"}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-11 h-11 rounded-lg bg-[#e8e2d7] dark:bg-[#e85d35] text-[#121110] dark:text-white border border-[#121110]/15 dark:border-transparent flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-lg font-bold text-[#d94e28] dark:text-[#e85d35]">
                        {srv.num}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold leading-snug">
                        {srv.title[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#43403b] dark:text-[#c2bdb3] leading-relaxed">
                        {srv.desc[lang]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Original Asymmetric Split Commission Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border-2 border-[#121110] dark:border-white/25 shadow-[5px_5px_0_#1e40af] sm:shadow-[8px_8px_0_#1e40af]">
            {/* Left Statement Block */}
            <div className="lg:col-span-7 bg-[#e8e2d7] dark:bg-[#121110] text-[#121110] dark:text-[#f2efe9] p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6 sm:space-y-8 transition-colors">
              <div className="space-y-4">
                <span
                  className={`inline-block px-3 py-1 rounded bg-[#d94e28] text-white text-[11px] font-semibold ${
                    lang === "en" ? "uppercase tracking-widest" : ""
                  }`}
                >
                  {lang === "en" ? "OPEN FOR COMMISSIONS" : "متاح للحجز والمشاريع"}
                </span>
                <h2
                  className={`text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight ${
                    lang === "ar" ? "font-arabicDisplay" : "font-display"
                  }`}
                >
                  {lang === "en"
                    ? "Got a Shoot or Event Coming Up?"
                    : "عندك إيفنت أو شغل عاوز تصوّره؟"}
                </h2>
                <p className="text-sm text-[#43403b] dark:text-white/75 max-w-lg leading-relaxed">
                  {lang === "en"
                    ? "Device camera tests, live event coverage, client products/spaces, and short documentary reels across Egypt."
                    : "تجارب كاميرات موبايلات للبراندات، تغطية إيفنتات، تصوير منتجات وأماكن للعملاء، أو أفلام قصيرة في أي مكان في مصر."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="h-12 px-6 rounded-lg bg-[#d94e28] hover:bg-[#121110] hover:text-white dark:hover:bg-[#f2efe9] dark:hover:text-[#121110] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>
                    {lang === "en" ? "Book a Shoot" : "احجز جلسة أو تغطية"}
                  </span>
                  <ArrowDir className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Quick Channels Block */}
            <div className="lg:col-span-5 bg-[#faf8f4] dark:bg-[#141416] p-6 sm:p-10 flex flex-col justify-between space-y-6 border-t-2 lg:border-t-0 lg:border-s-2 border-[#121110] dark:border-white/20">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <p
                    className={`text-[11px] font-medium opacity-65 ${
                      lang === "en" ? "uppercase tracking-widest" : ""
                    }`}
                  >
                    {lang === "en" ? "DIRECT CHANNELS" : "قنوات التواصل المباشر"}
                  </p>
                  <h3 className="text-lg font-bold">
                    {PROFILE.name[lang]} · {PROFILE.city[lang]}
                  </h3>
                </div>
                <BrandLogo variant="adaptive" className="h-9 w-auto shrink-0" />
              </div>

              <div className="space-y-2.5">
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-4 rounded-lg bg-[#d94e28] text-white arch-btn font-bold text-sm flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="w-4 h-4" />
                    <span dir="ltr">{PROFILE.whatsappNumber}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-4 rounded-lg bg-white dark:bg-[#0b0b0c] arch-btn font-bold text-sm flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5">
                    <Instagram className="w-4 h-4 text-[#d94e28]" />
                    <span dir="ltr">Instagram {PROFILE.handle}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-4 rounded-lg bg-white dark:bg-[#0b0b0c] arch-btn font-bold text-sm flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5">
                    <Music2 className="w-4 h-4 text-[#d94e28]" />
                    <span dir="ltr">TikTok {PROFILE.tiktokHandle}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.tahyaMisrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 px-4 rounded-lg bg-white dark:bg-[#0b0b0c] arch-btn font-bold text-sm flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5">
                    <Tv className="w-4 h-4 text-[#1e40af] dark:text-[#6085f7]" />
                    <span>
                      {lang === "en" ? "Tahya Misr Website" : "موقع تحيا مصر"}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="w-full h-11 px-4 rounded-lg border border-[#121110]/20 dark:border-white/20 text-xs font-medium flex items-center justify-between cursor-pointer hover:border-[#d94e28]"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Mail className="w-3.5 h-3.5 text-[#d94e28] shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#d94e28] shrink-0">
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>{lang === "en" ? "Copied" : "تم النسخ"}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{lang === "en" ? "Copy" : "نسخ"}</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#121110]/15 dark:border-white/15 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 items-center gap-6 text-xs">
          <div className="font-semibold opacity-80 text-center md:text-start">
            © 2026 {PROFILE.name[lang]} · <span dir="ltr">{PROFILE.handle}</span>
          </div>

          <div className="flex items-center justify-center">
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center justify-center p-2 rounded-lg hover:opacity-80 transition-opacity"
            >
              <BrandLogo variant="adaptive" className="h-8 w-auto" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-5 opacity-85">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-bold"
            >
              WhatsApp
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-bold"
            >
              Instagram
            </a>
            <a
              href={PROFILE.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-bold"
            >
              TikTok
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link font-bold"
            >
              Email
            </a>
            <a
              href={PROFILE.tahyaMisrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-bold"
            >
              {lang === "en" ? "Tahya Misr Website" : "موقع تحيا مصر"}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
