"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { LangMode } from "../data/weddingData";

interface WeddingHandsLoaderProps {
  lang: LangMode;
  onComplete: () => void;
}

/**
 * Poetic loading intro: illustrated Indian Groom & Bride hands gliding gracefully
 * together into a sacred Panigrahan hand-clasp with a blooming golden aura,
 * then crossfading smoothly into the royal velvet opening curtain.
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
    }, 2650);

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
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] } }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden px-4 select-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 48%, #590B1C 0%, #370510 52%, #1D0208 100%)",
          }}
          aria-live="polite"
          aria-label={isHi ? "शुभ विवाह निमंत्रण लोड हो रहा है" : "Loading wedding invitation"}
        >
          {/* Subtle glowing golden aura center */}
          <motion.div
            className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(242,208,125,0.28) 0%, rgba(200,155,60,0.08) 48%, transparent 72%)",
            }}
            animate={
              joined
                ? { scale: [1, 1.38, 1.2], opacity: [0.65, 1, 0.85] }
                : { scale: 0.85, opacity: 0.45 }
            }
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          {/* Decorative expanding gold rings right when hands meet */}
          {joined && (
            <>
              <motion.span
                className="pointer-events-none absolute w-24 h-24 rounded-full border border-[#F2D588]/70"
                initial={{ scale: 0.4, opacity: 0.9 }}
                animate={{ scale: 3.1, opacity: 0 }}
                transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
              />
              <motion.span
                className="pointer-events-none absolute w-20 h-20 rounded-full border border-[#FFF1C7]/60"
                initial={{ scale: 0.35, opacity: 0.85 }}
                animate={{ scale: 2.3, opacity: 0 }}
                transition={{ duration: 1.05, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
              />
            </>
          )}

          {/* Top tiny invocation */}
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className={`mb-8 text-[#F2D588] tracking-wide ${
              isHi ? "font-hindi text-base sm:text-lg" : "font-serif-regal italic text-lg"
            }`}
          >
            {isHi ? "|| श्री गणेशाय नमः ||" : "|| Shri Ganeshaya Namah ||"}
          </motion.p>

          {/* Groom & Bride Hands Joining Stage */}
          <div className="relative w-full max-w-[440px] h-[190px] sm:h-[220px] flex items-center justify-center">
            <svg
              viewBox="0 0 460 200"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label={isHi ? "वर और वधू के मिलते हाथ" : "Groom and Bride joining hands"}
            >
              <defs>
                {/* Warm graceful skin tones */}
                <linearGradient id="groomSkin" x1="0%" y1="0%" x2="100%" y2="80%">
                  <stop offset="0%" stopColor="#E6B48F" />
                  <stop offset="60%" stopColor="#D79E76" />
                  <stop offset="100%" stopColor="#C4865E" />
                </linearGradient>
                <linearGradient id="brideSkin" x1="100%" y1="0%" x2="0%" y2="80%">
                  <stop offset="0%" stopColor="#EFC3A0" />
                  <stop offset="60%" stopColor="#E2AE86" />
                  <stop offset="100%" stopColor="#CE956D" />
                </linearGradient>
                {/* Groom ivory sherwani cuff */}
                <linearGradient id="sherwaniCuff" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFF7E6" />
                  <stop offset="55%" stopColor="#EEDBB5" />
                  <stop offset="100%" stopColor="#D4BA8A" />
                </linearGradient>
                {/* Bride deep crimson velvet sleeve */}
                <linearGradient id="lehengaSleeve" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#A61D36" />
                  <stop offset="55%" stopColor="#7A0E24" />
                  <stop offset="100%" stopColor="#4F0615" />
                </linearGradient>
                {/* Antique champagne gold */}
                <linearGradient id="handGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF0BA" />
                  <stop offset="48%" stopColor="#D9AE4E" />
                  <stop offset="100%" stopColor="#9C6F1C" />
                </linearGradient>
                {/* Soft shadow under hands */}
                <filter id="handGlow" x="-15%" y="-15%" width="130%" height="130%">
                  <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#140105" floodOpacity="0.65" />
                </filter>
              </defs>

              {/* Soft center sparkle particles bursting upon joining */}
              {joined &&
                [
                  { x: 230, y: 58, r: 3.2, dx: 0, dy: -22 },
                  { x: 204, y: 74, r: 2.4, dx: -16, dy: -16 },
                  { x: 256, y: 74, r: 2.4, dx: 16, dy: -16 },
                  { x: 196, y: 120, r: 2.1, dx: -14, dy: 14 },
                  { x: 264, y: 120, r: 2.1, dx: 14, dy: 14 },
                  { x: 230, y: 142, r: 2.8, dx: 0, dy: 18 },
                ].map((pt, i) => (
                  <motion.circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.r}
                    fill="#FFF0BE"
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1.35, 0.4],
                      x: pt.dx,
                      y: pt.dy,
                    }}
                    transition={{
                      duration: 1.15,
                      delay: 0.05 * i,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                ))}

              {/* LEFT: Groom's Hand (Sherwani cuff + warm palm reaching gracefully right) */}
              <motion.g
                initial={{ x: -135, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                filter="url(#handGlow)"
              >
                {/* Sherwani Sleeve */}
                <path
                  d="M-30 66L92 72L88 134L-30 142Z"
                  fill="url(#sherwaniCuff)"
                  stroke="url(#handGold)"
                  strokeWidth="1.6"
                />
                {/* Gold embroidered cuff trim & maroon piping */}
                <rect x="74" y="71" width="14" height="63" rx="2" fill="url(#handGold)" />
                <rect x="68" y="71" width="5" height="63" fill="#7A0E24" opacity="0.9" />
                <circle cx="81" cy="88" r="2.2" fill="#FFF4CF" />
                <circle cx="81" cy="103" r="2.2" fill="#FFF4CF" />
                <circle cx="81" cy="118" r="2.2" fill="#FFF4CF" />
                {/* Subtle gold embroidery motif on cuff */}
                <path
                  d="M26 88C38 84 48 94 38 104C28 114 40 122 52 116"
                  fill="none"
                  stroke="#C89B3C"
                  strokeWidth="1.4"
                  opacity="0.7"
                />

                {/* Gold Groom Bracelet / Kada */}
                <path
                  d="M93 74C98 92 98 114 91 131"
                  fill="none"
                  stroke="url(#handGold)"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />

                {/* Groom Wrist & Hand clasping tenderly */}
                <path
                  d="M90 80C122 78 148 79 170 84C186 80 202 82 216 86C231 86 244 92 246 101C247 109 238 115 227 115C236 119 239 126 232 132C225 137 212 137 198 134C182 138 164 136 144 131C124 128 106 128 89 129Z"
                  fill="url(#groomSkin)"
                  stroke="#9C6440"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                {/* Groom thumb cradling bride's hand gently */}
                <path
                  d="M164 90C178 78 202 74 221 81C227 83 227 91 219 94C204 99 184 101 168 100"
                  fill="url(#groomSkin)"
                  stroke="#9C6440"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                />
                {/* Subtle finger creases */}
                <path d="M198 112C210 113 220 113 229 114" stroke="#A66D49" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
                <path d="M196 123C208 124 218 125 227 125" stroke="#A66D49" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
                {/* Delicate groom gold signet ring */}
                <rect x="210" y="96" width="8" height="10" rx="2.5" fill="url(#handGold)" stroke="#7B5312" strokeWidth="0.6" />
              </motion.g>

              {/* RIGHT: Bride's Hand (Crimson zardozi sleeve, red-gold chooda bangles, mehendi & haathphool!) */}
              <motion.g
                initial={{ x: 135, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                filter="url(#handGlow)"
              >
                {/* Bridal Crimson Velvet Sleeve */}
                <path
                  d="M490 66L368 72L372 134L490 142Z"
                  fill="url(#lehengaSleeve)"
                  stroke="url(#handGold)"
                  strokeWidth="1.6"
                />
                {/* Zardozi Gold Sleeve Border */}
                <rect x="372" y="71" width="12" height="63" rx="2" fill="url(#handGold)" />
                <path
                  d="M402 80C416 88 416 116 402 126"
                  fill="none"
                  stroke="#E8C974"
                  strokeWidth="1.3"
                  opacity="0.75"
                />

                {/* Bride Wrist & Hand slipping gently into Groom's hand */}
                <path
                  d="M369 82C338 80 310 81 286 86C272 86 254 88 238 94C224 98 214 105 215 113C216 121 226 124 238 122C246 129 258 133 274 132C294 133 316 130 338 127C351 126 361 127 371 128Z"
                  fill="url(#brideSkin)"
                  stroke="#A8704B"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                {/* Subtle bride fingers wrapping delicately over groom's palm */}
                <path
                  d="M242 98C228 100 220 106 222 112C224 117 234 118 248 116"
                  fill="url(#brideSkin)"
                  stroke="#A8704B"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <path
                  d="M250 112C236 115 230 120 233 125C236 130 247 130 261 127"
                  fill="url(#brideSkin)"
                  stroke="#A8704B"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                {/* Delicate bridal Mehendi henna swirls & dots on back of hand */}
                <path
                  d="M312 104C303 97 293 102 296 111C299 119 310 117 312 104Z"
                  fill="#6E2318"
                  opacity="0.58"
                />
                <circle cx="288" cy="106" r="2" fill="#6E2318" opacity="0.62" />
                <circle cx="281" cy="103" r="1.4" fill="#6E2318" opacity="0.58" />
                <circle cx="282" cy="111" r="1.3" fill="#6E2318" opacity="0.55" />
                <path
                  d="M322 96C328 102 328 112 322 118M329 94C334 102 334 113 329 121"
                  fill="none"
                  stroke="#6E2318"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.52"
                />
                {/* Gold Haathphool delicate chain & flower motif */}
                <circle cx="297" cy="107" r="4.2" fill="url(#handGold)" stroke="#7B5312" strokeWidth="0.6" />
                <path
                  d="M293 107L254 104M301 107L342 104"
                  stroke="url(#handGold)"
                  strokeWidth="1.2"
                  strokeDasharray="2 1.8"
                />
                {/* Diamond wedding ring sparkle */}
                <circle cx="250" cy="104" r="3.2" fill="#FFF7DC" stroke="url(#handGold)" strokeWidth="1" />

                {/* Traditional Bridal Chooda (Red & Gold Bangles stack) */}
                {[
                  { x: 364, color: "url(#handGold)", w: 5.5 },
                  { x: 356, color: "#A31630", w: 5.5 },
                  { x: 348, color: "url(#handGold)", w: 4 },
                  { x: 341, color: "#B81D38", w: 5.5 },
                  { x: 334, color: "url(#handGold)", w: 4.5 },
                ].map((b, i) => (
                  <path
                    key={i}
                    d={`M${b.x} 76C${b.x - 4} 93 ${b.x - 4} 113 ${b.x + 1} 129`}
                    fill="none"
                    stroke={b.color}
                    strokeWidth={b.w}
                    strokeLinecap="round"
                  />
                ))}
              </motion.g>

              {/* Soft golden blessing gleam at center clasp when hands join */}
              {joined && (
                <motion.g
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.25, 1], opacity: [0, 1, 0.88] }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  transform="translate(230 96)"
                >
                  <path
                    d="M0 -18C2 -5 5 -2 18 0C5 2 2 5 0 18C-2 5 -5 2 -18 0C-5 -2 -2 -5 0 -18Z"
                    fill="#FFF3C8"
                    opacity="0.92"
                  />
                </motion.g>
              )}
            </svg>
          </div>

          {/* Poetic single-language caption */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45 }}
            className="mt-6 text-center"
          >
            <p
              className={`text-[#FFF3DC] ${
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

          {/* Elegant hairline progress shimmer */}
          <div className="mt-8 w-40 h-[2px] rounded-full bg-[#E8C974]/20 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#C89B3C] via-[#FFF0BE] to-[#C89B3C]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.45, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
