import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";
import type { SubtitlePhrase } from "../data/subtitles";

type WordSubtitlesProps = {
  readonly phrases: readonly SubtitlePhrase[];
};

export const WordSubtitles: React.FC<WordSubtitlesProps> = ({ phrases }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activePhrase = phrases.find(
    (phrase) => frame >= phrase.startFrame && frame < phrase.endFrame,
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

  const isLight = activePhrase.theme === "light";
  const isEmerald = activePhrase.theme === "emerald";

  const containerBg = isLight
    ? "rgba(255, 255, 255, 0.95)"
    : isEmerald
      ? "rgba(9, 46, 24, 0.86)"
      : "rgba(15, 23, 42, 0.90)";

  const containerBorder = isLight
    ? "1px solid rgba(15, 23, 42, 0.12)"
    : isEmerald
      ? "1px solid rgba(255, 255, 255, 0.22)"
      : "1px solid rgba(59, 130, 246, 0.28)";

  // Use Signal Blue (#2563EB) on light & dark scenes, Growth Emerald (#16A34A) on conversion/emerald scenes
  const activePillBg = isEmerald ? "#16A34A" : "#2563EB";

  return (
    <div
      className="pointer-events-none absolute left-0 right-0 flex justify-center px-12"
      style={{
        bottom: 180,
        zIndex: 45,
        opacity: Math.min(phraseIn, phraseOut),
        transform: `translateY(${(1 - phraseIn) * 14}px) scale(${0.96 + phraseIn * 0.04})`,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-center rounded-3xl px-7 py-5 shadow-2xl"
        style={{
          maxWidth: 940,
          gap: "10px 12px",
          backgroundColor: containerBg,
          border: containerBorder,
          backdropFilter: "blur(14px)",
          fontFamily: sansFont,
        }}
      >
        {activePhrase.words.map((item, idx) => {
          const isActive =
            frame >= item.startFrame && frame < item.endFrame;
          const isSpoken = frame >= item.endFrame;

          const wordPop = isActive
            ? spring({
                frame: frame - item.startFrame,
                fps,
                config: { damping: 12, stiffness: 360, mass: 0.5 },
              })
            : 0;

          const activeScale = isActive ? 1 + wordPop * 0.08 : 1;
          const activeTranslateY = isActive ? -wordPop * 3 : 0;

          const textColor = isActive
            ? "#FFFFFF"
            : isLight
              ? isSpoken
                ? "#0F172A"
                : "#64748B"
              : isSpoken
                ? "#F8FAFC"
                : "#94A3B8";

          return (
            <span
              key={`${activePhrase.startFrame}-${idx}`}
              className="inline-flex items-center justify-center rounded-2xl font-extrabold leading-tight"
              style={{
                fontSize: 40,
                padding: isActive ? "6px 16px" : "6px 6px",
                backgroundColor: isActive ? activePillBg : "transparent",
                color: textColor,
                transform: `translateY(${activeTranslateY}px) scale(${activeScale})`,
                boxShadow: isActive
                  ? isEmerald
                    ? "0 8px 24px rgba(22, 163, 74, 0.45)"
                    : "0 8px 24px rgba(37, 99, 235, 0.45)"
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
