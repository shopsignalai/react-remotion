import React from "react";
import { useCurrentFrame } from "remotion";

const OUTLINE = "#0F172A";

type ElectronicsBackdropProps = {
  panX?: number;
  mood?: "standard" | "mistakePulse" | "emeraldGold" | "dimmed";
};

/**
 * Rich, glossy 2D illustrated Electronics & Mobile Showroom (1080x1080) with parallax depth:
 * - Far plane: slate architectural wall, glowing 65" LED TV, glass shelves w/ electric blue (#38BDF8) & warm white LED strips
 * - Mid plane: midnight slate & walnut wood counter, smartphone display pedestals, boxes, headphones, glossy tiled marble floor
 * - Foreground: overhead track spotlights with diagonal cones, glass showcase reflections, floating dust motes
 */
export const ElectronicsBackdrop: React.FC<ElectronicsBackdropProps> = ({
  panX = 0,
  mood = "standard",
}) => {
  const frame = useCurrentFrame();

  const ledShimmer = 0.85 + 0.15 * Math.sin(frame * 0.11);
  const pulseRed = 0.14 + 0.09 * Math.sin(frame * 0.25);

  const farOffset = panX * 0.45;
  const midOffset = panX * 0.85;
  const fgOffset = panX * 1.25;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
      {/* FAR PLANE: Showroom Wall + Glowing LED TV + Glass Shelves w/ Electric Blue LED Strips */}
      <svg
        width="1240"
        height="1080"
        viewBox="0 0 1240 1080"
        fill="none"
        style={{ position: "absolute", left: -80 + farOffset, top: 0 }}
      >
        <defs>
          <linearGradient id="elecWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="55%" stopColor="#334155" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="tvScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
          <linearGradient id="elecFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="spotCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF9C3" stopOpacity={0.32 * ledShimmer} />
            <stop offset="100%" stopColor="#FEF9C3" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Showroom Back Wall */}
        <rect x="0" y="0" width="1240" height="780" fill="url(#elecWall)" />

        {/* Subtle Architectural Wall Panels */}
        {[160, 420, 820, 1080].map((lx) => (
          <line key={lx} x1={lx} y1="0" x2={lx} y2="780" stroke="#0F172A" strokeWidth="2.5" opacity="0.35" />
        ))}

        {/* Electric Blue Ceiling Cove Strip */}
        <rect x="0" y="64" width="1240" height="6" fill="#38BDF8" opacity={0.8 * ledShimmer} />
        <rect x="0" y="70" width="1240" height="20" fill="#38BDF8" opacity="0.18" />

        {/* Wall-Mounted Glowing 65" LED TV (Center-Right Back) */}
        <g transform="translate(650 155)">
          <rect x="-14" y="-14" width="388" height="228" rx="18" fill="#38BDF8" opacity={0.22 * ledShimmer} />
          <rect x="0" y="0" width="360" height="200" rx="12" fill="#0B1120" stroke={OUTLINE} strokeWidth="4" />
          <rect x="12" y="12" width="336" height="176" rx="6" fill="url(#tvScreen)" />
          <path d="M12 135C110 85 215 160 348 80V188H12V135Z" fill="#FDE047" opacity="0.35" />
        </g>

        {/* Glass Display Shelves w/ Electric Blue & Warm White LED Strips (Left Back) */}
        <g transform="translate(110 155)">
          <rect
            x="0"
            y="0"
            width="360"
            height="430"
            rx="16"
            fill="#0F172A"
            fillOpacity="0.65"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="3"
          />
          {[128, 248, 368].map((sy, idx) => (
            <g key={sy}>
              {/* Glass Shelf + Electric Blue & Warm White LED Backlight */}
              <rect x="18" y={sy} width="324" height="10" rx="4" fill="#94A3B8" />
              <rect
                x="22"
                y={sy + 10}
                width="316"
                height="5"
                rx="2.5"
                fill={idx % 2 === 0 ? "#38BDF8" : "#FEF9C3"}
                opacity={0.9 * ledShimmer}
              />
              {/* Smartphone Retail Boxes & Headphones on Glass Shelves */}
              <rect
                x="40"
                y={sy - 62}
                width="52"
                height="62"
                rx="6"
                fill="#F8FAFC"
                stroke={OUTLINE}
                strokeWidth="2.5"
              />
              <rect x="48" y={sy - 50} width="36" height="18" rx="3" fill="#38BDF8" />
              <rect
                x="112"
                y={sy - 56}
                width="52"
                height="56"
                rx="6"
                fill="#E2E8F0"
                stroke={OUTLINE}
                strokeWidth="2.5"
              />
              {/* Over-Ear Headphones Display Stand */}
              <path
                d={`M220 ${sy - 14}C220 ${sy - 54} 276 ${sy - 54} 276 ${sy - 14}`}
                stroke="#F59E0B"
                strokeWidth="6"
                fill="none"
              />
              <rect x="212" y={sy - 26} width="14" height="22" rx="6" fill="#0F172A" />
              <rect x="270" y={sy - 26} width="14" height="22" rx="6" fill="#0F172A" />
            </g>
          ))}
        </g>

        {/* Glossy Reflective Light-Grey Tiled/Marble Floor */}
        <rect x="0" y="776" width="1240" height="304" fill="url(#elecFloor)" />
        <line x1="0" y1="776" x2="1240" y2="776" stroke={OUTLINE} strokeWidth="3.5" />
        <line x1="0" y1="862" x2="1240" y2="862" stroke="#F8FAFC" strokeWidth="2.5" opacity="0.75" />
        <line x1="0" y1="964" x2="1240" y2="964" stroke="#F8FAFC" strokeWidth="2.5" opacity="0.75" />
        {[170, 390, 620, 850, 1070].map((xb, i) => (
          <line
            key={i}
            x1={620 + (xb - 620) * 0.56}
            y1="776"
            x2={xb}
            y2="1080"
            stroke="#F8FAFC"
            strokeWidth="2.5"
            opacity="0.7"
          />
        ))}
        {/* Glossy Marble Light Reflections */}
        <ellipse cx="440" cy="900" rx="200" ry="40" fill="#FFFFFF" opacity="0.35" />
        <ellipse cx="860" cy="915" rx="190" ry="36" fill="#BAE6FD" opacity="0.3" />
      </svg>

      {/* MID PLANE: Midnight Slate & Walnut Counter + Smartphone Pedestals + Track Spotlights */}
      <svg
        width="1240"
        height="1080"
        viewBox="0 0 1240 1080"
        fill="none"
        style={{ position: "absolute", left: -80 + midOffset, top: 0 }}
      >
        {/* Overhead Track Rail & Diagonal Light Cones */}
        <rect x="140" y="18" width="960" height="10" rx="5" fill="#0B1120" />
        {[280, 620, 960].map((cx) => (
          <g key={cx}>
            <rect x={cx - 16} y="26" width="32" height="24" rx="6" fill="#0B1120" stroke="#475569" strokeWidth="2" />
            <polygon
              points={`${cx - 14},50 ${cx + 14},50 ${cx + 190},680 ${cx - 190},680`}
              fill="url(#spotCone)"
            />
          </g>
        ))}

        {/* Sleek Midnight Slate & Walnut Wood Counter (Center Back/Mid) */}
        <g transform="translate(390 565)">
          <rect
            x="0"
            y="0"
            width="460"
            height="210"
            rx="16"
            fill="#78350F"
            stroke={OUTLINE}
            strokeWidth="3"
          />
          {/* Walnut grain accent bands */}
          <rect x="24" y="42" width="190" height="135" rx="10" fill="#92400E" opacity="0.7" />
          <rect x="244" y="42" width="190" height="135" rx="10" fill="#92400E" opacity="0.7" />
          {/* Midnight Slate Countertop */}
          <rect
            x="-12"
            y="-16"
            width="484"
            height="30"
            rx="10"
            fill="#0F172A"
            stroke="#38BDF8"
            strokeOpacity="0.45"
            strokeWidth="2.5"
          />
          {/* Under-Counter Warm White LED Strip */}
          <rect x="22" y="196" width="416" height="6" rx="3" fill="#FEF9C3" opacity={0.85 * ledShimmer} />

          {/* Display Pedestals Holding Smartphones on Counter */}
          {[74, 210, 346].map((px) => (
            <g key={px} transform={`translate(${px} -58)`}>
              <rect x="0" y="34" width="42" height="10" rx="3" fill="#334155" stroke={OUTLINE} strokeWidth="2" />
              <rect x="10" y="0" width="22" height="36" rx="4" fill="#0B1120" stroke={OUTLINE} strokeWidth="2" />
              <rect x="12.5" y="3" width="17" height="28" rx="2" fill="#38BDF8" opacity="0.85" />
            </g>
          ))}
        </g>

        {/* Left Display Pedestal */}
        <g transform="translate(150 615)">
          <rect x="0" y="0" width="88" height="162" rx="12" fill="#1E293B" stroke={OUTLINE} strokeWidth="3" />
          <rect x="-6" y="-10" width="100" height="18" rx="6" fill="#38BDF8" opacity="0.85" />
          {/* Smartphone on Pedestal */}
          <rect x="30" y="-48" width="28" height="42" rx="5" fill="#0B1120" stroke={OUTLINE} strokeWidth="2.5" />
          <rect x="34" y="-43" width="20" height="32" rx="2.5" fill="#FDE047" opacity="0.85" />
        </g>
      </svg>

      {/* FOREGROUND PLANE: Subtle Glass Showcase Edge + Ambient Floating Dust Motes */}
      <svg
        width="1240"
        height="1080"
        viewBox="0 0 1240 1080"
        fill="none"
        style={{ position: "absolute", left: -80 + fgOffset, top: 0 }}
      >
        {/* Left Translucent Glass Edge Accent */}
        <rect x="64" y="130" width="38" height="720" fill="#BAE6FD" opacity="0.18" />
        <polygon points="64,130 102,130 64,340" fill="#FFFFFF" opacity="0.35" />
      </svg>

      {/* Mood Atmosphere Overlays */}
      {mood === "mistakePulse" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at center, rgba(244, 63, 94, ${pulseRed * 0.6}) 0%, rgba(220, 38, 38, ${pulseRed}) 100%)`,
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
              "radial-gradient(circle at 55% 40%, rgba(254, 240, 138, 0.28) 0%, rgba(16, 185, 129, 0.16) 65%, rgba(15, 23, 42, 0.06) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
      {mood === "dimmed" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backdropFilter: "blur(7px)",
            backgroundColor: "rgba(11, 17, 32, 0.56)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
