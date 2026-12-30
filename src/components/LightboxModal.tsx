"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Smartphone,
  ExternalLink,
  Camera,
} from "lucide-react";
import { PhotoFrame } from "@/data/portfolio";
import { useApp } from "./AppContext";

interface LightboxModalProps {
  frames: PhotoFrame[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({
  frames,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const { lang, dir } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isOpen = activeIndex !== null && frames[activeIndex] !== undefined;
  const frame = isOpen ? frames[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    [activeIndex - 1, activeIndex + 1].forEach((idx) => {
      const target = frames[idx];
      if (target) {
        const img = new window.Image();
        img.src = target.src;
      }
    });
  }, [isOpen, activeIndex, frames]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        const next = dir === "rtl" ? activeIndex - 1 : activeIndex + 1;
        if (next >= 0 && next < frames.length) onNavigate(next);
      }
      if (e.key === "ArrowLeft") {
        const next = dir === "rtl" ? activeIndex + 1 : activeIndex - 1;
        if (next >= 0 && next < frames.length) onNavigate(next);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, activeIndex, frames.length, dir, onClose, onNavigate]);

  if (!mounted || !isOpen || !frame || activeIndex === null) return null;

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < frames.length - 1;

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={frame.title[lang]}
      dir={dir}
      className="fixed inset-0 z-[99999] bg-[#0b0b0c]/96 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6 animate-modal-in"
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between text-[#f2efe9] pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-xs">
          <span className="px-3 py-1 rounded-md bg-white/10 border border-white/15 font-mono">
            NO. {frame.frameNumber} / {String(frames.length).padStart(2, "0")}
          </span>
          <span className="hidden sm:inline opacity-75 font-medium">{frame.device}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="h-10 w-10 rounded-lg bg-[#f2efe9] text-[#121110] hover:bg-[#e85d35] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label={lang === "en" ? "Close lightbox" : "إغلاق العارض"}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-center max-w-7xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lg:col-span-8 relative h-full max-h-[48vh] sm:max-h-[58vh] lg:max-h-[78vh] flex items-center justify-center bg-black rounded-xl border border-white/15 overflow-hidden p-2 sm:p-4">
          <img
            src={frame.src}
            alt={frame.title[lang]}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            draggable={false}
            className="max-h-full max-w-full object-contain rounded select-none pointer-events-none"
          />

          {hasPrev && (
            <button
              type="button"
              onClick={() => onNavigate(activeIndex - 1)}
              className="absolute start-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-lg bg-[#121110]/85 hover:bg-[#e85d35] text-white border border-white/25 flex items-center justify-center transition-all cursor-pointer"
              aria-label={lang === "en" ? "Previous frame" : "الصورة السابقة"}
            >
              {dir === "rtl" ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <ChevronLeft className="w-5 h-5" />
              )}
            </button>
          )}
          {hasNext && (
            <button
              type="button"
              onClick={() => onNavigate(activeIndex + 1)}
              className="absolute end-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-lg bg-[#121110]/85 hover:bg-[#e85d35] text-white border border-white/25 flex items-center justify-center transition-all cursor-pointer"
              aria-label={lang === "en" ? "Next frame" : "الصورة التالية"}
            >
              {dir === "rtl" ? (
                <ChevronLeft className="w-5 h-5" />
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </button>
          )}
        </div>

        <aside className="lg:col-span-4 bg-[#141416] border border-white/15 rounded-xl p-5 sm:p-6 text-[#f2efe9] space-y-4 max-h-[30vh] lg:max-h-[78vh] overflow-y-auto">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#e85d35] uppercase tracking-wider">
            <span>{frame.year}</span>
            <span>ARCHIVE #{frame.frameNumber}</span>
          </div>

          <h3
            className={`text-xl sm:text-2xl font-bold leading-snug ${
              lang === "ar" ? "font-arabicDisplay" : "font-display"
            }`}
          >
            {frame.title[lang]}
          </h3>

          <div className="pt-3 border-t border-white/10 space-y-2.5 text-xs">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#e85d35] shrink-0" />
              <span>{frame.location[lang]}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Smartphone className="w-4 h-4 text-[#e85d35] shrink-0" />
              <span>{frame.device}</span>
            </div>
            <div className="flex items-center gap-2.5 font-medium text-[#c2bdb3]">
              <Camera className="w-4 h-4 text-[#e85d35] shrink-0" />
              <span dir="ltr">{frame.exif}</span>
            </div>
          </div>

          {frame.instagramUrl && (
            <div className="pt-3">
              <a
                href={frame.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-4 rounded-lg bg-[#e85d35] text-white hover:bg-[#f2efe9] hover:text-[#121110] font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {lang === "en"
                    ? "View Original Post on Instagram"
                    : "شاهد البوست الأصلي على إنستجرام"}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </aside>
      </div>

      <div
        className="pt-3 flex items-center justify-center gap-2 overflow-x-auto scrollbar-none"
        onClick={(e) => e.stopPropagation()}
      >
        {frames.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(idx)}
            className={`relative w-11 h-11 rounded-md overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
              idx === activeIndex
                ? "border-[#e85d35] scale-110 opacity-100"
                : "border-transparent opacity-45 hover:opacity-80"
            }`}
            aria-label={item.title[lang]}
          >
            <img
              src={item.src}
              alt=""
              className="w-full h-full object-cover"
              draggable={false}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
