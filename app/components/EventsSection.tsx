"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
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

interface DeckCardProps {
  event: WeddingEvent;
  index: number;
  total: number;
  isHi: boolean;
  smoothProgress: MotionValue<number>;
}

/**
 * Pure GPU-composited card inside a single sticky stage.
 * Only animates transform (translate3d + scale) and opacity — zero layout thrash,
 * zero z-index fighting, zero backdrop-blur repaint flicker on mobile.
 */
function DeckCard({ event, index, total, isHi, smoothProgress }: DeckCardProps) {
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const step = total > 1 ? 1 / (total - 1) : 1;

  // This card slides IN from below across [(index-1)*step -> index*step]
  const enterStart = Math.max(0, (index - 1) * step);
  const activePoint = index * step;
  // This card recedes softly as subsequent cards cover it
  const exitEnd = Math.min(1, activePoint + step);
  const deepExitEnd = Math.min(1, activePoint + step * 2);

  // Use GPU percentage Y translation so it never reads DOM heights per frame
  const y = useTransform(
    smoothProgress,
    isFirst ? [0, 1] : [enterStart, activePoint, exitEnd],
    isFirst ? ["0%", "-2%"] : ["112%", "0%", "-3%"]
  );

  const scale = useTransform(
    smoothProgress,
    isLast
      ? [enterStart, activePoint, 1]
      : [enterStart, activePoint, exitEnd, deepExitEnd],
    isLast ? [1, 1, 1] : [1, 1, 0.94, 0.89]
  );

  const dimOpacity = useTransform(
    smoothProgress,
    isLast ? [0, 1] : [activePoint, exitEnd],
    isLast ? [0, 0] : [0, 0.48]
  );

  // Hide cards that are buried 3+ layers deep or far offscreen to save GPU memory
  const visibilityOpacity = useTransform(
    smoothProgress,
    isFirst
      ? [0, Math.min(1, step * 2.6), Math.min(1, step * 3.2)]
      : [
          Math.max(0, enterStart - step * 0.15),
          enterStart,
          Math.min(1, activePoint + step * 2.6),
          Math.min(1, activePoint + step * 3.2),
        ],
    isFirst
      ? [1, 1, total > 3 ? 0 : 1]
      : [0, 1, 1, index < total - 3 ? 0 : 1]
  );

  const isBrightArtwork =
    event.id === "shubh-haldi" || event.id === "satyanarayan-puja";

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity: visibilityOpacity,
        zIndex: index + 1,
        transformOrigin: "center top",
        willChange: "transform, opacity",
      }}
      className="absolute inset-0 flex items-center justify-center px-3 sm:px-4"
    >
      <article
        className={`relative w-full max-w-[430px] md:max-w-[480px] h-full max-h-[720px] rounded-[28px] overflow-hidden shadow-[0_26px_70px_rgba(0,0,0,0.58)] ${
          event.featured ? "border-2" : "border"
        }`}
        style={{
          backgroundColor: event.palette.bg,
          borderColor: event.palette.border,
          transform: "translateZ(0)",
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

        {/* Delicate edge scrim leaving top arch & bottom ritual artwork vivid */}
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

        {/* Smooth dimming scrim as the next card slides over */}
        <motion.div
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#120408] z-20"
          aria-hidden="true"
        />

        {/* Card content layered cleanly inside center negative space */}
        <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
          {/* Top metadata strip — solid translucent vellum (no heavy backdrop-blur flicker) */}
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center px-3 py-1 rounded-full border text-[11px] font-sans font-semibold tabular-nums tracking-[0.14em]"
              style={{
                backgroundColor: "rgba(18, 6, 8, 0.72)",
                borderColor: event.palette.border,
                color: event.palette.accent,
              }}
            >
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${
                isHi
                  ? "font-hindi text-xs"
                  : "font-sans text-[11px] uppercase tracking-[0.1em] font-semibold"
              }`}
              style={{
                backgroundColor: "rgba(18, 6, 8, 0.72)",
                borderColor: event.palette.border,
                color: event.palette.text,
              }}
            >
              <Calendar className="w-3 h-3 shrink-0" />
              <span>{isHi ? event.dayDateHi : event.dayDateEn}</span>
            </span>
          </div>

          {/* Centered vellum typography panel leaving top & bottom art unobstructed */}
          <div
            className="my-auto mx-auto w-full max-w-[330px] sm:max-w-[365px] rounded-2xl px-5 py-5 sm:px-7 sm:py-6 text-center border shadow-[0_14px_34px_rgba(0,0,0,0.36)]"
            style={{
              backgroundColor: isBrightArtwork
                ? "rgba(56, 26, 4, 0.80)"
                : "rgba(18, 6, 10, 0.76)",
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
                className="font-hindi-display text-3xl sm:text-4xl leading-[1.18] tracking-wide"
                style={{ color: event.palette.accent }}
              >
                {event.titleHi}
              </h3>
            ) : (
              <h3
                className="font-display text-2xl sm:text-3xl font-bold leading-[1.18] tracking-[0.04em]"
                style={{ color: event.palette.accent }}
              >
                {event.titleEn}
              </h3>
            )}

            <div
              className="w-16 h-px mx-auto my-2.5"
              style={{ backgroundColor: event.palette.border }}
              aria-hidden="true"
            />

            <div
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border font-semibold ${
                isHi
                  ? "font-hindi text-sm"
                  : "font-sans text-xs uppercase tracking-[0.14em]"
              }`}
              style={{
                backgroundColor: event.palette.badgeBg,
                borderColor: event.palette.border,
                color: event.palette.text,
              }}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{isHi ? event.timeHi : event.timeEn}</span>
            </div>

            <p
              className={`mt-3 leading-relaxed ${
                isHi ? "font-hindi text-[15px] sm:text-base" : "font-body text-sm"
              }`}
              style={{ color: event.palette.mutedText }}
            >
              {isHi ? event.descriptionHi : event.descriptionEn}
            </p>

            {event.noteEn && (
              <p
                className="mt-2 text-[11px] italic opacity-90"
                style={{ color: event.palette.accent }}
              >
                {isHi ? event.noteHi : event.noteEn}
              </p>
            )}
          </div>

          {/* Bottom spacer keeps painted ritual objects clearly visible */}
          <div className="flex justify-center min-h-[26px]">
            {isFirst && total > 1 && (
              <div
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full border text-[10px] tracking-[0.18em] uppercase"
                style={{
                  backgroundColor: "rgba(18, 6, 8, 0.72)",
                  borderColor: event.palette.border,
                  color: event.palette.accent,
                }}
              >
                <span className={isHi ? "font-hindi text-xs normal-case tracking-normal" : "font-sans"}>
                  {isHi ? "नीचे स्क्रॉल करें" : "Scroll Upwards"}
                </span>
                <ChevronDown className="w-3 h-3" />
              </div>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
}

function StickyCardStage({
  events,
  isHi,
}: {
  events: WeddingEvent[];
  isHi: boolean;
}) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Gentle spring removes all scroll-wheel / touch-momentum micro-jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 32,
    mass: 0.35,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (events.length <= 1) {
      setActiveIndex(0);
      return;
    }
    const idx = Math.min(
      events.length - 1,
      Math.max(0, Math.round(latest * (events.length - 1)))
    );
    setActiveIndex(idx);
  });

  const jumpToCard = useCallback(
    (idx: number) => {
      const el = runwayRef.current;
      if (!el || events.length <= 1) return;
      const rect = el.getBoundingClientRect();
      const scrollRange = el.offsetHeight - window.innerHeight;
      if (scrollRange <= 0) return;
      const targetTop = window.scrollY + rect.top + (idx / (events.length - 1)) * scrollRange;
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    },
    [events.length]
  );

  // Single event filter -> clean static showcase (no unnecessary runway!)
  if (events.length === 1) {
    return (
      <div className="relative h-[620px] sm:h-[680px] max-h-[82vh] w-full my-8">
        <DeckCard
          event={events[0]}
          index={0}
          total={1}
          isHi={isHi}
          smoothProgress={smoothProgress}
        />
      </div>
    );
  }

  // Smooth runway: 78vh per transition gives crisp, effortless mobile thumb scrolling
  const runwayHeightVh = 100 + (events.length - 1) * 76;

  return (
    <div
      ref={runwayRef}
      className="relative w-full mt-6"
      style={{ height: `${runwayHeightVh}vh` }}
    >
      {/* ONE single sticky viewport stage for all cards — zero sticky-on-sticky glitches */}
      <div className="sticky top-0 h-[100vh] w-full flex flex-col items-center justify-center py-6 sm:py-8 overflow-hidden">
        {/* Card stack container */}
        <div className="relative w-full flex-1 min-h-0 max-h-[720px]">
          {events.map((event, idx) => (
            <DeckCard
              key={event.id}
              event={event}
              index={idx}
              total={events.length}
              isHi={isHi}
              smoothProgress={smoothProgress}
            />
          ))}
        </div>

        {/* Sleek interactive progress dots + quick jump */}
        <div className="mt-4 flex items-center justify-center gap-2 z-30">
          {events.map((event, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={event.id}
                type="button"
                onClick={() => jumpToCard(idx)}
                aria-label={isHi ? event.titleHi : event.titleEn}
                className="p-1 cursor-pointer focus:outline-none"
              >
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: isActive ? "24px" : "8px",
                    height: "8px",
                    backgroundColor: isActive
                      ? events[activeIndex]?.palette.accent || "#E6CA85"
                      : "rgba(230, 202, 133, 0.35)",
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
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
      className="relative bg-gradient-to-b from-crimson-deep via-crimson to-crimson-deep text-cream pt-20 pb-12 sm:pt-24 sm:pb-16"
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
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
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
            <div className="font-hindi text-cream/90 text-base sm:text-lg leading-relaxed space-y-0.5">
              {INVOCATIONS.ganeshaShlokaHi.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ) : (
            <p className="mt-2 font-serif-regal italic text-gold-champagne/85 text-base sm:text-lg">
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

      {/* Single sticky viewport stage */}
      <div ref={deckAnchorRef} className="relative z-10 w-full">
        <StickyCardStage key={activeDate} events={filteredEvents} isHi={isHi} />
      </div>
    </section>
  );
}
