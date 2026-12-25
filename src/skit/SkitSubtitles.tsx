import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { monoFont, sansFont } from "../fonts";
import type { SkitSubtitlePhrase } from "./skitData";

type SkitSubtitlesProps = {
  readonly phrases: readonly SkitSubtitlePhrase[];
};

export const SkitSubtitles: React.FC<SkitSubtitlesProps> = ({ phrases }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activePhrase = phrases.find(
    (p) => frame >= p.startFrame && frame < p.endFrame,
  );

  if (!activePhrase) {
    return null;
  }

  const phraseIn = spring({
    frame: frame - activePhrase.startFrame,
    fps,
    config: { damping: 18, stiffness: 260, mass: 0.7 },
  });

  const phraseOut = interpolate(
    frame,
    [activePhrase.endFrame - 3, activePhrase.endFrame],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const isRohan = activePhrase.speaker === "Rohan";

  return (
    <div
      className="pointer-events-none absolute inset-x-0 flex flex-col items-center px-10"
      style={{
        bottom: 190,
        zIndex: 45,
        opacity: Math.min(phraseIn, phraseOut),
        transform: `translateY(${(1 - phraseIn) * 14}px)`,
      }}
    >
      {/* Speaker Name Tag */}
      <div
        className="mb-2 rounded-full px-4 py-1 font-extrabold uppercase tracking-wider shadow-lg"
        style={{
          fontFamily: monoFont,
          fontSize: 16,
          backgroundColor: isRohan ? "#D9A72A" : "#1F6E68",
          color: isRohan ? "#111827" : "#FFFFFF",
          border: "2px solid #0F172A",
        }}
      >
        {activePhrase.speaker}
      </div>

      {/* Bold Yellow / White Highlighted Word-by-Word Captions with Crisp Black Outlines/Pills */}
      <div
        className="flex flex-wrap items-center justify-center rounded-3xl px-7 py-4 shadow-2xl"
        style={{
          maxWidth: 940,
          gap: "8px 12px",
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: "2.5px solid rgba(255, 255, 255, 0.16)",
          backdropFilter: "blur(10px)",
          fontFamily: sansFont,
        }}
      >
        {activePhrase.words.map((item, idx) => {
          const isActive =
            frame >= item.startFrame && frame < item.endFrame;
          const isSpoken = frame >= item.endFrame;

          const pop = isActive
            ? spring({
                frame: frame - item.startFrame,
                fps,
                config: { damping: 11, stiffness: 360, mass: 0.5 },
              })
            : 0;

          return (
            <span
              key={`${activePhrase.startFrame}-${idx}`}
              className="inline-flex items-center justify-center rounded-2xl font-black leading-tight"
              style={{
                fontSize: 42,
                padding: isActive ? "4px 14px" : "4px 4px",
                backgroundColor: isActive ? "#FACC15" : "transparent",
                color: isActive
                  ? "#0F172A"
                  : isSpoken
                    ? "#FFFFFF"
                    : "#CBD5E1",
                textShadow: isActive
                  ? "none"
                  : "0 3px 0 #000000, -1.5px -1.5px 0 #000000, 1.5px -1.5px 0 #000000, -1.5px 1.5px 0 #000000, 1.5px 1.5px 0 #000000",
                border: isActive ? "2px solid #0F172A" : "none",
                transform: `scale(${isActive ? 1 + pop * 0.08 : 1}) translateY(${isActive ? -pop * 3 : 0}px)`,
                boxShadow: isActive
                  ? "0 6px 20px rgba(250, 204, 21, 0.45)"
                  : "none",
              }}
            >
              {item.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
