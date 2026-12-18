"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Calendar, ChevronDown, Clock } from "./Icons";
import {
  DATE_FILTERS,
  INVOCATIONS,
  WEDDING_EVENTS,
  type LangMode,
  type WeddingEvent,
} from "../data/weddingData";
import {
  CornerFlourish,
  EventRitualIcon,
  LotusDivider,
  MandalaWatermark,
} from "./Ornaments";
import { SangeetBackdrop, VidaiBackdrop } from "./FallbackEventArt";

/**
 * Pure native CSS sticky card — ZERO useScroll / useTransform / useSpring math,
 * ZERO keyframe clamping bugs on the last cards, ZERO backdrop-blur repaints.
 * Runs natively on the browser compositor at 60/120fps on every phone & desktop.
 */
function EventCard({
  event,
  index,
  total,
  isHi,
}: {
  event: WeddingEvent;
  index: number;
  total: number;
  isHi: boolean;
}) {
  const isBrightArtwork =
    event.id === "shubh-haldi" || event.id === "satyanarayan-puja";

  // Static subtle deck rim offset so previous cards peek gracefully behind
  const stickyTopPx = 18 + (index % 5) * 6;

  return (
    <div
      className="sticky w-full flex justify-center px-3 sm:px-4"
      style={{
        top: `${stickyTopPx}px`,
        zIndex: index + 1,
      }}
    >
      <article
        className={`relative w-full max-w-[430px] md:max-w-[480px] rounded-[28px] overflow-hidden shadow-[0_-8px_36px_rgba(0,0,0,0.34),0_24px_60px_rgba(0,0,0,0.52)] ${
          event.featured ? "border-2" : "border"
        }`}
        style={{
          height: "min(76vh, 660px)",
          minHeight: "490px",
          backgroundColor: event.palette.bg,
          borderColor: event.palette.border,
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
        }}
      >
        {/* Full-bleed themed Nano Banana watercolor artwork (or layered SVG art) */}
        {event.image ? (
          <Image
            src={event.image}
            alt={isHi ? event.titleHi : event.titleEn}
            fill
            sizes="(max-width: 640px) 94vw, 480px"
            priority={index < 2}
            className="object-cover object-center select-none pointer-events-none"
          />
        ) : event.customArt === "sangeet" ? (
          <SangeetBackdrop />
        ) : (
          <VidaiBackdrop />
        )}

        {/* Delicate edge scrim leaving top arch & bottom ritual art unobstructed */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isBrightArtwork
              ? "linear-gradient(180deg, rgba(48,22,4,0.44) 0%, rgba(48,22,4,0.08) 26%, rgba(42,18,2,0.18) 56%, rgba(32,12,2,0.58) 100%)"
              : "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.06) 28%, rgba(0,0,0,0.12) 66%, rgba(0,0,0,0.52) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Hairline inner frame & gold corner flourishes */}
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[22px] border"
          style={{ borderColor: event.palette.border, opacity: 0.45 }}
          aria-hidden="true"
        />
        <CornerFlourish
          position="tl"
          className="absolute top-3 left-3 w-7 h-7 sm:w-8 sm:h-8 opacity-75"
          color={event.palette.accent}
        />
        <CornerFlourish
          position="tr"
          className="absolute top-3 right-3 w-7 h-7 sm:w-8 sm:h-8 opacity-75"
          color={event.palette.accent}
        />
        <CornerFlourish
          position="bl"
          className="absolute bottom-3 left-3 w-7 h-7 sm:w-8 sm:h-8 opacity-75"
          color={event.palette.accent}
        />
        <CornerFlourish
          position="br"
          className="absolute bottom-3 right-3 w-7 h-7 sm:w-8 sm:h-8 opacity-75"
          color={event.palette.accent}
        />

        {/* Card content layered cleanly inside center negative space */}
        <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
          {/* Top metadata bar */}
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center px-3.5 py-1 rounded-full border text-xs sm:text-[13px] font-sans font-semibold tabular-nums tracking-[0.14em]"
              style={{
                backgroundColor: "rgba(18, 6, 8, 0.74)",
                borderColor: event.palette.border,
                color: event.palette.accent,
              }}
            >
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border ${
                isHi
                  ? "font-hindi text-sm"
                  : "font-sans text-xs uppercase tracking-[0.1em] font-semibold"
              }`}
              style={{
                backgroundColor: "rgba(18, 6, 8, 0.74)",
                borderColor: event.palette.border,
                color: event.palette.text,
              }}
            >
              <Calendar className="w-3 h-3 shrink-0" />
              <span>{isHi ? event.dayDateHi : event.dayDateEn}</span>
            </span>
          </div>

          {/* Centered vellum typography panel leaving top & bottom art vivid */}
          <div
            className="my-auto mx-auto w-full max-w-[330px] sm:max-w-[365px] rounded-2xl px-5 py-5 sm:px-7 sm:py-6 text-center border shadow-[0_14px_34px_rgba(0,0,0,0.36)]"
            style={{
              backgroundColor: isBrightArtwork
                ? "rgba(56, 26, 4, 0.82)"
                : "rgba(18, 6, 10, 0.78)",
              borderColor: event.palette.border,
            }}
          >
            {event.featured && (
              <div
                className={`mb-2.5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border font-semibold ${
                  isHi
                    ? "font-hindi text-xs"
                    : "text-[10px] font-sans uppercase tracking-[0.2em]"
                }`}
                style={{
                  backgroundColor: "rgba(248, 224, 154, 0.16)",
                  borderColor: event.palette.accent,
                  color: event.palette.accent,
                }}
              >
                <span>★</span>
                <span>{isHi ? "मुख्य विवाह समारोह" : "Main Wedding Ceremony"}</span>
              </div>
            )}

            {/* Cohesive gold line-art ritual icon badge */}
            <div
              className="mx-auto mb-3 flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full border"
              style={{
                backgroundColor: event.palette.badgeBg,
                borderColor: event.palette.accent,
              }}
            >
              <EventRitualIcon
                type={event.icon}
                className="w-7 h-7 sm:w-8 sm:h-8"
                color={event.palette.accent}
              />
            </div>

            {isHi ? (
              <h3
                className="font-hindi-display text-[2.2rem] sm:text-[2.65rem] leading-[1.15] tracking-wide"
                style={{ color: event.palette.accent }}
              >
                {event.titleHi}
              </h3>
            ) : (
              <h3
                className="font-display text-[1.95rem] sm:text-[2.3rem] font-bold leading-[1.16] tracking-[0.04em]"
                style={{ color: event.palette.accent }}
              >
                {event.titleEn}
              </h3>
            )}

            <div
              className="w-16 h-px mx-auto my-3"
              style={{ backgroundColor: event.palette.border }}
              aria-hidden="true"
            />

            <div
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border font-semibold ${
                isHi
                  ? "font-hindi text-base"
                  : "font-sans text-[13px] sm:text-sm uppercase tracking-[0.12em]"
              }`}
              style={{
                backgroundColor: event.palette.badgeBg,
                borderColor: event.palette.border,
                color: event.palette.text,
              }}
            >
              <Clock className="w-4 h-4" />
              <span>{isHi ? event.timeHi : event.timeEn}</span>
            </div>

            <p
              className={`mt-4 leading-relaxed ${
                isHi ? "font-hindi text-lg sm:text-[19px]" : "font-body text-base sm:text-[17px]"
              }`}
              style={{ color: event.palette.mutedText }}
            >
              {isHi ? event.descriptionHi : event.descriptionEn}
            </p>

            {event.noteEn && (
              <p
                className="mt-2.5 text-xs italic opacity-90"
                style={{ color: event.palette.accent }}
              >
                {isHi ? event.noteHi : event.noteEn}
              </p>
            )}
          </div>

          {/* Bottom spacer keeps painted ritual objects clearly visible */}
          <div className="flex justify-center min-h-[24px]">
            {index === 0 && total > 1 && (
              <div
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full border text-[10px] tracking-[0.18em] uppercase"
                style={{
                  backgroundColor: "rgba(18, 6, 8, 0.74)",
                  borderColor: event.palette.border,
                  color: event.palette.accent,
                }}
              >
                <span className={isHi ? "font-hindi text-xs normal-case tracking-normal" : "font-sans"}>
                  {isHi ? "नीचे स्क्रॉल करें" : "Scroll Down"}
                </span>
                <ChevronDown className="w-3 h-3" />
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export function EventsSection({ lang }: { lang: LangMode }) {
  const [activeDate, setActiveDate] = useState<string>("all");
  const deckAnchorRef = useRef<HTMLDivElement | null>(null);
  const isHi = lang === "hi";

  const filteredEvents = useMemo(
    () =>
      activeDate === "all"
        ? WEDDING_EVENTS
        : WEDDING_EVENTS.filter((e) => e.dateGroup === activeDate),
    [activeDate]
  );

  const handleFilterClick = (id: string) => {
    setActiveDate(id);
    if (deckAnchorRef.current) {
      const rect = deckAnchorRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        deckAnchorRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  return (
    <section
      id="events"
      className="relative bg-gradient-to-b from-crimson-deep via-crimson to-crimson-deep text-cream py-20 sm:py-24"
    >
      {/* Clipped background ornament layer — does NOT clip position: sticky */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <MandalaWatermark
          className="absolute top-20 left-1/2 -translate-x-1/2 w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] opacity-[0.06] animate-spin-slow"
          stroke="#E6CA85"
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6">
        {/* Section header with Vakratunda Shloka */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p
            className={`text-gold-champagne/80 ${
              isHi
                ? "font-hindi text-sm tracking-wide"
                : "font-sans text-[11px] uppercase tracking-[0.28em]"
            }`}
          >
            {isHi ? "शुभ प्रसंग" : "Wedding Celebrations"}
          </p>
          {isHi ? (
            <h2 className="mt-2 font-hindi-display text-4xl sm:text-5xl text-gold-foil leading-tight">
              मांगलिक कार्यक्रम
            </h2>
          ) : (
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-gold-foil tracking-[0.06em] font-bold">
              Mangalik Karyakram
            </h2>
          )}
          <LotusDivider variant="light" className="my-5" />

          {isHi ? (
            <div className="font-hindi text-cream/95 text-lg sm:text-xl leading-relaxed space-y-1">
              {INVOCATIONS.ganeshaShlokaHi.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ) : (
            <p className="mt-2 font-serif-regal italic text-gold-champagne/90 text-lg sm:text-xl">
              {INVOCATIONS.ganeshaShlokaEn}
            </p>
          )}
        </motion.div>

        {/* Date filter pills */}
        <div
          className="mt-9 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Filter wedding events by date"
        >
          {DATE_FILTERS.map((tab) => {
            const isActive = activeDate === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterClick(tab.id)}
                className={`relative shrink-0 px-4 py-2 rounded-full font-medium transition-all duration-300 border cursor-pointer ${
                  isHi
                    ? "font-hindi text-sm"
                    : "font-sans text-xs tracking-[0.12em] uppercase"
                } ${
                  isActive
                    ? "bg-gradient-to-r from-saffron to-vermilion border-gold-champagne text-cream shadow-[0_6px_18px_rgba(224,122,22,0.35)]"
                    : "bg-crimson-deep/60 border-gold/40 text-cream/80 hover:border-gold-champagne hover:text-gold-champagne"
                }`}
              >
                {isHi ? tab.labelHi : tab.labelEn}
              </button>
            );
          })}
        </div>

        <p
          className={`mt-3 text-center text-gold-champagne/65 ${
            isHi
              ? "font-hindi text-xs sm:text-sm"
              : "font-sans text-[11px] uppercase tracking-[0.2em]"
          }`}
        >
          {isHi
            ? "प्रत्येक शुभ रस्म देखने के लिए नीचे स्क्रॉल करें"
            : "Scroll smoothly through each themed celebration"}
        </p>
      </div>

      {/* Pure CSS Native Sticky Card Stack — zero JS scroll listeners */}
      <div
        ref={deckAnchorRef}
        className="relative z-10 mt-8 flex flex-col gap-10 sm:gap-14 pb-10 scroll-mt-4"
      >
        {filteredEvents.map((event, idx) => (
          <EventCard
            key={event.id}
            event={event}
            index={idx}
            total={filteredEvents.length}
            isHi={isHi}
          />
        ))}
      </div>
    </section>
  );
}
