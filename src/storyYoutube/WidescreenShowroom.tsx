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
} from "../story/storyData";
import type { ShowroomMood } from "../story/ShowroomBackdrop";

/* -------------------------------------------------------------------------- */
/* Widescreen 1920x1080 Film Grain & Soft Outer Edge Vignette                 */
/* -------------------------------------------------------------------------- */
export const WidescreenFilmOverlay: React.FC<{
  readonly tensionPulse?: number;
}> = ({ tensionPulse = 0 }) => {
  const frame = useCurrentFrame();
  const grainX = (frame * 17) % 90;
  const grainY = (frame * 29) % 90;

  return (
    <AbsoluteFill className="pointer-events-none" style={{ zIndex: 45 }}>
      <div
        className="absolute inset-0"
        style={{
          background:
            tensionPulse > 0
              ? `radial-gradient(ellipse at 50% 48%, rgba(15, 23, 42, 0) 62%, rgba(239, 68, 68, ${0.1 + tensionPulse * 0.14}) 100%)`
              : "radial-gradient(ellipse at 50% 48%, rgba(15, 23, 42, 0) 65%, rgba(2, 6, 23, 0.24) 100%)",
        }}
      />

      <svg
        width="100%"
        height="100%"
        className="absolute inset-0"
        style={{ opacity: 0.035 }}
      >
        <filter id="ws-cinema-grain">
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
          width="2100"
          height="1260"
          filter="url(#ws-cinema-grain)"
        />
      </svg>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Widescreen 1920x1080 Indian Electronics Showroom Backdrop (zIndex: 1)      */
/* -------------------------------------------------------------------------- */
export const WidescreenShowroomBackground: React.FC<{
  readonly mood?: ShowroomMood;
  readonly blurPx?: number;
  readonly zoomScale?: number;
  readonly panX?: number;
  readonly panY?: number;
}> = ({
  mood = "day",
  blurPx = 1.5,
  zoomScale = 1,
  panX = 0,
  panY = 0,
}) => {
  const frame = useCurrentFrame();
  const isEvening = mood === "evening";
  const isBright = mood === "bright";

  const tvWaveShift = Math.sin(frame * 0.06) * 28;
  const tvPulse = 0.72 + 0.28 * Math.sin(frame * 0.08);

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
          viewBox="0 0 1920 1080"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="ws-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={wallTop} />
              <stop offset="100%" stopColor={wallBottom} />
            </linearGradient>
            <linearGradient id="ws-wood" x1="0" y1="0" x2="0" y2="1">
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
            <radialGradient id="ws-spot" cx="50%" cy="6%" r="72%">
              <stop
                offset="0%"
                stopColor={isEvening ? "#F59E0B" : "#FEF3C7"}
                stopOpacity={isEvening ? "0.22" : "0.52"}
              />
              <stop
                offset="55%"
                stopColor={isEvening ? "#F59E0B" : "#FDE68A"}
                stopOpacity={isEvening ? "0.06" : "0.14"}
              />
              <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ws-tv-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="50%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
            <linearGradient id="ws-tv-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#065F46" />
              <stop offset="50%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
            <linearGradient id="ws-tv-3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </linearGradient>
            <linearGradient id="ws-steel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={isEvening ? "#334155" : "#64748B"} />
              <stop offset="32%" stopColor={isEvening ? "#64748B" : "#E2E8F0"} />
              <stop offset="68%" stopColor={isEvening ? "#475569" : "#CBD5E1"} />
              <stop offset="100%" stopColor={isEvening ? "#1E293B" : "#475569"} />
            </linearGradient>
            <linearGradient id="ws-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isEvening ? "#090E1A" : "#1E293B"} />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>

          {/* Back Showroom Wall */}
          <rect width="1920" height="785" fill="url(#ws-wall)" />

          {/* Wide Acoustic Wood Slat Feature Wall Behind TVs */}
          <rect
            x="550"
            y="185"
            width="1020"
            height="430"
            rx="16"
            fill={isEvening ? "#090E1A" : "#1E293B"}
          />
          {Array.from({ length: 33 }).map((_, idx) => (
            <rect
              key={idx}
              x={566 + idx * 30}
              y="198"
              width="14"
              height="404"
              rx="3"
              fill="url(#ws-wood)"
            />
          ))}

          {/* Recessed Ceiling Beam & 4 Warm Spotlight Cones */}
          <rect x="0" y="0" width="1920" height="44" fill="#0B1120" />
          {[280, 740, 1180, 1640].map((lx) => (
            <g key={lx}>
              <rect
                x={lx - 32}
                y="30"
                width="64"
                height="20"
                rx="6"
                fill="#1E293B"
              />
              <ellipse
                cx={lx}
                cy="50"
                rx="22"
                ry="6"
                fill={isEvening ? "#F59E0B" : "#FEF08A"}
              />
              <polygon
                points={`${lx - 22},52 ${lx + 22},52 ${lx + 240},785 ${lx - 240},785`}
                fill="url(#ws-spot)"
              />
            </g>
          ))}

          {/* Split AC Units Upper Left & Right */}
          {[
            { x: 140, temp: "24°C" },
            { x: 1475, temp: "18°C" },
          ].map((ac) => (
            <g key={ac.x}>
              <rect
                x={ac.x}
                y="102"
                width="290"
                height="68"
                rx="14"
                fill={isEvening ? "#CBD5E1" : "#FFFFFF"}
                stroke="#94A3B8"
                strokeWidth="2.5"
              />
              <rect
                x={ac.x + 18}
                y="148"
                width="254"
                height="8"
                rx="4"
                fill="#1E293B"
              />
              <rect
                x={ac.x + 216}
                y="116"
                width="48"
                height="18"
                rx="5"
                fill="#0F172A"
              />
              <text
                x={ac.x + 240}
                y="129"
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

          {/* Left Wall Row of Stainless-Steel Refrigerators */}
          {[95, 295].map((fx, i) => (
            <g key={fx}>
              <rect
                x={fx}
                y="245"
                width="172"
                height="475"
                rx="14"
                fill="url(#ws-steel)"
                stroke="#475569"
                strokeWidth="3"
              />
              <line
                x1={fx}
                y1="422"
                x2={fx + 172}
                y2="422"
                stroke="#334155"
                strokeWidth="3.5"
              />
              <rect
                x={fx + 104}
                y="296"
                width="38"
                height="72"
                rx="7"
                fill="#0F172A"
              />
              <text
                x={fx + 123}
                y="326"
                textAnchor="middle"
                fill="#38BDF8"
                fontFamily={monoFont}
                fontSize="11"
                fontWeight="700"
              >
                {i === 0 ? "3°C" : "2°C"}
              </text>
              <rect
                x={fx + 148}
                y="296"
                width="9"
                height="86"
                rx="4.5"
                fill="#1E293B"
              />
              <rect
                x={fx + 148}
                y="454"
                width="9"
                height="130"
                rx="4.5"
                fill="#1E293B"
              />
              <rect
                x={fx + 22}
                y="272"
                width="52"
                height="30"
                rx="6"
                fill="#2563EB"
              />
              <text
                x={fx + 48}
                y="292"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={monoFont}
                fontSize="12"
                fontWeight="700"
              >
                5★ INV
              </text>
            </g>
          ))}

          {/* 3 Wall-Mounted 55"/65" QLED/LED TVs */}
          {[
            { x: 586, w: 300, grad: "url(#ws-tv-1)", tag: '55" QLED', price: "₹48,990 · EMI", accent: "#3B82F6" },
            { x: 910, w: 300, grad: "url(#ws-tv-2)", tag: '65" OLED', price: "0% DOWNPAYMENT", accent: "#16A34A" },
            { x: 1234, w: 300, grad: "url(#ws-tv-3)", tag: '55" 4K PRO', price: "EXCHANGE OFFER", accent: "#60A5FA" },
          ].map((tv, idx) => (
            <g key={tv.x}>
              <rect
                x={tv.x}
                y="252"
                width={tv.w}
                height="178"
                rx="10"
                fill="#020617"
                stroke="#475569"
                strokeWidth="4"
              />
              <rect
                x={tv.x + 10}
                y="262"
                width={tv.w - 20}
                height="158"
                rx="6"
                fill={tv.grad}
                opacity={isEvening ? 0.72 : 0.95}
              />
              <circle
                cx={tv.x + 150 + (idx % 2 === 0 ? tvWaveShift : -tvWaveShift)}
                cy="342"
                r="52"
                fill={tv.accent}
                opacity={0.28 * tvPulse}
              />
              <polygon
                points={`${tv.x + 10},262 ${tv.x + 160},262 ${tv.x + 70},420 ${tv.x + 10},420`}
                fill="#FFFFFF"
                opacity="0.12"
              />
              {/* Price Placard */}
              <rect
                x={tv.x + 22}
                y="444"
                width={tv.w - 44}
                height="34"
                rx="8"
                fill="#0F172A"
                stroke={tv.accent}
                strokeWidth="1.5"
              />
              <text
                x={tv.x + tv.w / 2}
                y="466"
                textAnchor="middle"
                fill="#E2E8F0"
                fontFamily={monoFont}
                fontSize="13"
                fontWeight="700"
              >
                {tv.tag} · {tv.price}
              </text>
            </g>
          ))}

          {/* Display Shelf Under TVs */}
          <rect x="570" y="518" width="980" height="16" rx="5" fill="#334155" />

          {/* Right Showroom Glass Entry / Smartphone Zone */}
          <rect
            x="1620"
            y="240"
            width="230"
            height="485"
            rx="16"
            fill={isEvening ? "#111827" : "#F8FAFC"}
            stroke="#475569"
            strokeWidth="3"
          />
          <text
            x="1735"
            y="282"
            textAnchor="middle"
            fill="#2563EB"
            fontFamily={monoFont}
            fontSize="15"
            fontWeight="700"
          >
            EXIT →
          </text>

          {/* Glossy Showroom Floor */}
          <rect x="0" y="760" width="1920" height="320" fill="url(#ws-floor)" />
          {[0, 240, 480, 720, 960, 1200, 1440, 1680, 1920].map((fx) => (
            <line
              key={fx}
              x1={fx}
              y1="760"
              x2={960 + (fx - 960) * 1.45}
              y2="1080"
              stroke="#334155"
              strokeWidth="2"
              opacity="0.35"
            />
          ))}
        </svg>
      </div>

      {/* Subtle Ambient Evening Tint Strictly Inside Backdrop Behind Characters */}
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
/* Widescreen Foreground Glass Counter (top: 790px, 1.18x parallax)           */
/* -------------------------------------------------------------------------- */
export const WidescreenCounterForeground: React.FC<{
  readonly mood?: ShowroomMood;
  readonly panX?: number;
  readonly zoomScale?: number;
  readonly blurPx?: number;
}> = ({ mood = "day", panX = 0, zoomScale = 1, blurPx = 0 }) => {
  const isEvening = mood === "evening";
  const fgPanX = panX * 1.18;
  const fgScale = 1 + (zoomScale - 1) * 1.1;

  return (
    <div
      className="pointer-events-none absolute inset-x-0"
      style={{
        top: 790,
        height: 290,
        zIndex: 20,
        transformOrigin: "50% 0%",
        transform: `translate3d(${fgPanX}px, 0px, 0px) scale(${fgScale})`,
        filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
      }}
    >
      {/* Reflective Glass Counter Top */}
      <div
        className="mx-auto flex overflow-hidden rounded-t-[20px]"
        style={{
          width: 1700,
          height: 28,
          background:
            "linear-gradient(90deg, rgba(186,230,253,0.45) 0%, rgba(255,255,255,0.72) 50%, rgba(147,197,253,0.45) 100%)",
          backdropFilter: "blur(6px)",
          borderTop: "2px solid rgba(255, 255, 255, 0.78)",
          boxShadow: isEvening
            ? "0 -4px 24px rgba(37, 99, 235, 0.24)"
            : "0 -6px 32px rgba(56, 189, 248, 0.34)",
        }}
      >
        <div
          className="h-full w-96"
          style={{
            marginLeft: 560,
            background:
              "linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.34) 50%, transparent 100%)",
          }}
        />
      </div>

      {/* Counter Cabinet Base */}
      <div
        className="mx-auto flex flex-col items-center pt-4 shadow-2xl"
        style={{
          width: 1640,
          height: 262,
          background: "linear-gradient(180deg, #0F172A 0%, #090E1A 100%)",
          borderLeft: "1px solid rgba(255, 255, 255, 0.1)",
          borderRight: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <div
          className="h-1.5 w-[1440px] rounded-full"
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
/* Widescreen Lower-Third Subtitles (bottom: 64px, maxWidth: 1320px)          */
/* -------------------------------------------------------------------------- */
export const WidescreenSubtitles: React.FC<{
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
        bottom: 64,
        zIndex: 60,
        opacity: Math.min(phraseIn, fadeOut),
        transform: `translateY(${(1 - phraseIn) * 14}px)`,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 rounded-2xl px-8 py-3.5 shadow-2xl"
        style={{
          maxWidth: 1320,
          backgroundColor: "rgba(15, 23, 42, 0.84)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 18px 44px rgba(2, 6, 23, 0.5)",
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
                fontSize: 36,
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
