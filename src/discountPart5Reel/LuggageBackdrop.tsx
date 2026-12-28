import React from "react";
import { useCurrentFrame } from "remotion";

export type LuggageMood =
  | "warmBoutique"
  | "priceDropTension"
  | "valueGolden"
  | "spotlightFreeze";

type LuggageBackdropProps = {
  panX?: number;
  panY?: number;
  mood?: LuggageMood;
  spotlightX?: number;
};

/**
 * Illustrated 2D Luxury Travel Luggage & Footwear Showroom (1080x1080 Stage)
 * 3-plane parallax:
 * - Far plane: Deep charcoal display walls (#2E3440), oak shelving (#C49A6C)
 *   with amber LED strip lighting, footwear & care kits, warm glowing sign.
 * - Mid plane: Polished beige marble floor (#D8CFC2), tiered pedestals with
 *   colorful hardshell suitcases (teal, burnt orange, champagne gold),
 *   brass-trimmed glass counter, modern ottoman, golden track spotlight cones.
 * - Foreground plane: Subtle brass rail silhouette & mood lighting overlays.
 */
export const LuggageBackdrop: React.FC<LuggageBackdropProps> = ({
  panX = 0,
  panY = 0,
  mood = "warmBoutique",
  spotlightX = 540,
}) => {
  const frame = useCurrentFrame();

  const farX = panX * 0.45;
  const midX = panX * 0.85;
  const foreX = panX * 1.2;

  // Ambient spotlight shimmer + shelf amber LED glow
  const spotPulse = 0.22 + Math.sin(frame * 0.08) * 0.035;
  const ledPulse = 0.82 + Math.sin(frame * 0.11) * 0.14;

  const moodBgTint =
    mood === "priceDropTension"
      ? "rgba(15, 23, 42, 0.36)"
      : mood === "valueGolden"
        ? "rgba(245, 158, 11, 0.1)"
        : "transparent";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#2E3440",
        overflow: "hidden",
      }}
    >
      {/* ─── FAR PARALLAX PLANE: Charcoal Display Walls, Oak Shelves & Sign ─── */}
      <svg
        width="1240"
        height="1080"
        viewBox="0 0 1240 1080"
        style={{
          position: "absolute",
          left: -80 + farX,
          top: panY * 0.35,
        }}
      >
        <defs>
          <linearGradient id="charcoalWallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#252A34" />
            <stop offset="65%" stopColor="#2E3440" />
            <stop offset="100%" stopColor="#3B4252" />
          </linearGradient>
          <linearGradient id="amberLedGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="spotBeam" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Charcoal Showroom Wall */}
        <rect x="0" y="0" width="1240" height="720" fill="url(#charcoalWallGrad)" />

        {/* Subtle Architectural Wall Ribs */}
        {Array.from({ length: 16 }).map((_, i) => (
          <rect
            key={i}
            x={40 + i * 76}
            y="0"
            width="6"
            height="720"
            fill="#1F242D"
            opacity="0.45"
          />
        ))}

        {/* Warm Oak Recessed Back Panel (Center-Left) */}
        <rect
          x="130"
          y="96"
          width="460"
          height="460"
          rx="14"
          fill="#C49A6C"
          stroke="#1E242B"
          strokeWidth="3"
        />
        <rect
          x="146"
          y="112"
          width="428"
          height="428"
          rx="8"
          fill="#352B25"
        />

        {/* Soft Illuminated Store Sign */}
        <g transform="translate(215 128)">
          <rect
            x="0"
            y="0"
            width="290"
            height="54"
            rx="12"
            fill="#1E242B"
            stroke="#F59E0B"
            strokeWidth="2.5"
          />
          <text
            x="145"
            y="34"
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="21"
            fontWeight="800"
            letterSpacing="4"
            fontFamily="sans-serif"
          >
            TRAVEL & CRAFT
          </text>
        </g>

        {/* Illuminated Oak Shelving Units (Footwear + Care Kits) */}
        {[228, 344, 460].map((sy, idx) => (
          <g key={idx}>
            {/* Recessed Amber LED Strip Glow */}
            <rect
              x="162"
              y={sy}
              width="396"
              height="36"
              fill="url(#amberLedGlow)"
              opacity={ledPulse}
            />
            <rect
              x="162"
              y={sy - 2}
              width="396"
              height="4"
              rx="2"
              fill="#FBBF24"
              opacity={ledPulse}
            />
            {/* Oak Shelf Plank */}
            <rect
              x="156"
              y={sy + 68}
              width="408"
              height="14"
              rx="4"
              fill="#C49A6C"
              stroke="#1E242B"
              strokeWidth="2.4"
            />
          </g>
        ))}

        {/* Row 1: Leather Loafers (Tan & Espresso) */}
        <g transform="translate(182 252)">
          <path d="M6 34 C10 18 32 14 54 22 L76 34 C82 37 82 44 74 44 H8 C3 44 4 38 6 34Z" fill="#92400E" stroke="#1E242B" strokeWidth="2.5" />
          <path d="M126 34 C130 18 152 14 174 22 L196 34 C202 37 202 44 194 44 H128 C123 44 124 38 126 34Z" fill="#B45309" stroke="#1E242B" strokeWidth="2.5" />
          {/* Travel Care Kit Box */}
          <rect x="255" y="10" width="78" height="34" rx="6" fill="#0F766E" stroke="#1E242B" strokeWidth="2.5" />
          <rect x="267" y="18" width="54" height="10" rx="3" fill="#CCFBF1" />
        </g>

        {/* Row 2: Modern Travel Sneakers + Leather Boots */}
        <g transform="translate(185 368)">
          <path d="M10 34 L24 14 L52 24 L82 32 C88 34 88 44 80 44 H12 C6 44 7 38 10 34Z" fill="#F8FAFC" stroke="#1E242B" strokeWidth="2.5" />
          <rect x="14" y="38" width="68" height="6" rx="2" fill="#E2E8F0" />
          <path d="M136 34 L148 16 L176 24 L204 32 C210 34 210 44 202 44 H138 C132 44 133 38 136 34Z" fill="#38BDF8" stroke="#1E242B" strokeWidth="2.5" />
          <rect x="262" y="8" width="58" height="36" rx="7" fill="#D97706" stroke="#1E242B" strokeWidth="2.5" />
          <circle cx="291" cy="26" r="8" fill="#FEF3C7" />
        </g>

        {/* Row 3: Tiered Mini Travel Pouches */}
        <g transform="translate(185 484)">
          <rect x="14" y="8" width="62" height="36" rx="8" fill="#7F1D1D" stroke="#1E242B" strokeWidth="2.5" />
          <rect x="115" y="12" width="68" height="32" rx="8" fill="#1E3A8A" stroke="#1E242B" strokeWidth="2.5" />
          <rect x="228" y="6" width="76" height="38" rx="8" fill="#EA580C" stroke="#1E242B" strokeWidth="2.5" />
        </g>

        {/* Right Boutique Display Alcove (Champagne & Burnt Orange Suitcases) */}
        <rect
          x="740"
          y="130"
          width="340"
          height="430"
          rx="14"
          fill="#262B35"
          stroke="#475569"
          strokeWidth="2.5"
        />
        <rect x="760" y="150" width="300" height="8" rx="3" fill="#F59E0B" opacity={ledPulse * 0.8} />

        {/* Display Suitcases on Wall Pedestal Shelf */}
        {/* Champagne Gold Spinner */}
        <g transform="translate(792 260)">
          <rect x="28" y="-32" width="24" height="34" rx="4" fill="none" stroke="#94A3B8" strokeWidth="4" />
          <rect x="0" y="0" width="80" height="122" rx="14" fill="#D4AF37" stroke="#1E242B" strokeWidth="2.8" />
          <line x1="24" y1="14" x2="24" y2="108" stroke="#A16207" strokeWidth="3" />
          <line x1="56" y1="14" x2="56" y2="108" stroke="#A16207" strokeWidth="3" />
          <circle cx="14" cy="128" r="7" fill="#1E242B" />
          <circle cx="66" cy="128" r="7" fill="#1E242B" />
        </g>
        {/* Burnt Orange Spinner */}
        <g transform="translate(918 238)">
          <rect x="30" y="-36" width="28" height="38" rx="4" fill="none" stroke="#94A3B8" strokeWidth="4" />
          <rect x="0" y="0" width="88" height="144" rx="15" fill="#EA580C" stroke="#1E242B" strokeWidth="2.8" />
          <line x1="28" y1="16" x2="28" y2="128" stroke="#9A3412" strokeWidth="3" />
          <line x1="60" y1="16" x2="60" y2="128" stroke="#9A3412" strokeWidth="3" />
          <circle cx="16" cy="150" r="8" fill="#1E242B" />
          <circle cx="72" cy="150" r="8" fill="#1E242B" />
        </g>
        {/* Alcove Base Oak Plinth */}
        <rect x="752" y="394" width="316" height="166" rx="8" fill="#C49A6C" stroke="#1E242B" strokeWidth="3" />
        <rect x="752" y="394" width="316" height="16" fill="#D9B38C" />
      </svg>

      {/* ─── MID PARALLAX PLANE: Marble Floor, Tiered Pedestals, Glass Counter & Track Spotlights ─── */}
      <svg
        width="1240"
        height="1080"
        viewBox="0 0 1240 1080"
        style={{
          position: "absolute",
          left: -80 + midX,
          top: panY * 0.65,
        }}
      >
        <defs>
          <linearGradient id="beigeMarble" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DDD5C9" />
            <stop offset="55%" stopColor="#D8CFC2" />
            <stop offset="100%" stopColor="#C9BEB0" />
          </linearGradient>
          <linearGradient id="spotlightCone" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Polished Beige Marble Flooring (#D8CFC2) */}
        <rect x="0" y="700" width="1240" height="380" fill="url(#beigeMarble)" />
        <line x1="0" y1="700" x2="1240" y2="700" stroke="#1E242B" strokeWidth="3" />

        {/* Subtle Marble Tile Grid & Gloss Reflections */}
        {[770, 855, 955].map((y, i) => (
          <line key={i} x1="0" y1={y} x2="1240" y2={y} stroke="#B8AC9D" strokeWidth="2" opacity="0.65" />
        ))}
        {[-120, 120, 360, 620, 880, 1140].map((x, i) => (
          <line key={i} x1={x} y1="700" x2={x + (x - 620) * 0.25} y2="1080" stroke="#B8AC9D" strokeWidth="2" opacity="0.55" />
        ))}

        {/* Soft Floor Reflections */}
        <ellipse cx="420" cy="910" rx="220" ry="38" fill="#FFFFFF" opacity="0.22" />
        <ellipse cx="830" cy="925" rx="210" ry="36" fill="#FFFFFF" opacity="0.22" />

        {/* Tiered Center Pedestal w/ Matte Teal Hardshell Suitcase */}
        <g transform="translate(520 456)">
          {/* Matte Teal Suitcase */}
          <rect x="34" y="-34" width="26" height="36" rx="4" fill="none" stroke="#94A3B8" strokeWidth="4" />
          <rect x="6" y="0" width="82" height="128" rx="14" fill="#0F766E" stroke="#1E242B" strokeWidth="3" />
          <line x1="30" y1="14" x2="30" y2="114" stroke="#115E59" strokeWidth="3.5" />
          <line x1="64" y1="14" x2="64" y2="114" stroke="#115E59" strokeWidth="3.5" />
          <circle cx="20" cy="134" r="7.5" fill="#1E242B" />
          <circle cx="74" cy="134" r="7.5" fill="#1E242B" />
          {/* Two-Tier Marble/Oak Pedestal */}
          <rect x="-24" y="142" width="142" height="106" rx="8" fill="#F1EFEA" stroke="#1E242B" strokeWidth="3" />
          <rect x="-24" y="142" width="142" height="12" fill="#D4AF37" stroke="#1E242B" strokeWidth="2" />
        </g>

        {/* Sleek Brass-Trimmed Glass Display Counter (Left-Back) */}
        <g transform="translate(96 584)">
          <rect x="0" y="0" width="260" height="120" rx="10" fill="#1E242B" stroke="#1E242B" strokeWidth="3" />
          <rect x="10" y="10" width="240" height="44" rx="6" fill="#BAE6FD" fillOpacity="0.28" stroke="#D4AF37" strokeWidth="3" />
          {/* Leather Care Kit on Counter */}
          <rect x="44" y="-14" width="54" height="14" rx="4" fill="#0F766E" stroke="#1E242B" strokeWidth="2.5" />
          {/* Brass Trim Base */}
          <rect x="0" y="106" width="260" height="14" fill="#D4AF37" stroke="#1E242B" strokeWidth="2" />
        </g>

        {/* Modern Cushioned Try-On Ottoman (Far Right Edge, Below Character Shoulders) */}
        <g transform="translate(995 702)">
          <rect x="16" y="34" width="12" height="22" rx="3" fill="#D4AF37" stroke="#1E242B" strokeWidth="2.5" />
          <rect x="122" y="34" width="12" height="22" rx="3" fill="#D4AF37" stroke="#1E242B" strokeWidth="2.5" />
          <rect x="0" y="0" width="150" height="40" rx="18" fill="#7F1D1D" stroke="#1E242B" strokeWidth="3" />
        </g>

        {/* Golden Ceiling Track Spotlights & Light Cones */}
        <rect x="160" y="0" width="920" height="14" fill="#1E242B" />
        {[350, 620, 890].map((lx, i) => (
          <g key={i}>
            <rect x={lx - 18} y="14" width="36" height="24" rx="6" fill="#1E242B" stroke="#D4AF37" strokeWidth="2" />
            <ellipse cx={lx} cy="38" rx="12" ry="4" fill="#FDE68A" />
            <polygon
              points={`${lx - 14},38 ${lx + 14},38 ${lx + 165},680 ${lx - 165},680`}
              fill="url(#spotlightCone)"
              opacity={spotPulse}
            />
          </g>
        ))}
      </svg>

      {/* Mood Overlay (Tension vs Warm Golden Confidence) */}
      {moodBgTint !== "transparent" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: moodBgTint,
            pointerEvents: "none",
          }}
        />
      )}

      {mood === "priceDropTension" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 48%, transparent 45%, rgba(220, 38, 38, 0.34) 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {mood === "valueGolden" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 52% 45%, rgba(251, 191, 36, 0.18) 0%, rgba(16, 185, 129, 0.08) 58%, transparent 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {mood === "spotlightFreeze" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at ${spotlightX}px 590px, rgba(245, 158, 11, 0.12) 0%, rgba(12, 15, 22, 0.84) 36%, rgba(8, 10, 15, 0.94) 100%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* ─── FOREGROUND PARALLAX PLANE: Subtle Brass Display Rail Edge ─── */}
      <div
        style={{
          position: "absolute",
          left: -18 + foreX,
          bottom: 0,
          width: 44,
          height: 220,
          borderTopRightRadius: 18,
          backgroundColor: "rgba(212, 175, 55, 0.24)",
          borderRight: "3px solid rgba(251, 191, 36, 0.4)",
          pointerEvents: "none",
          zIndex: 7,
        }}
      />
    </div>
  );
};
