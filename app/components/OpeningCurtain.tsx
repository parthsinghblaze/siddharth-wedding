"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { COUPLE, INVOCATIONS, type LangMode } from "../data/weddingData";
import { CornerFlourish, GaneshaIcon, LotusDivider, SVMonogram } from "./Ornaments";

interface OpeningCurtainProps {
  isOpen: boolean;
  onOpen: () => void;
  lang: LangMode;
  onLangChange: (lang: LangMode) => void;
}

export function OpeningCurtain({
  isOpen,
  onOpen,
  lang,
  onLangChange,
}: OpeningCurtainProps) {
  const [opening, setOpening] = useState(false);
  const isHi = lang === "hi";

  const handleOpen = () => {
    if (opening || isOpen) return;
    setOpening(true);

    // Subtle royal shower of gold, champagne, marigold & crimson petals
    try {
      const palette = ["#C89B3C", "#F2D588", "#E07A16", "#9B1B30", "#FFF4DE"];
      confetti({
        particleCount: 55,
        spread: 84,
        startVelocity: 28,
        gravity: 0.62,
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
          gravity: 0.58,
          origin: { x: 0.14, y: 0.66 },
          colors: palette,
          scalar: 0.85,
        });
        confetti({
          particleCount: 28,
          angle: 120,
          spread: 55,
          startVelocity: 24,
          gravity: 0.58,
          origin: { x: 0.86, y: 0.66 },
          colors: palette,
          scalar: 0.85,
        });
      }, 260);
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
          aria-label={isHi ? "विवाह निमंत्रण खोलें" : "Open Wedding Invitation"}
        >
          {/* Left royal wine-velvet door — smooth, cohesive gradient (no clashing stripes) */}
          <motion.div
            className="relative w-1/2 h-full border-r border-[#DFB962]/45 shadow-[inset_-18px_0_42px_rgba(0,0,0,0.45)]"
            style={{
              background:
                "radial-gradient(circle at 100% 50%, rgba(122, 18, 40, 0.58) 0%, transparent 58%), linear-gradient(160deg, #2B030C 0%, #4C0716 48%, #2E030D 100%)",
            }}
            animate={opening ? { x: "-100%" } : { x: "0%" }}
            exit={{ x: "-100%" }}
            transition={{ duration: 1.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-3 sm:inset-6 border-y border-l border-[#DFB962]/28 pointer-events-none" />
            <CornerFlourish
              position="tl"
              className="absolute top-3 left-3 sm:top-6 sm:left-6 w-12 h-12 sm:w-20 sm:h-20 opacity-80"
              color="#E8C974"
            />
            <CornerFlourish
              position="bl"
              className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 w-12 h-12 sm:w-20 sm:h-20 opacity-80"
              color="#E8C974"
            />
          </motion.div>

          {/* Right royal wine-velvet door */}
          <motion.div
            className="relative w-1/2 h-full border-l border-[#DFB962]/45 shadow-[inset_18px_0_42px_rgba(0,0,0,0.45)]"
            style={{
              background:
                "radial-gradient(circle at 0% 50%, rgba(122, 18, 40, 0.58) 0%, transparent 58%), linear-gradient(200deg, #2B030C 0%, #4C0716 48%, #2E030D 100%)",
            }}
            animate={opening ? { x: "100%" } : { x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 1.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-3 sm:inset-6 border-y border-r border-[#DFB962]/28 pointer-events-none" />
            <CornerFlourish
              position="tr"
              className="absolute top-3 right-3 sm:top-6 sm:right-6 w-12 h-12 sm:w-20 sm:h-20 opacity-80"
              color="#E8C974"
            />
            <CornerFlourish
              position="br"
              className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-20 sm:h-20 opacity-80"
              color="#E8C974"
            />
          </motion.div>

          {/* Clean top-right language switcher tucked away from the hero plaque */}
          <motion.div
            className="fixed top-5 right-5 z-20"
            animate={opening ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <div
              className="inline-flex items-center p-1 rounded-full bg-[#24020A]/85 border border-[#DFB962]/55 shadow-lg"
              role="group"
              aria-label="Choose invitation language"
            >
              <button
                type="button"
                onClick={() => onLangChange("hi")}
                className={`px-3.5 py-1 rounded-full font-hindi text-xs transition-all cursor-pointer ${
                  isHi
                    ? "bg-gradient-to-r from-[#C89B3C] via-[#F2D588] to-[#C89B3C] text-[#2B030C] font-semibold"
                    : "text-[#FFF4DE]/80 hover:text-[#F2D588]"
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => onLangChange("en")}
                className={`px-3.5 py-1 rounded-full font-sans text-[11px] font-semibold transition-all cursor-pointer ${
                  !isHi
                    ? "bg-gradient-to-r from-[#C89B3C] via-[#F2D588] to-[#C89B3C] text-[#2B030C]"
                    : "text-[#FFF4DE]/80 hover:text-[#F2D588]"
                }`}
              >
                EN
              </button>
            </div>
          </motion.div>

          {/* Centered Sanctuary Arch Plaque — calm dark velvet backing so every word pops */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center px-5 py-12 pointer-events-none"
            animate={
              opening
                ? { opacity: 0, scale: 1.06, filter: "blur(5px)" }
                : { opacity: 1, scale: 1, filter: "blur(0px)" }
            }
            exit={{ opacity: 0, scale: 1.06, filter: "blur(5px)" }}
            transition={{ duration: 0.72, ease: [0.4, 0, 0.2, 1] }}
          >
            <div
              className="pointer-events-auto relative w-full max-w-[390px] sm:max-w-[430px] arch-card px-7 pt-11 pb-9 sm:px-10 sm:pt-13 sm:pb-11 text-center border border-[#DFB962]/65 shadow-[0_28px_80px_rgba(0,0,0,0.68),0_0_48px_rgba(200,155,60,0.16)]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(62, 8, 20, 0.96) 0%, rgba(44, 5, 14, 0.97) 60%, rgba(32, 3, 10, 0.98) 100%)",
              }}
            >
              {/* Inner hairline gold arch frame */}
              <div
                className="pointer-events-none absolute inset-2.5 arch-card border border-[#F2D588]/28"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Ganesha emblem + single-language invocation */}
                <GaneshaIcon className="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_4px_16px_rgba(242,213,136,0.3)]" />
                <p
                  className={`mt-2 text-[#F2D588] tracking-wide ${
                    isHi ? "font-hindi text-base sm:text-lg" : "font-serif-regal italic text-xl sm:text-2xl"
                  }`}
                >
                  {isHi ? INVOCATIONS.ganeshaHi : INVOCATIONS.ganeshaEn}
                </p>

                {/* Cohesive SV gold wax-seal trigger */}
                <button
                  type="button"
                  onClick={handleOpen}
                  className="mt-5 group relative rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2D588] focus-visible:ring-offset-4 focus-visible:ring-offset-[#2B030C] transition-transform duration-500 hover:scale-105 cursor-pointer"
                  aria-label={isHi ? "निमंत्रण खोलने के लिए मुहर दबाएँ" : "Tap seal to open wedding invitation"}
                >
                  <span
                    className="absolute -inset-2.5 rounded-full border border-[#F2D588]/38 opacity-75 animate-pulse"
                    style={{ animationDuration: "3.2s" }}
                  />
                  <SVMonogram
                    size="md"
                    variant="seal"
                    className="shadow-[0_14px_38px_rgba(0,0,0,0.6),0_0_28px_rgba(223,185,98,0.28)]"
                  />
                </button>

                <LotusDivider variant="light" className="my-5 max-w-[240px]" />

                {/* Harmonious high-contrast Warm Ivory + Champagne Gold Typography */}
                {isHi ? (
                  <>
                    <p className="font-hindi text-[#F2D588] text-base sm:text-lg tracking-wide">
                      {COUPLE.eventTitleHi}
                    </p>
                    <h1 className="mt-1.5 font-hindi-display text-[#FFF4DE] text-4xl sm:text-[3rem] leading-[1.18] tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                      सिद्धार्थ <span className="text-[#E8C974] mx-1 font-hindi text-2xl sm:text-3xl">एवं</span> वर्तिका
                    </h1>
                    <p className="mt-3 font-hindi text-base sm:text-lg text-[#FFEED2]/88">
                      {COUPLE.dateHi} · {COUPLE.cityHi}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.26em] text-[#F2D588]">
                      {COUPLE.eventTitleEn}
                    </p>
                    <h1 className="mt-2 font-display text-[#FFF4DE] text-[2.1rem] sm:text-[2.6rem] font-bold leading-[1.18] tracking-[0.04em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
                      Siddharth
                      <span className="block font-serif-regal italic font-normal text-[#E8C974] text-2xl sm:text-3xl my-0.5">
                        &amp;
                      </span>
                      Vartika
                    </h1>
                    <p className="mt-3 font-sans text-xs sm:text-sm uppercase tracking-[0.18em] text-[#FFEED2]/88">
                      {COUPLE.dateEn} · {COUPLE.cityEn}
                    </p>
                  </>
                )}

                {/* Solid Champagne-Gold CTA with crisp wine-maroon ink */}
                <button
                  type="button"
                  onClick={handleOpen}
                  className={`mt-7 inline-flex items-center justify-center px-9 py-4 rounded-full bg-gradient-to-r from-[#C99B3B] via-[#F4D98D] to-[#C99B3B] text-[#2B030C] border border-[#FFF2CA]/70 shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_24px_rgba(223,185,98,0.22)] transition-all duration-400 hover:brightness-110 hover:scale-[1.03] cursor-pointer ${
                    isHi
                      ? "font-hindi text-lg font-bold tracking-wide"
                      : "font-sans text-sm font-bold uppercase tracking-[0.2em]"
                  }`}
                >
                  {isHi ? "निमंत्रण खोलें" : "Open Invitation"}
                </button>

                <p
                  className={`mt-3.5 text-[#FFEED2]/70 ${
                    isHi ? "font-hindi text-sm" : "font-sans text-xs tracking-wide"
                  }`}
                >
                  {isHi
                    ? "मधुर संगीत के साथ पत्रिका खोलने हेतु क्लिक करें"
                    : "Tap to enter with soft instrumental ambience"}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
