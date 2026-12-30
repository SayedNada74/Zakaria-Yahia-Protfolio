"use client";

import React from "react";
import {
  Award,
  ExternalLink,
  Camera,
  Smartphone,
  Tv,
  Compass,
  Briefcase,
} from "lucide-react";
import { MILESTONES, Milestone } from "@/data/portfolio";
import { useApp } from "./AppContext";

function getMilestoneIcon(item: Milestone) {
  if (item.id === "tahya-misr") return Tv;
  if (
    item.id === "realme-14" ||
    item.id === "oppo-reno15" ||
    item.id === "vivo-v70fe"
  )
    return Smartphone;
  if (item.id === "rouh-masreya") return Compass;
  if (item.id === "freelance-trends") return Briefcase;
  if (item.highlight) return Award;
  return Camera;
}

export function MilestonesSection() {
  const { lang } = useApp();

  return (
    <section id="honors" className="scroll-mt-20 py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-5 border-b border-[#121110]/15 dark:border-white/15">
          <h2
            className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
              lang === "ar" ? "font-arabicDisplay" : "font-display"
            }`}
          >
            {lang === "en"
              ? "Press, Brands & Milestones"
              : "الشغل، المعارض، والجوائز"}
          </h2>
        </div>

        {/* Clean 3-Column Card Grid */}
        <div className="pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MILESTONES.map((item) => {
            const Icon = getMilestoneIcon(item);
            return (
              <article
                key={item.id}
                className="rounded-2xl arch-plate p-5 sm:p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 bg-[#d94e28] text-white border-[#d94e28] dark:bg-[#e85d35] dark:border-[#e85d35]">
                      <Icon className="w-4 h-4" />
                    </span>

                    <div className="flex items-center gap-2 text-[11px] font-medium opacity-75">
                      <span className="font-mono text-[#d94e28] dark:text-[#e85d35] font-bold">
                        {item.index}
                      </span>
                      <span>·</span>
                      <span>{item.year}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span
                      className={`block text-[11px] font-medium opacity-65 ${
                        lang === "en" ? "uppercase tracking-wider" : ""
                      }`}
                    >
                      {item.category[lang]}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p className="text-xs font-semibold text-[#1e40af] dark:text-[#6085f7]">
                      {item.subtitle[lang]}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#43403b] dark:text-[#c2bdb3] leading-relaxed">
                    {item.detail[lang]}
                  </p>
                </div>

                {item.links && item.links.length > 0 && (
                  <div className="pt-3 border-t border-[#121110]/10 dark:border-white/10 flex flex-wrap gap-2">
                    {item.links.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f3f0ea] dark:bg-[#0b0b0c] border border-[#121110]/20 dark:border-white/20 hover:bg-[#d94e28] hover:text-white hover:border-[#d94e28] text-[11px] font-semibold transition-colors"
                      >
                        <span>{lnk.label[lang]}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
