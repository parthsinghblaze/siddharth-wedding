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

  const showHi = lang === "both" || lang === "hi";
  const showEn = lang === "both" || lang === "en";

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(VENUE.addressEn);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleWhatsAppShare = () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = encodeURIComponent(
      `|| श्री गणेशाय नमः ||\nYou are cordially invited to the Shubh Vivah of Chi. Siddharth Singh & Ayu. Vartika Singh on Tuesday, 19 January 2027 at Vapi, Gujarat.\n\nView Royal Invitation: ${url}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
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
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-gold-champagne/80">
            {showHi && !showEn ? "विवाह स्थल एवं संपर्क" : "Venue & Contact"}
          </p>
          {showHi && (
            <h2 className="mt-2 font-hindi-display text-3xl sm:text-5xl text-gold-foil">
              स्वागत एवं शुभ स्थल
            </h2>
          )}
          {showEn && (
            <p className="mt-1 font-display text-lg sm:text-2xl text-gold-champagne tracking-[0.05em]">
              {VENUE.nameEn}, Vapi
            </p>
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

          {showHi && (
            <p className="font-hindi text-lg sm:text-xl text-cream leading-relaxed max-w-xl mx-auto">
              {VENUE.addressHi}
            </p>
          )}
          {showEn && (
            <p className="mt-2 font-body text-sm sm:text-base text-gold-champagne/90 leading-relaxed max-w-xl mx-auto">
              {VENUE.addressEn}
            </p>
          )}

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={VENUE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-crimson-deep font-sans text-xs font-semibold uppercase tracking-[0.16em] shadow-lg hover:brightness-110 transition-all"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{showHi && !showEn ? "मैप पर देखें" : "Open Google Maps"}</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/55 bg-crimson/60 text-gold-champagne font-sans text-xs font-medium uppercase tracking-[0.14em] hover:border-gold-champagne hover:bg-crimson transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{showHi && !showEn ? "पता कॉपी हुआ" : "Address Copied"}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{showHi && !showEn ? "पता कॉपी करें" : "Copy Address"}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={downloadWeddingICS}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/55 bg-crimson/60 text-gold-champagne font-sans text-xs font-medium uppercase tracking-[0.14em] hover:border-gold-champagne hover:bg-crimson transition-all cursor-pointer"
            >
              <CalendarPlus className="w-3.5 h-3.5" />
              <span>{showHi && !showEn ? "कैलेंडर में सेव करें" : "Add to Calendar"}</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsAppShare}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/55 bg-crimson/60 text-gold-champagne font-sans text-xs font-medium uppercase tracking-[0.14em] hover:border-gold-champagne hover:bg-crimson transition-all cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{showHi && !showEn ? "व्हाट्सएप पर शेयर करें" : "Share Invite"}</span>
            </button>
          </div>

          {/* Quick-tap tel: Call Buttons */}
          <div className="mt-9 pt-7 border-t border-gold/30">
            <p className="text-[11px] font-sans uppercase tracking-[0.24em] text-gold-champagne/80 mb-4">
              {showHi && !showEn ? "त्वरित संपर्क सूत्र (कॉल करें)" : "Quick-Tap RSVP & Family Contacts"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
              {VENUE.contacts.map((contact) => (
                <a
                  key={contact.tel}
                  href={`tel:${contact.tel}`}
                  className="group flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border border-gold/45 bg-crimson/70 text-cream hover:border-gold-champagne hover:bg-vermilion/80 transition-all duration-300"
                >
                  <Phone className="w-4 h-4 text-gold-champagne group-hover:scale-110 transition-transform" />
                  <span className="font-sans text-sm font-medium tracking-wide tabular-nums">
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
          <p className="mt-4 font-hindi-display text-2xl text-gold-champagne">
            || {showHi ? COUPLE.eventTitleHi : COUPLE.eventTitleEn} · {showHi && !showEn ? "19 जनवरी 2027" : "19 January 2027"} ||
          </p>
          <p className="mt-1 font-serif-regal italic text-cream/80 text-base">
            {showHi && !showEn
              ? "आपकी गरिमामयी उपस्थिति एवं स्नेहाशीर्वाद की प्रतीक्षा में"
              : "We eagerly await your presence & heartfelt blessings"}
          </p>
          <p className="mt-4 font-sans text-[11px] tracking-[0.18em] uppercase text-cream/50">
            Siddharth Singh &amp; Vartika Singh · Vapi, Gujarat
          </p>
        </div>
      </div>
    </footer>
  );
}
