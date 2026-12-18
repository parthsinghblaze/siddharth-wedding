"use client";

import React from "react";
import type { EventIconType } from "../data/weddingData";

/** Crisp antique-gold Lord Ganesha line-art & foil emblem */
export function GaneshaIcon({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lord Ganesha Emblem"
    >
      <defs>
        <linearGradient id="ganeshaGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5E2AA" />
          <stop offset="45%" stopColor="#C89B3C" />
          <stop offset="100%" stopColor="#9A6F1E" />
        </linearGradient>
      </defs>
      {/* Subtle aura halo */}
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke="url(#ganeshaGold)"
        strokeWidth="0.9"
        strokeDasharray="2.5 3.5"
        opacity="0.7"
      />
      {/* Crown (Mukut) */}
      <path
        d="M60 15L66 28H54L60 15Z"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.8"
        strokeLinejoin="round"
        fill="url(#ganeshaGold)"
        fillOpacity="0.18"
      />
      <path
        d="M46 33C46 29 52 27 60 27C68 27 74 29 74 33"
        stroke="url(#ganeshaGold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Tilak */}
      <path
        d="M55 39C57.5 41 62.5 41 65 39M60 35V42"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Left & Right Ears */}
      <path
        d="M43 42C30 37 22 44 25 56C27 65 34 69 42 64"
        stroke="url(#ganeshaGold)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M77 42C90 37 98 44 95 56C93 65 86 69 78 64"
        stroke="url(#ganeshaGold)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner ear curves */}
      <path
        d="M40 48C33 46 30 51 32 56C33.5 60 37 61 40 59"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M80 48C87 46 90 51 88 56C86.5 60 83 61 80 59"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Head & Trunk sweeping gracefully left */}
      <path
        d="M45 36C41 44 43 56 50 61C54 64 58 66 58 75C58 84 52 91 44 90C38 89 35 84 37 79C39 75 44 75 45 79"
        stroke="url(#ganeshaGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M75 36C79 44 77 56 69 62C65 65 64 70 64 77C64 89 56 96 46 96"
        stroke="url(#ganeshaGold)"
        strokeWidth="2.3"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Gentle Eyes */}
      <path
        d="M49 49C51 47.5 54 47.5 55.5 49"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M64.5 49C66 47.5 69 47.5 71 49"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Lotus base */}
      <path
        d="M36 99C45 104 75 104 84 99"
        stroke="url(#ganeshaGold)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="60" cy="105" r="2.2" fill="url(#ganeshaGold)" />
    </svg>
  );
}

/** Ornate royal wax-seal & filigree monogram badge: SV */
export function SVMonogram({
  size = "md",
  variant = "seal",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  variant?: "seal" | "outline";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "w-14 h-14 text-lg"
      : size === "lg"
        ? "w-32 h-32 sm:w-36 sm:h-36 text-4xl sm:text-5xl"
        : "w-20 h-20 sm:w-24 sm:h-24 text-2xl sm:text-3xl";

  return (
    <div
      className={`relative flex items-center justify-center rounded-full select-none ${dims} ${className}`}
    >
      {/* Outer decorative scallop SVG ring */}
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="svRingGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E6B8" />
            <stop offset="50%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#8B631B" />
          </linearGradient>
          <radialGradient id="svSealBg" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F3DC96" />
            <stop offset="55%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#8E6418" />
          </radialGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="56"
          fill={variant === "seal" ? "url(#svSealBg)" : "rgba(92,10,27,0.75)"}
          stroke="url(#svRingGold)"
          strokeWidth={variant === "seal" ? "2" : "1.6"}
        />
        <circle
          cx="60"
          cy="60"
          r="48"
          fill={variant === "seal" ? "#5C0A1B" : "transparent"}
          stroke="url(#svRingGold)"
          strokeWidth="1.2"
          strokeDasharray="3 2.5"
        />
        <circle
          cx="60"
          cy="60"
          r="43"
          fill="none"
          stroke="url(#svRingGold)"
          strokeWidth="0.9"
          opacity="0.85"
        />
        {/* Cardinal diamond dots */}
        {[0, 90, 180, 270].map((deg) => (
          <circle
            key={deg}
            cx="60"
            cy="7.5"
            r="2.4"
            fill="#F5E6B8"
            transform={`rotate(${deg} 60 60)`}
          />
        ))}
      </svg>
      <span
        className="relative z-10 font-display font-bold tracking-[0.12em] text-gold-foil drop-shadow-sm pl-[0.12em]"
        aria-label="SV Monogram"
      >
        SV
      </span>
    </div>
  );
}

/** Faint rotating royal mandala watermark */
export function MandalaWatermark({
  className = "",
  stroke = "#C89B3C",
}: {
  className?: string;
  stroke?: string;
}) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="200" cy="200" r="190" stroke={stroke} strokeWidth="0.8" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="172" stroke={stroke} strokeWidth="1" />
      <circle cx="200" cy="200" r="132" stroke={stroke} strokeWidth="0.9" />
      <circle cx="200" cy="200" r="90" stroke={stroke} strokeWidth="1" />
      <circle cx="200" cy="200" r="46" stroke={stroke} strokeWidth="1.2" />
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 28C214 54 214 82 200 108C186 82 186 54 200 28Z"
            stroke={stroke}
            strokeWidth="0.9"
          />
          <path
            d="M200 68C209 86 209 102 200 116C191 102 191 86 200 68Z"
            stroke={stroke}
            strokeWidth="0.7"
            opacity="0.8"
          />
          <path
            d="M200 118C206 134 206 146 200 154C194 146 194 134 200 118Z"
            stroke={stroke}
            strokeWidth="0.8"
          />
          <circle cx="200" cy="18" r="3" fill={stroke} opacity="0.65" />
        </g>
      ))}
    </svg>
  );
}

/** Traditional floral gold corner flourish */
export function CornerFlourish({
  position = "tl",
  className = "w-14 h-14",
  color = "#C89B3C",
}: {
  position?: "tl" | "tr" | "bl" | "br";
  className?: string;
  color?: string;
}) {
  const rotate =
    position === "tr"
      ? "scale-x-[-1]"
      : position === "bl"
        ? "scale-y-[-1]"
        : position === "br"
          ? "scale-[-1]"
          : "";

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${rotate} ${className}`}
      aria-hidden="true"
    >
      <path d="M4 76V18C4 10.268 10.268 4 18 4H76" stroke={color} strokeWidth="1.5" />
      <path d="M10 64V22C10 15.373 15.373 10 22 10H64" stroke={color} strokeWidth="0.9" opacity="0.75" />
      <path
        d="M12 12C22 12 28 18 28 28C18 28 12 22 12 12Z"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.16"
      />
      <circle cx="18" cy="18" r="2.2" fill={color} />
      <path d="M32 10C38 14 44 10 50 10" stroke={color} strokeWidth="1" strokeLinecap="round" />
      <path d="M10 32C14 38 10 44 10 50" stroke={color} strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/** Horizontal lotus & kalash line divider */
export function LotusDivider({
  variant = "gold",
  className = "",
}: {
  variant?: "gold" | "light";
  className?: string;
}) {
  const stroke = variant === "light" ? "#E6CA85" : "#C89B3C";
  const accent = variant === "light" ? "#F5E6C8" : "#9B1B30";

  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${stroke} 100%)`,
        }}
      />
      <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" fill="none">
        {/* Side buds */}
        <path
          d="M14 14C19 10 25 10 29 14C25 18 19 18 14 14Z"
          stroke={stroke}
          strokeWidth="1.1"
          fill={stroke}
          fillOpacity="0.14"
        />
        <path
          d="M74 14C69 10 63 10 59 14C63 18 69 18 74 14Z"
          stroke={stroke}
          strokeWidth="1.1"
          fill={stroke}
          fillOpacity="0.14"
        />
        {/* Center lotus petals */}
        <path
          d="M44 3C49 9 49 17 44 23C39 17 39 9 44 3Z"
          stroke={stroke}
          strokeWidth="1.3"
          fill={accent}
          fillOpacity="0.25"
        />
        <path
          d="M44 21C38 19 33 14 31 9C36 10 41 14 44 21Z"
          stroke={stroke}
          strokeWidth="1.1"
          fill={stroke}
          fillOpacity="0.18"
        />
        <path
          d="M44 21C50 19 55 14 57 9C52 10 47 14 44 21Z"
          stroke={stroke}
          strokeWidth="1.1"
          fill={stroke}
          fillOpacity="0.18"
        />
        <circle cx="44" cy="24" r="1.6" fill={stroke} />
        <circle cx="6" cy="14" r="1.5" fill={stroke} />
        <circle cx="82" cy="14" r="1.5" fill={stroke} />
      </svg>
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(270deg, transparent 0%, ${stroke} 100%)`,
        }}
      />
    </div>
  );
}

/** Minimalist cohesive gold-foil SVG line-art icons for all 10 Mangalik Karyakram rituals */
export function EventRitualIcon({
  type,
  className = "w-7 h-7",
  color = "#C89B3C",
}: {
  type: EventIconType;
  className?: string;
  color?: string;
}) {
  switch (type) {
    case "urdi":
      // Sacred diya flame & offering leaf
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 8C28 14 29 19 24 23C19 19 20 14 24 8Z" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.2" />
          <path d="M9 28C11 35 17 39 24 39C31 39 37 35 39 28H9Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 42H34" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "mehendi":
      // Ornate paisley / henna palm motif
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 41C16 41 11 35 11 27C11 19 19 14 24 7C29 14 37 19 37 27C37 35 32 41 24 41Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M24 34C20 34 18 31 18 27C18 23 22 20 24 16C26 20 30 23 30 27C30 31 28 34 24 34Z"
            stroke={color}
            strokeWidth="1.4"
            fill={color}
            fillOpacity="0.16"
          />
          <circle cx="24" cy="27" r="2.2" fill={color} />
        </svg>
      );
    case "mandap":
      // Decorated wedding mandap canopy
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M8 20L24 9L40 20" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 20C14 24 19 24 24 20C29 24 34 24 38 20" stroke={color} strokeWidth="1.6" />
          <path d="M13 21V39M35 21V39" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M8 39H40" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="9" r="2" fill={color} />
          <path d="M24 29C27 32 27 35 24 37C21 35 21 32 24 29Z" stroke={color} strokeWidth="1.4" fill={color} fillOpacity="0.2" />
        </svg>
      );
    case "matmangra":
      // Sacred earthen pot with mango leaves
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 16C18 11 16 8 18 7C21 7 24 11 24 16Z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.18" />
          <path d="M24 16C30 11 32 8 30 7C27 7 24 11 24 16Z" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.18" />
          <path d="M18 17H30" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M19 17C14 21 12 27 14 33C16 37 20 39 24 39C28 39 32 37 34 33C36 27 34 21 29 17" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M15 29H33" stroke={color} strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
      );
    case "satyanarayan":
      // Kalash with coconut & swastik/lotus dot
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse cx="24" cy="13" rx="6" ry="7" stroke={color} strokeWidth="1.9" fill={color} fillOpacity="0.15" />
          <path d="M16 17L12 12M32 17L36 12" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M17 20H31" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M18 20C13 24 12 31 15 36C17 39 20 40 24 40C28 40 31 39 33 36C36 31 35 24 30 20" stroke={color} strokeWidth="2" />
          <circle cx="24" cy="30" r="2.2" fill={color} />
        </svg>
      );
    case "haldi":
      // Marigold/turmeric brass bowl & blossoms
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M10 26C10 34 16 39 24 39C32 39 38 34 38 26H10Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill={color} fillOpacity="0.14" />
          <circle cx="19" cy="21" r="4" stroke={color} strokeWidth="1.6" />
          <circle cx="29" cy="21" r="4" stroke={color} strokeWidth="1.6" />
          <circle cx="24" cy="14" r="4.5" stroke={color} strokeWidth="1.6" />
          <circle cx="24" cy="14" r="1.4" fill={color} />
        </svg>
      );
    case "sangeet":
      // Dholak & musical rhythm spark
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M11 22C16 17 32 17 37 22C39 24 39 28 37 30C32 35 16 35 11 30C9 28 9 24 11 22Z" stroke={color} strokeWidth="2" />
          <ellipse cx="11" cy="26" rx="2.5" ry="5" stroke={color} strokeWidth="1.6" />
          <ellipse cx="37" cy="26" rx="2.5" ry="5" stroke={color} strokeWidth="1.6" />
          <path d="M18 19L22 33M24 19L28 33M30 19L26 33" stroke={color} strokeWidth="1.2" opacity="0.85" />
          <path d="M24 9V14M20 11L24 9L28 11" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "pritibhoj":
      // Royal feast thali / cloche with lotus garnish
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="26" r="14" stroke={color} strokeWidth="2" />
          <circle cx="24" cy="26" r="9.5" stroke={color} strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="24" cy="26" r="3.5" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.22" />
          <path d="M24 7C26 9.5 26 11.5 24 13C22 11.5 22 9.5 24 7Z" fill={color} />
        </svg>
      );
    case "vivah":
      // Varmala garlands / sacred union rings & Agni flame
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="18" cy="27" r="9" stroke={color} strokeWidth="2.1" />
          <circle cx="30" cy="27" r="9" stroke={color} strokeWidth="2.1" />
          <path
            d="M24 8C27 12.5 28 16 24 19C20 16 21 12.5 24 8Z"
            stroke={color}
            strokeWidth="1.8"
            fill={color}
            fillOpacity="0.28"
          />
          <circle cx="24" cy="27" r="2" fill={color} />
        </svg>
      );
    case "vidai":
      // Graceful ceremonial doli / rising lotus departure
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 11C28 17 28 24 24 30C20 24 20 17 24 11Z" stroke={color} strokeWidth="1.9" fill={color} fillOpacity="0.18" />
          <path d="M24 29C17 27 12 22 10 16C16 17 21 22 24 29Z" stroke={color} strokeWidth="1.6" />
          <path d="M24 29C31 27 36 22 38 16C32 17 27 22 24 29Z" stroke={color} strokeWidth="1.6" />
          <path d="M12 36C18 33 30 33 36 36" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
}
