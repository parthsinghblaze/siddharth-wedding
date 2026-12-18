"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { CalendarPlus, ChevronDown, MapPin } from "./Icons";
import { COUPLE, INVOCATIONS, WEDDING_DATE_ISO, type LangMode } from "../data/weddingData";
import { FloatingParticles } from "./FloatingParticles";
import { GaneshaIcon, LotusDivider } from "./Ornaments";
import { downloadWeddingICS } from "../utils/calendar";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_DATE_ISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

export function HeroSection({
  lang,
  onScrollToEvents,
}: {
  lang: LangMode;
  onScrollToEvents: () => void;
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setTimeLeft(calculateTimeLeft());
    const initId = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(initId);
      clearInterval(id);
    };
  }, []);

  const isHi = lang === "hi";

  const units = [
    { value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--", label: isHi ? "दिन" : "Days" },
    { value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--", label: isHi ? "घंटे" : "Hours" },
    { value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--", label: isHi ? "मिनट" : "Min" },
    { value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--", label: isHi ? "सेकंड" : "Sec" },
  ];

  return (
    <section
      id="hero"
      className="relative h-[100vh] min-h-[580px] w-full flex flex-col items-center justify-center overflow-hidden bg-[#2B030C] text-[#FFF4DE] px-3.5 py-4 sm:px-6 sm:py-6"
    >
      {/* Bespoke Rajasthani palace jharokha courtyard artwork shining vividly */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-palace-bg.jpg"
          alt="Royal Rajasthani Palace Courtyard Jharokha"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-70 scale-[1.01]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 44%, rgba(74,8,22,0.34) 0%, rgba(48,5,14,0.62) 60%, rgba(28,2,8,0.88) 100%)",
          }}
        />
      </div>

      {/* Delicate floating marigold petals & warm golden diya bokeh */}
      <FloatingParticles className="absolute inset-0 z-[1] w-full h-full" density={34} />

      {/* Ornate Arch Sanctuary Card strictly fitted inside 100vh */}
      <div className="relative z-10 w-full max-w-[460px] sm:max-w-[540px] max-h-full flex flex-col items-center justify-center">
        <div
          className="relative w-full arch-card px-5 pt-7 pb-5 sm:px-10 sm:pt-10 sm:pb-7 border border-[#E8C974]/65 shadow-[0_28px_80px_rgba(0,0,0,0.58),0_0_50px_rgba(200,155,60,0.14)]"
          style={{
            background:
              "linear-gradient(180deg, rgba(56, 7, 18, 0.56) 0%, rgba(40, 4, 12, 0.66) 55%, rgba(28, 3, 9, 0.78) 100%)",
          }}
        >
          {/* Inner hairline gold arch frame */}
          <div
            className="pointer-events-none absolute inset-2 sm:inset-2.5 arch-card border border-[#F2D588]/30"
            aria-hidden="true"
          />

          {/* Decorative top crown finial */}
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center justify-center w-6 h-6 rounded-full bg-[#36040F] border border-[#E8C974] shadow-md"
            aria-hidden="true"
          >
            <span className="w-2 h-2 rounded-full bg-[#F2D588]" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Ganesha Emblem & Auspicious Invocation */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <GaneshaIcon className="w-11 h-11 sm:w-14 sm:h-14 drop-shadow-[0_4px_16px_rgba(242,213,136,0.45)]" />
              <p
                className={`mt-1 text-[#F2D588] tracking-wide ${
                  isHi
                    ? "font-hindi text-base sm:text-lg"
                    : "font-serif-regal italic text-base sm:text-xl"
                }`}
              >
                {isHi ? INVOCATIONS.ganeshaHi : INVOCATIONS.ganeshaEn}
              </p>
            </motion.div>

            {/* Ceremony Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08 }}
              className="mt-2 sm:mt-3"
            >
              <p
                className={`text-[#FFEED2]/88 ${
                  isHi
                    ? "font-hindi text-base sm:text-lg tracking-wide"
                    : "font-sans text-[11px] sm:text-xs uppercase tracking-[0.28em]"
                }`}
              >
                {isHi
                  ? `${COUPLE.eventTitleHi} · ${COUPLE.cityHi}`
                  : `${COUPLE.eventTitleEn} · ${COUPLE.cityEn}`}
              </p>
            </motion.div>

            <LotusDivider variant="light" className="my-2.5 sm:my-3.5 max-w-[260px]" />

            {/* Hero Centerpiece: Couple Names with fluid clamp sizing */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {isHi ? (
                <h1
                  className="font-hindi-display text-gold-foil leading-[1.14] tracking-wide"
                  style={{ fontSize: "clamp(2.35rem, 8.2vw, 4.15rem)" }}
                >
                  <span className="block">{COUPLE.groom.nameHi}</span>
                  <span className="block font-hindi text-[#F2D588] text-xl sm:text-2xl my-0.5">
                    एवं
                  </span>
                  <span className="block">{COUPLE.bride.nameHi}</span>
                </h1>
              ) : (
                <h1
                  className="font-display text-gold-foil font-bold leading-[1.12] tracking-[0.03em]"
                  style={{ fontSize: "clamp(2.05rem, 6.8vw, 3.35rem)" }}
                >
                  <span className="block">{COUPLE.groom.nameEn}</span>
                  <span className="block font-serif-regal italic font-normal text-[#F2D588] text-2xl sm:text-3xl my-0.5">
                    &amp;
                  </span>
                  <span className="block">{COUPLE.bride.nameEn}</span>
                </h1>
              )}
            </motion.div>

            {/* Sleek Date & Venue Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.26 }}
              className="mt-4 sm:mt-5 w-full max-w-[380px] px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl border border-[#E8C974]/50 bg-[#2C030C]/72 shadow-inner"
            >
              <p
                className={
                  isHi
                    ? "font-hindi text-[#FFF4DE] text-lg sm:text-xl leading-snug"
                    : "font-serif-regal text-[#FFF4DE] text-xl sm:text-2xl font-semibold leading-snug tracking-wide"
                }
              >
                {isHi ? COUPLE.dateHi : COUPLE.dateEn}
              </p>
              <p
                className={`mt-0.5 flex items-center justify-center gap-1.5 text-[#F2D588]/92 ${
                  isHi
                    ? "font-hindi text-sm sm:text-base"
                    : "font-sans text-[11px] sm:text-xs uppercase tracking-[0.16em]"
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#E89012] shrink-0" />
                <span>
                  {isHi ? "अरिहंत प्रेस्टिज · वापी, गुजरात" : "Arihant Prestige · Vapi, Gujarat"}
                </span>
              </p>
            </motion.div>

            {/* Compact Live Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34 }}
              className="mt-4 sm:mt-5 w-full max-w-[380px]"
            >
              <p
                className={`text-[#F2D588]/85 mb-2 ${
                  isHi
                    ? "font-hindi text-sm sm:text-base tracking-wide"
                    : "text-[11px] sm:text-xs font-sans uppercase tracking-[0.22em]"
                }`}
              >
                {timeLeft?.isPast
                  ? isHi
                    ? "शुभ विवाह उत्सव आरंभ"
                    : "The Celebration Has Begun"
                  : isHi
                    ? "शुभ लग्न में शेष समय"
                    : "Counting Down to Forever"}
              </p>
              <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center py-2 sm:py-2.5 px-1 rounded-xl border border-[#E8C974]/48 bg-[#240209]/76"
                  >
                    <span className="font-serif-regal tabular-nums text-2xl sm:text-3xl font-bold text-[#F6DF9C] leading-none">
                      {unit.value}
                    </span>
                    <span
                      className={`mt-1 text-[#FFEED2]/82 ${
                        isHi
                          ? "font-hindi text-xs sm:text-sm leading-none"
                          : "text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.12em] leading-none"
                      }`}
                    >
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Action Buttons — neatly side-by-side inside 100vh */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.42 }}
              className="mt-4 sm:mt-5 flex items-center justify-center gap-2.5 w-full max-w-[380px]"
            >
              <button
                type="button"
                onClick={onScrollToEvents}
                className={`flex-1 inline-flex items-center justify-center px-4 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#C89B3C] via-[#F2D588] to-[#C89B3C] text-[#2B030C] font-bold shadow-[0_8px_22px_rgba(0,0,0,0.45)] hover:brightness-110 transition-all cursor-pointer ${
                  isHi
                    ? "font-hindi text-base tracking-wide"
                    : "font-sans text-xs sm:text-[13px] uppercase tracking-[0.14em]"
                }`}
              >
                {isHi ? "कार्यक्रम देखें" : "View Events"}
              </button>
              <button
                type="button"
                onClick={downloadWeddingICS}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-full border border-[#E8C974]/68 bg-[#2C030C]/75 text-[#F6DF9C] font-semibold hover:bg-[#4A0817] hover:border-[#F6DF9C] transition-all cursor-pointer ${
                  isHi
                    ? "font-hindi text-base tracking-wide"
                    : "font-sans text-xs sm:text-[13px] uppercase tracking-[0.12em]"
                }`}
              >
                <CalendarPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>{isHi ? "सेव करें" : "Save Date"}</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue tucked cleanly inside 100vh bottom margin */}
      <motion.button
        type="button"
        onClick={onScrollToEvents}
        aria-label={isHi ? "नीचे स्क्रॉल करें" : "Scroll down"}
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 mt-2.5 flex items-center gap-1 text-[#F2D588]/80 hover:text-[#F6DF9C] transition-colors cursor-pointer"
      >
        <span
          className={
            isHi
              ? "font-hindi text-sm tracking-wide"
              : "text-[11px] font-sans uppercase tracking-[0.22em]"
          }
        >
          {isHi ? "आगे देखें" : "Scroll to Explore"}
        </span>
        <ChevronDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}
