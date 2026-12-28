import React, { useId } from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type Showroom25DMood =
  | "daylight"
  | "tension"
  | "spotlight"
  | "emeraldGold"
  | "sunburst";

type Showroom25DBackdropProps = {
  panX?: number;
  mood?: Showroom25DMood;
  spotlightX?: number;
};

/**
 * Rich, Warm Full-Bleed Indian Electronics & Mobile Showroom Backdrop
 * - Acoustic wood slats (#5C3A21 / #8B5A2B)
 * - Deep teal/slate architectural panels (#1E3A4C / #0F4C5C)
 * - Soft cream-beige upper fascia (#E6D5C3 — zero stark white)
 * - Warm golden recessed ceiling spotlights (#FDE68A) + subtle ambient edge vignette
 */
export const Showroom25DBackdrop: React.FC<Showroom25DBackdropProps> = ({
  panX = 0,
  mood = "daylight",
  spotlightX = 560,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/:/g, "");

  const farX = panX * 0.45;
  const midX = panX * 0.85;

  const glareX = interpolate((frame % 110) / 110, [0, 1], [-180, 1280]);
  const spotShimmer = 0.28 + Math.sin(frame * 0.08) * 0.04;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#1E3A4C",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* ─── FAR LAYER: Deep Teal Walls, Warm Wood Slats & Storefront Glass ─── */}
      <svg
        width="1260"
        height="1920"
        viewBox="0 0 1260 1920"
        style={{
          position: "absolute",
          left: -90 + farX,
          top: 0,
        }}
      >
        <defs>
          <linearGradient id={`${uid}-tealWall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="55%" stopColor="#0F4C5C" />
            <stop offset="100%" stopColor="#162A38" />
          </linearGradient>
          <linearGradient id={`${uid}-warmBeigeDoor`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#E6D5C3" />
            <stop offset="45%" stopColor="#C8B6A2" />
            <stop offset="100%" stopColor="#8E7F70" />
          </linearGradient>
          <linearGradient id={`${uid}-woodSlatGrad`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5C3A21" />
            <stop offset="50%" stopColor="#8B5A2B" />
            <stop offset="100%" stopColor="#4A2E1A" />
          </linearGradient>
          <linearGradient id={`${uid}-ceilingGrad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>

        {/* Rich Deep Teal Showroom Wall */}
        <rect x="0" y="0" width="1260" height="1560" fill={`url(#${uid}-tealWall)`} />

        {/* Architectural Ceiling Fascia + Warm Cream-Beige Soffit */}
        <rect x="0" y="0" width="1260" height="145" fill={`url(#${uid}-ceilingGrad)`} />
        <rect x="0" y="145" width="1260" height="44" fill="#E6D5C3" opacity="0.22" />
        <rect x="0" y="144" width="1260" height="7" fill="#FDE68A" opacity="0.75" />

        {/* Left Bronze-Framed Glass Storefront Entrance (Warm Sunset Street Tone) */}
        <g transform="translate(50 220)">
          <rect
            x="0"
            y="0"
            width="360"
            height="1280"
            rx="10"
            fill={`url(#${uid}-warmBeigeDoor)`}
            stroke="#3B2414"
            strokeWidth="10"
          />
          <circle cx="110" cy="480" r="85" fill="#FDE68A" opacity="0.38" />
          <circle cx="255" cy="610" r="110" fill="#F59E0B" opacity="0.22" />
          <ellipse cx="180" cy="960" rx="160" ry="120" fill="#5C3A21" opacity="0.22" />
          <line x1="180" y1="0" x2="180" y2="1280" stroke="#3B2414" strokeWidth="7" />
          <rect x="150" y="760" width="10" height="180" rx="5" fill="#D97706" />
          <rect x="200" y="760" width="10" height="180" rx="5" fill="#D97706" />
          <polygon points="20,0 130,0 40,1280 -20,1280" fill="#FDE68A" opacity="0.18" />
        </g>

        {/* Warm Acoustic Wood Slat Feature Wall */}
        <rect x="450" y="190" width="750" height="1320" rx="14" fill="#2A180D" />
        {Array.from({ length: 24 }).map((_, i) => (
          <rect
            key={i}
            x={466 + i * 30}
            y="204"
            width="18"
            height="1290"
            rx="3"
            fill={`url(#${uid}-woodSlatGrad)`}
          />
        ))}
      </svg>

      {/* ─── MID LAYER: Smart TVs, Amber LED Smartphone Shelves & Spotlights ─── */}
      <svg
        width="1260"
        height="1920"
        viewBox="0 0 1260 1920"
        style={{
          position: "absolute",
          left: -90 + midX,
          top: 0,
        }}
      >
        <defs>
          <linearGradient id={`${uid}-tvScreenGrad`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="50%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </linearGradient>
          <linearGradient id={`${uid}-shelfGlowGrad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-spotConeWarm`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Illuminated Smart TV Wall Mount Display */}
        <g transform="translate(505 300)">
          <rect x="-12" y="-12" width="624" height="334" rx="20" fill="#0F172A" opacity="0.5" />
          <rect x="0" y="0" width="600" height="310" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="5" />
          <rect x="14" y="14" width="572" height="282" rx="8" fill={`url(#${uid}-tvScreenGrad)`} />
          <path
            d="M14 210 Q180 120 340 195 T586 150 L586 296 L14 296 Z"
            fill="#38BDF8"
            opacity="0.28"
          />
          <text
            x="300"
            y="165"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="44"
            fontWeight="900"
            letterSpacing="6"
            fontFamily="sans-serif"
            opacity="0.92"
          >
            4K QLED PRO
          </text>
        </g>

        {/* Illuminated Warm Oak Smartphone & Box Display Shelves */}
        {[695, 920].map((sy, idx) => (
          <g key={idx}>
            <rect x="495" y={sy - 6} width="630" height="58" fill={`url(#${uid}-shelfGlowGrad)`} />
            <rect x="495" y={sy - 6} width="630" height="5" rx="2" fill="#FDE68A" />
            <rect
              x="485"
              y={sy + 128}
              width="650"
              height="20"
              rx="6"
              fill="#C8BEB2"
              stroke="#1E293B"
              strokeWidth="3.5"
            />
          </g>
        ))}

        <g transform="translate(520 715)">
          {[0, 1, 2, 3].map((p) => (
            <g key={p} transform={`translate(${p * 142} 0)`}>
              <rect x="0" y="14" width="56" height="94" rx="10" fill="#0F172A" stroke="#1E293B" strokeWidth="3" />
              <rect x="5" y="20" width="46" height="82" rx="6" fill={p % 2 === 0 ? "#38BDF8" : "#F59E0B"} />
              <rect x="68" y="34" width="48" height="74" rx="6" fill="#E6D5C3" stroke="#1E293B" strokeWidth="3" />
              <rect x="76" y="46" width="32" height="14" rx="3" fill={p % 2 === 0 ? "#2563EB" : "#16A34A"} />
            </g>
          ))}
        </g>

        <g transform="translate(525 942)">
          {[0, 1, 2].map((b) => (
            <g key={b} transform={`translate(${b * 190} 0)`}>
              <rect x="0" y="20" width="136" height="86" rx="10" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
              <rect x="14" y="34" width="108" height="22" rx="4" fill="#FBBF24" />
              <rect x="14" y="66" width="70" height="10" rx="3" fill="#94A3B8" />
            </g>
          ))}
        </g>

        {/* Soft Glass Glare Sweep */}
        <polygon
          points={`${glareX},150 ${glareX + 110},150 ${glareX - 240},1520 ${glareX - 350},1520`}
          fill="#FDE68A"
          opacity="0.1"
        />

        {/* Warm Recessed Ceiling Spotlights */}
        {[280, 630, 960].map((lx, i) => (
          <g key={i}>
            <rect x={lx - 24} y="148" width="48" height="26" rx="8" fill="#0F172A" />
            <ellipse cx={lx} cy="174" rx="16" ry="5" fill="#FDE68A" />
            <polygon
              points={`${lx - 18},174 ${lx + 18},174 ${lx + 240},1520 ${lx - 240},1520`}
              fill={`url(#${uid}-spotConeWarm)`}
              opacity={spotShimmer}
            />
          </g>
        ))}
      </svg>

      {/* Subtle Ambient Edge Vignette (Always Active for Depth Without Glare) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, transparent 45%, rgba(15, 23, 42, 0.42) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Scene Mood Overlays Applied Strictly to Background Layer Only */}
      {mood === "tension" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 48%, rgba(220, 38, 38, 0.12) 25%, rgba(15, 23, 42, 0.55) 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {mood === "spotlight" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at ${spotlightX}px 960px, rgba(253, 230, 138, 0.18) 0%, rgba(15, 23, 42, 0.72) 36%, rgba(9, 13, 22, 0.88) 100%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {mood === "emeraldGold" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 55% 46%, rgba(16, 185, 129, 0.2) 0%, rgba(251, 191, 36, 0.14) 55%, transparent 100%)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

/**
 * Rich Polished Warm Marble & Dark Granite Foreground Counter (Bottom 22% = 422px)
 * Top lip: Warm Stone Marble (#C8BEB2) | Front panel: Dark Polished Granite (#334155 -> #1E293B)
 */
export const ForegroundMarbleCounter: React.FC<{ panX?: number }> = ({
  panX = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const foreX = panX * 1.15;

  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: -60 + foreX,
        right: -60 - foreX,
        height: 422,
        zIndex: 18,
        pointerEvents: "none",
      }}
    >
      <svg
        width="1200"
        height="422"
        viewBox="0 0 1200 422"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <linearGradient id={`${uid}-warmMarbleTop`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B8ADA0" />
            <stop offset="48%" stopColor="#C8BEB2" />
            <stop offset="100%" stopColor="#A69B8E" />
          </linearGradient>
          <linearGradient id={`${uid}-graniteFront`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="35%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Soft Cast Shadow Above Counter Lip */}
        <rect x="0" y="0" width="1200" height="44" fill={`url(#${uid}-warmMarbleTop)`} stroke="#111827" strokeWidth="4.5" />
        {/* Warm Specular Highlight Along Marble Edge */}
        <rect x="30" y="9" width="1140" height="7" rx="3.5" fill="#E6D5C3" opacity="0.65" />
        <path d="M120 18 Q280 9 420 26" stroke="#8C8073" strokeWidth="2.5" fill="none" opacity="0.55" />
        <path d="M720 24 Q890 10 1060 22" stroke="#8C8073" strokeWidth="2.5" fill="none" opacity="0.55" />

        {/* Rich Dark Granite Front Panel */}
        <rect x="0" y="44" width="1200" height="378" fill={`url(#${uid}-graniteFront)`} stroke="#111827" strokeWidth="4.5" />
        {/* Brushed Amber/Brass Inlay Strip */}
        <rect x="0" y="56" width="1200" height="8" fill="#D97706" opacity="0.9" />
        {/* Subtle Specular Reflections on Polished Granite */}
        <polygon points="180,64 350,64 270,422 100,422" fill="#FDE68A" opacity="0.06" />
        <polygon points="790,64 930,64 860,422 720,422" fill="#94A3B8" opacity="0.08" />
      </svg>
    </div>
  );
};
