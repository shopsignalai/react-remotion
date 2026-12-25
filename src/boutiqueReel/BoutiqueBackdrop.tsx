import React from "react";

const NAVY_OUTLINE = "#1E293B";

type BoutiqueShowroomBgProps = {
  mood?: "warm" | "mistake" | "bright";
  parallaxX?: number;
};

/**
 * Illustrated Modern Clothing & Ethnic Wear Showroom (1080x1080):
 * warm ivory walls, wooden clothing racks with colorful shirts/kurtis,
 * full-length mirror, pendant lights, beige terrazzo floor, and glass entrance door.
 */
export const BoutiqueShowroomBg: React.FC<BoutiqueShowroomBgProps> = ({
  mood = "warm",
  parallaxX = 0,
}) => {
  const isMistake = mood === "mistake";
  const isBright = mood === "bright";

  const wallTop = isMistake ? "#CBD5E1" : isBright ? "#F0FDFA" : "#FAF5ED";
  const wallBot = isMistake ? "#94A3B8" : isBright ? "#FEF9C3" : "#FEF3C7";
  const floorBase = isMistake ? "#CBD5E1" : "#F5EFE6";

  const hangingShirts = [
    { x: 90, color: "#0D9488", len: 118 },
    { x: 146, color: "#FB923C", len: 126 },
    { x: 202, color: "#FDE68A", len: 114 },
    { x: 258, color: "#2DD4BF", len: 128 },
    { x: 314, color: "#F43F5E", len: 120 },
  ];

  const terrazzoFlecks = [
    [110, 825, "#FB923C"],
    [240, 890, "#0D9488"],
    [390, 840, "#F59E0B"],
    [520, 950, "#64748B"],
    [680, 860, "#FB923C"],
    [830, 930, "#0D9488"],
    [940, 820, "#F59E0B"],
    [160, 980, "#64748B"],
    [450, 1010, "#2DD4BF"],
    [760, 1005, "#FB923C"],
  ] as const;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translateX(${parallaxX}px) scale(1.04)`,
        zIndex: 0,
      }}
    >
      <svg
        width="1080"
        height="1080"
        viewBox="0 0 1080 1080"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`boutique-wall-${mood}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={wallTop} />
            <stop offset="100%" stopColor={wallBot} />
          </linearGradient>
        </defs>

        {/* Soft Ivory Showroom Wall */}
        <rect x="0" y="0" width="1080" height="790" fill={`url(#boutique-wall-${mood})`} />

        {/* Subtle Architectural Molding Band */}
        <line
          x1="0"
          y1="620"
          x2="1080"
          y2="620"
          stroke="#CBD5E1"
          strokeWidth="3"
          opacity="0.6"
        />

        {/* Warm Brass/Amber Pendant Lights */}
        {[240, 540, 840].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="0" x2={cx} y2="76" stroke={NAVY_OUTLINE} strokeWidth="3.5" />
            <path
              d={`M${cx - 38} 106C${cx - 30} 74 ${cx + 30} 74 ${cx + 38} 106H${cx - 38}Z`}
              fill="#F59E0B"
              stroke={NAVY_OUTLINE}
              strokeWidth="3.5"
            />
            {!isMistake && (
              <polygon
                points={`${cx - 30},106 ${cx + 30},106 ${cx + 150},470 ${cx - 150},470`}
                fill="#FEF3C7"
                opacity={isBright ? "0.42" : "0.28"}
              />
            )}
          </g>
        ))}

        {/* Soft Depth-of-Field Wooden Clothing Rack (Left) */}
        <g opacity={isMistake ? 0.65 : 0.88}>
          {/* Wooden Frame */}
          <rect
            x="64"
            y="246"
            width="320"
            height="14"
            rx="7"
            fill="#B45309"
            stroke={NAVY_OUTLINE}
            strokeWidth="3"
          />
          <rect
            x="68"
            y="260"
            width="14"
            height="530"
            fill="#92400E"
            stroke={NAVY_OUTLINE}
            strokeWidth="3"
          />
          <rect
            x="366"
            y="260"
            width="14"
            height="530"
            fill="#92400E"
            stroke={NAVY_OUTLINE}
            strokeWidth="3"
          />

          {/* Hanging Shirts & Kurtis */}
          {hangingShirts.map((s) => (
            <g key={s.x}>
              <path
                d={`M${s.x + 22} 260V282M${s.x + 6} 298L${s.x + 22} 282L${s.x + 38} 298`}
                stroke={NAVY_OUTLINE}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect
                x={s.x}
                y="296"
                width="44"
                height={s.len}
                rx="10"
                fill={s.color}
                stroke={NAVY_OUTLINE}
                strokeWidth="3"
              />
            </g>
          ))}

          {/* Wooden Display Shelf Above Rack */}
          <rect
            x="84"
            y="168"
            width="280"
            height="18"
            rx="6"
            fill="#D97706"
            stroke={NAVY_OUTLINE}
            strokeWidth="3"
          />
          <rect
            x="110"
            y="114"
            width="80"
            height="54"
            rx="8"
            fill="#FFFFFF"
            stroke={NAVY_OUTLINE}
            strokeWidth="3"
          />
          <rect
            x="210"
            y="124"
            width="95"
            height="44"
            rx="8"
            fill="#CCFBF1"
            stroke={NAVY_OUTLINE}
            strokeWidth="3"
          />
        </g>

        {/* Full-Length Arched Boutique Mirror (Center-Right) */}
        <g transform="translate(465 215)" opacity={isMistake ? 0.72 : 0.92}>
          <path
            d="M0 100C0 44.772 44.772 0 100 0C155.228 0 200 44.772 200 100V575H0V100Z"
            fill="#E0F2FE"
            stroke="#B45309"
            strokeWidth="12"
          />
          <path
            d="M20 120L120 20L145 20L20 145Z"
            fill="#FFFFFF"
            opacity="0.55"
          />
          <path
            d="M20 240L180 80L180 115L20 275Z"
            fill="#FFFFFF"
            opacity="0.4"
          />
        </g>

        {/* Glass Entrance / Exit Boutique Door (Right) */}
        <g transform="translate(770 185)">
          <rect
            x="0"
            y="0"
            width="256"
            height="605"
            rx="14"
            fill={isMistake ? "#94A3B8" : "#BAE6FD"}
            fillOpacity={isMistake ? "0.45" : "0.62"}
            stroke={NAVY_OUTLINE}
            strokeWidth="4.5"
          />
          {/* Subtle Diagonal Door Reflections */}
          <polygon points="18,22 96,22 18,250" fill="#FFFFFF" opacity="0.45" />
          <polygon points="126,22 178,22 18,390 18,320" fill="#FFFFFF" opacity="0.28" />
          {/* Door Handle */}
          <rect
            x="24"
            y="305"
            width="12"
            height="74"
            rx="6"
            fill="#D97706"
            stroke={NAVY_OUTLINE}
            strokeWidth="3"
          />
          {/* Subtle Push/Exit Tag */}
          <rect
            x="148"
            y="28"
            width="86"
            height="34"
            rx="8"
            fill="#0F172A"
            opacity="0.82"
          />
          <text
            x="191"
            y="51"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="17"
            fontWeight="800"
            letterSpacing="1"
          >
            DOOR →
          </text>
        </g>

        {/* Beige Terrazzo Floor */}
        <rect x="0" y="790" width="1080" height="290" fill={floorBase} />
        <line x1="0" y1="790" x2="1080" y2="790" stroke={NAVY_OUTLINE} strokeWidth="4" />

        {/* Subtle Terrazzo Tile Lines + Color Flecks */}
        <line x1="0" y1="880" x2="1080" y2="880" stroke="#E2E8F0" strokeWidth="2.5" />
        <line x1="0" y1="985" x2="1080" y2="985" stroke="#E2E8F0" strokeWidth="2.5" />
        {terrazzoFlecks.map(([fx, fy, fcol], idx) => (
          <circle key={idx} cx={fx} cy={fy} r="5.5" fill={fcol} opacity="0.55" />
        ))}
      </svg>
    </div>
  );
};
