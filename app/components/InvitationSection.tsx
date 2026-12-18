"use client";

import React from "react";
import Image from "next/image";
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
  const isHi = lang === "hi";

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
          {isHi ? (
            <div className="font-hindi text-vermilion text-lg sm:text-xl leading-relaxed space-y-1">
              {INVOCATIONS.vishnuShlokaHi.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ) : (
            <>
              <p className="font-serif-regal italic text-vermilion text-lg sm:text-xl leading-relaxed">
                {INVOCATIONS.vishnuShlokaEn}
              </p>
              <p className="mt-2 font-sans text-xs text-espresso-muted/85 max-w-xl mx-auto">
                ({INVOCATIONS.vishnuMeaning})
              </p>
            </>
          )}
          <LotusDivider variant="gold" className="mt-6" />
        </motion.div>

        {/* Cordial Message */}
        <motion.div
          {...revealProps}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 text-center max-w-2xl mx-auto"
        >
          {isHi ? (
            <>
              <p className="font-hindi-display text-2xl sm:text-3xl text-crimson">
                {INVITATION_MESSAGE.salutationHi}
              </p>
              <p className="mt-3 font-hindi text-lg sm:text-xl text-espresso leading-relaxed">
                {INVITATION_MESSAGE.graceHi}
              </p>
            </>
          ) : (
            <>
              <p className="font-serif-regal italic text-3xl text-crimson">
                {INVITATION_MESSAGE.salutationEn}
              </p>
              <p className="mt-2 font-body text-sm sm:text-base text-espresso-muted leading-relaxed">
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
            <span
              className={`text-vermilion font-semibold mb-3 ${isHi
                  ? "font-hindi text-sm tracking-wide"
                  : "font-sans text-[10px] uppercase tracking-[0.26em]"
                }`}
            >
              {isHi ? "वर · शुभ परिणय" : "The Groom"}
            </span>
            {/* Groom watercolor portrait seamlessly blended onto parchment */}
            <div className="relative w-44 h-56 sm:w-48 sm:h-60 mb-4 arch-card overflow-hidden border border-gold/55 bg-ivory shadow-[0_10px_28px_rgba(92,10,27,0.12)]">
              <Image
                src="/images/groom-portrait.jpg"
                alt={isHi ? "चि. सिद्धार्थ सिंह का चित्रण" : "Illustration of Chi. Siddharth Singh"}
                fill
                sizes="(max-width: 640px) 176px, 192px"
                className="object-cover object-top mix-blend-multiply scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 45%, transparent 56%, rgba(253,248,238,0.68) 100%)",
                }}
              />
            </div>
            {isHi ? (
              <>
                <h2 className="font-hindi-display text-3xl text-crimson leading-snug">
                  {COUPLE.groom.prefixHi} {COUPLE.groom.nameHi}
                </h2>
                <p className="font-hindi text-saffron text-base mt-0.5">
                  {COUPLE.groom.nicknameHi}
                </p>
              </>
            ) : (
              <h2 className="font-serif-regal text-2xl sm:text-[1.75rem] font-bold text-crimson mt-1 leading-snug">
                {COUPLE.groom.prefixEn} {COUPLE.groom.nameEn}{" "}
                <span className="block text-saffron font-semibold text-xl mt-0.5">
                  {COUPLE.groom.nicknameEn}
                </span>
              </h2>
            )}

            <div className="w-16 h-px bg-gold/60 my-4" />

            <div className="space-y-3 text-sm leading-relaxed">
              <div>
                <p
                  className={`text-gold-deep font-semibold ${isHi
                      ? "font-hindi text-xs tracking-wide"
                      : "text-[10px] font-sans uppercase tracking-[0.2em]"
                    }`}
                >
                  {isHi ? COUPLE.groom.relationHi : COUPLE.groom.relationEn}
                </p>
                <p
                  className={`mt-0.5 ${isHi
                      ? "font-hindi text-base text-espresso"
                      : "font-body text-espresso text-sm"
                    }`}
                >
                  {isHi ? COUPLE.groom.parentsHi : COUPLE.groom.parentsEn}
                </p>
              </div>

              <div>
                <p
                  className={`text-gold-deep font-semibold ${isHi
                      ? "font-hindi text-xs tracking-wide"
                      : "text-[10px] font-sans uppercase tracking-[0.2em]"
                    }`}
                >
                  {isHi ? COUPLE.groom.nativeLabelHi : COUPLE.groom.nativeLabelEn}
                </p>
                <p
                  className={`mt-0.5 ${isHi
                      ? "font-hindi text-[15px] text-espresso"
                      : "font-body text-espresso-muted text-xs sm:text-[13px]"
                    }`}
                >
                  {isHi ? COUPLE.groom.nativeHi : COUPLE.groom.nativeEn}
                </p>
              </div>

              <div>
                <p
                  className={`text-gold-deep font-semibold ${isHi
                      ? "font-hindi text-xs tracking-wide"
                      : "text-[10px] font-sans uppercase tracking-[0.2em]"
                    }`}
                >
                  {isHi ? COUPLE.groom.residenceLabelHi : COUPLE.groom.residenceLabelEn}
                </p>
                <p
                  className={`mt-0.5 ${isHi
                      ? "font-hindi text-[15px] text-espresso"
                      : "font-body text-espresso-muted text-xs sm:text-[13px]"
                    }`}
                >
                  {isHi ? COUPLE.groom.residenceHi : COUPLE.groom.residenceEn}
                </p>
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
            <span
              className={`mt-3 text-vermilion tracking-wide ${isHi ? "font-hindi text-sm" : "font-serif-regal italic text-base"
                }`}
            >
              {isHi ? "संग" : "with"}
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
            <span
              className={`text-vermilion font-semibold mb-3 ${isHi
                  ? "font-hindi text-sm tracking-wide"
                  : "font-sans text-[10px] uppercase tracking-[0.26em]"
                }`}
            >
              {isHi ? "वधू · शुभ परिणय" : "The Bride"}
            </span>
            {/* Bride watercolor portrait seamlessly blended onto parchment */}
            <div className="relative w-44 h-56 sm:w-48 sm:h-60 mb-4 arch-card overflow-hidden border border-gold/55 bg-ivory shadow-[0_10px_28px_rgba(92,10,27,0.12)]">
              <Image
                src="/images/bride-portrait.jpg"
                alt={isHi ? "आयु. वर्तिका सिंह का चित्रण" : "Illustration of Ayu. Vartika Singh"}
                fill
                sizes="(max-width: 640px) 176px, 192px"
                className="object-cover object-top mix-blend-multiply scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 45%, transparent 56%, rgba(253,248,238,0.68) 100%)",
                }}
              />
            </div>
            {isHi ? (
              <>
                <h2 className="font-hindi-display text-3xl text-crimson leading-snug">
                  {COUPLE.bride.prefixHi} {COUPLE.bride.nameHi}
                </h2>
                <p className="font-hindi text-saffron text-base mt-0.5">
                  {COUPLE.bride.nicknameHi}
                </p>
              </>
            ) : (
              <h2 className="font-serif-regal text-2xl sm:text-[1.75rem] font-bold text-crimson mt-1 leading-snug">
                {COUPLE.bride.prefixEn} {COUPLE.bride.nameEn}{" "}
                <span className="block text-saffron font-semibold text-xl mt-0.5">
                  {COUPLE.bride.nicknameEn}
                </span>
              </h2>
            )}

            <div className="w-16 h-px bg-gold/60 my-4" />

            <div className="space-y-3 text-sm leading-relaxed">
              <div>
                <p
                  className={`text-gold-deep font-semibold ${isHi
                      ? "font-hindi text-xs tracking-wide"
                      : "text-[10px] font-sans uppercase tracking-[0.2em]"
                    }`}
                >
                  {isHi ? COUPLE.bride.relationHi : COUPLE.bride.relationEn}
                </p>
                <p
                  className={`mt-0.5 ${isHi
                      ? "font-hindi text-base text-espresso"
                      : "font-body text-espresso text-sm"
                    }`}
                >
                  {isHi ? COUPLE.bride.parentsHi : COUPLE.bride.parentsEn}
                </p>
              </div>

              <div>
                <p
                  className={`text-gold-deep font-semibold ${isHi
                      ? "font-hindi text-xs tracking-wide"
                      : "text-[10px] font-sans uppercase tracking-[0.2em]"
                    }`}
                >
                  {isHi ? COUPLE.bride.residenceLabelHi : COUPLE.bride.residenceLabelEn}
                </p>
                <p
                  className={`mt-0.5 ${isHi
                      ? "font-hindi text-[15px] text-espresso"
                      : "font-body text-espresso-muted text-xs sm:text-[13px]"
                    }`}
                >
                  {isHi ? COUPLE.bride.residenceHi : COUPLE.bride.residenceEn}
                </p>
              </div>

              <div className="pt-2">
                {isHi ? (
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

          {isHi ? (
            <>
              <h3 className="font-hindi-display text-2xl sm:text-3xl text-vermilion">
                {INVITATION_MESSAGE.ceremonyTitleHi}
              </h3>
              <div className="w-24 h-px bg-gold/60 mx-auto my-4" />
              <p className="font-hindi text-lg sm:text-xl text-espresso leading-relaxed">
                {INVITATION_MESSAGE.ceremonyBodyHi}
              </p>
            </>
          ) : (
            <>
              <h3 className="font-serif-regal text-2xl sm:text-3xl font-bold text-vermilion tracking-wide">
                {INVITATION_MESSAGE.ceremonyTitleEn}
              </h3>
              <div className="w-24 h-px bg-gold/60 mx-auto my-4" />
              <p className="font-body text-sm sm:text-base text-espresso-muted leading-relaxed">
                {INVITATION_MESSAGE.ceremonyBodyEn}
              </p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
