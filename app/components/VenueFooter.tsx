"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  CalendarPlus,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Share2,
} from "./Icons";
import { COUPLE, VENUE, type LangMode } from "../data/weddingData";
import { LotusDivider, MandalaWatermark, SVMonogram } from "./Ornaments";
import { downloadWeddingICS } from "../utils/calendar";

export function VenueFooter({ lang }: { lang: LangMode }) {
  const [copied, setCopied] = useState(false);

  const isHi = lang === "hi";

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(isHi ? VENUE.addressHi : VENUE.addressEn);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleWhatsAppShare = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const message = isHi
      ? `|| श्री गणेशाय नमः ||\nआपको चि. सिद्धार्थ सिंह एवं आयु. वर्तिका सिंह के शुभ विवाह (मंगलवार, 19 जनवरी 2027, वापी, गुजरात) में सादर आमंत्रित किया जाता है।\n\nनिमंत्रण पत्रिका देखें: ${url}`
      : `|| Shri Ganeshaya Namah ||\nYou are cordially invited to the Shubh Vivah of Chi. Siddharth Singh & Ayu. Vartika Singh on Tuesday, 19 January 2027 at Vapi, Gujarat.\n\nView Invitation: ${url}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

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

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={VENUE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-crimson-deep font-semibold shadow-lg hover:brightness-110 transition-all ${
                isHi
                  ? "font-hindi text-sm"
                  : "font-sans text-xs uppercase tracking-[0.16em]"
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{isHi ? "मैप पर देखें" : "Open Google Maps"}</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/55 bg-crimson/60 text-gold-champagne font-medium hover:border-gold-champagne hover:bg-crimson transition-all cursor-pointer ${
                isHi
                  ? "font-hindi text-sm"
                  : "font-sans text-xs uppercase tracking-[0.14em]"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{isHi ? "पता कॉपी हुआ" : "Address Copied"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isHi ? "पता कॉपी करें" : "Copy Address"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={downloadWeddingICS}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/55 bg-crimson/60 text-gold-champagne font-medium hover:border-gold-champagne hover:bg-crimson transition-all cursor-pointer ${
                isHi
                  ? "font-hindi text-sm"
                  : "font-sans text-xs uppercase tracking-[0.14em]"
              }`}
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              <span>{isHi ? "कैलेंडर में सेव करें" : "Add to Calendar"}</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/55 bg-crimson/60 text-gold-champagne font-medium hover:border-gold-champagne hover:bg-crimson transition-all cursor-pointer ${
                isHi
                  ? "font-hindi text-sm"
                  : "font-sans text-xs uppercase tracking-[0.14em]"
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{isHi ? "व्हाट्सएप पर शेयर करें" : "Share Invite"}</span>
            </button>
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
