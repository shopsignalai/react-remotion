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
 * Full-Bleed 1080x1920 Realistic Bright Indian Electronics & Mobile Showroom
 * Background & Lighting Layers ONLY (strictly below characters).
 * Uses React.useId() for every gradient ID so multi-scene mounting never breaks fills.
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
  const spotShimmer = 0.25 + Math.sin(frame * 0.08) * 0.035;
  const sunburstAngle = (frame * 0.45) % 360;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#F8FAFC",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* ─── FAR LAYER: Daytime Storefront Glass Doors & Acoustic Wood Slat Walls ─── */}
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
          <linearGradient id={`${uid}-daySkyWall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="45%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id={`${uid}-sunlitDoorGrad`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="38%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#BAE6FD" />
          </linearGradient>
          <linearGradient id={`${uid}-woodSlatGrad`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B47B48" />
            <stop offset="50%" stopColor="#C8915E" />
            <stop offset="100%" stopColor="#9A6334" />
          </linearGradient>
          <linearGradient id={`${uid}-ceilingGrad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1260" height="1560" fill={`url(#${uid}-daySkyWall)`} />
        <rect x="0" y="0" width="1260" height="150" fill={`url(#${uid}-ceilingGrad)`} />
        <rect x="0" y="144" width="1260" height="8" fill="#FDE68A" opacity="0.8" />

        {/* Left Sunlit Glass Storefront Entrance */}
        <g transform="translate(50 220)">
          <rect
            x="0"
            y="0"
            width="360"
            height="1280"
            rx="10"
            fill={`url(#${uid}-sunlitDoorGrad)`}
            stroke="#475569"
            strokeWidth="8"
          />
          <circle cx="110" cy="480" r="85" fill="#FDE68A" opacity="0.45" />
          <circle cx="255" cy="610" r="110" fill="#FFFFFF" opacity="0.55" />
          <ellipse cx="180" cy="960" rx="160" ry="120" fill="#BAE6FD" opacity="0.65" />
          <line x1="180" y1="0" x2="180" y2="1280" stroke="#475569" strokeWidth="6" />
          <rect x="150" y="760" width="10" height="180" rx="5" fill="#D97706" />
          <rect x="200" y="760" width="10" height="180" rx="5" fill="#D97706" />
          <polygon points="20,0 130,0 40,1280 -20,1280" fill="#FFFFFF" opacity="0.34" />
        </g>

        {/* Acoustic Warm Wood Slat Feature Wall */}
        <rect x="450" y="190" width="750" height="1320" rx="14" fill="#2B211B" />
        {Array.from({ length: 24 }).map((_, i) => (
          <rect
            key={i}
            x={466 + i * 30}
            y="204"
            width="18"
            height="1290"
            rx="3"
            fill={`url(#${uid}-woodSlatGrad)`}
            opacity="0.92"
          />
        ))}
      </svg>

      {/* ─── MID LAYER: Smart TVs, Illuminated Smartphone Shelves & Spotlights ─── */}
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
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>
          <linearGradient id={`${uid}-shelfGlowGrad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-spotConeWarm`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FEF08A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Illuminated Smart TV Wall Mount Display */}
        <g transform="translate(505 300)">
          <rect x="-12" y="-12" width="624" height="334" rx="20" fill="#0F172A" opacity="0.35" />
          <rect x="0" y="0" width="600" height="310" rx="14" fill="#0F172A" stroke="#475569" strokeWidth="5" />
          <rect x="14" y="14" width="572" height="282" rx="8" fill={`url(#${uid}-tvScreenGrad)`} />
          <path
            d="M14 210 Q180 120 340 195 T586 150 L586 296 L14 296 Z"
            fill="#38BDF8"
            opacity="0.32"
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
            opacity="0.88"
          >
            4K QLED PRO
          </text>
        </g>

        {/* Illuminated Smartphone & Box Display Shelves */}
        {[695, 920].map((sy, idx) => (
          <g key={idx}>
            <rect x="495" y={sy - 6} width="630" height="58" fill={`url(#${uid}-shelfGlowGrad)`} />
            <rect x="495" y={sy - 6} width="630" height="5" rx="2" fill="#7DD3FC" />
            <rect
              x="485"
              y={sy + 128}
              width="650"
              height="20"
              rx="6"
              fill="#F8FAFC"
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
              <rect x="68" y="34" width="48" height="74" rx="6" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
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

        {/* Diagonal Glass Glare Sweep */}
        <polygon
          points={`${glareX},150 ${glareX + 110},150 ${glareX - 240},1520 ${glareX - 350},1520`}
          fill="#FFFFFF"
          opacity="0.14"
        />

        {/* Warm Ceiling Spotlights */}
        {[280, 630, 960].map((lx, i) => (
          <g key={i}>
            <rect x={lx - 24} y="148" width="48" height="26" rx="8" fill="#0F172A" />
            <ellipse cx={lx} cy="174" rx="16" ry="5" fill="#FEF08A" />
            <polygon
              points={`${lx - 18},174 ${lx + 18},174 ${lx + 240},1520 ${lx - 240},1520`}
              fill={`url(#${uid}-spotConeWarm)`}
              opacity={spotShimmer}
            />
          </g>
        ))}
      </svg>

      {/* Scene 5 Spinning Golden Sunburst Behind Characters */}
      {mood === "sunburst" && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 980,
            width: 1900,
            height: 1900,
            marginLeft: -950,
            marginTop: -950,
            transform: `rotate(${sunburstAngle}deg)`,
            background:
              "repeating-conic-gradient(from 0deg, rgba(251, 191, 36, 0.22) 0deg 12deg, rgba(254, 249, 195, 0.04) 12deg 24deg)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Scene Mood Overlays Applied Strictly to Background Layer Only */}
      {mood === "tension" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 48%, rgba(220, 38, 38, 0.06) 30%, rgba(220, 38, 38, 0.34) 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {mood === "spotlight" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at ${spotlightX}px 960px, rgba(251, 191, 36, 0.16) 0%, rgba(15, 23, 42, 0.72) 34%, rgba(9, 13, 22, 0.88) 100%)`,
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
              "radial-gradient(circle at 55% 46%, rgba(16, 185, 129, 0.16) 0%, rgba(251, 191, 36, 0.12) 55%, transparent 100%)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

/**
 * Foreground Marble Counter Layer (Bottom 22% = 422px)
 * Mounted at zIndex 18 IN FRONT OF waist-up characters so they stand cleanly behind it.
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
          <linearGradient id={`${uid}-marbleTopGrad`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="48%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          <linearGradient id={`${uid}-marbleFrontGrad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="22%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
        </defs>

        {/* Counter Top Lip */}
        <rect
          x="0"
          y="0"
          width="1200"
          height="42"
          fill={`url(#${uid}-marbleTopGrad)`}
          stroke="#111827"
          strokeWidth="4.5"
        />
        <rect x="40" y="10" width="1120" height="8" rx="4" fill="#FFFFFF" opacity="0.8" />
        <path d="M120 18 Q280 8 420 26" stroke="#CBD5E1" strokeWidth="2.5" fill="none" />
        <path d="M720 24 Q890 10 1060 22" stroke="#CBD5E1" strokeWidth="2.5" fill="none" />

        {/* Counter Front Face */}
        <rect
          x="0"
          y="42"
          width="1200"
          height="380"
          fill={`url(#${uid}-marbleFrontGrad)`}
          stroke="#111827"
          strokeWidth="4.5"
        />
        <rect x="0" y="56" width="1200" height="10" fill="#D97706" opacity="0.85" />
        <polygon points="180,66 360,66 280,422 100,422" fill="#FFFFFF" opacity="0.16" />
        <polygon points="790,66 930,66 860,422 720,422" fill="#FFFFFF" opacity="0.12" />
      </svg>
    </div>
  );
};
