import React from "react";

/**
 * Heirloom layered royal SVG + gradient artworks for Sangeet Sandhya & Kanya Vidai
 * (crafted to harmonize seamlessly with the Nano Banana watercolor event cards).
 */
export function SangeetBackdrop() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 18%, #2E1A52 0%, #171238 48%, #0B0920 100%)",
      }}
      aria-hidden="true"
    >
      {/* Twinkling stars & golden fairy-light bokeh */}
      <svg viewBox="0 0 400 720" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE8A3" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#E6A942" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E6A942" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5E2AA" />
            <stop offset="50%" stopColor="#C89B3C" />
            <stop offset="100%" stopColor="#8F671B" />
          </linearGradient>
        </defs>

        {/* Stars */}
        {[
          [42, 68, 1.5], [96, 44, 1.2], [160, 78, 1.8], [248, 52, 1.4], [312, 86, 1.6],
          [358, 48, 1.1], [74, 134, 1.1], [336, 146, 1.5], [204, 118, 1.2], [128, 162, 1.0],
          [282, 130, 1.3], [58, 210, 1.2], [350, 224, 1.2], [190, 62, 1.0],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="#F5E6B8" opacity={0.45 + (i % 3) * 0.2} />
        ))}

        {/* Crescent Moon */}
        <path
          d="M200 58A28 28 0 1 0 228 96A22 22 0 1 1 200 58Z"
          fill="#F6DF9C"
          opacity="0.82"
        />

        {/* Scalloped Palace Jali Arch Top */}
        <path
          d="M0 0H400V128C372 128 360 158 336 158C316 158 308 128 284 128C252 128 232 90 200 72C168 90 148 128 116 128C92 128 84 158 64 158C40 158 28 128 0 128Z"
          fill="#09071A"
          opacity="0.52"
          stroke="url(#goldTrim)"
          strokeWidth="1.5"
        />

        {/* Fairy light swag arcs */}
        <path d="M0 32Q100 112 200 66Q300 112 400 32" fill="none" stroke="#E6CA85" strokeWidth="0.9" opacity="0.55" />
        <path d="M0 56Q100 146 200 94Q300 146 400 56" fill="none" stroke="#E6CA85" strokeWidth="0.8" opacity="0.4" />
        {[
          [38, 62], [78, 82], [120, 86], [160, 80], [240, 80], [280, 86], [322, 82], [362, 62],
          [56, 98], [104, 118], [152, 112], [248, 112], [296, 118], [344, 98],
        ].map(([cx, cy], i) => (
          <g key={`bulb-${i}`}>
            <circle cx={cx} cy={cy} r="9" fill="url(#lanternGlow)" opacity="0.6" />
            <circle cx={cx} cy={cy} r="2.2" fill="#FFF3C8" />
          </g>
        ))}

        {/* Hanging ornate brass lanterns */}
        {[
          { x: 64, y: 120, h: 86 },
          { x: 336, y: 120, h: 98 },
        ].map(({ x, y, h }, i) => (
          <g key={`l-${i}`}>
            <line x1={x} y1={0} x2={x} y2={y + h - 38} stroke="url(#goldTrim)" strokeWidth="1.3" />
            <circle cx={x} cy={y + h} r="44" fill="url(#lanternGlow)" opacity="0.65" />
            <path
              d={`M${x} ${y + h - 38}L${x + 14} ${y + h - 18}L${x + 12} ${y + h + 16}L${x} ${y + h + 28}L${x - 12} ${y + h + 16}L${x - 14} ${y + h - 18}Z`}
              fill="#1E143B"
              stroke="url(#goldTrim)"
              strokeWidth="1.6"
            />
            <ellipse cx={x} cy={y + h - 2} rx="6" ry="11" fill="#FFE6A3" opacity="0.88" />
          </g>
        ))}

        {/* Bottom velvet terrace + Dholak & Shehnai silhouette */}
        <path d="M0 618H400V720H0Z" fill="#0B071E" opacity="0.92" />
        <line x1="0" y1="618" x2="400" y2="618" stroke="url(#goldTrim)" strokeWidth="1.2" opacity="0.55" />

        {/* Ornate Dholak */}
        <g transform="translate(115, 596)">
          <path
            d="M0 24C22 0 112 0 134 24C144 35 144 57 134 68C112 92 22 92 0 68C-10 57 -10 35 0 24Z"
            fill="#2B143D"
            stroke="url(#goldTrim)"
            strokeWidth="2.2"
          />
          <ellipse cx="4" cy="46" rx="10" ry="22" fill="#3B1E4E" stroke="url(#goldTrim)" strokeWidth="1.8" />
          <ellipse cx="130" cy="46" rx="10" ry="22" fill="#3B1E4E" stroke="url(#goldTrim)" strokeWidth="1.8" />
          <path d="M22 14L40 78M48 8L68 84M76 8L96 84M104 14L86 78M68 10L48 82M96 14L114 74" stroke="#E6CA85" strokeWidth="1.3" opacity="0.85" />
        </g>

        {/* Crossed Shehnai */}
        <g transform="translate(262, 622) rotate(-24)">
          <path d="M0 0L68 -4L78 -14L84 14L72 6L0 5Z" fill="#381A45" stroke="url(#goldTrim)" strokeWidth="1.8" />
          <circle cx="24" cy="2.5" r="1.4" fill="#F5E2AA" />
          <circle cx="38" cy="2.5" r="1.4" fill="#F5E2AA" />
          <circle cx="52" cy="2.5" r="1.4" fill="#F5E2AA" />
        </g>

        {/* Bottom glowing tealights */}
        {[46, 86, 316, 356].map((x) => (
          <g key={`d-${x}`}>
            <circle cx={x} cy={612} r="18" fill="url(#lanternGlow)" opacity="0.65" />
            <path d={`M${x - 8} 618C${x - 5} 624 ${x + 5} 624 ${x + 8} 618Z`} fill="#C89B3C" />
            <path d={`M${x} 602C${x + 3} 608 ${x + 3} 613 ${x} 616C${x - 3} 613 ${x - 3} 608 ${x} 602Z`} fill="#FFE8A3" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function VidaiBackdrop() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #4B2231 0%, #6D3443 32%, #4A1E2E 68%, #280F19 100%)",
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 720" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="dawnGlow" cx="50%" cy="28%" r="48%">
            <stop offset="0%" stopColor="#F5C9B6" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#C97F78" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#3B1624" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="roseGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8DCCD" />
            <stop offset="50%" stopColor="#DDA692" />
            <stop offset="100%" stopColor="#9E6254" />
          </linearGradient>
        </defs>

        {/* Soft dawn aura */}
        <rect width="400" height="720" fill="url(#dawnGlow)" />

        {/* Quiet palace archway top */}
        <path
          d="M0 0H400V180H352V144C344 108 310 88 268 88C242 88 218 70 200 46C182 70 158 88 132 88C90 88 56 108 48 144V180H0Z"
          fill="#260D17"
          opacity="0.58"
          stroke="url(#roseGold)"
          strokeWidth="1.4"
        />

        {/* Subtle falling rose petals */}
        {[
          [68, 180, -25], [116, 240, 35], [298, 210, -40], [342, 290, 20],
          [56, 390, 48], [336, 420, -32], [142, 480, 15], [262, 510, -20],
          [94, 540, 30], [310, 560, -45],
        ].map(([x, y, rot], i) => (
          <ellipse
            key={`p-${i}`}
            cx={x}
            cy={y}
            rx={6}
            ry={3.2}
            fill={i % 2 === 0 ? "#F2B5AA" : "#E89CA0"}
            opacity={0.48}
            transform={`rotate(${rot} ${x} ${y})`}
          />
        ))}

        {/* Stone palace pathway */}
        <path d="M0 608H400V720H0Z" fill="#210B14" opacity="0.92" />
        <line x1="0" y1="608" x2="400" y2="608" stroke="url(#roseGold)" strokeWidth="1.2" opacity="0.55" />

        {/* Graceful royal bridal Doli (palanquin) silhouette */}
        <g transform="translate(88, 520)">
          {/* Carrying pole */}
          <line x1="-22" y1="42" x2="246" y2="42" stroke="url(#roseGold)" strokeWidth="4.2" strokeLinecap="round" />
          {/* Ornate curved doli roof */}
          <path
            d="M36 42C44 6 88 -12 112 -18C136 -12 180 6 188 42Z"
            fill="#3B1523"
            stroke="url(#roseGold)"
            strokeWidth="2"
          />
          <circle cx="112" cy="-24" r="5" fill="#F4C7B5" />
          {/* Hanging floral garland scallops */}
          <path
            d="M44 42Q66 56 88 42Q112 58 136 42Q158 56 180 42"
            fill="none"
            stroke="#F4C7B5"
            strokeWidth="2"
            opacity="0.85"
          />
          {/* Body with draped curtains */}
          <rect x="46" y="42" width="132" height="58" rx="6" fill="#2D0F1B" stroke="url(#roseGold)" strokeWidth="1.8" />
          <path d="M46 42Q74 72 64 100M178 42Q150 72 160 100" fill="none" stroke="url(#roseGold)" strokeWidth="1.6" opacity="0.8" />
          {/* Glowing warm diya inside doli curtain */}
          <ellipse cx="112" cy="74" rx="18" ry="14" fill="#F8C8AA" opacity="0.22" />
        </g>

        {/* Pathway fading brass lamps */}
        {[40, 360].map((x) => (
          <g key={`dl-${x}`}>
            <ellipse cx={x} cy={600} rx="22" ry="16" fill="#F8C8AA" opacity="0.25" />
            <path d={`M${x - 9} 608C${x - 5} 616 ${x + 5} 616 ${x + 9} 608Z`} fill="#DDA692" />
            <path d={`M${x} 592C${x + 3} 598 ${x + 3} 603 ${x} 606C${x - 3} 603 ${x - 3} 598 ${x} 592Z`} fill="#FFE4CE" />
          </g>
        ))}
      </svg>
    </div>
  );
}
