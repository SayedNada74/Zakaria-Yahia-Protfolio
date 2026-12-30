"use client";

import React, { useState } from "react";
import { ALL_FRAMES, PhotoFrame } from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { GallerySection } from "./GallerySection";
import { FilmsSection } from "./FilmsSection";
import { MilestonesSection } from "./MilestonesSection";
import { BookingFooter, ContactModal } from "./BookingFooter";
import { LightboxModal } from "./LightboxModal";

export function PortfolioClient() {
  const [contactOpen, setContactOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    frames: PhotoFrame[];
    index: number | null;
  }>({
    frames: ALL_FRAMES,
    index: null,
  });

  const handleOpenFromHero = (frameId: string) => {
    const idx = ALL_FRAMES.findIndex((f) => f.id === frameId);
    if (idx !== -1) {
      setLightboxState({ frames: ALL_FRAMES, index: idx });
    }
  };

  return (
    <div className="min-h-screen relative">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <main>
        <HeroSection onSelectFrame={handleOpenFromHero} />
        <GallerySection
          onOpenLightbox={(frames, index) =>
            setLightboxState({ frames, index })
          }
        />
        <FilmsSection />
        <MilestonesSection />
        <BookingFooter onOpenContact={() => setContactOpen(true)} />
      </main>

      <LightboxModal
        frames={lightboxState.frames}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onNavigate={(idx) =>
          setLightboxState((prev) => ({ ...prev, index: idx }))
        }
      />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
