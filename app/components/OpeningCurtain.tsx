"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { COUPLE, INVOCATIONS } from "../data/weddingData";
import { CornerFlourish, GaneshaIcon, SVMonogram } from "./Ornaments";

interface OpeningCurtainProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function OpeningCurtain({ isOpen, onOpen }: OpeningCurtainProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening || isOpen) return;
    setOpening(true);

    // Subtle royal burst of gold, champagne, marigold & crimson petals
    try {
      const palette = ["#C89B3C", "#E6CA85", "#E07A16", "#9B1B30", "#F5E6C8"];
      confetti({
        particleCount: 55,
        spread: 82,
        startVelocity: 28,
        gravity: 0.65,
        ticks: 220,
        origin: { x: 0.5, y: 0.52 },
        colors: palette,
        scalar: 0.95,
      });
      setTimeout(() => {
        confetti({
          particleCount: 28,
          angle: 60,
          spread: 55,
          startVelocity: 24,
          gravity: 0.6,
          origin: { x: 0.12, y: 0.65 },
          colors: palette,
          scalar: 0.85,
        });
        confetti({
          particleCount: 28,
          angle: 120,
          spread: 55,
          startVelocity: 24,
          gravity: 0.6,
          origin: { x: 0.88, y: 0.65 },
          colors: palette,
          scalar: 0.85,
        });
      }, 280);
    } catch {
      // Ignore if canvas unavailable
    }

    onOpen();
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="royal-curtain"
          className="fixed inset-0 z-50 flex overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, delay: 1.15 } }}
          aria-modal="true"
          role="dialog"
          aria-label="Open Wedding Invitation"
        >
          {/* Left velvet gate door */}
          <motion.div
            className="relative w-1/2 h-full velvet-panel-left border-r border-gold/55 shadow-[inset_-12px_0_32px_rgba(0,0,0,0.45)]"
            animate={opening ? { x: "-100%" } : { x: "0%" }}
            exit={{ x: "-100%" }}
            transition={{ duration: 1.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-3 sm:inset-6 border-y border-l border-gold/30 pointer-events-none" />
            <CornerFlourish
              position="tl"
              className="absolute top-3 left-3 sm:top-6 sm:left-6 w-12 h-12 sm:w-20 sm:h-20 opacity-75"
              color="#E6CA85"
            />
            <CornerFlourish
              position="bl"
              className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 w-12 h-12 sm:w-20 sm:h-20 opacity-75"
              color="#E6CA85"
            />
            {/* Intricate vertical seam trim */}
            <div
              className="absolute right-0 top-0 bottom-0 w-1.5 opacity-60"
              style={{
                background:
                  "repeating-linear-gradient(180deg, #E6CA85 0px, #E6CA85 6px, transparent 6px, transparent 14px)",
              }}
            />
          </motion.div>

          {/* Right velvet gate door */}
          <motion.div
            className="relative w-1/2 h-full velvet-panel-right border-l border-gold/55 shadow-[inset_12px_0_32px_rgba(0,0,0,0.45)]"
            animate={opening ? { x: "100%" } : { x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 1.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-3 sm:inset-6 border-y border-r border-gold/30 pointer-events-none" />
            <CornerFlourish
              position="tr"
              className="absolute top-3 right-3 sm:top-6 sm:right-6 w-12 h-12 sm:w-20 sm:h-20 opacity-75"
              color="#E6CA85"
            />
            <CornerFlourish
              position="br"
              className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-20 sm:h-20 opacity-75"
              color="#E6CA85"
            />
            <div
              className="absolute left-0 top-0 bottom-0 w-1.5 opacity-60"
              style={{
                background:
                  "repeating-linear-gradient(180deg, #E6CA85 0px, #E6CA85 6px, transparent 6px, transparent 14px)",
              }}
            />
          </motion.div>

          {/* Centered Invitation Seal & CTA floating over seam */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
            animate={
              opening
                ? { opacity: 0, scale: 1.08, filter: "blur(6px)" }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            exit={{ opacity: 0, scale: 1.08, filter: "blur(6px)" }}
            transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.1 }}
              className="flex flex-col items-center"
            >
              <GaneshaIcon className="w-12 h-12 sm:w-14 sm:h-14 mb-2 drop-shadow-[0_4px_18px_rgba(200,155,60,0.4)]" />
              <p className="font-hindi text-gold-champagne text-sm sm:text-base tracking-wide mb-3">
                {INVOCATIONS.ganeshaHi}
              </p>

              {/* Royal wax seal trigger */}
              <button
                type="button"
                onClick={handleOpen}
                className="pointer-events-auto group relative rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne focus-visible:ring-offset-4 focus-visible:ring-offset-crimson-deep transition-transform duration-700 hover:scale-105 cursor-pointer"
                aria-label="Tap seal to open wedding invitation"
              >
                <span
                  className="absolute -inset-3 rounded-full border border-gold/40 opacity-70 animate-pulse"
                  style={{ animationDuration: "3s" }}
                />
                <SVMonogram
                  size="lg"
                  variant="seal"
                  className="shadow-[0_18px_50px_rgba(0,0,0,0.65),0_0_40px_rgba(200,155,60,0.3)]"
                />
              </button>

              <p className="mt-6 font-hindi-display text-cream text-2xl sm:text-3xl tracking-wide drop-shadow">
                {COUPLE.eventTitleHi}
              </p>
              <h1 className="mt-1 font-display text-gold-foil text-2xl sm:text-4xl font-bold tracking-[0.06em]">
                Siddharth &amp; Vartika
              </h1>
              <p className="mt-2 font-sans text-[11px] sm:text-xs uppercase tracking-[0.26em] text-cream/80">
                {COUPLE.dateEn} · {COUPLE.cityEn}
              </p>

              <button
                type="button"
                onClick={handleOpen}
                className="pointer-events-auto mt-8 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full border border-gold-champagne/80 bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-crimson-deep font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-500 hover:brightness-110 hover:shadow-[0_14px_36px_rgba(200,155,60,0.35)] cursor-pointer"
              >
                <span>Open Invitation</span>
                <span className="font-hindi normal-case tracking-normal text-sm border-l border-crimson-deep/30 pl-2.5">
                  निमंत्रण खोलें
                </span>
              </button>

              <p className="mt-4 font-sans text-[11px] text-cream/60 tracking-wide">
                Tap seal to open with soft instrumental ambience
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
