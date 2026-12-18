"use client";

import React from "react";
import { motion } from "motion/react";
import { Heart, Music, Sparkles } from "./Icons";
import {
  BAL_AGRAH,
  DARSHANABHILASHI,
  VINIT,
  type LangMode,
} from "../data/weddingData";
import { CornerFlourish, LotusDivider, MandalaWatermark } from "./Ornaments";

export function FamilySection({ lang }: { lang: LangMode }) {
  const showHi = lang === "both" || lang === "hi";
  const showEn = lang === "both" || lang === "en";

  return (
    <section
      id="family"
      className="relative overflow-hidden bg-ivory text-espresso paper-grain py-20 sm:py-28 px-4 sm:px-6"
    >
      {/* Subtle rotating mandala watermark behind family cards */}
      <MandalaWatermark
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] sm:w-[700px] sm:h-[700px] opacity-[0.06] animate-spin-slower-reverse"
        stroke="#C89B3C"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-vermilion font-semibold">
            {showHi && !showEn ? "स्नेह एवं आशीर्वाद" : "Family & Blessings"}
          </p>
          {showHi && (
            <h2 className="mt-2 font-hindi-display text-3xl sm:text-5xl text-crimson">
              दर्शनाभिलाषी एवं विनीत
            </h2>
          )}
          {showEn && (
            <p className="mt-1 font-display text-lg sm:text-2xl text-gold-deep tracking-[0.05em]">
              Darshanabhilashi &amp; Vinit
            </p>
          )}
          <LotusDivider variant="gold" className="mt-5" />
        </motion.div>

        {/* Two-column parchment card layout */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Darshanabhilashi Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl bg-gradient-to-b from-[#FFFDF8] to-parchment border border-gold/65 p-6 sm:p-8 shadow-[0_14px_40px_rgba(92,10,27,0.08)]"
          >
            <CornerFlourish position="tl" className="absolute top-2 left-2 w-9 h-9 opacity-75" />
            <CornerFlourish position="br" className="absolute bottom-2 right-2 w-9 h-9 opacity-75" />

            <div className="text-center mb-6">
              {showHi && (
                <h3 className="font-hindi-display text-2xl sm:text-3xl text-crimson">
                  दर्शनाभिलाषी
                </h3>
              )}
              {showEn && (
                <p className="font-serif-regal italic text-base text-gold-deep font-semibold">
                  Looking Forward to Welcome You
                </p>
              )}
              <div className="w-16 h-px bg-gold/60 mx-auto mt-3" />
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-center sm:text-left">
              {DARSHANABHILASHI.map((person) => (
                <li
                  key={person.en}
                  className="py-1.5 border-b border-gold/20 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                >
                  {showHi && (
                    <p className="font-hindi text-[16px] text-espresso leading-snug">
                      {person.hi}
                    </p>
                  )}
                  {showEn && (
                    <p
                      className={`${
                        showHi
                          ? "font-sans text-[11px] text-espresso-muted"
                          : "font-body text-sm text-espresso font-medium"
                      }`}
                    >
                      {person.en}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Vinit & Sender Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#FFFDF8] to-parchment border border-gold/65 p-6 sm:p-8 shadow-[0_14px_40px_rgba(92,10,27,0.08)]"
          >
            <CornerFlourish position="tr" className="absolute top-2 right-2 w-9 h-9 opacity-75" />
            <CornerFlourish position="bl" className="absolute bottom-2 left-2 w-9 h-9 opacity-75" />

            <div className="text-center">
              {showHi && (
                <h3 className="font-hindi-display text-2xl sm:text-3xl text-crimson">
                  {VINIT.titleHi}
                </h3>
              )}
              {showEn && (
                <p className="font-serif-regal italic text-base text-gold-deep font-semibold">
                  {VINIT.titleEn}
                </p>
              )}
              <div className="w-16 h-px bg-gold/60 mx-auto mt-3 mb-6" />

              {showHi && (
                <p className="font-hindi text-xl sm:text-2xl text-espresso leading-relaxed">
                  {VINIT.mainHi}
                </p>
              )}
              {showEn && (
                <p className="mt-2 font-serif-regal text-lg sm:text-xl font-semibold text-crimson leading-snug">
                  {VINIT.mainEn}
                </p>
              )}
            </div>

            {/* Subtle horizontal separator */}
            <div className="my-7 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-gold/35" />
              <Heart className="w-4 h-4 text-vermilion fill-vermilion/20" />
              <span className="h-px flex-1 bg-gold/35" />
            </div>

            {/* Sender (प्रेषक) */}
            <div className="rounded-xl bg-ivory/90 border border-gold/45 p-5 text-center">
              <p className="text-[10px] font-sans uppercase tracking-[0.24em] text-vermilion font-semibold">
                {showHi && !showEn
                  ? VINIT.senderLabelHi
                  : showEn && !showHi
                    ? VINIT.senderLabelEn
                    : `${VINIT.senderLabelHi} / ${VINIT.senderLabelEn}`}
              </p>
              {showHi && (
                <p className="mt-2 font-hindi text-lg text-espresso">
                  {VINIT.senderHi}
                </p>
              )}
              {showEn && (
                <p className="mt-1 font-body text-sm text-espresso-muted">
                  {VINIT.senderEn}
                </p>
              )}
            </div>
          </motion.div>
        </div>

        {/* Playful yet regal Bal Agrah highlighted card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 max-w-3xl mx-auto rounded-2xl p-[2px] bg-gradient-to-r from-saffron via-gold-champagne to-vermilion shadow-[0_16px_44px_rgba(224,122,22,0.18)]"
        >
          <div className="relative rounded-[14px] bg-gradient-to-br from-[#FFF9EE] via-[#FDF3DF] to-[#F9E7C4] px-6 sm:px-10 py-8 sm:py-9 text-center overflow-hidden">
            <CornerFlourish
              position="tl"
              className="absolute top-2 left-2 w-9 h-9 opacity-70"
              color="#E07A16"
            />
            <CornerFlourish
              position="tr"
              className="absolute top-2 right-2 w-9 h-9 opacity-70"
              color="#E07A16"
            />

            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-saffron/15 border border-saffron/45 text-saffron text-[11px] font-sans uppercase tracking-[0.2em] font-semibold mb-3">
              <Music className="w-3.5 h-3.5" />
              <span>{showHi && !showEn ? BAL_AGRAH.titleHi : BAL_AGRAH.titleEn}</span>
              <Sparkles className="w-3.5 h-3.5" />
            </div>

            {showHi && (
              <div className="mt-2 font-hindi-display text-2xl sm:text-3xl text-crimson leading-snug space-y-1">
                {BAL_AGRAH.verseHi.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            )}
            {showEn && (
              <p className="mt-3 font-serif-regal italic text-base sm:text-lg text-espresso-muted max-w-xl mx-auto">
                “{BAL_AGRAH.verseEn}”
              </p>
            )}

            {/* Kids name badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {BAL_AGRAH.kidsHi.map((kidHi, idx) => (
                  <span
                    key={kidHi}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/80 border border-gold/65 shadow-xs text-crimson"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron" aria-hidden="true" />
                    {showHi && (
                      <span className="font-hindi text-base font-medium leading-none">
                        {kidHi}
                      </span>
                    )}
                    {showEn && (
                      <span
                        className={`font-sans text-xs font-semibold text-espresso-muted ${
                          showHi ? "border-l border-gold/40 pl-1.5" : ""
                        }`}
                      >
                        {BAL_AGRAH.kidsEn[idx]}
                      </span>
                    )}
                  </span>
                ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
