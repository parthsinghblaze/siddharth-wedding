"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import type { LangMode } from "../data/weddingData";

interface WeddingHandsLoaderProps {
  lang: LangMode;
  onComplete: () => void;
}

const SPARKLES = [
  { angle: -90, dist: 120, delay: 0.0, size: 5 },
  { angle: -55, dist: 132, delay: 0.06, size: 4 },
  { angle: -125, dist: 132, delay: 0.08, size: 4 },
  { angle: -20, dist: 148, delay: 0.12, size: 3.5 },
  { angle: -160, dist: 148, delay: 0.14, size: 3.5 },
  { angle: 25, dist: 136, delay: 0.1, size: 3.8 },
  { angle: 155, dist: 136, delay: 0.12, size: 3.8 },
  { angle: 65, dist: 124, delay: 0.07, size: 4.2 },
  { angle: 115, dist: 124, delay: 0.09, size: 4.2 },
  { angle: 90, dist: 116, delay: 0.04, size: 5 },
];

/**
 * Cinematic Royal Union loading intro:
 * Uses the bespoke Nano Banana watercolor portraits of Siddharth & Vartika
 * gliding together inside antique-gold medallions, united by an interlocking
 * gold emblem, blooming aura rings, and floating golden sparkles.
 */
export function WeddingHandsLoader({ lang, onComplete }: WeddingHandsLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [united, setUnited] = useState(false);
  const isHi = lang === "hi";

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const quick = setTimeout(() => setVisible(false), 250);
      return () => clearTimeout(quick);
    }

    const uniteTimer = setTimeout(() => setUnited(true), 1200);
    const doneTimer = setTimeout(() => setVisible(false), 3050);

    return () => {
      clearTimeout(uniteTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="royal-union-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.78, ease: [0.4, 0, 0.2, 1] } }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden px-4 select-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, #5C0A1B 0%, #370510 52%, #1B0208 100%)",
          }}
          aria-live="polite"
          aria-label={isHi ? "शुभ विवाह निमंत्रण लोड हो रहा है" : "Loading wedding invitation"}
        >
          {/* Faint rotating antique-gold mandala halo */}
          <motion.svg
            viewBox="0 0 360 360"
            className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px]"
            initial={{ opacity: 0.08, scale: 0.88, rotate: 0 }}
            animate={{ opacity: united ? 0.22 : 0.12, scale: united ? 1.06 : 0.94, rotate: 28 }}
            transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <circle cx="180" cy="180" r="168" fill="none" stroke="#E8C974" strokeWidth="0.9" strokeDasharray="4 6" />
            <circle cx="180" cy="180" r="146" fill="none" stroke="#E8C974" strokeWidth="0.8" />
            <circle cx="180" cy="180" r="112" fill="none" stroke="#E8C974" strokeWidth="0.6" strokeDasharray="2 4" />
            {Array.from({ length: 16 }, (_, i) => i * 22.5).map((deg) => (
              <path
                key={deg}
                d="M180 18C188 38 188 54 180 70C172 54 172 38 180 18Z"
                fill="none"
                stroke="#F2D588"
                strokeWidth="0.8"
                opacity="0.7"
                transform={`rotate(${deg} 180 180)`}
              />
            ))}
          </motion.svg>

          {/* Warm golden radial glow blooming behind the united couple */}
          <motion.div
            className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(244,217,141,0.34) 0%, rgba(200,155,60,0.12) 45%, transparent 72%)",
            }}
            animate={
              united
                ? { scale: [0.95, 1.38, 1.2], opacity: [0.5, 1, 0.85] }
                : { scale: 0.78, opacity: 0.32 }
            }
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          {/* Top invocation */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 0.95, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`mb-7 text-[#F2D588] tracking-wide ${
              isHi ? "font-hindi text-lg sm:text-xl" : "font-serif-regal italic text-xl sm:text-2xl"
            }`}
          >
            {isHi ? "|| श्री गणेशाय नमः ||" : "|| Shri Ganeshaya Namah ||"}
          </motion.p>

          {/* Union Stage: Groom & Bride Arched Gold Medallions Gliding Together */}
          <div className="relative flex items-center justify-center w-full max-w-[380px] sm:max-w-[440px] h-[200px] sm:h-[235px]">
            {/* Expanding golden pulse rings when medallions unite */}
            {united && (
              <>
                <motion.span
                  className="pointer-events-none absolute w-36 h-36 rounded-full border border-[#F4D98D]/75"
                  initial={{ scale: 0.65, opacity: 0.95 }}
                  animate={{ scale: 2.55, opacity: 0 }}
                  transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                />
                <motion.span
                  className="pointer-events-none absolute w-32 h-32 rounded-full border border-[#FFF3CE]/60"
                  initial={{ scale: 0.55, opacity: 0.85 }}
                  animate={{ scale: 1.95, opacity: 0 }}
                  transition={{ duration: 1.15, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                />
              </>
            )}

            {/* Golden sparkle burst on union */}
            {united &&
              SPARKLES.map((s, idx) => {
                const rad = (s.angle * Math.PI) / 180;
                const tx = Math.cos(rad) * s.dist;
                const ty = Math.sin(rad) * s.dist;
                return (
                  <motion.span
                    key={idx}
                    className="pointer-events-none absolute rounded-full bg-[#FFF2C4] shadow-[0_0_10px_#F4D98D]"
                    style={{ width: s.size, height: s.size }}
                    initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                    animate={{ x: tx, y: ty, scale: [0, 1.4, 0.2], opacity: [0, 1, 0] }}
                    transition={{
                      duration: 1.25,
                      delay: s.delay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    aria-hidden="true"
                  />
                );
              })}

            {/* Groom portrait medallion (glides smoothly from left) */}
            <motion.div
              initial={{ x: -135, opacity: 0, rotate: -6, scale: 0.9 }}
              animate={{ x: -64, opacity: 1, rotate: -2, scale: 1 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute w-[136px] h-[170px] sm:w-[162px] sm:h-[202px] arch-card p-[3px] bg-gradient-to-b from-[#FFF0BE] via-[#D4A442] to-[#8C6117] shadow-[0_18px_46px_rgba(0,0,0,0.6)]"
            >
              <div className="relative w-full h-full arch-card overflow-hidden bg-[#FDF8EE]">
                <Image
                  src="/images/groom-portrait.jpg"
                  alt="Siddharth Singh"
                  fill
                  priority
                  sizes="170px"
                  className="object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 42%, transparent 56%, rgba(62,8,20,0.28) 100%)",
                  }}
                />
              </div>
            </motion.div>

            {/* Bride portrait medallion (glides smoothly from right) */}
            <motion.div
              initial={{ x: 135, opacity: 0, rotate: 6, scale: 0.9 }}
              animate={{ x: 64, opacity: 1, rotate: 2, scale: 1 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute w-[136px] h-[170px] sm:w-[162px] sm:h-[202px] arch-card p-[3px] bg-gradient-to-b from-[#FFF0BE] via-[#D4A442] to-[#8C6117] shadow-[0_18px_46px_rgba(0,0,0,0.6)]"
            >
              <div className="relative w-full h-full arch-card overflow-hidden bg-[#FDF8EE]">
                <Image
                  src="/images/bride-portrait.jpg"
                  alt="Vartika Singh"
                  fill
                  priority
                  sizes="170px"
                  className="object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 42%, transparent 56%, rgba(62,8,20,0.28) 100%)",
                  }}
                />
              </div>
            </motion.div>

            {/* Center interlocking gold wedding crest blooming as portraits meet */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={
                united
                  ? { scale: [0, 1.18, 1], opacity: 1 }
                  : { scale: 0, opacity: 0 }
              }
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#3A0510] border-2 border-[#F4D98D] shadow-[0_10px_28px_rgba(0,0,0,0.65),0_0_24px_rgba(244,217,141,0.45)]"
            >
              <span className="font-display text-lg sm:text-xl font-bold tracking-[0.06em] text-[#FFF1C4] pl-[0.06em]">
                SV
              </span>
            </motion.div>
          </div>

          {/* Animated gold divider line drawing outward */}
          <div className="mt-6 flex items-center justify-center gap-3 w-52">
            <motion.span
              className="h-px flex-1 bg-gradient-to-r from-transparent to-[#F2D588]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: united ? 1 : 0.2 }}
              style={{ transformOrigin: "right" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.span
              className="w-2 h-2 rotate-45 bg-[#F2D588]"
              initial={{ scale: 0 }}
              animate={{ scale: united ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            />
            <motion.span
              className="h-px flex-1 bg-gradient-to-l from-transparent to-[#F2D588]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: united ? 1 : 0.2 }}
              style={{ transformOrigin: "left" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Refined typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35 }}
            className="mt-4 text-center"
          >
            <p
              className={`text-[#FFF4DE] ${
                isHi
                  ? "font-hindi-display text-3xl sm:text-4xl tracking-wide"
                  : "font-display text-2xl sm:text-3xl font-bold tracking-[0.04em]"
              }`}
            >
              {isHi ? "सिद्धार्थ एवं वर्तिका" : "Siddharth & Vartika"}
            </p>
            <p
              className={`mt-2 text-[#E8C974] ${
                isHi
                  ? "font-hindi text-base sm:text-lg tracking-wide"
                  : "font-sans text-xs sm:text-sm uppercase tracking-[0.22em]"
              }`}
            >
              {isHi ? "शुभ विवाह · 19 जनवरी 2027" : "Two Hearts · One Eternal Promise"}
            </p>
          </motion.div>

          {/* Hairline gold loading shimmer */}
          <div className="mt-7 w-40 h-[2px] rounded-full bg-[#E8C974]/22 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#C89B3C] via-[#FFF0BE] to-[#C89B3C]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.85, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
