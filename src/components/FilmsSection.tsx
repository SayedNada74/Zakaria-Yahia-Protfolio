"use client";

import React, { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Tv, ArrowUpRight, Film } from "lucide-react";
import { PROFILE, SHORT_FILMS, ShortFilm } from "@/data/portfolio";
import { useApp } from "./AppContext";

function FilmPlayerCard({ film }: { film: ShortFilm }) {
  const { lang } = useApp();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
  };

  const isPortrait = film.aspect === "portrait";

  return (
    <article
      className={`rounded-2xl bg-[#faf8f4] dark:bg-[#141416] border border-[#121110]/15 dark:border-white/15 overflow-hidden flex flex-col ${
        isPortrait ? "lg:col-span-5" : "lg:col-span-7"
      }`}
    >
      <div className="px-5 py-3.5 border-b border-[#121110]/12 dark:border-white/12 flex items-center justify-between text-[11px] font-mono text-[#121110] dark:text-[#f2efe9]">
        <span className="flex items-center gap-2 text-[#d94e28] dark:text-[#e85d35]">
          <Film className="w-3.5 h-3.5" />
          <span>{film.number}</span>
        </span>
        <span className="opacity-70">
          {isPortrait ? "9:16 REEL" : "16:9 CINEMA"} · {film.duration}
        </span>
      </div>

      <div className="relative bg-[#ede8de] dark:bg-black flex items-center justify-center overflow-hidden">
        <div
          className={
            isPortrait
              ? "w-full max-w-[270px] aspect-[9/16] mx-auto my-5 rounded-xl overflow-hidden relative border border-white/25 shadow-2xl"
              : "w-full aspect-video relative"
          }
        >
          <video
            ref={videoRef}
            src={film.src}
            preload="metadata"
            playsInline
            controls={playing}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            className="w-full h-full object-cover"
          />

          {!playing && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={`Play ${film.title[lang]}`}
              className="absolute inset-0 bg-black/35 hover:bg-black/20 flex flex-col items-center justify-center gap-3 transition-colors cursor-pointer group"
            >
              <span className="w-16 h-16 rounded-xl bg-[#e85d35] text-white border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                <Play className="w-6 h-6 fill-current ms-0.5" />
              </span>
              <span className="px-3.5 py-1 rounded-md bg-black/80 text-white text-[11px] font-semibold border border-white/20">
                {lang === "en" ? "PLAY FILM" : "تشغيل الفيلم"} ({film.duration})
              </span>
            </button>
          )}

          {playing && (
            <div className="absolute top-3 end-3 flex items-center gap-2 z-10">
              <button
                type="button"
                onClick={togglePlay}
                className="h-8 w-8 rounded-md bg-black/75 text-white border border-white/25 flex items-center justify-center cursor-pointer hover:bg-[#e85d35]"
                aria-label="Pause video"
              >
                <Pause className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="h-8 w-8 rounded-md bg-black/75 text-white border border-white/25 flex items-center justify-center cursor-pointer hover:bg-[#e85d35]"
                aria-label={muted ? "Unmute" : "Mute"}
              >
                {muted ? (
                  <VolumeX className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-3 flex-1 flex flex-col justify-between text-[#121110] dark:text-[#f2efe9]">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium opacity-65">
            <span>{film.subtitle[lang]}</span>
            <span>{film.location[lang]}</span>
          </div>
          <h3
            className={`text-xl font-bold ${
              lang === "ar" ? "font-arabicDisplay" : "font-display"
            }`}
          >
            {film.title[lang]}
          </h3>
          <p className="text-sm text-[#43403b] dark:text-[#c2bdb3] leading-relaxed">
            {film.description[lang]}
          </p>
        </div>

        <div className="pt-3 border-t border-[#121110]/10 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#d94e28] dark:text-[#e85d35]">
          <span>{film.role[lang]}</span>
          <span>{film.year}</span>
        </div>
      </div>
    </article>
  );
}

export function FilmsSection() {
  const { lang } = useApp();

  return (
    <section
      id="films"
      className="scroll-mt-20 py-10 md:py-14 bg-[#e8e2d7] dark:bg-[#0b0b0c] text-[#121110] dark:text-[#f2efe9] border-y border-[#121110]/15 dark:border-white/15 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6">
          <div>
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
                lang === "ar" ? "font-arabicDisplay" : "font-display"
              }`}
            >
              {lang === "en" ? "Short Films & Press" : "أفلام قصيرة وتصوير صحفي"}
            </h2>
          </div>

          <a
            href={PROFILE.tahyaMisrUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center gap-3.5 px-4 sm:px-5 py-3 rounded-xl bg-[#faf8f4] dark:bg-[#141416] text-[#121110] dark:text-[#f2efe9] border border-[#121110]/20 dark:border-white/20 hover:border-[#d94e28] dark:hover:border-[#e85d35] transition-colors"
          >
            <span className="w-10 h-10 rounded-lg bg-[#d94e28] dark:bg-[#e85d35] text-white flex items-center justify-center shrink-0">
              <Tv className="w-5 h-5" />
            </span>
            <div>
              <span
                className={`block text-[10px] font-medium opacity-65 ${
                  lang === "en" ? "uppercase tracking-wider" : ""
                }`}
              >
                {lang === "en" ? "Press Videography" : "التصوير الصحفي"}
              </span>
              <span className="text-sm font-bold flex items-center gap-1">
                <span>
                  {lang === "en"
                    ? "Tahya Misr Website · Video Cameraman"
                    : "مصور فيديو مع موقع تحيا مصر"}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#e85d35] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {SHORT_FILMS.map((film) => (
            <FilmPlayerCard key={film.id} film={film} />
          ))}
        </div>
      </div>
    </section>
  );
}
