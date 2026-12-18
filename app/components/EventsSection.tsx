"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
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

interface StackedCardProps {
  event: WeddingEvent;
  index: number;
  total: number;
  isHi: boolean;
  progress: MotionValue<number>;
}

function StackedEventCard({
  event,
  index,
  total,
  isHi,
  progress,
}: StackedCardProps) {
  const isLast = index === total - 1;
  const start = index / Math.max(total, 1);
  // Subtle deck scale-down as subsequent cards glide smoothly over this one
  const depth = Math.min(total - 1 - index, 4);
  const targetScale = isLast ? 1 : 1 - depth * 0.032;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dimOpacity = useTransform(
    progress,
    [start, Math.min(start + 1 / Math.max(total, 1), 1)],
    [0, isLast ? 0 : 0.34]
  );

  // Subtle cascading rim offset so stacked cards peek gracefully like silk wedding pages
  const topOffset = 14 + Math.min(index, 5) * 6;
  const isBrightArtwork =
    event.id === "shubh-haldi" || event.id === "satyanarayan-puja";

  return (
    <div
      className="sticky flex items-center justify-center"
      style={{
        top: `${topOffset}px`,
        paddingBottom: isLast ? "2rem" : "10svh",
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{
          scale,
          transformOrigin: "center top",
          backgroundColor: event.palette.bg,
          borderColor: event.palette.border,
          boxShadow: event.featured
            ? "0 28px 72px rgba(0,0,0,0.62), 0 0 42px rgba(230,202,133,0.22)"
            : "0 24px 64px rgba(0,0,0,0.52)",
        }}
        className={`relative w-full max-w-[440px] md:max-w-[500px] h-[80svh] min-h-[540px] max-h-[760px] rounded-[28px] overflow-hidden border ${
          event.featured ? "border-2" : "border"
        }`}
      >
        {/* Full-bleed themed Nano Banana watercolor artwork (or layered SVG art) */}
        {event.image ? (
          <Image
            src={event.image}
            alt={isHi ? event.titleHi : event.titleEn}
            fill
            sizes="(max-width: 640px) 94vw, 500px"
            priority={index < 2}
            className="object-cover object-center"
          />
        ) : event.customArt === "sangeet" ? (
          <SangeetBackdrop />
        ) : (
          <VidaiBackdrop />
        )}

        {/* Color-matched delicate vignette keeping top & bottom artwork luminous */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isBrightArtwork
              ? "linear-gradient(180deg, rgba(48,22,4,0.42) 0%, rgba(48,22,4,0.12) 26%, rgba(42,18,2,0.24) 55%, rgba(34,12,2,0.56) 100%)"
              : "linear-gradient(180deg, rgba(0,0,0,0.44) 0%, rgba(0,0,0,0.10) 28%, rgba(0,0,0,0.16) 66%, rgba(0,0,0,0.52) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Delicate inner hairline frame & corner flourishes */}
        <div
          className="pointer-events-none absolute inset-2.5 sm:inset-3 rounded-[22px] border"
          style={{ borderColor: event.palette.border, opacity: 0.45 }}
          aria-hidden="true"
        />
        <CornerFlourish
          position="tl"
          className="absolute top-3 left-3 w-8 h-8 opacity-75"
          color={event.palette.accent}
        />
        <CornerFlourish
          position="tr"
          className="absolute top-3 right-3 w-8 h-8 opacity-75"
          color={event.palette.accent}
        />
        <CornerFlourish
          position="bl"
          className="absolute bottom-3 left-3 w-8 h-8 opacity-75"
          color={event.palette.accent}
        />
        <CornerFlourish
          position="br"
          className="absolute bottom-3 right-3 w-8 h-8 opacity-75"
          color={event.palette.accent}
        />

        {/* Dim overlay that deepens softly as the next event card covers this card */}
        <motion.div
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 bg-black z-20"
          aria-hidden="true"
        />

        {/* Card content layered cleanly inside negative space (top & bottom art unobstructed) */}
        <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-7">
          {/* Top metadata bar */}
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md border text-[11px] font-sans font-semibold tabular-nums tracking-[0.14em]"
              style={{
                backgroundColor: event.palette.badgeBg,
                borderColor: event.palette.border,
                color: event.palette.accent,
              }}
            >
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md border ${
                isHi
                  ? "font-hindi text-xs"
                  : "font-sans text-[11px] uppercase tracking-[0.12em] font-semibold"
              }`}
              style={{
                backgroundColor: event.palette.badgeBg,
                borderColor: event.palette.border,
                color: event.palette.text,
              }}
            >
              <Calendar className="w-3 h-3 shrink-0" />
              <span>{isHi ? event.dayDateHi : event.dayDateEn}</span>
            </span>
          </div>

          {/* Centered frosted royal typography card leaving top arch & bottom ritual art clear */}
          <div
            className="my-auto mx-auto w-full max-w-[340px] sm:max-w-[380px] rounded-2xl px-5 py-6 sm:px-7 sm:py-7 text-center border backdrop-blur-[5px] shadow-[0_14px_38px_rgba(0,0,0,0.34)]"
            style={{
              backgroundColor: event.palette.panelBg,
              borderColor: event.palette.border,
            }}
          >
            {event.featured && (
              <div
                className={`mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-semibold ${
                  isHi
                    ? "font-hindi text-xs"
                    : "text-[10px] font-sans uppercase tracking-[0.22em]"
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
              className="mx-auto mb-3.5 flex items-center justify-center w-14 h-14 rounded-full border shadow-inner"
              style={{
                backgroundColor: event.palette.badgeBg,
                borderColor: event.palette.accent,
              }}
            >
              <EventRitualIcon
                type={event.icon}
                className="w-8 h-8"
                color={event.palette.accent}
              />
            </div>

            {isHi ? (
              <h3
                className="font-hindi-display text-3xl sm:text-4xl leading-[1.18] tracking-wide drop-shadow"
                style={{ color: event.palette.accent }}
              >
                {event.titleHi}
              </h3>
            ) : (
              <h3
                className="font-display text-2xl sm:text-3xl font-bold leading-[1.18] tracking-[0.04em] drop-shadow"
                style={{ color: event.palette.accent }}
              >
                {event.titleEn}
              </h3>
            )}

            {/* Divider line */}
            <div
              className="w-16 h-px mx-auto my-3"
              style={{ backgroundColor: event.palette.border }}
              aria-hidden="true"
            />

            {/* Time badge */}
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

            {/* Event description */}
            <p
              className={`mt-3.5 leading-relaxed ${
                isHi ? "font-hindi text-[15px] sm:text-base" : "font-body text-sm"
              }`}
              style={{ color: event.palette.mutedText }}
            >
              {isHi ? event.descriptionHi : event.descriptionEn}
            </p>

            {/* Optional Vidai printed-card typo note */}
            {event.noteEn && (
              <p
                className="mt-2.5 text-[11px] italic opacity-85"
                style={{ color: event.palette.accent }}
              >
                {isHi ? event.noteHi : event.noteEn}
              </p>
            )}
          </div>

          {/* Bottom gentle cue / spacer keeping bottom ritual artwork clearly visible */}
          <div className="flex justify-center min-h-[28px]">
            {!isLast && index === 0 && (
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full backdrop-blur-md border text-[10px] tracking-[0.18em] uppercase"
                style={{
                  backgroundColor: event.palette.panelBg,
                  borderColor: event.palette.border,
                  color: event.palette.accent,
                }}
              >
                <span className={isHi ? "font-hindi text-xs normal-case tracking-normal" : "font-sans"}>
                  {isHi ? "अगला कार्यक्रम देखें" : "Swipe / Scroll"}
                </span>
                <ChevronDown className="w-3 h-3" />
              </motion.div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function EventStackDeck({
  events,
  isHi,
}: {
  events: WeddingEvent[];
  isHi: boolean;
}) {
  const stackContainerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={stackContainerRef} className="relative mt-8 pt-2 pb-6">
      {events.map((event, idx) => (
        <StackedEventCard
          key={event.id}
          event={event}
          index={idx}
          total={events.length}
          isHi={isHi}
          progress={scrollYProgress}
        />
      ))}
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
      className="relative bg-gradient-to-b from-crimson-deep via-crimson to-crimson-deep text-cream py-20 sm:py-24 px-4 sm:px-6"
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

      <div className="relative z-10 max-w-3xl mx-auto">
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

        {/* Sticky stacking showcase subtitle */}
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

        {/* Sticky scroll stacking card deck */}
        <div ref={deckAnchorRef} className="scroll-mt-4">
          <EventStackDeck key={activeDate} events={filteredEvents} isHi={isHi} />
        </div>
      </div>
    </section>
  );
}
