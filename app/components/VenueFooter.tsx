"use client";

import React from "react";
import { motion } from "motion/react";
import { ExternalLink, MapPin, Phone } from "./Icons";
import { COUPLE, VENUE, type LangMode } from "../data/weddingData";
import { LotusDivider, MandalaWatermark, SVMonogram } from "./Ornaments";

const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Arihant+Prestige,+Kachigam+Road,+Vapi,+Gujarat&t=&z=16&ie=UTF8&iwloc=&output=embed";

export function VenueFooter({ lang }: { lang: LangMode }) {
  const isHi = lang === "hi";

  return (
    <footer
      id="venue"
      className="relative overflow-hidden bg-gradient-to-b from-crimson to-crimson-deep text-cream pt-20 pb-14 px-4 sm:px-6 border-t border-gold/40"
    >
      {/* Subtle Mandala watermark */}
      <MandalaWatermark
        className="pointer-events-none absolute -bottom-44 left-1/2 -translate-x-1/2 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] opacity-[0.07] animate-spin-slow"
        stroke="#E6CA85"
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p
            className={`text-gold-champagne/80 ${
              isHi
                ? "font-hindi text-sm tracking-wide"
                : "font-sans text-[11px] uppercase tracking-[0.28em]"
            }`}
          >
            {isHi ? "विवाह स्थल एवं संपर्क" : "Venue & Contact"}
          </p>
          {isHi ? (
            <h2 className="mt-2 font-hindi-display text-3xl sm:text-5xl text-gold-foil">
              स्वागत एवं शुभ स्थल
            </h2>
          ) : (
            <h2 className="mt-2 font-display text-2xl sm:text-4xl text-gold-foil font-bold tracking-[0.05em]">
              {VENUE.nameEn}, Vapi
            </h2>
          )}
          <LotusDivider variant="light" className="my-5" />
        </motion.div>

        {/* Venue Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-8 rounded-2xl border border-gold/55 bg-crimson-deep/65 backdrop-blur-xs p-6 sm:p-10 shadow-[0_20px_54px_rgba(0,0,0,0.4)]"
        >
          <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-gold/15 border border-gold/60 text-gold-champagne mb-4">
            <MapPin className="w-5 h-5" />
          </div>

          <p
            className={`leading-relaxed max-w-xl mx-auto ${
              isHi
                ? "font-hindi text-xl sm:text-2xl text-cream"
                : "font-body text-base sm:text-lg text-gold-champagne/95"
            }`}
          >
            {isHi ? VENUE.addressHi : VENUE.addressEn}
          </p>

          {/* Embedded Google Maps iframe for Arihant Prestige */}
          <div className="mt-7 w-full overflow-hidden rounded-xl border border-gold/55 shadow-[0_14px_36px_rgba(0,0,0,0.42)] bg-crimson-deep">
            <iframe
              title={
                isHi
                  ? "अरिहंत प्रेस्टिज, वापी मानचित्र"
                  : "Arihant Prestige, Kachigam Road, Vapi Map"
              }
              src={GOOGLE_MAPS_EMBED_URL}
              className="w-full h-[280px] sm:h-[340px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Open in Google Maps CTA */}
          <div className="mt-6 flex items-center justify-center">
            <a
              href={VENUE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-crimson-deep font-semibold shadow-lg hover:brightness-110 transition-all ${
                isHi
                  ? "font-hindi text-base"
                  : "font-sans text-xs sm:text-sm uppercase tracking-[0.16em]"
              }`}
            >
              <MapPin className="w-4 h-4" />
              <span>{isHi ? "मैप पर देखें" : "Open Google Maps"}</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>

          {/* Quick-tap tel: Call Buttons */}
          <div className="mt-9 pt-7 border-t border-gold/30">
            <p
              className={`text-gold-champagne/80 mb-4 ${
                isHi
                  ? "font-hindi text-sm tracking-wide"
                  : "text-[11px] font-sans uppercase tracking-[0.24em]"
              }`}
            >
              {isHi ? "त्वरित संपर्क सूत्र" : "Quick-Tap RSVP & Family Contacts"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
              {VENUE.contacts.map((contact) => (
                <a
                  key={contact.tel}
                  href={`tel:${contact.tel}`}
                  className="group flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-gold/45 bg-crimson/70 text-cream hover:border-gold-champagne hover:bg-vermilion/80 transition-all duration-300"
                >
                  <Phone className="w-4 h-4 text-gold-champagne group-hover:scale-110 transition-transform" />
                  <span className="font-sans text-base sm:text-lg font-medium tracking-wide tabular-nums">
                    {contact.display}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Closing Royal Monogram & Blessings */}
        <div className="mt-14 flex flex-col items-center">
          <SVMonogram size="sm" variant="outline" />
          <p
            className={`mt-4 text-2xl sm:text-3xl text-gold-champagne ${
              isHi ? "font-hindi-display" : "font-serif-regal font-bold tracking-wide"
            }`}
          >
            || {isHi ? `${COUPLE.eventTitleHi} · 19 जनवरी 2027` : `${COUPLE.eventTitleEn} · 19 January 2027`} ||
          </p>
          <p
            className={`mt-2 text-cream/85 text-lg ${
              isHi ? "font-hindi" : "font-serif-regal italic"
            }`}
          >
            {isHi
              ? "आपकी गरिमामयी उपस्थिति एवं स्नेहाशीर्वाद की प्रतीक्षा में"
              : "We eagerly await your presence & heartfelt blessings"}
          </p>
          <p
            className={`mt-4 text-cream/55 ${
              isHi
                ? "font-hindi text-xs tracking-wide"
                : "font-sans text-[11px] tracking-[0.18em] uppercase"
            }`}
          >
            {isHi
              ? "सिद्धार्थ सिंह एवं वर्तिका सिंह · वापी, गुजरात"
              : "Siddharth Singh & Vartika Singh · Vapi, Gujarat"}
          </p>
        </div>
      </div>
    </footer>
  );
}
