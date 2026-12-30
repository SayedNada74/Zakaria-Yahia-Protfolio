"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Grid,
  Instagram,
  Layers,
  Maximize2,
} from "lucide-react";
import { ALL_FRAMES, PHOTO_SERIES, PhotoFrame, PhotoSeries } from "@/data/portfolio";
import { useApp } from "./AppContext";

interface GallerySectionProps {
  onOpenLightbox: (frames: PhotoFrame[], index: number) => void;
}

function SeriesShowcaseCard({
  series,
  onOpenLightbox,
}: {
  series: PhotoSeries;
  onOpenLightbox: (frames: PhotoFrame[], index: number) => void;
}) {
  const { lang, dir } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);

  const currentFrame = series.frames[activeIdx] ?? series.frames[0];
  const total = series.frames.length;

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <article
      className={`rounded-2xl arch-plate overflow-hidden flex flex-col ${
        series.featured
          ? "lg:col-span-6"
          : series.id === "ibdaa-series"
            ? "md:col-span-2 lg:col-span-4"
            : "lg:col-span-4"
      }`}
    >
      {/* Top Series Header */}
      <div className="px-5 py-3.5 border-b border-[#121110]/12 dark:border-white/12 flex items-center justify-between gap-2 text-[11px] font-semibold">
        <span className="flex items-center gap-2 font-bold text-[#d94e28] dark:text-[#e85d35]">
          <span className="font-mono">{series.index}</span>
          <span>·</span>
          <span className="truncate">{series.badge[lang]}</span>
        </span>
        {total > 1 && (
          <span className="px-2 py-0.5 rounded bg-[#e8e2d7] text-[#121110] dark:bg-white/15 dark:text-[#f2efe9] text-[10px] font-mono">
            {String(activeIdx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        )}
      </div>

      {/* Interactive Photo Viewer (Flip through all frames in this series) */}
      <div className="relative bg-[#e8e2d7]/70 dark:bg-[#0b0b0c] group">
        <div
          role="button"
          tabIndex={0}
          onClick={() => onOpenLightbox(series.frames, activeIdx)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenLightbox(series.frames, activeIdx);
            }
          }}
          className="relative aspect-[4/4.2] w-full overflow-hidden cursor-zoom-in flex items-center justify-center bg-[#ede8de] dark:bg-black"
          aria-label={`Inspect ${currentFrame.title[lang]}`}
        >
          <Image
            src={currentFrame.src}
            alt={currentFrame.title[lang]}
            width={currentFrame.width}
            height={currentFrame.height}
            loading="lazy"
            sizes={
              series.featured
                ? "(max-width: 1024px) 100vw, 48vw"
                : "(max-width: 1024px) 100vw, 32vw"
            }
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.015]"
          />

          <span className="absolute top-3 end-3 w-8 h-8 rounded-lg bg-black/75 text-white border border-white/20 flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Left/Right Carousel Arrows when series has >1 photo */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={lang === "en" ? "Previous photo" : "الصورة اللي قبلها"}
              className="absolute start-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg bg-black/75 hover:bg-[#d94e28] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              {dir === "rtl" ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={lang === "en" ? "Next photo" : "الصورة اللي بعدها"}
              className="absolute end-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-lg bg-black/75 hover:bg-[#d94e28] text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              {dir === "rtl" ? (
                <ChevronLeft className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Strip inside Series Card */}
      {total > 1 && (
        <div className="px-4 py-2.5 bg-[#faf8f4] dark:bg-[#121110] flex items-center gap-2 overflow-x-auto scrollbar-none border-y border-[#121110]/12 dark:border-white/10">
          {series.frames.map((frame, idx) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative w-11 h-11 rounded-md overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                idx === activeIdx
                  ? "border-[#e85d35] opacity-100 scale-105"
                  : "border-transparent opacity-50 hover:opacity-85"
              }`}
              aria-label={frame.title[lang]}
            >
              <Image
                src={frame.src}
                alt=""
                width={80}
                height={80}
                sizes="44px"
                draggable={false}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Series Info + Current Frame EXIF + Instagram Links */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3
            className={`text-lg sm:text-xl font-bold leading-snug ${
              lang === "ar" ? "font-arabicDisplay" : "font-display"
            }`}
          >
            {series.title[lang]}
          </h3>
          <p className="text-xs font-semibold text-[#1e40af] dark:text-[#6085f7] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            <span>{currentFrame.title[lang]}</span>
            <span aria-hidden="true">·</span>
            <span dir="ltr">{currentFrame.exif}</span>
          </p>
          <p className="text-xs sm:text-sm text-[#43403b] dark:text-[#c2bdb3] leading-relaxed">
            {series.summary[lang]}
          </p>
        </div>

        {/* All Instagram Post Links for this Event/Series */}
        {series.instagramPosts && series.instagramPosts.length > 0 && (
          <div className="pt-3 border-t border-[#121110]/12 dark:border-white/12 space-y-2">
            <p
              className={`text-[11px] font-medium opacity-70 flex items-center gap-1.5 ${
                lang === "en" ? "uppercase tracking-wider" : ""
              }`}
            >
              <Instagram className="w-3.5 h-3.5 text-[#d94e28] dark:text-[#e85d35]" />
              <span>
                {lang === "en"
                  ? "Instagram Posts from this Shoot"
                  : "بوستات الجولة على إنستجرام"}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {series.instagramPosts.map((post) => (
                <a
                  key={post.url}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-3 rounded-lg bg-[#f3f0ea] dark:bg-[#0b0b0c] border border-[#121110]/20 dark:border-white/20 hover:bg-[#d94e28] hover:text-white hover:border-[#d94e28] text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>{post.label[lang]}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const { lang } = useApp();
  const [viewMode, setViewMode] = useState<"series" | "contact">("series");

  return (
    <section id="gallery" className="scroll-mt-20 py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#121110]/15 dark:border-white/15">
          <div className="space-y-1.5">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
                lang === "ar" ? "font-arabicDisplay" : "font-display"
              }`}
            >
              {lang === "en"
                ? "Shoots, Tours & Awards"
                : "جولات وتجارب التصوير"}
            </h2>
            <p className="max-w-xl text-sm text-[#43403b] dark:text-[#c2bdb3]">
              {lang === "en"
                ? "Flip through all photos inside each project and open the original Instagram posts right below."
                : "قلّب بين صور كل جولة أو مسابقة من جوا الكارت نفسه، وافتح بوستات الإنستجرام الأصلية تحتها مباشرة."}
            </p>
          </div>

          {/* Series Projects vs Full 35mm Contact Sheet */}
          <div className="flex items-center gap-2 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setViewMode("series")}
              className={`h-10 px-4 rounded-lg text-xs font-bold flex items-center gap-1.5 arch-btn cursor-pointer ${
                viewMode === "series"
                  ? "bg-[#121110] text-[#f2efe9] dark:bg-[#e85d35] dark:text-white"
                  : "bg-[#faf8f4] dark:bg-[#141416] text-[#121110] dark:text-[#f2efe9]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "By Project" : "حسب الجولة"}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("contact")}
              className={`h-10 px-4 rounded-lg text-xs font-bold flex items-center gap-1.5 arch-btn cursor-pointer ${
                viewMode === "contact"
                  ? "bg-[#121110] text-[#f2efe9] dark:bg-[#e85d35] dark:text-white"
                  : "bg-[#faf8f4] dark:bg-[#141416] text-[#121110] dark:text-[#f2efe9]"
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "All Frames (14)" : "كل الصور (14)"}</span>
            </button>
          </div>
        </div>

        {viewMode === "series" ? (
          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
            {PHOTO_SERIES.map((series) => (
              <SeriesShowcaseCard
                key={series.id}
                series={series}
                onOpenLightbox={onOpenLightbox}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 p-4 sm:p-6 rounded-2xl bg-[#e8e2d7] dark:bg-[#0b0b0c] border border-[#121110]/20 dark:border-white/20 text-[#121110] dark:text-[#f2efe9]">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#121110]/15 dark:border-white/15 text-[11px] font-mono opacity-75">
              <span>ZAKARIA YAHIA // 35MM CONTACT SHEET</span>
              <span>{ALL_FRAMES.length} EXPOSURES</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {ALL_FRAMES.map((frame, idx) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => onOpenLightbox(ALL_FRAMES, idx)}
                  className="group text-start rounded-lg bg-[#faf8f4] dark:bg-black border border-[#121110]/15 dark:border-white/15 hover:border-[#d94e28] dark:hover:border-[#e85d35] overflow-hidden transition-all cursor-zoom-in"
                >
                  <div className="flex items-center justify-between px-2.5 py-1.5 text-[10px] font-mono opacity-75 border-b border-[#121110]/10 dark:border-white/10">
                    <span className="text-[#d94e28] dark:text-[#e85d35] font-bold">
                      {String(idx + 1).padStart(2, "0")}A
                    </span>
                    <span>{frame.year}</span>
                  </div>
                  <div className="aspect-square overflow-hidden bg-[#ede8de] dark:bg-zinc-950">
                    <Image
                      src={frame.src}
                      alt={frame.title[lang]}
                      width={frame.width}
                      height={frame.height}
                      loading="lazy"
                      sizes="(max-width: 640px) 48vw, 25vw"
                      draggable={false}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-2.5">
                    <p className="text-xs font-semibold truncate">
                      {frame.title[lang]}
                    </p>
                    <p dir="ltr" className="text-[10px] font-medium opacity-65 truncate mt-0.5 rtl:text-right">
                      {frame.exif}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
