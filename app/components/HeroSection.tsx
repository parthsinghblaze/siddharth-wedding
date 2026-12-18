"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { CalendarPlus, ChevronDown, MapPin } from "./Icons";
import { COUPLE, INVOCATIONS, WEDDING_DATE_ISO, type LangMode } from "../data/weddingData";
import { FloatingParticles } from "./FloatingParticles";
import { GaneshaIcon, LotusDivider, SVMonogram } from "./Ornaments";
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
    { value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--", label: isHi ? "मिनट" : "Minutes" },
    { value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--", label: isHi ? "सेकंड" : "Seconds" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-crimson-deep text-cream px-4 py-14 sm:py-20"
    >
      {/* Bespoke generated Rajasthani palace jharokha courtyard artwork */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-palace-bg.jpg"
          alt="Royal Rajasthani Palace Courtyard Jharokha"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 42%, rgba(92,10,27,0.38) 0%, rgba(58,6,17,0.72) 65%, rgba(36,3,10,0.94) 100%)",
          }}
        />
      </div>

      {/* Subtle floating marigold petals & warm golden diya bokeh */}
      <FloatingParticles className="absolute inset-0 z-[1] w-full h-full" density={36} />

      {/* Outer scalloped Jharokha Arch royal frame */}
      <div className="relative z-10 w-full max-w-xl mx-auto">
        <div className="relative px-5 pt-10 pb-9 sm:px-10 sm:pt-14 sm:pb-12 arch-card border border-gold/55 bg-crimson-deep/45 backdrop-blur-[3px] shadow-[0_28px_80px_rgba(0,0,0,0.55),inset_0_0_40px_rgba(200,155,60,0.12)]">
          {/* Inner hairline gold arch border */}
          <div
            className="absolute inset-2 sm:inset-3 arch-card border border-gold-champagne/30 pointer-events-none"
            aria-hidden="true"
          />

          {/* Top decorative crown finial */}
          <div
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center justify-center w-7 h-7 rounded-full bg-crimson-deep border border-gold shadow"
            aria-hidden="true"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-gold-champagne" />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Ganesha emblem + top invocation */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <GaneshaIcon className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-[0_4px_18px_rgba(230,202,133,0.4)]" />
              {isHi ? (
                <p className="mt-2 font-hindi text-gold-champagne text-lg sm:text-xl tracking-wide">
                  {INVOCATIONS.ganeshaHi}
                </p>
              ) : (
                <p className="mt-2 font-serif-regal italic text-gold-champagne text-xl sm:text-2xl tracking-wider">
                  {INVOCATIONS.ganeshaEn}
                </p>
              )}
            </motion.div>

            {/* Small SV monogram crest */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="mt-3"
            >
              <SVMonogram size="sm" variant="outline" />
            </motion.div>

            {/* Shubh Vivah header */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.18 }}
              className="mt-5"
            >
              {isHi ? (
                <>
                  <p className="font-hindi-display text-2xl sm:text-3xl text-gold-champagne/95 tracking-wide">
                    {COUPLE.eventTitleHi}
                  </p>
                  <p className="font-hindi text-base text-cream/85 mt-0.5">
                    {COUPLE.cityHi}
                  </p>
                </>
              ) : (
                <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.26em] text-cream/90 mt-1">
                  {COUPLE.eventTitleEn} · {COUPLE.cityEn}
                </p>
              )}
            </motion.div>

            <LotusDivider variant="light" className="my-4" />

            {/* Couple Names */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {isHi ? (
                <h1 className="font-hindi-display text-gold-foil text-[2.75rem] sm:text-6xl leading-[1.2] tracking-wide">
                  <span className="block">{COUPLE.groom.nameHi}</span>
                  <span className="block text-3xl sm:text-4xl text-gold-champagne my-1 font-hindi">
                    एवं
                  </span>
                  <span className="block">{COUPLE.bride.nameHi}</span>
                </h1>
              ) : (
                <h1 className="font-display text-gold-foil text-[2.35rem] sm:text-[3.3rem] leading-[1.18] tracking-[0.04em] font-bold">
                  <span className="block">{COUPLE.groom.nameEn}</span>
                  <span className="block font-serif-regal italic font-normal text-gold-champagne text-3xl sm:text-4xl my-1">
                    &amp;
                  </span>
                  <span className="block">{COUPLE.bride.nameEn}</span>
                </h1>
              )}
            </motion.div>

            {/* Date & Venue Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-6 inline-flex flex-col items-center gap-1 px-6 py-3.5 rounded-xl border border-gold/45 bg-crimson/70 shadow-inner"
            >
              {isHi ? (
                <p className="font-hindi text-gold-champagne text-xl sm:text-2xl">
                  {COUPLE.dateHi}
                </p>
              ) : (
                <p className="font-serif-regal text-xl sm:text-2xl font-semibold tracking-wide text-cream">
                  {COUPLE.dateEn}
                </p>
              )}
              <p
                className={`flex items-center gap-1.5 text-gold-champagne/90 mt-0.5 ${
                  isHi
                    ? "font-hindi text-base"
                    : "text-xs sm:text-[13px] font-sans uppercase tracking-[0.16em]"
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-saffron" />
                <span>{isHi ? "अरिहंत प्रेस्टिज · वापी, गुजरात" : "Arihant Prestige · Vapi, Gujarat"}</span>
              </p>
            </motion.div>

            {/* Live Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.44 }}
              className="mt-7 w-full"
            >
              <p
                className={`text-gold-champagne/85 mb-3 ${
                  isHi
                    ? "font-hindi text-base tracking-wide"
                    : "text-xs sm:text-[13px] font-sans uppercase tracking-[0.22em]"
                }`}
              >
                {timeLeft?.isPast
                  ? isHi
                    ? "शुभ विवाह उत्सव आरंभ"
                    : "The Celebration Has Begun"
                  : isHi
                    ? "शुभ लग्न में शेष समय"
                    : "Countdown to Shubh Vivah"}
              </p>
              <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto">
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center py-3 sm:py-3.5 px-1 rounded-lg border border-gold/45 bg-crimson-deep/75 backdrop-blur-xs"
                  >
                    <span className="font-serif-regal tabular-nums text-3xl sm:text-4xl font-bold text-gold-champagne leading-none">
                      {unit.value}
                    </span>
                    <span
                      className={`mt-1.5 text-cream/85 ${
                        isHi
                          ? "font-hindi text-sm"
                          : "text-[11px] sm:text-xs font-sans uppercase tracking-[0.12em]"
                      }`}
                    >
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.52 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={onScrollToEvents}
                className={`inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-crimson-deep font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:brightness-110 transition-all cursor-pointer ${
                  isHi
                    ? "font-hindi text-base tracking-wide"
                    : "font-sans text-[13px] uppercase tracking-[0.16em]"
                }`}
              >
                <span>{isHi ? "कार्यक्रम देखें" : "View Events"}</span>
              </button>
              <button
                type="button"
                onClick={downloadWeddingICS}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/60 bg-crimson-deep/60 text-gold-champagne font-medium hover:bg-crimson/80 hover:border-gold-champagne transition-all cursor-pointer ${
                  isHi
                    ? "font-hindi text-base tracking-wide"
                    : "font-sans text-[13px] uppercase tracking-[0.14em]"
                }`}
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>{isHi ? "कैलेंडर में जोड़ें" : "Save the Date"}</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Gentle scroll indicator */}
      <motion.button
        type="button"
        onClick={onScrollToEvents}
        aria-label={isHi ? "नीचे स्क्रॉल करें" : "Scroll down"}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 mt-6 flex flex-col items-center gap-1 text-gold-champagne/75 hover:text-gold-champagne transition-colors cursor-pointer"
      >
        <span
          className={
            isHi
              ? "font-hindi text-xs tracking-wide"
              : "text-[10px] font-sans uppercase tracking-[0.26em]"
          }
        >
          {isHi ? "नीचे स्क्रॉल करें" : "Scroll to Explore"}
        </span>
        <ChevronDown className="w-4 h-4" />
      </motion.button>
    </section>
  );
}
