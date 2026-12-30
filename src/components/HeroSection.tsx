"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Instagram,
  Award,
  Tv,
  Aperture,
  Maximize2,
} from "lucide-react";
import { useApp } from "./AppContext";
import { ALL_FRAMES, PARTNERS_MARQUEE, PROFILE } from "@/data/portfolio";

interface HeroSectionProps {
  onSelectFrame: (frameId: string) => void;
}

export function HeroSection({ onSelectFrame }: HeroSectionProps) {
  const { lang, dir } = useApp();
  const [activeDeck, setActiveDeck] = useState(0);

  const deckItems = [
    {
      id: "hero",
      frameId: null as string | null,
      src: PROFILE.heroImage,
      width: PROFILE.heroWidth,
      height: PROFILE.heroHeight,
      tag: "00 // ZAKARIA YAHIA",
      title: PROFILE.name,
      sub: { en: "Cairo · Mobile & Street", ar: "القاهرة · مصور شارع وموبايل" },
      objectPos: "object-top",
    },
    {
      id: ALL_FRAMES[0].id,
      frameId: ALL_FRAMES[0].id,
      src: ALL_FRAMES[0].src,
      width: ALL_FRAMES[0].width,
      height: ALL_FRAMES[0].height,
      tag: "01 // OPPO × RASHID",
      title: ALL_FRAMES[0].title,
      sub: ALL_FRAMES[0].location,
      objectPos: "object-center",
    },
    {
      id: ALL_FRAMES[8].id,
      frameId: ALL_FRAMES[8].id,
      src: ALL_FRAMES[8].src,
      width: ALL_FRAMES[8].width,
      height: ALL_FRAMES[8].height,
      tag: "02 // SILVER PRIZE",
      title: ALL_FRAMES[8].title,
      sub: ALL_FRAMES[8].location,
      objectPos: "object-center",
    },
    {
      id: ALL_FRAMES[5].id,
      frameId: ALL_FRAMES[5].id,
      src: ALL_FRAMES[5].src,
      width: ALL_FRAMES[5].width,
      height: ALL_FRAMES[5].height,
      tag: "03 // VIVO × PHLOG",
      title: ALL_FRAMES[5].title,
      sub: ALL_FRAMES[5].location,
      objectPos: "object-top",
    },
  ];

  const currentSlide = deckItems[activeDeck];
  const ArrowDir = dir === "rtl" ? ArrowLeft : ArrowRight;

  const credentials = [
    {
      icon: Award,
      title: {
        en: "Silver Prize · vivo '26",
        ar: "المركز التاني · vivo 2026",
      },
      sub: {
        en: "2nd Place National Award",
        ar: "الجائزة الفضية بالمسابقة",
      },
    },
    {
      icon: Aperture,
      title: {
        en: "35AWARDS · 10+ Wins",
        ar: "35AWARDS · +10 فوز",
      },
      sub: {
        en: "Top 20 Cairo · Top 4% Mobile",
        ar: "كسب أكتر من 10 مرات",
      },
    },
    {
      icon: Tv,
      title: {
        en: "Tahya Misr Website",
        ar: "موقع تحيا مصر",
      },
      sub: {
        en: "Field Video Cameraman",
        ar: "مصور فيديو صحفي",
      },
    },
  ];

  return (
    <section id="top" className="relative hero-grid-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-8 md:pt-8 md:pb-12">
        {/* Top Viewfinder Status Line */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#121110]/15 dark:border-white/15 text-[11px] font-medium ${
            lang === "en" ? "uppercase tracking-widest" : ""
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#d94e28] dark:bg-[#e85d35]" />
            <span>
              {lang === "en"
                ? "CAIRO · EGYPT — PORTFOLIO 2026"
                : "القاهرة · مصر — بورتفوليو 2026"}
            </span>
          </div>
          <span className="opacity-70">
            {lang === "en" ? "STREET / EVENTS / PRESS" : "شارع · إيفنتات · صحافة"}
          </span>
        </div>

        {/* Split Viewfinder Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-6 md:pt-8 items-start">
          {/* Left: Typography & Proof Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5 lg:pt-2"
          >
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#e8e2d7] text-[#121110] border border-[#121110]/15 dark:bg-[#e85d35] dark:text-white dark:border-transparent text-[11px] font-medium ${
                lang === "en" ? "tracking-wider uppercase" : ""
              }`}
            >
              <span>{PROFILE.roleTag[lang]}</span>
            </div>

            {lang === "en" ? (
              <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.9rem] font-extrabold tracking-tight leading-[1.02] text-[#121110] dark:text-[#f2efe9]">
                Raw Streets.
                <br />
                <span className="font-serif italic font-normal text-[#d94e28] dark:text-[#e85d35]">
                  Pocket Optics.
                </span>
                <br />
                Living Stories.
              </h1>
            ) : (
              <h1 className="font-arabicDisplay text-4xl sm:text-5xl xl:text-[3.4rem] font-bold leading-[1.22] text-[#121110] dark:text-[#f2efe9]">
                تصوير الشارع واللحظة..
                <br />
                <span className="text-[#d94e28] dark:text-[#e85d35]">
                  بعدسة موبايل
                </span>{" "}
                تشد العين.
              </h1>
            )}

            <p className="max-w-xl text-sm sm:text-base text-[#43403b] dark:text-[#c2bdb3] leading-relaxed">
              {PROFILE.bio[lang]}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#gallery"
                className="h-12 px-6 rounded-lg bg-[#121110] dark:bg-[#f2efe9] text-[#f2efe9] dark:text-[#121110] hover:bg-[#d94e28] dark:hover:bg-[#e85d35] dark:hover:text-white arch-btn text-sm font-bold inline-flex items-center gap-2.5"
              >
                <span>
                  {lang === "en" ? "Explore Projects" : "شوف الجولات والصور"}
                </span>
                <ArrowDir className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-5 rounded-lg bg-[#faf8f4] dark:bg-[#141416] text-[#121110] dark:text-[#f2efe9] arch-btn text-sm font-bold inline-flex items-center gap-2"
              >
                <Instagram className="w-4 h-4 text-[#d94e28] dark:text-[#e85d35]" />
                <span dir="ltr">{PROFILE.handle}</span>
              </a>
            </div>

            {/* 3 Icon-in-Box Highlights (Icon on top so full text wraps cleanly into existing whitespace) */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {credentials.map((cred) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={cred.title.en}
                    className="p-3.5 rounded-xl bg-[#faf8f4] dark:bg-[#141416] border border-[#121110]/15 dark:border-white/15 flex flex-col gap-2.5"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#d94e28]/12 dark:bg-[#e85d35]/15 border border-[#d94e28]/30 text-[#d94e28] dark:text-[#e85d35] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold leading-snug">
                        {cred.title[lang]}
                      </div>
                      <div className="text-[11px] opacity-75 leading-snug">
                        {cred.sub[lang]}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Interactive Viewfinder Stage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 w-full max-w-xl mx-auto lg:max-w-none"
          >
            <div className="rounded-2xl bg-[#faf8f4] dark:bg-[#141416] text-[#121110] dark:text-[#f2efe9] p-3 sm:p-4 border-2 border-[#121110] dark:border-white/25 shadow-[5px_5px_0_#d94e28] sm:shadow-[8px_8px_0_#d94e28]">
              <div className="flex items-center justify-between px-2 pb-3 text-[10px] font-mono tracking-widest opacity-80">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d94e28] dark:bg-[#e85d35]" />
                  <span>{currentSlide.tag}</span>
                </span>
                <span>REC // 2026</span>
              </div>

              <div className="relative aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-[#e8e2d7] dark:bg-black border border-[#121110]/12 dark:border-white/10">
                <Image
                  src={currentSlide.src}
                  alt={currentSlide.title[lang]}
                  width={currentSlide.width}
                  height={currentSlide.height}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority
                  fetchPriority="high"
                  draggable={false}
                  className={`w-full h-full object-cover ${currentSlide.objectPos}`}
                />

                <span className="absolute top-3 start-3 w-5 h-5 border-t-2 border-s-2 border-white/70 pointer-events-none" />
                <span className="absolute top-3 end-3 w-5 h-5 border-t-2 border-e-2 border-white/70 pointer-events-none" />
                <span className="absolute bottom-3 start-3 w-5 h-5 border-b-2 border-s-2 border-white/70 pointer-events-none" />
                <span className="absolute bottom-3 end-3 w-5 h-5 border-b-2 border-e-2 border-white/70 pointer-events-none" />

                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

                <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-white">
                      {currentSlide.title[lang]}
                    </p>
                    <p className="text-[11px] font-medium text-white/80">
                      {currentSlide.sub[lang]}
                    </p>
                  </div>
                  {currentSlide.frameId && (
                    <button
                      type="button"
                      onClick={() => onSelectFrame(currentSlide.frameId!)}
                      className="h-8 px-3 rounded-md bg-[#d94e28] hover:bg-white hover:text-[#121110] text-white text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>{lang === "en" ? "Inspect" : "تكبير"}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2.5 pt-3">
                {deckItems.map((item, idx) => {
                  const isActive = idx === activeDeck;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveDeck(idx)}
                      className={`group relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        isActive
                          ? "border-[#d94e28] dark:border-[#e85d35] scale-[1.02]"
                          : "border-[#121110]/15 dark:border-white/15 opacity-60 hover:opacity-95"
                      }`}
                      aria-label={item.title[lang]}
                    >
                      <Image
                        src={item.src}
                        alt={item.title[lang]}
                        width={item.width}
                        height={item.height}
                        sizes="120px"
                        draggable={false}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 start-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono text-white">
                        0{idx}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee Strip */}
      <div className="border-y border-[#121110]/15 dark:border-white/15 py-3 bg-[#e8e2d7] dark:bg-[#141416] text-[#121110] dark:text-[#f2efe9] marquee-wrapper overflow-hidden transition-colors">
        <div className="flex w-max">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className={`flex shrink-0 items-center gap-8 px-4 ${
                dir === "rtl" ? "marquee-track-rtl" : "marquee-track-ltr"
              }`}
              aria-hidden={dup === 1}
            >
              {PARTNERS_MARQUEE.map((partner) => (
                <div key={`${dup}-${partner}`} className="flex items-center gap-8">
                  <span className="text-[11px] font-mono tracking-[0.22em] uppercase whitespace-nowrap">
                    {partner}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e85d35]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
