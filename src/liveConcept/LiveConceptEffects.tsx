import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const OUTLINE = "#0F172A";

/**
 * Full 1080x1080 2D cartoon Indian electronics showroom environment.
 * Mood "day" = bright light-blue walls + sunny city skyline.
 * Mood "evening" = dimmed twilight showroom mood for CCTV & walk-out mystery.
 */
export const CartoonShowroomBg: React.FC<{
  mood?: "day" | "evening";
  parallaxX?: number;
  showExitDoor?: boolean;
}> = ({ mood = "day", parallaxX = 0, showExitDoor = false }) => {
  const isEvening = mood === "evening";
  const wallTop = isEvening ? "#1E293B" : "#93C5FD";
  const wallBottom = isEvening ? "#334155" : "#E0F2FE";
  const floorColor = isEvening ? "#475569" : "#FEF3C7";
  const floorLine = isEvening ? "#334155" : "#FDE68A";
  const skyTop = isEvening ? "#0F172A" : "#38BDF8";
  const skyBot = isEvening ? "#312E81" : "#BAE6FD";
  const buildingColor = isEvening ? "#1E293B" : "#64748B";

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
          <linearGradient id={`wall-${mood}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={wallTop} />
            <stop offset="100%" stopColor={wallBottom} />
          </linearGradient>
          <linearGradient id={`sky-${mood}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="100%" stopColor={skyBot} />
          </linearGradient>
        </defs>

        {/* Showroom Back Wall */}
        <rect x="0" y="0" width="1080" height="790" fill={`url(#wall-${mood})`} />

        {/* Ceiling Beam & Hanging Pendant Lamps */}
        <rect x="0" y="0" width="1080" height="34" fill={isEvening ? "#0F172A" : "#1E293B"} />
        {[260, 540, 820].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="34" x2={cx} y2="76" stroke={OUTLINE} strokeWidth="4" />
            <path
              d={`M${cx - 34} 102C${cx - 30} 74 ${cx + 30} 74 ${cx + 34} 102H${cx - 34}Z`}
              fill="#FACC15"
              stroke={OUTLINE}
              strokeWidth="4"
            />
            {!isEvening && (
              <polygon
                points={`${cx - 28},102 ${cx + 28},102 ${cx + 120},420 ${cx - 120},420`}
                fill="#FEF9C3"
                opacity="0.28"
              />
            )}
          </g>
        ))}

        {/* Large Glass Storefront Window with City Skyline Outside */}
        <g transform="translate(610 120)">
          <rect
            x="0"
            y="0"
            width="410"
            height="480"
            rx="14"
            fill={`url(#sky-${mood})`}
            stroke={OUTLINE}
            strokeWidth="5"
          />
          {/* Sun or Moon outside */}
          <circle
            cx="330"
            cy="78"
            r="34"
            fill={isEvening ? "#E2E8F0" : "#FACC15"}
            opacity={isEvening ? 0.85 : 0.95}
          />
          {/* City Skyline */}
          <rect x="16" y="290" width="76" height="188" fill={buildingColor} />
          <rect x="104" y="230" width="84" height="248" fill={buildingColor} />
          <rect x="200" y="265" width="72" height="213" fill={buildingColor} />
          <rect x="284" y="205" width="110" height="273" fill={buildingColor} />
          {/* Little Window Lights */}
          {isEvening &&
            [248, 286, 324, 362].map((wy) => (
              <g key={wy} fill="#FACC15" opacity="0.75">
                <rect x="122" y={wy} width="16" height="16" rx="2" />
                <rect x="152" y={wy} width="16" height="16" rx="2" />
                <rect x="306" y={wy - 20} width="18" height="18" rx="2" />
                <rect x="342" y={wy - 20} width="18" height="18" rx="2" />
              </g>
            ))}
          {/* Diagonal Glass Glare + Window Crossbars */}
          <polygon points="18,18 96,18 18,220" fill="#FFFFFF" opacity="0.22" />
          <line x1="205" y1="0" x2="205" y2="480" stroke={OUTLINE} strokeWidth="5" />
          <line x1="0" y1="240" x2="410" y2="240" stroke={OUTLINE} strokeWidth="4" />
        </g>

        {/* Left Wall LED TV Display Rack */}
        <g transform="translate(52 140)">
          <rect
            x="0"
            y="0"
            width="490"
            height="355"
            rx="16"
            fill={isEvening ? "#1E293B" : "#FFFFFF"}
            stroke={OUTLINE}
            strokeWidth="5"
          />
          {/* Big QLED Display */}
          <rect
            x="24"
            y="24"
            width="265"
            height="168"
            rx="10"
            fill={isEvening ? "#0F172A" : "#1E293B"}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <rect
            x="36"
            y="36"
            width="241"
            height="144"
            rx="6"
            fill={isEvening ? "#1E3A8A" : "#38BDF8"}
            opacity={isEvening ? 0.65 : 0.9}
          />
          {/* Yellow Accent Wave Inside Display */}
          <path
            d="M36 140C86 110 156 156 277 94V180H36V140Z"
            fill="#FACC15"
            opacity={isEvening ? 0.25 : 0.5}
          />

          {/* Second TV */}
          <rect
            x="312"
            y="34"
            width="154"
            height="112"
            rx="9"
            fill="#1E293B"
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <rect
            x="322"
            y="44"
            width="134"
            height="92"
            rx="5"
            fill={isEvening ? "#312E81" : "#818CF8"}
          />

          {/* Wooden Display Shelf */}
          <rect
            x="20"
            y="224"
            width="450"
            height="22"
            rx="6"
            fill="#D97706"
            stroke={OUTLINE}
            strokeWidth="4"
          />
          {/* Demo Electronics Boxes on Shelf */}
          <rect
            x="38"
            y="262"
            width="115"
            height="72"
            rx="10"
            fill="#F1F5F9"
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <rect
            x="176"
            y="262"
            width="125"
            height="72"
            rx="10"
            fill="#DBEAFE"
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <rect
            x="324"
            y="262"
            width="128"
            height="72"
            rx="10"
            fill="#FEF9C3"
            stroke={OUTLINE}
            strokeWidth="4"
          />
        </g>

        {/* Potted Plant Beside Display Rack */}
        <g transform="translate(520 555)">
          <path
            d="M28 78C10 56 12 24 34 14C46 28 46 58 38 78Z"
            fill={isEvening ? "#15803D" : "#22C55E"}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path
            d="M42 78C38 42 54 12 74 4C78 28 66 56 50 78Z"
            fill={isEvening ? "#166534" : "#16A34A"}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path
            d="M52 78C66 54 88 42 98 50C92 70 72 80 56 82Z"
            fill={isEvening ? "#15803D" : "#22C55E"}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <path
            d="M24 78H78L70 144H32L24 78Z"
            fill="#EA580C"
            stroke={OUTLINE}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>

        {/* Optional Exit Door Frame on Right */}
        {showExitDoor && (
          <g transform="translate(888 330)">
            <rect
              x="0"
              y="0"
              width="148"
              height="460"
              rx="12"
              fill="#FEE2E2"
              stroke={OUTLINE}
              strokeWidth="5"
            />
            <rect x="28" y="24" width="92" height="40" rx="8" fill="#DC2626" />
            <text
              x="74"
              y="52"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="22"
              fontWeight="900"
            >
              EXIT →
            </text>
          </g>
        )}

        {/* Showroom Perspective Tiled Floor */}
        <rect x="0" y="786" width="1080" height="294" fill={floorColor} />
        <line x1="0" y1="786" x2="1080" y2="786" stroke={OUTLINE} strokeWidth="5" />
        <line x1="0" y1="866" x2="1080" y2="866" stroke={floorLine} strokeWidth="3.5" />
        <line x1="0" y1="966" x2="1080" y2="966" stroke={floorLine} strokeWidth="3.5" />
        {[140, 320, 540, 760, 940].map((xb, i) => (
          <line
            key={i}
            x1={540 + (xb - 540) * 0.58}
            y1="786"
            x2={xb}
            y2="1080"
            stroke={floorLine}
            strokeWidth="3.5"
          />
        ))}

        {/* Wooden Retail Reception Counter */}
        {!showExitDoor && (
          <g transform="translate(650 676)">
            <rect
              x="0"
              y="0"
              width="340"
              height="185"
              rx="14"
              fill="#F59E0B"
              stroke={OUTLINE}
              strokeWidth="5"
            />
            <rect
              x="-12"
              y="-14"
              width="364"
              height="32"
              rx="10"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="5"
            />
            <rect x="36" y="42" width="120" height="106" rx="10" fill="#D97706" opacity="0.55" />
            <rect x="184" y="42" width="120" height="106" rx="10" fill="#D97706" opacity="0.55" />
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * Beat 3A / 3B: Fresh hopeful blue-to-cream showroom gradient + soft sparkles.
 */
export const CartoonHopefulShowroomBg: React.FC = () => {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <svg width="1080" height="1080" viewBox="0 0 1080 1080" fill="none">
        <defs>
          <linearGradient id="hopefulGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BFDBFE" />
            <stop offset="58%" stopColor="#EFF6FF" />
            <stop offset="100%" stopColor="#FEF9C3" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1080" fill="url(#hopefulGrad)" />
        {/* Soft Architectural Showroom Arches */}
        <path
          d="M110 800V340C110 218 208 120 330 120C452 120 550 218 550 340V800H110Z"
          fill="#FFFFFF"
          opacity="0.45"
        />
        <path
          d="M570 800V380C570 280 650 200 750 200C850 200 930 280 930 380V800H570Z"
          fill="#FFFFFF"
          opacity="0.38"
        />
        {/* Ground Floor */}
        <rect x="0" y="790" width="1080" height="290" fill="#FEF3C7" />
        <line x1="0" y1="790" x2="1080" y2="790" stroke={OUTLINE} strokeWidth="5" />
      </svg>
    </div>
  );
};

/**
 * Beat 3C / 4A: Crisp warm sunrise / morning office backdrop.
 */
export const CartoonSunriseOfficeBg: React.FC = () => {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <svg width="1080" height="1080" viewBox="0 0 1080 1080" fill="none">
        <defs>
          <linearGradient id="sunriseOffice" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="48%" stopColor="#FEF9C3" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1080" fill="url(#sunriseOffice)" />
        {/* Warm Morning Office Window & Horizon Glow */}
        <circle cx="540" cy="420" r="240" fill="#FACC15" opacity="0.24" />
        <rect
          x="130"
          y="160"
          width="820"
          height="500"
          rx="20"
          fill="#FFFFFF"
          opacity="0.4"
          stroke={OUTLINE}
          strokeWidth="4"
          strokeOpacity="0.25"
        />
        <rect x="0" y="830" width="1080" height="250" fill="#FDE68A" opacity="0.6" />
        <line x1="0" y1="830" x2="1080" y2="830" stroke={OUTLINE} strokeWidth="4" strokeOpacity="0.35" />
      </svg>
    </div>
  );
};

/**
 * Beat 4B: Bright sunrise gradient with subtle rotating sunrays & sparkles.
 */
export const CartoonSunriseRaysBg: React.FC = () => {
  const frame = useCurrentFrame();
  const rot = frame * 0.25;

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}>
      <svg width="1080" height="1080" viewBox="0 0 1080 1080" fill="none">
        <defs>
          <linearGradient id="sunriseRaysBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#FEF9C3" />
            <stop offset="100%" stopColor="#DCFCE7" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1080" fill="url(#sunriseRaysBg)" />
        <g transform={`translate(540 460) rotate(${rot})`}>
          {Array.from({ length: 12 }, (_, idx) => (
            <polygon
              key={idx}
              points="0,0 -55,-760 55,-760"
              fill="#FFFFFF"
              opacity="0.28"
              transform={`rotate(${idx * 30})`}
            />
          ))}
        </g>
        <rect x="0" y="860" width="1080" height="220" fill="#BBF7D0" />
        <line x1="0" y1="860" x2="1080" y2="860" stroke={OUTLINE} strokeWidth="5" />
      </svg>
    </div>
  );
};

const STARS = [
  { x: 95, y: 120, r: 5 },
  { x: 210, y: 80, r: 7 },
  { x: 340, y: 185, r: 4 },
  { x: 470, y: 90, r: 6 },
  { x: 640, y: 110, r: 5 },
  { x: 780, y: 76, r: 8 },
  { x: 940, y: 145, r: 5 },
  { x: 140, y: 310, r: 6 },
  { x: 910, y: 340, r: 6 },
  { x: 80, y: 610, r: 5 },
  { x: 975, y: 650, r: 7 },
  { x: 180, y: 890, r: 6 },
  { x: 360, y: 960, r: 5 },
  { x: 720, y: 940, r: 7 },
  { x: 920, y: 880, r: 5 },
  { x: 540, y: 990, r: 4 },
] as const;

/**
 * Beats 5A & 5B: Dramatic Dark Starry Night Sky (#0F172A -> #1E293B).
 */
export const CartoonStarryNightBg: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <svg width="1080" height="1080" viewBox="0 0 1080 1080" fill="none">
        <defs>
          <linearGradient id="nightGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <radialGradient id="nightGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1080" fill="url(#nightGrad)" />
        <circle cx="540" cy="520" r="460" fill="url(#nightGlow)" />
        {STARS.map((s, idx) => {
          const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.1 + idx * 0.9));
          return (
            <g key={idx} transform={`translate(${s.x} ${s.y})`} opacity={twinkle}>
              <path
                d={`M0 ${-s.r * 2}L${s.r * 0.5} ${-s.r * 0.5}L${s.r * 2} 0L${s.r * 0.5} ${s.r * 0.5}L0 ${s.r * 2}L${-s.r * 0.5} ${s.r * 0.5}L${-s.r * 2} 0L${-s.r * 0.5} ${-s.r * 0.5}Z`}
                fill={idx % 3 === 0 ? "#FACC15" : "#FFFFFF"}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

type BeatTransitionProps = {
  direction?: "left" | "right" | "up";
  beatStart?: number;
  beatDuration: number;
  children: React.ReactNode;
};

/**
 * Snappy 6-frame directional slide + slight camera zoom pulse (1.0 -> 1.04 -> 1.0).
 */
export const BeatTransition: React.FC<BeatTransitionProps> = ({
  direction = "left",
  beatStart = 0,
  beatDuration,
  children,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - beatStart);

  const inProgress = interpolate(local, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const outProgress = interpolate(
    local,
    [Math.max(0, beatDuration - 5), beatDuration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    },
  );

  const pulseZoom = interpolate(local, [0, 6, 15], [0.97, 1.04, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const slideOffset = interpolate(inProgress, [0, 1], [48, 0]);
  const exitOffset = interpolate(outProgress, [0, 1], [-28, 0]);

  const tx =
    direction === "left"
      ? slideOffset + exitOffset
      : direction === "right"
        ? -slideOffset - exitOffset
        : 0;
  const ty = direction === "up" ? slideOffset + exitOffset : 0;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        opacity: Math.min(inProgress, outProgress),
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${pulseZoom})`,
      }}
    >
      {children}
    </div>
  );
};

const SPARKLE_SPOTS = [
  { x: 14, y: 20, dx: -24, dy: -46, size: 14, color: "#FACC15" },
  { x: 86, y: 18, dx: 26, dy: -42, size: 14, color: "#2563EB" },
  { x: 20, y: 72, dx: -30, dy: -36, size: 12, color: "#16A34A" },
  { x: 82, y: 74, dx: 28, dy: -38, size: 14, color: "#FACC15" },
  { x: 50, y: 14, dx: 4, dy: -48, size: 16, color: "#16A34A" },
  { x: 32, y: 16, dx: -16, dy: -44, size: 12, color: "#FACC15" },
  { x: 68, y: 15, dx: 16, dy: -46, size: 12, color: "#2563EB" },
  { x: 90, y: 46, dx: 24, dy: -30, size: 14, color: "#16A34A" },
] as const;

export const CartoonSparkles: React.FC<{ startFrame?: number }> = ({
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  if (f < 0) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 3,
      }}
    >
      {SPARKLE_SPOTS.map((p, idx) => {
        const cycle = (f + idx * 8) % 62;
        const t = cycle / 62;
        const xOff = interpolate(t, [0, 1], [0, p.dx]);
        const yOff = interpolate(t, [0, 1], [0, p.dy]);
        const op = interpolate(t, [0, 0.2, 0.8, 1], [0, 0.95, 0.9, 0]);
        const rot = cycle * 6 + idx * 20;

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              opacity: op,
              transform: `translate(${xOff}px, ${yOff}px) rotate(${rot}deg)`,
            }}
          >
            <svg width={p.size + 6} height={p.size + 6} viewBox="0 0 18 18" fill="none">
              <path
                d="M9 0L11.2 6.8L18 9L11.2 11.2L9 18L6.8 11.2L0 9L6.8 6.8L9 0Z"
                fill={p.color}
                stroke={OUTLINE}
                strokeWidth="1.2"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
};
