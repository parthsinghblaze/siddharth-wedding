"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, Calendar } from "./Icons";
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

export function EventsSection({ lang }: { lang: LangMode }) {
  const [activeDate, setActiveDate] = useState<string>("all");

  const showHi = lang === "both" || lang === "hi";
  const showEn = lang === "both" || lang === "en";

  const groupedEvents = useMemo(() => {
    const filtered =
      activeDate === "all"
        ? WEDDING_EVENTS
        : WEDDING_EVENTS.filter((e) => e.dateGroup === activeDate);

    const groups: {
      dateGroup: string;
      labelHi: string;
      labelEn: string;
      events: WeddingEvent[];
    }[] = [];

    for (const ev of filtered) {
      let existing = groups.find((g) => g.dateGroup === ev.dateGroup);
      if (!existing) {
        existing = {
          dateGroup: ev.dateGroup,
          labelHi: ev.dateGroupLabelHi,
          labelEn: ev.dateGroupLabelEn,
          events: [],
        };
        groups.push(existing);
      }
      existing.events.push(ev);
    }

    return groups;
  }, [activeDate]);

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-gradient-to-b from-crimson-deep via-crimson to-crimson-deep text-cream py-20 sm:py-28 px-4 sm:px-6"
    >
      {/* Subtle Mandala watermark */}
      <MandalaWatermark
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[560px] h-[560px] sm:w-[760px] sm:h-[760px] opacity-[0.06] animate-spin-slow"
        stroke="#E6CA85"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section header with Vakratunda Shloka */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-gold-champagne/80">
            {showHi && !showEn ? "शुभ प्रसंग" : "Wedding Celebrations"}
          </p>
          {showHi && (
            <h2 className="mt-2 font-hindi-display text-4xl sm:text-5xl text-gold-foil leading-tight">
              मांगलिक कार्यक्रम
            </h2>
          )}
          {showEn && (
            <p className="mt-1 font-display text-xl sm:text-2xl text-gold-champagne tracking-[0.06em]">
              Mangalik Karyakram
            </p>
          )}
          <LotusDivider variant="light" className="my-5" />

          {showHi && (
            <div className="font-hindi text-cream/90 text-base sm:text-lg leading-relaxed space-y-0.5">
              {INVOCATIONS.ganeshaShlokaHi.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
          {showEn && (
            <p className="mt-2 font-serif-regal italic text-gold-champagne/80 text-sm sm:text-base">
              {INVOCATIONS.ganeshaShlokaEn}
            </p>
          )}
        </motion.div>

        {/* Interactive date filter tabs */}
        <div
          className="mt-10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2"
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
                onClick={() => setActiveDate(tab.id)}
                className={`relative shrink-0 px-4 py-2 rounded-full font-sans text-xs font-medium tracking-[0.12em] uppercase transition-all duration-300 border cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-saffron to-vermilion border-gold-champagne text-cream shadow-[0_6px_18px_rgba(224,122,22,0.35)]"
                    : "bg-crimson-deep/60 border-gold/40 text-cream/80 hover:border-gold-champagne hover:text-gold-champagne"
                }`}
              >
                {showHi && !showEn ? tab.labelHi : tab.labelEn}
              </button>
            );
          })}
        </div>

        {/* Date-grouped vertical ornate timeline */}
        <div className="mt-12 space-y-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDate}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-12"
            >
              {groupedEvents.map((group) => (
                <div key={group.dateGroup} className="relative">
                  {/* Date Banner */}
                  <div className="flex items-center justify-center mb-7">
                    <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full border border-gold/60 bg-crimson-deep/90 shadow-md">
                      <Calendar className="w-3.5 h-3.5 text-gold-champagne" />
                      <span className="font-hindi text-gold-champagne text-base sm:text-lg">
                        {showHi && !showEn
                          ? group.labelHi
                          : showEn && !showHi
                            ? group.labelEn
                            : group.labelHi}
                      </span>
                      {showHi && showEn && (
                        <span className="hidden sm:inline font-sans text-xs uppercase tracking-[0.16em] text-cream/75 border-l border-gold/40 pl-2.5">
                          {group.labelEn}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Vertical gold spine on desktop */}
                  <div className="relative space-y-5 md:space-y-6">
                    <div
                      className="hidden md:block absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-gold/55 to-transparent"
                      aria-hidden="true"
                    />

                    {group.events.map((event, idx) => {
                      const isMaroon = event.theme === "maroon" || event.featured;
                      const alignRight = idx % 2 === 1;

                      return (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.75,
                            delay: Math.min(idx * 0.06, 0.24),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`relative md:w-[calc(50%-1.5rem)] ${
                            event.featured
                              ? "md:w-full md:max-w-2xl md:mx-auto"
                              : alignRight
                                ? "md:ml-auto"
                                : "md:mr-auto"
                          }`}
                        >
                          {/* Center timeline gold lotus node (hidden for full-width featured) */}
                          {!event.featured && (
                            <span
                              className={`hidden md:block absolute top-8 w-3.5 h-3.5 rounded-full bg-gold-champagne border-2 border-crimson-deep shadow-[0_0_12px_rgba(230,202,133,0.6)] ${
                                alignRight ? "-left-[2rem]" : "-right-[2rem]"
                              }`}
                              aria-hidden="true"
                            />
                          )}

                          {/* Ornate invitation event card */}
                          <article
                            className={`relative rounded-2xl p-6 sm:p-7 overflow-hidden transition-transform duration-500 hover:-translate-y-0.5 ${
                              event.featured
                                ? "bg-gradient-to-br from-[#6D0E21] via-crimson to-[#3E0511] text-cream border-2 border-gold-champagne/80 shadow-[0_20px_56px_rgba(0,0,0,0.45),0_0_30px_rgba(200,155,60,0.2)]"
                                : isMaroon
                                  ? "bg-gradient-to-br from-[#4D0716] to-crimson-deep text-cream border border-gold/55 shadow-[0_14px_34px_rgba(0,0,0,0.3)]"
                                  : "bg-ivory text-espresso border border-gold/70 shadow-[0_14px_34px_rgba(0,0,0,0.28)] paper-grain"
                            }`}
                          >
                            <CornerFlourish
                              position="tl"
                              className="absolute top-1.5 left-1.5 w-8 h-8 opacity-65"
                              color={isMaroon ? "#E6CA85" : "#C89B3C"}
                            />
                            <CornerFlourish
                              position="br"
                              className="absolute bottom-1.5 right-1.5 w-8 h-8 opacity-65"
                              color={isMaroon ? "#E6CA85" : "#C89B3C"}
                            />

                            {event.featured && (
                              <div className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-champagne/15 border border-gold-champagne/60 text-gold-champagne text-[10px] font-sans uppercase tracking-[0.22em] font-semibold">
                                <span>★</span>
                                <span>
                                  {showHi && !showEn
                                    ? "मुख्य विवाह समारोह"
                                    : "Main Wedding Ceremony"}
                                </span>
                              </div>
                            )}

                            <div className="relative z-10 flex items-start gap-4">
                              {/* Cohesive gold line-art ritual icon badge */}
                              <div
                                className={`shrink-0 flex items-center justify-center w-14 h-14 rounded-full border ${
                                  isMaroon
                                    ? "border-gold-champagne/60 bg-crimson-deep/70"
                                    : "border-gold/70 bg-parchment"
                                }`}
                              >
                                <EventRitualIcon
                                  type={event.icon}
                                  className="w-8 h-8"
                                  color={isMaroon ? "#E6CA85" : "#9B1B30"}
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                {showHi && (
                                  <h3
                                    className={`font-hindi-display text-2xl sm:text-[1.7rem] leading-tight ${
                                      isMaroon ? "text-gold-champagne" : "text-crimson"
                                    }`}
                                  >
                                    {event.titleHi}
                                  </h3>
                                )}
                                {showEn && (
                                  <p
                                    className={`font-serif-regal font-semibold tracking-wide ${
                                      showHi ? "text-base sm:text-lg" : "text-2xl"
                                    } ${isMaroon ? "text-cream/95" : "text-espresso"}`}
                                  >
                                    {event.titleEn}
                                  </p>
                                )}

                                {/* Time pill */}
                                <div
                                  className={`mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans ${
                                    isMaroon ? "text-gold-champagne/90" : "text-vermilion"
                                  }`}
                                >
                                  <span className="inline-flex items-center gap-1.5 font-semibold tracking-wide">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>
                                      {showHi && !showEn
                                        ? event.timeHi
                                        : showEn && !showHi
                                          ? event.timeEn
                                          : `${event.timeEn} · ${event.timeHi}`}
                                    </span>
                                  </span>
                                </div>

                                <p
                                  className={`mt-2.5 text-sm leading-relaxed ${
                                    isMaroon ? "text-cream/85" : "text-espresso-muted"
                                  } ${showHi && !showEn ? "font-hindi text-[15px]" : "font-body"}`}
                                >
                                  {showHi && !showEn
                                    ? event.descriptionHi
                                    : event.descriptionEn}
                                </p>

                                {event.noteEn && (
                                  <p
                                    className={`mt-2 text-[11px] italic ${
                                      isMaroon ? "text-gold-champagne/70" : "text-espresso-muted/75"
                                    }`}
                                  >
                                    {showHi && !showEn ? event.noteHi : event.noteEn}
                                  </p>
                                )}
                              </div>
                            </div>
                          </article>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
