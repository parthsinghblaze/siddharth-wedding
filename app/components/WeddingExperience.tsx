"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import Lenis from "lenis";
import type { LangMode } from "../data/weddingData";
import { WeddingHandsLoader } from "./WeddingHandsLoader";
import { OpeningCurtain } from "./OpeningCurtain";
import { HeroSection } from "./HeroSection";
import { InvitationSection } from "./InvitationSection";
import { EventsSection } from "./EventsSection";
import { FamilySection } from "./FamilySection";
import { VenueFooter } from "./VenueFooter";
import {
  AmbientAudioButton,
  type AmbientAudioHandle,
} from "./AmbientAudioButton";
import { PetalScrollTrail } from "./PetalScrollTrail";

const LANG_OPTIONS: { id: LangMode; label: string }[] = [
  { id: "hi", label: "हिन्दी" },
  { id: "en", label: "EN" },
];

export function WeddingExperience() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [lang, setLang] = useState<LangMode>("en");
  const audioRef = useRef<AmbientAudioHandle | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize buttery, weighty smooth scrolling with Lenis once on mount
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.stop();

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (curtainOpen) {
      lenis.start();
    } else {
      lenis.stop();
    }
  }, [curtainOpen]);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleOpenCurtain = () => {
    setCurtainOpen(true);
    // Start subtle instrumental ambience on user gesture (can be muted anytime)
    audioRef.current?.startAudio();
  };

  const handleScrollToEvents = () => {
    const el = document.getElementById("events");
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip">
        {/* Groom & Bride hands joining loading animation on initial load */}
        {!loaderDone && (
          <WeddingHandsLoader
            lang={lang}
            onComplete={handleLoaderComplete}
          />
        )}

        {/* Opening maroon velvet gate curtain */}
        <OpeningCurtain
          isOpen={curtainOpen}
          onOpen={handleOpenCurtain}
          lang={lang}
          onLangChange={setLang}
        />

        {/* Discreet floating language switcher (हिन्दी / EN) */}
        {curtainOpen && (
          <div
            className="fixed top-4 right-4 z-40 inline-flex items-center p-1 rounded-full bg-crimson-deep/85 border border-gold/55 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md"
            role="group"
            aria-label="Choose invitation language"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`px-3.5 py-1 rounded-full font-sans text-[11px] font-semibold transition-all duration-300 cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-crimson-deep shadow-xs"
                      : "text-cream/80 hover:text-gold-champagne"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Main royal wedding invitation flow */}
        <main>
          <HeroSection lang={lang} onScrollToEvents={handleScrollToEvents} />
          <InvitationSection lang={lang} />
          <EventsSection lang={lang} />
          <FamilySection lang={lang} />
        </main>

        <VenueFooter lang={lang} />

        {/* Floating flower petal scroll & touch trail */}
        <PetalScrollTrail active={curtainOpen} />

        {/* Floating wedding soundtrack toggle */}
        <AmbientAudioButton ref={audioRef} />
      </div>
    </MotionConfig>
  );
}
