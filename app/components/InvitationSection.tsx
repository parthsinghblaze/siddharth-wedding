"use client";

import React from "react";
import { motion } from "motion/react";
import {
  COUPLE,
  INVITATION_MESSAGE,
  INVOCATIONS,
  type LangMode,
} from "../data/weddingData";
import {
  CornerFlourish,
  LotusDivider,
  MandalaWatermark,
  SVMonogram,
} from "./Ornaments";

const revealProps = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
};

export function InvitationSection({ lang }: { lang: LangMode }) {
  const showHi = lang === "both" || lang === "hi";
  const showEn = lang === "both" || lang === "en";

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-ivory text-espresso paper-grain py-20 sm:py-28 px-4 sm:px-6"
    >
      {/* Faint rotating mandala watermark behind invitation */}
      <MandalaWatermark
        className="pointer-events-none absolute -top-24 -right-32 w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] opacity-[0.07] animate-spin-slow"
        stroke="#C89B3C"
      />
      <MandalaWatermark
        className="pointer-events-none absolute -bottom-28 -left-32 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] opacity-[0.06] animate-spin-slower-reverse"
        stroke="#9B1B30"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Auspicious Vishnu Shloka */}
        <motion.div {...revealProps} className="text-center max-w-2xl mx-auto">
          <LotusDivider variant="gold" className="mb-6" />
          {showHi && (
            <div className="font-hindi text-vermilion text-lg sm:text-xl leading-relaxed space-y-1">
              {INVOCATIONS.vishnuShlokaHi.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
          {showEn && (
            <p className="mt-3 font-serif-regal italic text-espresso-muted text-base sm:text-lg leading-relaxed">
              {INVOCATIONS.vishnuShlokaEn}
            </p>
          )}
          {showEn && (
            <p className="mt-1.5 font-sans text-xs text-espresso-muted/80 max-w-xl mx-auto">
              ({INVOCATIONS.vishnuMeaning})
            </p>
          )}
          <LotusDivider variant="gold" className="mt-6" />
        </motion.div>

        {/* Cordial Message */}
        <motion.div
          {...revealProps}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 text-center max-w-2xl mx-auto"
        >
          {showHi && (
            <>
              <p className="font-hindi-display text-2xl sm:text-3xl text-crimson">
                {INVITATION_MESSAGE.salutationHi}
              </p>
              <p className="mt-3 font-hindi text-lg sm:text-xl text-espresso leading-relaxed">
                {INVITATION_MESSAGE.graceHi}
              </p>
            </>
          )}
          {showEn && (
            <>
              {!showHi && (
                <p className="font-serif-regal italic text-3xl text-crimson">
                  {INVITATION_MESSAGE.salutationEn}
                </p>
              )}
              <p className="mt-2 font-body text-sm sm:text-base text-espresso-muted leading-relaxed">
                {showHi ? INVITATION_MESSAGE.salutationEn + " " : ""}
                {INVITATION_MESSAGE.graceEn}
              </p>
            </>
          )}
        </motion.div>

        {/* Groom & Bride Arched Royal Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-5 items-stretch">
          {/* Groom Arch Card */}
          <motion.article
            {...revealProps}
            transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center arch-card bg-gradient-to-b from-[#FFFBF3] to-parchment border border-gold/60 px-6 pt-12 pb-9 shadow-[0_14px_40px_rgba(92,10,27,0.08)]"
          >
            <div
              className="absolute inset-2 arch-card border border-gold/30 pointer-events-none"
              aria-hidden="true"
            />
            <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-vermilion font-semibold mb-3">
              {showHi && !showEn ? "वर · शुभ परिणय" : "The Groom"}
            </span>
            {showHi && (
              <h2 className="font-hindi-display text-3xl text-crimson leading-snug">
                {COUPLE.groom.prefixHi} {COUPLE.groom.nameHi}
              </h2>
            )}
            {showHi && (
              <p className="font-hindi text-saffron text-base mt-0.5">
                {COUPLE.groom.nicknameHi}
              </p>
            )}
            {showEn && (
              <h3 className="font-serif-regal text-2xl sm:text-[1.7rem] font-bold text-espresso mt-1">
                {COUPLE.groom.prefixEn} {COUPLE.groom.nameEn}{" "}
                <span className="text-saffron font-semibold text-xl">
                  {COUPLE.groom.nicknameEn}
                </span>
              </h3>
            )}

            <div className="w-16 h-px bg-gold/60 my-4" />

            <div className="space-y-3 text-sm leading-relaxed">
              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold-deep font-semibold">
                  {showHi && !showEn ? COUPLE.groom.relationHi : COUPLE.groom.relationEn}
                </p>
                {showHi && (
                  <p className="font-hindi text-base text-espresso mt-0.5">
                    {COUPLE.groom.parentsHi}
                  </p>
                )}
                {showEn && (
                  <p className="font-body text-espresso-muted text-sm">
                    {COUPLE.groom.parentsEn}
                  </p>
                )}
              </div>

              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold-deep font-semibold">
                  {showHi && !showEn
                    ? COUPLE.groom.nativeLabelHi
                    : COUPLE.groom.nativeLabelEn}
                </p>
                {showHi && (
                  <p className="font-hindi text-[15px] text-espresso mt-0.5">
                    {COUPLE.groom.nativeHi}
                  </p>
                )}
                {showEn && (
                  <p className="font-body text-espresso-muted text-xs sm:text-[13px]">
                    {COUPLE.groom.nativeEn}
                  </p>
                )}
              </div>

              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold-deep font-semibold">
                  {showHi && !showEn
                    ? COUPLE.groom.residenceLabelHi
                    : COUPLE.groom.residenceLabelEn}
                </p>
                {showHi && (
                  <p className="font-hindi text-[15px] text-espresso mt-0.5">
                    {COUPLE.groom.residenceHi}
                  </p>
                )}
                {showEn && (
                  <p className="font-body text-espresso-muted text-xs sm:text-[13px]">
                    {COUPLE.groom.residenceEn}
                  </p>
                )}
              </div>
            </div>
          </motion.article>

          {/* Center royal union SV emblem */}
          <motion.div
            {...revealProps}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="flex flex-col items-center justify-center py-2"
          >
            <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent to-gold/70 mb-4" />
            <SVMonogram
              size="md"
              variant="seal"
              className="shadow-[0_12px_30px_rgba(92,10,27,0.22)]"
            />
            <span className="mt-3 font-hindi text-vermilion text-sm tracking-wide">
              {showHi && !showEn ? "संग" : "with"}
            </span>
            <div className="hidden md:block w-px h-16 bg-gradient-to-t from-transparent to-gold/70 mt-4" />
          </motion.div>

          {/* Bride Arch Card */}
          <motion.article
            {...revealProps}
            transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center arch-card bg-gradient-to-b from-[#FFFBF3] to-parchment border border-gold/60 px-6 pt-12 pb-9 shadow-[0_14px_40px_rgba(92,10,27,0.08)]"
          >
            <div
              className="absolute inset-2 arch-card border border-gold/30 pointer-events-none"
              aria-hidden="true"
            />
            <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-vermilion font-semibold mb-3">
              {showHi && !showEn ? "वधू · शुभ परिणय" : "The Bride"}
            </span>
            {showHi && (
              <h2 className="font-hindi-display text-3xl text-crimson leading-snug">
                {COUPLE.bride.prefixHi} {COUPLE.bride.nameHi}
              </h2>
            )}
            {showHi && (
              <p className="font-hindi text-saffron text-base mt-0.5">
                {COUPLE.bride.nicknameHi}
              </p>
            )}
            {showEn && (
              <h3 className="font-serif-regal text-2xl sm:text-[1.7rem] font-bold text-espresso mt-1">
                {COUPLE.bride.prefixEn} {COUPLE.bride.nameEn}{" "}
                <span className="text-saffron font-semibold text-xl">
                  {COUPLE.bride.nicknameEn}
                </span>
              </h3>
            )}

            <div className="w-16 h-px bg-gold/60 my-4" />

            <div className="space-y-3 text-sm leading-relaxed">
              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold-deep font-semibold">
                  {showHi && !showEn ? COUPLE.bride.relationHi : COUPLE.bride.relationEn}
                </p>
                {showHi && (
                  <p className="font-hindi text-base text-espresso mt-0.5">
                    {COUPLE.bride.parentsHi}
                  </p>
                )}
                {showEn && (
                  <p className="font-body text-espresso-muted text-sm">
                    {COUPLE.bride.parentsEn}
                  </p>
                )}
              </div>

              <div>
                <p className="text-[10px] font-sans uppercase tracking-[0.2em] text-gold-deep font-semibold">
                  {showHi && !showEn
                    ? COUPLE.bride.residenceLabelHi
                    : COUPLE.bride.residenceLabelEn}
                </p>
                {showHi && (
                  <p className="font-hindi text-[15px] text-espresso mt-0.5">
                    {COUPLE.bride.residenceHi}
                  </p>
                )}
                {showEn && (
                  <p className="font-body text-espresso-muted text-xs sm:text-[13px]">
                    {COUPLE.bride.residenceEn}
                  </p>
                )}
              </div>

              <div className="pt-2">
                {showHi && !showEn ? (
                  <p className="font-hindi text-gold-deep text-base">
                    “दो परिवारों का पावन संगम, स्नेह एवं परंपरा का अटूट बंधन।”
                  </p>
                ) : (
                  <p className="font-serif-regal italic text-gold-deep text-sm">
                    “Two souls, one sacred bond of eternal love &amp; tradition.”
                  </p>
                )}
              </div>
            </div>
          </motion.article>
        </div>

        {/* Auspicious Panigrahan Sanskar Request Card */}
        <motion.div
          {...revealProps}
          transition={{ duration: 0.95, delay: 0.15 }}
          className="relative mt-16 max-w-3xl mx-auto rounded-2xl bg-gradient-to-br from-[#FFFDF8] via-ivory to-parchment border border-gold/65 px-6 sm:px-12 py-10 text-center shadow-[0_16px_48px_rgba(92,10,27,0.09)]"
        >
          <CornerFlourish
            position="tl"
            className="absolute top-2.5 left-2.5 w-10 h-10 sm:w-12 sm:h-12 opacity-80"
          />
          <CornerFlourish
            position="tr"
            className="absolute top-2.5 right-2.5 w-10 h-10 sm:w-12 sm:h-12 opacity-80"
          />
          <CornerFlourish
            position="bl"
            className="absolute bottom-2.5 left-2.5 w-10 h-10 sm:w-12 sm:h-12 opacity-80"
          />
          <CornerFlourish
            position="br"
            className="absolute bottom-2.5 right-2.5 w-10 h-10 sm:w-12 sm:h-12 opacity-80"
          />

          {showHi && (
            <h3 className="font-hindi-display text-2xl sm:text-3xl text-vermilion">
              {INVITATION_MESSAGE.ceremonyTitleHi}
            </h3>
          )}
          {showEn && (
            <p className="font-serif-regal text-lg sm:text-xl font-semibold text-gold-deep tracking-wide mt-1">
              {INVITATION_MESSAGE.ceremonyTitleEn}
            </p>
          )}
          <div className="w-24 h-px bg-gold/60 mx-auto my-4" />
          {showHi && (
            <p className="font-hindi text-lg sm:text-xl text-espresso leading-relaxed">
              {INVITATION_MESSAGE.ceremonyBodyHi}
            </p>
          )}
          {showEn && (
            <p className="mt-3 font-body text-sm sm:text-base text-espresso-muted leading-relaxed">
              {INVITATION_MESSAGE.ceremonyBodyEn}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
