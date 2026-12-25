import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { monoFont, sansFont } from "../fonts";
import {
  CINEMATIC_SPRING,
  type StorySubtitlePhrase,
} from "./storyData";

export type ShowroomMood = "day" | "evening" | "bright";

/* -------------------------------------------------------------------------- */
/* Subtle Animated Film Grain & Cinema Vignette (opacity: 0.035)              */
/* -------------------------------------------------------------------------- */
export const CinemaFilmOverlay: React.FC<{
  readonly tensionPulse?: number;
}> = ({ tensionPulse = 0 }) => {
  const frame = useCurrentFrame();
  // Deterministic subtle grain shift without jarring flicker
  const grainX = (frame * 17) % 90;
  const grainY = (frame * 29) % 90;

  return (
    <AbsoluteFill className="pointer-events-none" style={{ zIndex: 45 }}>
      {/* Soft Radial Edge Vignette (Outer edges only, never darkening center subjects) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            tensionPulse > 0
              ? `radial-gradient(circle at 50% 48%, rgba(15, 23, 42, 0) 64%, rgba(239, 68, 68, ${0.1 + tensionPulse * 0.14}) 100%)`
              : "radial-gradient(circle at 50% 48%, rgba(15, 23, 42, 0) 66%, rgba(2, 6, 23, 0.24) 100%)",
        }}
      />

      {/* Fine Animated Film Grain */}
      <svg
        width="100%"
        height="100%"
        className="absolute inset-0"
        style={{ opacity: 0.035 }}
      >
        <filter id="cinema-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            seed={(frame % 12) + 1}
            stitchTiles="stitch"
          />
        </filter>
        <rect
          x={-grainX}
          y={-grainY}
          width="1260"
          height="2100"
          filter="url(#cinema-grain)"
        />
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Background Architecture Layer (Softly Defocused Showroom Backdrop)         */
/* -------------------------------------------------------------------------- */
export const ShowroomBackgroundLayer: React.FC<{
  readonly mood?: ShowroomMood;
  readonly blurPx?: number;
  readonly zoomScale?: number;
  readonly panX?: number;
  readonly panY?: number;
}> = ({
  mood = "day",
  blurPx = 2,
  zoomScale = 1,
  panX = 0,
  panY = 0,
}) => {
  const frame = useCurrentFrame();
  const isEvening = mood === "evening";
  const isBright = mood === "bright";

  // Slow ambient LED TV gradient animation
  const tvWaveShift = Math.sin(frame * 0.06) * 28;
  const tvPulse = 0.72 + 0.28 * Math.sin(frame * 0.08);

  // Background moves slightly slower (0.72x) for multi-layer parallax
  const bgPanX = panX * 0.72;
  const bgPanY = panY * 0.72;
  const bgZoom = 1 + (zoomScale - 1) * 0.78;

  const wallTop = isEvening ? "#243247" : isBright ? "#E2E8F0" : "#CBD5E1";
  const wallBottom = isEvening ? "#1B2638" : isBright ? "#CBD5E1" : "#94A3B8";

  return (
    <AbsoluteFill
      style={{ overflow: "hidden", backgroundColor: "#0F172A", zIndex: 1 }}
    >
      <div
        className="absolute inset-0"
        style={{
          transformOrigin: "50% 48%",
          transform: `translate3d(${bgPanX}px, ${bgPanY}px, 0px) scale(${bgZoom})`,
          filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
        }}
      >
        <svg
          viewBox="0 0 1080 1920"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="cin-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={wallTop} />
              <stop offset="100%" stopColor={wallBottom} />
            </linearGradient>
            <linearGradient id="cin-wood-slats" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isEvening ? "#1E1B18" : "#5C4033"}
                stopOpacity={isEvening ? "0.7" : "0.85"}
              />
              <stop
                offset="100%"
                stopColor={isEvening ? "#0F0D0C" : "#3E2723"}
                stopOpacity="0.9"
              />
            </linearGradient>
            <radialGradient id="cin-spot" cx="50%" cy="6%" r="70%">
              <stop
                offset="0%"
                stopColor={isEvening ? "#F59E0B" : "#FEF3C7"}
                stopOpacity={isEvening ? "0.22" : "0.55"}
              />
              <stop
                offset="55%"
                stopColor={isEvening ? "#F59E0B" : "#FDE68A"}
                stopOpacity={isEvening ? "0.06" : "0.14"}
              />
              <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cin-qled-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="50%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
            <linearGradient id="cin-qled-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#065F46" />
              <stop offset="50%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="cin-steel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={isEvening ? "#334155" : "#64748B"} />
              <stop offset="32%" stopColor={isEvening ? "#64748B" : "#E2E8F0"} />
              <stop offset="68%" stopColor={isEvening ? "#475569" : "#CBD5E1"} />
              <stop offset="100%" stopColor={isEvening ? "#1E293B" : "#475569"} />
            </linearGradient>
            <linearGradient id="cin-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isEvening ? "#090E1A" : "#1E293B"} />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>

          {/* Back Showroom Wall */}
          <rect width="1080" height="1260" fill="url(#cin-wall)" />

          {/* Architectural Acoustic Wood Slat Feature Wall Behind TVs */}
          <rect
            x="284"
            y="340"
            width="736"
            height="540"
            rx="16"
            fill={isEvening ? "#090E1A" : "#1E293B"}
          />
          {Array.from({ length: 24 }).map((_, idx) => (
            <rect
              key={idx}
              x={300 + idx * 30}
              y="355"
              width="14"
              height="510"
              rx="3"
              fill="url(#cin-wood-slats)"
            />
          ))}

          {/* Recessed Ceiling Cove & Warm Spotlight Cones */}
          <rect x="0" y="0" width="1080" height="68" fill="#0B1120" />
          {[210, 540, 870].map((lx) => (
            <g key={lx}>
              <rect
                x={lx - 32}
                y="48"
                width="64"
                height="24"
                rx="8"
                fill="#1E293B"
              />
              <ellipse
                cx={lx}
                cy="72"
                rx="22"
                ry="7"
                fill={isEvening ? "#F59E0B" : "#FEF08A"}
              />
              <polygon
                points={`${lx - 22},74 ${lx + 22},74 ${lx + 240},1220 ${lx - 240},1220`}
                fill="url(#cin-spot)"
              />
            </g>
          ))}

          {/* Split AC Units Mounted on Upper Wall */}
          {[
            { x: 90, temp: "24°C" },
            { x: 705, temp: "18°C" },
          ].map((ac) => (
            <g key={ac.x}>
              <rect
                x={ac.x}
                y="246"
                width="285"
                height="74"
                rx="16"
                fill={isEvening ? "#CBD5E1" : "#FFFFFF"}
                stroke="#94A3B8"
                strokeWidth="2.5"
              />
              <rect
                x={ac.x + 18}
                y="298"
                width="249"
                height="9"
                rx="4.5"
                fill="#1E293B"
              />
              <rect
                x={ac.x + 214}
                y="262"
                width="48"
                height="18"
                rx="5"
                fill="#0F172A"
              />
              <text
                x={ac.x + 238}
                y="275"
                textAnchor="middle"
                fill="#38BDF8"
                fontFamily={monoFont}
                fontSize="11"
                fontWeight="700"
              >
                {ac.temp}
              </text>
            </g>
          ))}

          {/* 55" QLED & 65" OLED Wall-Mounted TVs Playing Ambient Cinema Gradients */}
          {/* Ambient Backlight Glow */}
          <ellipse
            cx="478"
            cy="515"
            rx="175"
            ry="110"
            fill="#2563EB"
            opacity={isEvening ? 0.22 : 0.34}
          />
          <ellipse
            cx="815"
            cy="515"
            rx="160"
            ry="105"
            fill="#16A34A"
            opacity={isEvening ? 0.16 : 0.25}
          />

          {/* 55" QLED TV */}
          <g>
            <rect
              x="326"
              y="416"
              width="304"
              height="184"
              rx="10"
              fill="#020617"
              stroke="#475569"
              strokeWidth="4"
            />
            <rect
              x="336"
              y="426"
              width="284"
              height="164"
              rx="6"
              fill="url(#cin-qled-1)"
              opacity={isEvening ? 0.72 : 0.96}
            />
            {/* Ambient animated wave inside TV screen */}
            <circle
              cx={440 + tvWaveShift}
              cy="508"
              r="54"
              fill="#38BDF8"
              opacity={0.28 * tvPulse}
            />
            <polygon
              points="336,426 485,426 392,590 336,590"
              fill="#FFFFFF"
              opacity="0.12"
            />
            {/* Illuminated Price Placard */}
            <rect
              x="352"
              y="618"
              width="252"
              height="38"
              rx="9"
              fill="#0F172A"
              stroke="#3B82F6"
              strokeWidth="1.5"
            />
            <text
              x="418"
              y="642"
              textAnchor="middle"
              fill="#93C5FD"
              fontFamily={monoFont}
              fontSize="14"
              fontWeight="700"
            >
              55&quot; QLED
            </text>
            <text
              x="542"
              y="642"
              textAnchor="middle"
              fill="#86EFAC"
              fontFamily={monoFont}
              fontSize="14"
              fontWeight="700"
            >
              ₹48,990 · EMI
            </text>
          </g>

          {/* 65" OLED TV */}
          <g>
            <rect
              x="662"
              y="416"
              width="298"
              height="184"
              rx="10"
              fill="#020617"
              stroke="#475569"
              strokeWidth="4"
            />
            <rect
              x="672"
              y="426"
              width="278"
              height="164"
              rx="6"
              fill="url(#cin-qled-2)"
              opacity={isEvening ? 0.65 : 0.92}
            />
            <circle
              cx={812 - tvWaveShift * 0.7}
              cy="508"
              r="52"
              fill="#34D399"
              opacity={0.26 * tvPulse}
            />
            <rect
              x="690"
              y="618"
              width="240"
              height="38"
              rx="9"
              fill="#0F172A"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <text
              x="810"
              y="642"
              textAnchor="middle"
              fill="#E2E8F0"
              fontFamily={monoFont}
              fontSize="14"
              fontWeight="700"
            >
              65&quot; 4K · 0% DOWNPAYMENT
            </text>
          </g>

          {/* Floating Display Shelf under TVs */}
          <rect x="304" y="698" width="676" height="20" rx="6" fill="#334155" />

          {/* Stainless-Steel Refrigerator Line (Left Wall) */}
          <g>
            {/* Primary Double-Door Fridge */}
            <rect
              x="44"
              y="435"
              width="196"
              height="525"
              rx="16"
              fill="url(#cin-steel)"
              stroke="#475569"
              strokeWidth="3"
            />
            <line
              x1="44"
              y1="628"
              x2="240"
              y2="628"
              stroke="#334155"
              strokeWidth="4"
            />
            {/* Ice/Temp Display Panel */}
            <rect
              x="162"
              y="495"
              width="42"
              height="82"
              rx="8"
              fill="#0F172A"
            />
            <text
              x="183"
              y="526"
              textAnchor="middle"
              fill="#38BDF8"
              fontFamily={monoFont}
              fontSize="11"
              fontWeight="700"
            >
              3°C
            </text>
            {/* Recessed Chrome Handles */}
            <rect
              x="214"
              y="495"
              width="10"
              height="96"
              rx="5"
              fill="#1E293B"
            />
            <rect
              x="214"
              y="664"
              width="10"
              height="148"
              rx="5"
              fill="#1E293B"
            />
            {/* Energy Star Sticker */}
            <rect
              x="68"
              y="464"
              width="56"
              height="34"
              rx="6"
              fill="#2563EB"
            />
            <text
              x="96"
              y="486"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={monoFont}
              fontSize="13"
              fontWeight="700"
            >
              5★ INV
            </text>
          </g>

          {/* Glossy Showroom Floor */}
          <rect x="0" y="1235" width="1080" height="685" fill="url(#cin-floor)" />
          {[0, 180, 360, 540, 720, 900, 1080].map((fx) => (
            <line
              key={fx}
              x1={fx}
              y1="1235"
              x2={540 + (fx - 540) * 1.7}
              y2="1920"
              stroke="#334155"
              strokeWidth="2"
              opacity="0.35"
            />
          ))}
        </svg>
      </div>

      {/* Subtle Atmospheric Evening Tint Strictly Inside Backdrop Behind Characters */}
      {isEvening ? (
        <AbsoluteFill
          className="pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(15, 23, 42, 0.12) 0%, rgba(30, 41, 59, 0.24) 100%)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Foreground Parallax Glass Billing Counter (Cool LED Specular Reflections)  */
/* -------------------------------------------------------------------------- */
export const ShowroomCounterForeground: React.FC<{
  readonly mood?: ShowroomMood;
  readonly panX?: number;
  readonly zoomScale?: number;
  readonly blurPx?: number;
}> = ({ mood = "day", panX = 0, zoomScale = 1, blurPx = 0 }) => {
  const isEvening = mood === "evening";
  // Foreground moves slightly faster (1.18x) than midground for true depth parallax
  const fgPanX = panX * 1.18;
  const fgScale = 1 + (zoomScale - 1) * 1.1;

  return (
    <div
      className="pointer-events-none absolute inset-x-0"
      style={{
        top: 1296,
        height: 624,
        zIndex: 20,
        transformOrigin: "50% 0%",
        transform: `translate3d(${fgPanX}px, 0px, 0px) scale(${fgScale})`,
        filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
      }}
    >
      {/* Reflective Frosted Glass Counter Top */}
      <div
        className="mx-auto flex flex-col overflow-hidden rounded-t-[26px]"
        style={{
          width: 960,
          height: 36,
          background:
            "linear-gradient(90deg, rgba(186,230,253,0.45) 0%, rgba(255,255,255,0.72) 48%, rgba(147,197,253,0.48) 100%)",
          backdropFilter: "blur(6px)",
          borderTop: "2px solid rgba(255, 255, 255, 0.78)",
          boxShadow: isEvening
            ? "0 -4px 26px rgba(37, 99, 235, 0.25)"
            : "0 -6px 32px rgba(56, 189, 248, 0.34)",
        }}
      >
        {/* Cool LED TV Screen Specular Bounce Reflection */}
        <div
          className="h-full w-64"
          style={{
            marginLeft: 280,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.34) 50%, transparent 100%)",
          }}
        />
      </div>

      {/* Counter Cabinet Base */}
      <div
        className="mx-auto flex flex-col items-center pt-5 shadow-2xl"
        style={{
          width: 924,
          height: 320,
          background:
            "linear-gradient(180deg, #0F172A 0%, #090E1A 100%)",
          borderLeft: "1px solid rgba(255, 255, 255, 0.1)",
          borderRight: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        {/* Recessed LED Accent Bar */}
        <div
          className="h-1.5 w-[820px] rounded-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(37,99,235,0.35) 0%, #3B82F6 50%, rgba(22,163,74,0.4) 100%)",
            opacity: isEvening ? 0.55 : 0.9,
          }}
        />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Instagram Reel Lower-Third Captions (bottom: 360px, maxWidth: 820px)       */
/* -------------------------------------------------------------------------- */
export const StorySubtitles: React.FC<{
  readonly phrases: readonly StorySubtitlePhrase[];
}> = ({ phrases }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activePhrase = phrases.find(
    (p) => frame >= p.startFrame && frame <= p.endFrame,
  );

  if (!activePhrase) {
    return null;
  }

  const phraseIn = spring({
    frame: Math.max(0, frame - activePhrase.startFrame),
    fps,
    config: CINEMATIC_SPRING,
  });

  const fadeOut = interpolate(
    frame,
    [activePhrase.endFrame - 6, activePhrase.endFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      className="pointer-events-none absolute inset-x-0 flex justify-center"
      style={{
        bottom: 360,
        zIndex: 60,
        opacity: Math.min(phraseIn, fadeOut),
        transform: `translateY(${(1 - phraseIn) * 14}px)`,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 rounded-2xl px-6 py-3.5 shadow-2xl"
        style={{
          maxWidth: 820,
          backgroundColor: "rgba(15, 23, 42, 0.82)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 18px 44px rgba(2, 6, 23, 0.48)",
        }}
      >
        {activePhrase.words.map((word, index) => {
          const isSpoken = frame >= word.startFrame;
          const isActive = frame >= word.startFrame && frame <= word.endFrame;

          const activePop = isActive
            ? spring({
                frame: Math.max(0, frame - word.startFrame),
                fps,
                config: { damping: 14, stiffness: 220, mass: 0.6 },
              })
            : 1;

          const pillBg = word.tone === "emerald" ? "#16A34A" : "#2563EB";

          return (
            <span
              key={`${activePhrase.startFrame}-${index}-${word.text}`}
              className="inline-block rounded-xl px-2.5 py-0.5 font-extrabold"
              style={{
                fontFamily: sansFont,
                fontSize: 35,
                lineHeight: 1.24,
                letterSpacing: "-0.02em",
                color: isActive
                  ? "#FFFFFF"
                  : isSpoken
                    ? "#F8FAFC"
                    : "#94A3B8",
                textShadow: "0 2px 6px rgba(2, 6, 23, 0.55)",
                backgroundColor: isActive ? pillBg : "transparent",
                transform: isActive
                  ? `scale(${0.95 + activePop * 0.07})`
                  : "scale(1)",
                boxShadow: isActive
                  ? `0 8px 20px ${
                      word.tone === "emerald"
                        ? "rgba(22, 163, 74, 0.45)"
                        : "rgba(37, 99, 235, 0.45)"
                    }`
                  : "none",
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
