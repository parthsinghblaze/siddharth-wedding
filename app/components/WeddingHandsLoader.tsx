"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { LangMode } from "../data/weddingData";

interface WeddingHandsLoaderProps {
  lang: LangMode;
  onComplete: () => void;
}

/**
 * Refined heirloom gold-foil vector intro:
 * Anatomically graceful Groom & Bride hands gliding together in a delicate
 * Panigrahan hand-clasp with crisp engraved line-art, bridal chooda bangles,
 * mehendi mandala, and blooming golden halo rings.
 */
export function WeddingHandsLoader({ lang, onComplete }: WeddingHandsLoaderProps) {
  const [visible, setVisible] = useState(true);
  const [joined, setJoined] = useState(false);
  const isHi = lang === "hi";

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const quick = setTimeout(() => {
        setVisible(false);
      }, 250);
      return () => clearTimeout(quick);
    }

    const joinTimer = setTimeout(() => setJoined(true), 1250);
    const doneTimer = setTimeout(() => {
      setVisible(false);
    }, 2800);

    return () => {
      clearTimeout(joinTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="hands-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.72, ease: [0.4, 0, 0.2, 1] } }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden px-4 select-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 46%, #590A1C 0%, #360510 52%, #1C0208 100%)",
          }}
          aria-live="polite"
          aria-label={isHi ? "शुभ विवाह निमंत्रण लोड हो रहा है" : "Loading wedding invitation"}
        >
          {/* Ambient golden mandala glow behind the clasped hands */}
          <motion.div
            className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(242,213,136,0.24) 0%, rgba(200,155,60,0.08) 44%, transparent 70%)",
            }}
            animate={
              joined
                ? { scale: [1, 1.28, 1.15], opacity: [0.55, 1, 0.85] }
                : { scale: 0.82, opacity: 0.38 }
            }
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          {/* Subtle engraved compass ring behind clasp */}
          <motion.svg
            viewBox="0 0 240 240"
            className="pointer-events-none absolute w-[230px] h-[230px] sm:w-[290px] sm:h-[290px]"
            animate={
              joined
                ? { opacity: 0.38, scale: 1, rotate: 18 }
                : { opacity: 0.14, scale: 0.88, rotate: 0 }
            }
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <circle cx="120" cy="120" r="108" fill="none" stroke="#E8C974" strokeWidth="0.7" strokeDasharray="3 5" />
            <circle cx="120" cy="120" r="92" fill="none" stroke="#E8C974" strokeWidth="0.6" opacity="0.7" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <path
                key={deg}
                d="M120 12L123 22L120 26L117 22Z"
                fill="#F2D588"
                opacity="0.7"
                transform={`rotate(${deg} 120 120)`}
              />
            ))}
          </motion.svg>

          {/* Expanding golden ripples when hands meet */}
          {joined && (
            <>
              <motion.span
                className="pointer-events-none absolute w-24 h-24 rounded-full border border-[#F2D588]/75"
                initial={{ scale: 0.5, opacity: 0.9 }}
                animate={{ scale: 3.1, opacity: 0 }}
                transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
              />
              <motion.span
                className="pointer-events-none absolute w-20 h-20 rounded-full border border-[#FFF4D1]/60"
                initial={{ scale: 0.4, opacity: 0.85 }}
                animate={{ scale: 2.35, opacity: 0 }}
                transition={{ duration: 1.05, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
              />
            </>
          )}

          {/* Top invocation */}
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 0.92, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className={`mb-6 text-[#F2D588] tracking-wide ${
              isHi ? "font-hindi text-base sm:text-lg" : "font-serif-regal italic text-lg sm:text-xl"
            }`}
          >
            {isHi ? "|| श्री गणेशाय नमः ||" : "|| Shri Ganeshaya Namah ||"}
          </motion.p>

          {/* Fine-Art Foil-Engraved Panigrahan Hands SVG */}
          <div className="relative w-full max-w-[460px] h-[185px] sm:h-[215px] flex items-center justify-center">
            <svg
              viewBox="0 0 500 210"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label={isHi ? "वर और वधू के मिलते हाथ" : "Groom and Bride joining hands"}
            >
              <defs>
                <linearGradient id="foilGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF2C4" />
                  <stop offset="45%" stopColor="#E1B857" />
                  <stop offset="100%" stopColor="#A97B23" />
                </linearGradient>
                <linearGradient id="handFillWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6D182B" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#430916" stopOpacity="0.88" />
                </linearGradient>
                <linearGradient id="sherwaniFill" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F5E7C6" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#DEC694" stopOpacity="0.96" />
                </linearGradient>
                <linearGradient id="lehengaFill" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8A142C" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#4E0716" stopOpacity="0.96" />
                </linearGradient>
                <filter id="goldHalo" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3.5" floodColor="#F2D588" floodOpacity="0.28" />
                </filter>
              </defs>

              {/* Soft center floating sparkle motes upon joining */}
              {joined &&
                [
                  { x: 250, y: 42, dx: 0, dy: -18, r: 2.6 },
                  { x: 222, y: 58, dx: -14, dy: -14, r: 2.0 },
                  { x: 278, y: 58, dx: 14, dy: -14, r: 2.0 },
                  { x: 214, y: 152, dx: -12, dy: 12, r: 1.8 },
                  { x: 286, y: 152, dx: 12, dy: 12, r: 1.8 },
                  { x: 250, y: 164, dx: 0, dy: 16, r: 2.4 },
                ].map((pt, i) => (
                  <motion.circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.r}
                    fill="#FFF4CE"
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 0.95, 0],
                      scale: [0, 1.3, 0.4],
                      x: pt.dx,
                      y: pt.dy,
                    }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                ))}

              {/* LEFT: Groom's Hand — Engraved gold-line anatomy with ivory sherwani cuff */}
              <motion.g
                initial={{ x: -125, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                filter="url(#goldHalo)"
              >
                {/* Sherwani cuff sleeve */}
                <path
                  d="M-30 56L84 68C90 88 90 112 81 134L-30 148Z"
                  fill="url(#sherwaniFill)"
                  stroke="url(#foilGold)"
                  strokeWidth="1.8"
                />
                {/* Gold embroidered cuff band */}
                <path
                  d="M66 66L84 68C90 88 90 112 81 134L63 136C72 114 72 88 66 66Z"
                  fill="url(#foilGold)"
                  opacity="0.92"
                />
                {/* Delicate cuff button line */}
                <circle cx="77" cy="84" r="2.2" fill="#3B0510" />
                <circle cx="79" cy="101" r="2.2" fill="#3B0510" />
                <circle cx="77" cy="118" r="2.2" fill="#3B0510" />
                {/* Subtle brocade swirl on sleeve */}
                <path
                  d="M24 85C34 80 42 88 35 97C28 106 38 116 49 110"
                  fill="none"
                  stroke="#9C7122"
                  strokeWidth="1.2"
                  opacity="0.55"
                />

                {/* Groom Wrist & Forehand — graceful refined silhouette */}
                <path
                  d="M84 74C118 76 146 79 166 84C178 78 193 74 209 73C224 72 238 77 245 84C250 89 246 95 239 95C228 95 215 92 204 93C218 96 237 97 254 101C263 103 263 111 255 113C242 115 229 114 218 114C231 116 244 119 252 123C259 127 256 134 248 135C235 136 221 133 210 132C219 136 229 140 236 144C241 148 237 154 228 153C210 151 190 143 166 136C140 129 112 128 81 128Z"
                  fill="url(#handFillWarm)"
                  stroke="url(#foilGold)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Fine engraved knuckle & finger separation lines */}
                <path
                  d="M170 96C184 93 196 92 206 93"
                  fill="none"
                  stroke="url(#foilGold)"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  opacity="0.72"
                />
                <path
                  d="M180 111C195 111 208 112 220 114"
                  fill="none"
                  stroke="url(#foilGold)"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  opacity="0.65"
                />
                <path
                  d="M180 126C192 127 203 129 214 132"
                  fill="none"
                  stroke="url(#foilGold)"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  opacity="0.6"
                />
                {/* Delicate groom gold band ring */}
                <ellipse
                  cx="228"
                  cy="106"
                  rx="2.6"
                  ry="6"
                  transform="rotate(8 228 106)"
                  fill="url(#foilGold)"
                  opacity="0.92"
                />
                {/* Delicate gold kada on wrist */}
                <path
                  d="M91 74C98 92 98 112 89 129"
                  fill="none"
                  stroke="url(#foilGold)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </motion.g>

              {/* RIGHT: Bride's Hand — Slender anatomy, crimson zardozi sleeve, chooda bangles, mehendi & haathphool */}
              <motion.g
                initial={{ x: 125, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                filter="url(#goldHalo)"
              >
                {/* Crimson velvet bridal sleeve */}
                <path
                  d="M530 56L416 68C410 88 410 112 419 134L530 148Z"
                  fill="url(#lehengaFill)"
                  stroke="url(#foilGold)"
                  strokeWidth="1.8"
                />
                {/* Zardozi antique gold sleeve border */}
                <path
                  d="M434 66L416 68C410 88 410 112 419 134L437 136C428 114 428 88 434 66Z"
                  fill="url(#foilGold)"
                  opacity="0.92"
                />
                <path
                  d="M454 80C466 90 466 112 454 124"
                  fill="none"
                  stroke="#F2D588"
                  strokeWidth="1.2"
                  opacity="0.6"
                />

                {/* Graceful slender bridal hand resting delicately into his hand */}
                <path
                  d="M416 80C382 82 356 84 334 89C318 82 300 79 282 81C267 82 254 89 246 97C241 102 245 109 253 108C266 106 279 102 291 102C276 106 259 109 242 114C234 117 236 125 245 125C259 125 273 122 285 121C274 125 262 129 254 134C248 138 252 145 261 144C276 143 292 138 308 134C320 132 332 132 346 132C372 131 395 129 419 126Z"
                  fill="url(#handFillWarm)"
                  stroke="url(#foilGold)"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Delicate curved finger lines on bride's hand */}
                <path
                  d="M322 98C310 99 299 101 290 102"
                  fill="none"
                  stroke="url(#foilGold)"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  opacity="0.72"
                />
                <path
                  d="M312 114C301 116 292 118 283 121"
                  fill="none"
                  stroke="url(#foilGold)"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  opacity="0.65"
                />

                {/* Minimalist luxury Mehendi lotus mandala on back of bride's hand */}
                <g transform="translate(344, 108)" opacity="0.88">
                  <circle cx="0" cy="0" r="9" fill="none" stroke="url(#foilGold)" strokeWidth="0.9" strokeDasharray="1.8 1.8" />
                  <circle cx="0" cy="0" r="4.5" fill="url(#foilGold)" fillOpacity="0.28" stroke="url(#foilGold)" strokeWidth="0.9" />
                  <circle cx="0" cy="0" r="1.5" fill="#FFF2C4" />
                  {/* Delicate Haathphool gold chain linking to ring finger */}
                  <path d="M-9 -1L-76 10" fill="none" stroke="url(#foilGold)" strokeWidth="0.95" strokeDasharray="2 1.6" />
                  <path d="M9 -1L48 -3" fill="none" stroke="url(#foilGold)" strokeWidth="0.95" strokeDasharray="2 1.6" />
                </g>

                {/* Delicate solitaire diamond engagement ring sparkle */}
                <g transform="translate(268, 117)">
                  <circle cx="0" cy="0" r="3.4" fill="#FFF8E2" stroke="url(#foilGold)" strokeWidth="1" />
                  {joined && (
                    <path
                      d="M0 -8L1.2 -1.8L8 0L1.2 1.8L0 8L-1.2 1.8L-8 0L-1.2 -1.8Z"
                      fill="#FFF8E2"
                      opacity="0.85"
                    />
                  )}
                </g>

                {/* Traditional Bridal Chooda Bangles (crisp red & gold stack on slender wrist) */}
                {[
                  { x: 409, color: "url(#foilGold)", w: 3.4 },
                  { x: 402, color: "#B81D38", w: 3.6 },
                  { x: 396, color: "url(#foilGold)", w: 2.6 },
                  { x: 390, color: "#B81D38", w: 3.6 },
                  { x: 384, color: "url(#foilGold)", w: 3.0 },
                ].map((b, i) => (
                  <path
                    key={i}
                    d={`M${b.x} 78C${b.x - 5} 95 ${b.x - 5} 112 ${b.x + 1} 127`}
                    fill="none"
                    stroke={b.color}
                    strokeWidth={b.w}
                    strokeLinecap="round"
                  />
                ))}
              </motion.g>

              {/* Center sacred four-point gold star blooming cleanly above the joined clasp */}
              {joined && (
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.25, 1], opacity: [0, 1, 0.9] }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  transform="translate(250, 56)"
                >
                  <path
                    d="M0 -14C1.4 -4 4 -1.4 14 0C4 1.4 1.4 4 0 14C-1.4 4 -4 1.4 -14 0C-4 -1.4 -1.4 -4 0 -14Z"
                    fill="#FFF3C8"
                  />
                </motion.g>
              )}
            </svg>
          </div>

          {/* Poetic single-language caption */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.38 }}
            className="mt-5 text-center"
          >
            <p
              className={`text-[#FFF4DE] ${
                isHi
                  ? "font-hindi-display text-2xl sm:text-3xl tracking-wide"
                  : "font-serif-regal italic text-2xl sm:text-3xl"
              }`}
            >
              {isHi ? "सिद्धार्थ एवं वर्तिका" : "Siddharth & Vartika"}
            </p>
            <p
              className={`mt-1.5 text-[#E8C974] ${
                isHi
                  ? "font-hindi text-sm tracking-wide"
                  : "font-sans text-[11px] uppercase tracking-[0.26em]"
              }`}
            >
              {isHi ? "शुभ पाणिग्रहण संस्कार" : "Two Hands, One Promise"}
            </p>
          </motion.div>

          {/* Hairline gold loading shimmer */}
          <div className="mt-7 w-40 h-[2px] rounded-full bg-[#E8C974]/22 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#C89B3C] via-[#FFF0BE] to-[#C89B3C]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.6, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
