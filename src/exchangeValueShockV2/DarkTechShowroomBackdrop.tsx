import React, { useId } from "react";
import { interpolate, useCurrentFrame } from "remotion";

export type DarkTechMood = "amber" | "red" | "emerald" | "coach";

/**
 * Premium Dark-Tech Showroom Backdrop (#070B14 Obsidian Navy)
 * - Volumetric ambient glows (Emerald #10B981, Amber #F59E0B, Red #EF4444)
 * - Illuminated mobile display wall & subtle depth-of-field bokeh lights
 * - Optional soft blur mode for glassmorphism focus cards
 */
export const DarkTechShowroomBackdrop: React.FC<{
  panX?: number;
  mood?: DarkTechMood;
  blurred?: boolean;
}> = ({ panX = 0, mood = "amber", blurred = false }) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();

  const glowColor =
    mood === "red"
      ? "#EF4444"
      : mood === "emerald"
        ? "#10B981"
        : mood === "coach"
          ? "#34D399"
          : "#F59E0B";

  const spotPulse = 0.28 + Math.sin(frame * 0.045) * 0.05;
  const glareX = interpolate((frame % 180) / 180, [0, 1], [-260, 1340]);

  const bokehOrbs = [
    { x: 140, y: 310, r: 46, c: glowColor, s: 0.5 },
    { x: 920, y: 390, r: 58, c: "#10B981", s: 0.4 },
    { x: 240, y: 780, r: 34, c: "#F59E0B", s: 0.65 },
    { x: 860, y: 860, r: 42, c: glowColor, s: 0.55 },
    { x: 540, y: 520, r: 64, c: "#38BDF8", s: 0.35 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#070B14",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: blurred ? -16 : 0,
          filter: blurred ? "blur(6px)" : "none",
        }}
      >
        <svg
          width="1260"
          height="1920"
          viewBox="0 0 1260 1920"
          style={{ position: "absolute", left: -90 + panX * 0.55, top: 0 }}
        >
          <defs>
            <linearGradient id={`${uid}-obsidian`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#070B14" />
              <stop offset="52%" stopColor="#0C1324" />
              <stop offset="100%" stopColor="#050810" />
            </linearGradient>
            <radialGradient id={`${uid}-ambient`} cx="50%" cy="42%" r="55%">
              <stop offset="0%" stopColor={glowColor} stopOpacity="0.28" />
              <stop offset="55%" stopColor={glowColor} stopOpacity="0.08" />
              <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-slat`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#141B2D" />
              <stop offset="50%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id={`${uid}-spotCone`} x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor={glowColor} stopOpacity="0.44" />
              <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="1260" height="1920" fill={`url(#${uid}-obsidian)`} />
          <rect x="0" y="0" width="1260" height="1620" fill={`url(#${uid}-ambient)`} />

          {/* Architectural Dark Ceiling Cove */}
          <rect x="0" y="0" width="1260" height="136" fill="#03060C" />
          <rect x="0" y="136" width="1260" height="5" fill={glowColor} opacity="0.6" />

          {/* Acoustic Dark Architectural Wall Panels (Left & Right) */}
          <g opacity="0.88">
            {Array.from({ length: 10 }).map((_, i) => (
              <rect
                key={`ls-${i}`}
                x={36 + i * 26}
                y={150}
                width="14"
                height="1390"
                rx="3"
                fill={`url(#${uid}-slat)`}
              />
            ))}
            {Array.from({ length: 10 }).map((_, i) => (
              <rect
                key={`rs-${i}`}
                x={965 + i * 26}
                y={150}
                width="14"
                height="1390"
                rx="3"
                fill={`url(#${uid}-slat)`}
              />
            ))}
          </g>

          {/* Center Tech Smartphone Wall Display */}
          <g transform="translate(320 265)">
            <rect
              x="0"
              y="0"
              width="620"
              height="940"
              rx="28"
              fill="#0B1120"
              stroke="rgba(148, 163, 184, 0.22)"
              strokeWidth="4"
            />
            <rect x="28" y="24" width="564" height="5" rx="2.5" fill={glowColor} opacity="0.7" />
            <text
              x="310"
              y="88"
              textAnchor="middle"
              fill="#E2E8F0"
              fontSize="26"
              fontWeight="800"
              fontFamily="sans-serif"
              letterSpacing="5"
              opacity="0.7"
            >
              FLAGSHIP EXCHANGE DESK
            </text>

            {/* Sleek Glowing Shelf Strips */}
            {[220, 460, 700].map((sy, sIdx) => (
              <g key={`tech-shelf-${sIdx}`}>
                <rect x="34" y={sy + 122} width="552" height="10" rx="5" fill="#1E293B" />
                <rect x="44" y={sy + 118} width="532" height="3" rx="1.5" fill={glowColor} opacity="0.55" />
                {[0, 1, 2, 3].map((pIdx) => (
                  <g key={`p-${sIdx}-${pIdx}`} transform={`translate(${76 + pIdx * 124} ${sy + 16})`}>
                    <rect
                      x="0"
                      y="0"
                      width="72"
                      height="98"
                      rx="12"
                      fill="#111827"
                      stroke="rgba(255,255,255,0.22)"
                      strokeWidth="2.5"
                    />
                    <rect x="9" y="12" width="54" height="72" rx="6" fill="#070B14" />
                    <circle cx="22" cy="24" r="5" fill={glowColor} opacity="0.8" />
                  </g>
                ))}
              </g>
            ))}
          </g>

          {/* Left Glass Exit Door Outline */}
          <rect
            x="24"
            y="260"
            width="235"
            height="1220"
            rx="14"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="3"
          />
          <rect x="218" y="820" width="8" height="110" rx="4" fill={glowColor} opacity="0.7" />

          {/* Sweeping Subtle Glass Light Reflection */}
          <polygon
            points={`${glareX},0 ${glareX + 100},0 ${glareX - 240},1520 ${glareX - 340},1520`}
            fill="#FFFFFF"
            opacity="0.03"
          />

          {/* Recessed Ceiling Spotlights */}
          {[250, 630, 1010].map((cx, i) => (
            <g key={`spot-${i}`}>
              <ellipse cx={cx} cy="134" rx="34" ry="10" fill="#03060C" stroke={glowColor} strokeWidth="2" />
              <ellipse cx={cx} cy="136" rx="20" ry="6" fill={glowColor} opacity="0.85" />
              <polygon
                points={`${cx - 24},138 ${cx + 24},138 ${cx + 210},1380 ${cx - 210},1380`}
                fill={`url(#${uid}-spotCone)`}
                opacity={spotPulse}
              />
            </g>
          ))}
        </svg>

        {/* Depth-of-Field Bokeh Orbs */}
        {bokehOrbs.map((b, i) => {
          const dy = Math.sin(frame * 0.022 * b.s + i * 1.5) * 26;
          const dx = Math.cos(frame * 0.018 * b.s + i) * 16;
          return (
            <div
              key={`bk-${i}`}
              style={{
                position: "absolute",
                left: b.x + dx + panX * 0.35,
                top: b.y + dy,
                width: b.r * 2,
                height: b.r * 2,
                borderRadius: "50%",
                backgroundColor: b.c,
                opacity: 0.1,
                filter: "blur(18px)",
                pointerEvents: "none",
              }}
            />
          );
        })}
      </div>

      {/* Subtle Radial Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, rgba(0,0,0,0) 42%, rgba(2, 6, 23, 0.52) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Sleek Dark-Glass Reflective Counter & Floor Zone (bottom 418px)
 */
export const DarkGlassReflectiveCounter: React.FC<{
  panX?: number;
  accentColor?: string;
}> = ({ panX = 0, accentColor = "#10B981" }) => {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      style={{
        position: "absolute",
        left: -60 + panX * 1.15,
        right: -60 - panX * 1.15,
        bottom: 0,
        height: 418,
        zIndex: 18,
        pointerEvents: "none",
      }}
    >
      <svg
        width="1200"
        height="418"
        viewBox="0 0 1200 418"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <linearGradient id={`${uid}-topGlass`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id={`${uid}-darkBase`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B1120" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>

        {/* Reflective Dark Glass Top */}
        <polygon points="0,34 1200,34 1200,0 0,0" fill={`url(#${uid}-topGlass)`} />
        <rect x="0" y="34" width="1200" height="5" fill={accentColor} opacity="0.88" />
        <rect x="0" y="39" width="1200" height="379" fill={`url(#${uid}-darkBase)`} />

        {/* Subtle Showcase Phones & Floor Reflection Lines */}
        <rect x="60" y="54" width="1080" height="128" rx="14" fill="#0F172A" opacity="0.72" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
        {[160, 380, 600, 820, 1020].map((px, i) => (
          <g key={`showcase-${i}`} transform={`translate(${px} 76)`}>
            <rect x="-24" y="58" width="66" height="12" rx="4" fill="#1E293B" />
            <rect x="-12" y="4" width="42" height="58" rx="8" fill="#070B14" stroke={accentColor} strokeWidth="2" opacity="0.8" />
          </g>
        ))}

        {/* Diagonal Specular Reflections */}
        <polygon points="200,39 320,39 210,190 90,190" fill="#FFFFFF" opacity="0.05" />
        <polygon points="790,39 875,39 765,190 680,190" fill="#FFFFFF" opacity="0.04" />
      </svg>
    </div>
  );
};
