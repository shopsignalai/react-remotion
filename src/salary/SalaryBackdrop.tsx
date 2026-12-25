import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { monoFont, sansFont } from "../fonts";
import { SALARY_SPRING, type SalarySubtitlePhrase } from "./salaryData";

/* -------------------------------------------------------------------------- */
/* Warm Editorial Sunburst Paper Backdrop + Flat Vector Showroom Shelves      */
/* -------------------------------------------------------------------------- */
export const SalaryShowroomBackdrop: React.FC<{
  readonly tint?: "cream" | "blue" | "darkOverlay";
  readonly shakeX?: number;
  readonly shakeY?: number;
}> = ({ tint = "cream", shakeX = 0, shakeY = 0 }) => {
  const frame = useCurrentFrame();
  const rayRotation = frame * 0.12;

  const bgBase = tint === "blue" ? "#EFF6FF" : "#FFFBEB";
  const rayColor = tint === "blue" ? "#DBEAFE" : "#FEF3C7";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgBase,
        overflow: "hidden",
        transform: `translate3d(${shakeX}px, ${shakeY}px, 0px)`,
      }}
    >
      {/* Rotating Editorial Sunburst Rays */}
      <svg
        viewBox="0 0 1080 1920"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <g transform={`translate(540, 720) rotate(${rayRotation})`}>
          {Array.from({ length: 16 }).map((_, i) => (
            <polygon
              key={i}
              points="0,0 -95,-1400 95,-1400"
              fill={rayColor}
              opacity="0.65"
              transform={`rotate(${i * 22.5})`}
            />
          ))}
        </g>

        {/* Flat Vector Showroom Back Wall & Shelves (Lower Half, Clear Safe Zones) */}
        <g opacity="0.9">
          {/* Wall Display Shelf */}
          <rect
            x="80"
            y="540"
            width="920"
            height="380"
            rx="24"
            fill="#E2E8F0"
            stroke="#0F172A"
            strokeWidth="3"
          />
          {/* Wall TV 1 */}
          <rect
            x="130"
            y="580"
            width="280"
            height="168"
            rx="12"
            fill="#0F172A"
            stroke="#0F172A"
            strokeWidth="3"
          />
          <rect x="142" y="592" width="256" height="144" rx="6" fill="#2563EB" />
          <rect
            x="190"
            y="760"
            width="160"
            height="28"
            rx="8"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <text
            x="270"
            y="779"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={monoFont}
            fontSize="14"
            fontWeight="700"
          >
            55&quot; QLED TV
          </text>

          {/* Wall TV 2 */}
          <rect
            x="455"
            y="580"
            width="270"
            height="168"
            rx="12"
            fill="#0F172A"
          />
          <rect x="467" y="592" width="246" height="144" rx="6" fill="#0D9488" />
          <rect
            x="510"
            y="760"
            width="160"
            height="28"
            rx="8"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <text
            x="590"
            y="779"
            textAnchor="middle"
            fill="#0F172A"
            fontFamily={monoFont}
            fontSize="14"
            fontWeight="700"
          >
            0% EMI OFFERS
          </text>

          {/* Double-Door Fridge on Right Wall */}
          <rect
            x="775"
            y="565"
            width="175"
            height="430"
            rx="16"
            fill="#CBD5E1"
            stroke="#0F172A"
            strokeWidth="3"
          />
          <line
            x1="775"
            y1="728"
            x2="950"
            y2="728"
            stroke="#0F172A"
            strokeWidth="3"
          />
          <rect x="920" y="610" width="10" height="82" rx="5" fill="#0F172A" />
          <rect x="920" y="762" width="10" height="120" rx="5" fill="#0F172A" />
        </g>

        {/* Warm Editorial Floor Plane */}
        <rect x="0" y="1285" width="1080" height="635" fill="#FDE68A" opacity="0.45" />
        <line
          x1="0"
          y1="1285"
          x2="1080"
          y2="1285"
          stroke="#0F172A"
          strokeWidth="4"
        />

        {/* Flat Showroom Billing Desk Strip (Ends at y=1395, cleanly above bottom: 360px subtitles) */}
        <rect
          x="70"
          y="1295"
          width="940"
          height="96"
          rx="18"
          fill="#FFFFFF"
          stroke="#0F172A"
          strokeWidth="3.5"
        />
        <rect
          x="96"
          y="1312"
          width="888"
          height="14"
          rx="7"
          fill="#F59E0B"
        />
      </svg>

      {/* Dark Slate Dim Overlay for Scene 3 Chalkboard Insight */}
      {tint === "darkOverlay" ? (
        <AbsoluteFill
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.85)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Editorial Lower-Third Hinglish Captions (bottom: 360px, maxWidth: 840px)   */
/* -------------------------------------------------------------------------- */
export const SalarySubtitles: React.FC<{
  readonly phrases: readonly SalarySubtitlePhrase[];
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
    config: SALARY_SPRING,
  });

  const fadeOut = interpolate(
    frame,
    [activePhrase.endFrame - 5, activePhrase.endFrame],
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
        className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 rounded-2xl px-6 py-3.5 shadow-xl"
        style={{
          maxWidth: 840,
          backgroundColor: "#FFFFFF",
          border: "3px solid #0F172A",
          boxShadow: "0 12px 0 rgba(15, 23, 42, 0.92)",
        }}
      >
        {activePhrase.words.map((word, index) => {
          const isSpoken = frame >= word.startFrame;
          const isActive = frame >= word.startFrame && frame <= word.endFrame;

          const activePop = isActive
            ? spring({
                frame: Math.max(0, frame - word.startFrame),
                fps,
                config: { damping: 12, stiffness: 240, mass: 0.6 },
              })
            : 1;

          const pillBg = word.tone === "red" ? "#EF4444" : "#2563EB";

          return (
            <span
              key={`${activePhrase.startFrame}-${index}-${word.text}`}
              className="inline-block rounded-xl px-2.5 py-0.5 font-black"
              style={{
                fontFamily: sansFont,
                fontSize: 34,
                lineHeight: 1.24,
                letterSpacing: "-0.02em",
                color: isActive
                  ? "#FFFFFF"
                  : isSpoken
                    ? "#0F172A"
                    : "#64748B",
                backgroundColor: isActive ? pillBg : "transparent",
                transform: isActive
                  ? `scale(${0.94 + activePop * 0.08})`
                  : "scale(1)",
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
