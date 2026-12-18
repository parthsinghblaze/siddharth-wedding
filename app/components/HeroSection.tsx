"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { CalendarPlus, ChevronDown } from "./Icons";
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
    { value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--", label: isHi ? "घंटे" : "Hrs" },
    { value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--", label: isHi ? "मिनट" : "Min" },
    { value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--", label: isHi ? "सेकंड" : "Sec" },
  ];

  return (
    <section
      id="hero"
      className="relative h-[100vh] min-h-[560px] w-full flex flex-col items-center justify-between overflow-hidden bg-[#28030B] text-[#FFF4DE] px-6 py-10 sm:py-12"
    >
      {/* The palace jharokha artwork itself frames the entire hero — no nested card boxes! */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-palace-bg.jpg"
          alt="Royal Rajasthani Palace Courtyard Jharokha"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 48%, rgba(56,6,16,0.42) 0%, rgba(42,4,12,0.58) 58%, rgba(22,2,7,0.84) 100%)",
          }}
        />
      </div>

      {/* Subtle floating golden petals & warm diya bokeh */}
      <FloatingParticles className="absolute inset-0 z-[1] w-full h-full" density={28} />

      {/* Top breathing anchor: Ganesha + single clean invocation */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center text-center pt-2"
      >
        <GaneshaIcon className="w-11 h-11 sm:w-13 sm:h-13 drop-shadow-[0_4px_16px_rgba(242,213,136,0.45)]" />
        <p
          className={`mt-1.5 text-[#F4DA92] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] ${
            isHi
              ? "font-hindi text-base sm:text-lg tracking-wide"
              : "font-serif-regal italic text-lg sm:text-xl tracking-wide"
          }`}
        >
          {isHi ? INVOCATIONS.ganeshaHi : INVOCATIONS.ganeshaEn}
        </p>
      </motion.div>

      {/* Open Centerpiece — zero enclosing boxes, generous space all around */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl w-full my-auto py-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className={`text-[#FFEED2]/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] ${
            isHi
              ? "font-hindi text-lg sm:text-xl tracking-wide"
              : "font-sans text-xs sm:text-sm uppercase tracking-[0.32em]"
          }`}
        >
          {isHi ? COUPLE.eventTitleHi : COUPLE.eventTitleEn}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 sm:mt-5 w-full"
        >
          {isHi ? (
            <h1
              className="font-hindi-display text-gold-foil leading-[1.18] tracking-wide drop-shadow-[0_6px_26px_rgba(0,0,0,0.6)]"
              style={{ fontSize: "clamp(2.65rem, 9.5vw, 4.75rem)" }}
            >
              <span className="block">{COUPLE.groom.nameHi}</span>
              <span className="block font-hindi text-[#F4DA92] text-2xl sm:text-3xl my-2 font-normal">
                एवं
              </span>
              <span className="block">{COUPLE.bride.nameHi}</span>
            </h1>
          ) : (
            <h1
              className="font-display text-gold-foil font-bold leading-[1.16] tracking-[0.04em] drop-shadow-[0_6px_26px_rgba(0,0,0,0.6)]"
              style={{ fontSize: "clamp(2.15rem, 7.6vw, 3.85rem)" }}
            >
              <span className="block">{COUPLE.groom.nameEn}</span>
              <span className="block font-serif-regal italic font-normal text-[#F4DA92] text-3xl sm:text-4xl my-2">
                &amp;
              </span>
              <span className="block">{COUPLE.bride.nameEn}</span>
            </h1>
          )}
        </motion.div>

        <LotusDivider variant="light" className="my-6 sm:my-7 max-w-[240px]" />

        {/* Pure typographic date & city (no pill box!) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="space-y-1.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]"
        >
          <p
            className={
              isHi
                ? "font-hindi text-[#FFF4DE] text-xl sm:text-2xl"
                : "font-serif-regal text-[#FFF4DE] text-2xl sm:text-[1.75rem] font-semibold tracking-wide"
            }
          >
            {isHi ? COUPLE.dateHi : COUPLE.dateEn}
          </p>
          <p
            className={`text-[#F4DA92]/92 ${
              isHi
                ? "font-hindi text-base sm:text-lg"
                : "font-sans text-xs sm:text-sm uppercase tracking-[0.24em]"
            }`}
          >
            {isHi ? COUPLE.cityHi : COUPLE.cityEn}
          </p>
        </motion.div>

        {/* Airy hairline-separated inline countdown (no clunky boxes!) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4 }}
          className="mt-7 sm:mt-8 flex items-center justify-center divide-x divide-[#F2D588]/30 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]"
        >
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center px-4 sm:px-6"
            >
              <span className="font-serif-regal tabular-nums text-3xl sm:text-4xl font-bold text-[#F6DF9C] leading-none">
                {unit.value}
              </span>
              <span
                className={`mt-1.5 text-[#FFEED2]/82 ${
                  isHi
                    ? "font-hindi text-xs sm:text-sm"
                    : "text-[10px] sm:text-xs font-sans uppercase tracking-[0.18em]"
                }`}
              >
                {unit.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Calm Bottom Action & Scroll Anchor */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.48 }}
        className="relative z-10 flex flex-col items-center gap-4 pb-1"
      >
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onScrollToEvents}
            className={`px-7 py-3 rounded-full bg-gradient-to-r from-[#C89B3C] via-[#F2D588] to-[#C89B3C] text-[#2B030C] font-bold shadow-[0_10px_28px_rgba(0,0,0,0.5)] hover:brightness-110 transition-all cursor-pointer ${
              isHi
                ? "font-hindi text-base tracking-wide"
                : "font-sans text-xs sm:text-sm uppercase tracking-[0.18em]"
            }`}
          >
            {isHi ? "कार्यक्रम देखें" : "View Events"}
          </button>

          <button
            type="button"
            onClick={downloadWeddingICS}
            className={`inline-flex items-center gap-2 text-[#F4DA92] hover:text-[#FFF4DE] transition-colors cursor-pointer drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] ${
              isHi
                ? "font-hindi text-base tracking-wide"
                : "font-sans text-xs sm:text-sm uppercase tracking-[0.16em]"
            }`}
          >
            <CalendarPlus className="w-4 h-4" />
            <span>{isHi ? "सेव करें" : "Save Date"}</span>
          </button>
        </div>

        <motion.button
          type="button"
          onClick={onScrollToEvents}
          aria-label={isHi ? "नीचे स्क्रॉल करें" : "Scroll down"}
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="text-[#F4DA92]/80 hover:text-[#FFF4DE] transition-colors cursor-pointer"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </section>
  );
}
