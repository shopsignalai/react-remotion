import React from "react";
import { useCurrentFrame } from "remotion";

const OUTLINE = "#1E293B";

type ShowroomBackdropProps = {
  panX?: number;
  mood?: "warm" | "coralMistake" | "goldenPro" | "dimmed";
  doorSwing?: number; // 0 = closed, 1 = open inward
  highlightBestSellers?: boolean;
};

/**
 * Rich, layered 2D illustrated retail showroom (1080x1080) with parallax depth:
 * - Far plane: warm oak wood paneling (#C49A6C), recessed billing counter, BEST-SELLERS neon/LED wall signage
 * - Mid plane: glossy marble flooring (#D8CFC2) with light reflections, clothing racks, footwear shelves w/ LED strips, golden pendant lights
 * - Foreground plane: swinging glass entrance doors with brass handles, daylight sunbeam + motes, swaying monstera/fiddle-leaf plants
 */
export const ShowroomBackdrop: React.FC<ShowroomBackdropProps> = ({
  panX = 0,
  mood = "warm",
  doorSwing = 0.2,
  highlightBestSellers = false,
}) => {
  const frame = useCurrentFrame();

  const plantSway = Math.sin(frame * 0.06) * 2.2;
  const lightShimmer = 0.85 + 0.15 * Math.sin(frame * 0.1);
  const ledGlow = highlightBestSellers
    ? 0.92 + 0.08 * Math.sin(frame * 0.18)
    : 0.65;

  const isCoral = mood === "coralMistake";
  const isGolden = mood === "goldenPro";
  const isDimmed = mood === "dimmed";

  // Subtle parallax shifts per depth plane
  const farOffset = panX * 0.45;
  const midOffset = panX * 0.85;
  const fgOffset = panX * 1.25;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* FAR PLANE: Warm Oak Wood Paneling + Billing Counter + BEST-SELLERS Signage */}
      <svg
        width="1240"
        height="1080"
        viewBox="0 0 1240 1080"
        fill="none"
        style={{
          position: "absolute",
          left: -80 + farOffset,
          top: 0,
        }}
      >
        <defs>
          <linearGradient id="oakWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isCoral ? "#A67C52" : "#C49A6C"} />
            <stop offset="62%" stopColor={isCoral ? "#B88C64" : "#D4AF84"} />
            <stop offset="100%" stopColor="#E6D5B8" />
          </linearGradient>
          <linearGradient id="marbleFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D8CFC2" />
            <stop offset="100%" stopColor="#C8BEB0" />
          </linearGradient>
          <linearGradient id="coneGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isGolden ? "#FDE047" : "#FEF3C7"} stopOpacity={0.55 * lightShimmer} />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm Oak Paneled Back Wall */}
        <rect x="0" y="0" width="1240" height="780" fill="url(#oakWall)" />

        {/* Vertical Oak Slats */}
        {Array.from({ length: 24 }, (_, idx) => (
          <line
            key={idx}
            x1={idx * 54}
            y1="0"
            x2={idx * 54}
            y2="780"
            stroke="#9C7449"
            strokeWidth="2.5"
            opacity="0.32"
          />
        ))}

        {/* Upper Wall Cove LED Glow Strip */}
        <rect x="0" y="84" width="1240" height="8" fill="#FEF9C3" opacity={0.75 * lightShimmer} />
        <rect x="0" y="92" width="1240" height="26" fill="#FDE68A" opacity="0.22" />

        {/* Sleek Far Billing Counter (Center-Left Back) */}
        <g transform="translate(335 580)">
          <rect
            x="0"
            y="0"
            width="280"
            height="195"
            rx="14"
            fill="#8C6239"
            stroke={OUTLINE}
            strokeWidth="2.8"
          />
          <rect x="-10" y="-12" width="300" height="24" rx="8" fill="#F8FAFC" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Sleek Monitor Silhouette */}
          <rect x="90" y="-58" width="90" height="44" rx="6" fill="#1E293B" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="128" y="-14" width="14" height="12" fill="#475569" />
          {/* Under-Counter LED Glow */}
          <rect x="16" y="182" width="248" height="6" rx="3" fill="#FDE68A" opacity="0.8" />
        </g>

        {/* Glowing BEST-SELLERS Wall Signage (Right Back) */}
        <g transform="translate(765 182)">
          {/* Recessed Halo Backlight */}
          <rect
            x="-12"
            y="-12"
            width="318"
            height="92"
            rx="22"
            fill="#F59E0B"
            opacity={0.35 * ledGlow}
          />
          <rect
            x="0"
            y="0"
            width="294"
            height="68"
            rx="14"
            fill="#1E242B"
            stroke={highlightBestSellers ? "#FACC15" : "#F59E0B"}
            strokeWidth="3.5"
          />
          <text
            x="147"
            y="43"
            textAnchor="middle"
            fill="#FDE047"
            fontSize="26"
            fontWeight="900"
            letterSpacing="3"
          >
            BEST-SELLERS
          </text>
        </g>

        {/* Polished Cream/Beige Marble Floor (#D8CFC2) w/ Reflections */}
        <rect x="0" y="776" width="1240" height="304" fill="url(#marbleFloor)" />
        <line x1="0" y1="776" x2="1240" y2="776" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Marble Tile Seams & Glossy Light Streaks */}
        <line x1="0" y1="862" x2="1240" y2="862" stroke="#EDE6DB" strokeWidth="2.5" opacity="0.7" />
        <line x1="0" y1="964" x2="1240" y2="964" stroke="#EDE6DB" strokeWidth="2.5" opacity="0.7" />
        {[160, 380, 620, 860, 1080].map((xb, i) => (
          <line
            key={i}
            x1={620 + (xb - 620) * 0.56}
            y1="776"
            x2={xb}
            y2="1080"
            stroke="#EDE6DB"
            strokeWidth="2.5"
            opacity="0.65"
          />
        ))}
        {/* Glossy Floor Light Reflections */}
        <ellipse cx="420" cy="895" rx="180" ry="38" fill="#FFFFFF" opacity="0.22" />
        <ellipse cx="900" cy="910" rx="200" ry="44" fill="#FEF3C7" opacity="0.25" />
      </svg>

      {/* MID PLANE: Footwear Display Shelves w/ LED Strips, Clothing Rack & Pendant Lights */}
      <svg
        width="1240"
        height="1080"
        viewBox="0 0 1240 1080"
        fill="none"
        style={{
          position: "absolute",
          left: -80 + midOffset,
          top: 0,
        }}
      >
        {/* Warm Golden Ceiling Pendant Lights + Radial Cones */}
        {[290, 620, 940].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="0" x2={cx} y2="92" stroke={OUTLINE} strokeWidth="3.5" />
            <path
              d={`M${cx - 40} 122C${cx - 32} 90 ${cx + 32} 90 ${cx + 40} 122H${cx - 40}Z`}
              fill="#F59E0B"
              stroke={OUTLINE}
              strokeWidth="3"
            />
            <polygon
              points={`${cx - 34},122 ${cx + 34},122 ${cx + 175},560 ${cx - 175},560`}
              fill="url(#coneGlow)"
            />
          </g>
        ))}

        {/* Modern Footwear & Accessories Display Shelf (Left Wall) */}
        <g transform="translate(86 245)">
          <rect
            x="0"
            y="0"
            width="235"
            height="430"
            rx="14"
            fill="#F8FAFC"
            fillOpacity="0.9"
            stroke={OUTLINE}
            strokeWidth="3"
          />
          {[115, 225, 335].map((sy, idx) => (
            <g key={sy}>
              {/* Wooden Shelf + Recessed LED Glow Strip Underneath */}
              <rect x="14" y={sy} width="207" height="12" rx="4" fill="#92400E" />
              <rect
                x="22"
                y={sy + 12}
                width="191"
                height="6"
                rx="3"
                fill="#FDE047"
                opacity={0.85 * lightShimmer}
              />
              {/* Stylish Sneaker Silhouettes on Shelves */}
              <path
                d={`M34 ${sy - 2}H88C94 ${sy - 2} 96 ${sy - 16} 84 ${sy - 20}L68 ${sy - 32}H42L34 ${sy - 2}Z`}
                fill={idx === 0 ? "#0D9488" : idx === 1 ? "#FB923C" : "#2563EB"}
                stroke={OUTLINE}
                strokeWidth="2.5"
              />
              <path
                d={`M124 ${sy - 2}H182C188 ${sy - 2} 190 ${sy - 16} 178 ${sy - 20}L162 ${sy - 32}H132L124 ${sy - 2}Z`}
                fill={idx === 0 ? "#F59E0B" : idx === 1 ? "#1E293B" : "#10B981"}
                stroke={OUTLINE}
                strokeWidth="2.5"
              />
            </g>
          ))}
        </g>

        {/* Stylish BEST-SELLERS Clothing Rack (Right Midground) */}
        <g transform="translate(740 285)">
          <rect
            x="0"
            y="0"
            width="340"
            height="14"
            rx="7"
            fill="#1E293B"
            stroke={OUTLINE}
            strokeWidth="2.5"
          />
          <rect x="12" y="14" width="12" height="476" fill="#334155" />
          <rect x="316" y="14" width="12" height="476" fill="#334155" />
          {/* Under-rail LED Accent */}
          <rect x="26" y="14" width="288" height="5" fill="#FDE047" opacity={ledGlow} />

          {/* Colorful Jackets & Shirts on Hangers */}
          {[
            { x: 36, col: "#0D9488", h: 138 },
            { x: 94, col: "#FB923C", h: 148 },
            { x: 152, col: "#FACC15", h: 136 },
            { x: 210, col: "#2563EB", h: 152 },
            { x: 268, col: "#F43F5E", h: 140 },
          ].map((garm) => (
            <g key={garm.x}>
              <path
                d={`M${garm.x + 22} 14V34M${garm.x + 6} 50L${garm.x + 22} 34L${garm.x + 38} 50`}
                stroke={OUTLINE}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <rect
                x={garm.x}
                y="48"
                width="44"
                height={garm.h}
                rx="11"
                fill={garm.col}
                stroke={OUTLINE}
                strokeWidth="2.8"
              />
              <line
                x1={garm.x + 22}
                y1="52"
                x2={garm.x + 22}
                y2={48 + garm.h - 10}
                stroke="#FFFFFF"
                strokeWidth="2"
                opacity="0.45"
              />
            </g>
          ))}
        </g>
      </svg>

      {/* FOREGROUND PLANE: Swinging Glass Entrance Door + Sunbeam + Swaying Monstera Plants */}
      <svg
        width="1240"
        height="1080"
        viewBox="0 0 1240 1080"
        fill="none"
        style={{
          position: "absolute",
          left: -80 + fgOffset,
          top: 0,
        }}
      >
        {/* Daylight Sunbeam Spilling From Glass Door */}
        <polygon
          points="70,180 310,180 560,1040 70,1040"
          fill="#FEF9C3"
          opacity={isCoral ? 0.14 : isGolden ? 0.34 : 0.25}
        />

        {/* Glass Entrance Door Frame on Left Edge (Swings smoothly via doorSwing) */}
        <g transform="translate(88 185)">
          {/* Exterior Daylight Beyond Open Door */}
          <rect
            x="0"
            y="0"
            width="210"
            height="595"
            rx="10"
            fill="#BAE6FD"
            fillOpacity="0.65"
            stroke={OUTLINE}
            strokeWidth="3.5"
          />
          {/* Swinging Glass Door Leaf */}
          <g transform={`translate(0 0) scale(${1 - doorSwing * 0.42} 1)`}>
            <rect
              x="0"
              y="0"
              width="210"
              height="595"
              rx="10"
              fill="#E0F2FE"
              fillOpacity="0.58"
              stroke={OUTLINE}
              strokeWidth="4"
            />
            <polygon points="18,22 92,22 18,260" fill="#FFFFFF" opacity="0.55" />
            <polygon points="122,22 170,22 18,380 18,315" fill="#FFFFFF" opacity="0.32" />
            {/* Brass Door Handle */}
            <rect
              x="174"
              y="286"
              width="12"
              height="84"
              rx="6"
              fill="#D97706"
              stroke={OUTLINE}
              strokeWidth="2.8"
            />
          </g>
        </g>

        {/* Swaying Indoor Potted Fiddle-Leaf Fig / Monstera Plants */}
        <g transform="translate(1070 595)">
          <g transform={`rotate(${plantSway} 45 110)`}>
            <path
              d="M36 112C10 82 14 40 38 22C54 44 54 84 44 112Z"
              fill="#10B981"
              stroke={OUTLINE}
              strokeWidth="3"
            />
            <path
              d="M46 112C40 62 56 18 82 8C86 44 74 82 54 112Z"
              fill="#059669"
              stroke={OUTLINE}
              strokeWidth="3"
            />
            <path
              d="M56 112C76 78 102 64 114 74C106 98 84 112 62 114Z"
              fill="#10B981"
              stroke={OUTLINE}
              strokeWidth="3"
            />
          </g>
          <path
            d="M24 112H82L72 184H34L24 112Z"
            fill="#C2410C"
            stroke={OUTLINE}
            strokeWidth="3"
          />
        </g>
      </svg>

      {/* Mood Atmosphere Tint Overlay */}
      {isCoral && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at center, rgba(251, 113, 133, 0.14) 0%, rgba(30, 36, 43, 0.28) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
      {isGolden && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 60% 35%, rgba(254, 240, 138, 0.34) 0%, rgba(245, 158, 11, 0.08) 70%)",
            pointerEvents: "none",
          }}
        />
      )}
      {isDimmed && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backdropFilter: "blur(7px)",
            backgroundColor: "rgba(15, 23, 42, 0.48)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
