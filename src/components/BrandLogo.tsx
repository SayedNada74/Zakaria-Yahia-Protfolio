"use client";

import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "badge" | "adaptive";
  className?: string;
}

export function BrandLogo({
  variant = "adaptive",
  className = "",
}: BrandLogoProps) {
  if (variant === "badge") {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#faf8f4] dark:bg-[#1a1a1d] border border-[#121110]/20 dark:border-white/20 px-2.5 py-1.5 shrink-0 transition-colors ${className}`}
      >
        <Image
          src="/media/zys-logo.png"
          alt="ZYS Logo"
          width={1199}
          height={832}
          priority
          draggable={false}
          className="h-5 w-auto object-contain invert contrast-125 dark:invert-0 dark:contrast-100 transition-[filter] duration-300"
        />
      </span>
    );
  }

  return (
    <Image
      src="/media/zys-logo.png"
      alt="ZYS Logo"
      width={1199}
      height={832}
      draggable={false}
      className={`object-contain invert contrast-125 dark:invert-0 dark:contrast-100 transition-[filter] duration-300 ${className}`}
    />
  );
}
