import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";

export type SyncedCaptionsProps = {
  words: string[];
  startFrame: number;
  endFrame: number;
  activeColor?: string;
  italic?: boolean;
  activeScale?: number;
};

const getWordWeight = (word: string): number => {
  const trimmed = word.trim();
  if (!trimmed) {
    return 1;
  }
  if (trimmed.endsWith("—") || trimmed.endsWith("…")) {
    return 1.55;
  }
  if (
    trimmed.endsWith(".") ||
    trimmed.endsWith("!") ||
    trimmed.endsWith("?")
  ) {
    return 1.45;
  }
  if (trimmed.endsWith(",") || trimmed.endsWith(":")) {
    return 1.25;
  }
  const cleanLen = trimmed.replace(/[^a-zA-Z0-9]/g, "").length;
  return 0.85 + Math.min(cleanLen, 10) * 0.045;
};

type TimedWord = {
  text: string;
  start: number;
  end: number;
};

export const buildWordSchedule = (
  words: string[],
  startFrame: number,
  endFrame: number,
): TimedWord[] => {
  if (words.length === 0) {
    return [];
  }
  const safeSpan = Math.max(1, endFrame - startFrame);
  const weights = words.map(getWordWeight);
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  let cursor = startFrame;
  return words.map((text, idx) => {
    const portion = (weights[idx] / totalWeight) * safeSpan;
    const wStart = cursor;
    const wEnd = idx === words.length - 1 ? endFrame : cursor + portion;
    cursor = wEnd;
    return { text, start: wStart, end: wEnd };
  });
};

export const SyncedCaptions: React.FC<SyncedCaptionsProps> = ({
  words,
  startFrame,
  endFrame,
  activeColor = "#FACC15",
  italic = true,
  activeScale = 1.12,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame - 2 || frame > endFrame + 2 || words.length === 0) {
    return null;
  }

  const schedule = buildWordSchedule(words, startFrame, endFrame);

  const enter = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(startFrame, endFrame - 4), endFrame + 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const fadeIn = interpolate(
    frame,
    [startFrame - 2, startFrame + 3],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 1445,
        height: 360,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        opacity: Math.min(fadeIn, fadeOut),
        transform: `translateY(${interpolate(enter, [0, 1], [14, 0])}px)`,
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: 18,
          rowGap: 12,
          maxWidth: 920,
          textAlign: "center",
        }}
      >
        {schedule.map((item, idx) => {
          const isActive =
            frame >= item.start &&
            (frame < item.end || idx === schedule.length - 1);
          const isSpoken = frame >= item.end;

          const activePop = isActive
            ? spring({
                frame: Math.max(0, frame - item.start),
                fps,
                config: { damping: 12, stiffness: 210 },
              })
            : 0;

          const scale = isActive
            ? interpolate(activePop, [0, 1], [1.0, activeScale])
            : 1;
          const color = isActive
            ? activeColor
            : isSpoken
              ? "#FFFFFF"
              : "rgba(255, 255, 255, 0.72)";

          return (
            <span
              key={`${idx}-${item.text}`}
              style={{
                fontFamily: sansFont,
                fontStyle: italic ? "italic" : "normal",
                fontSize: 50,
                lineHeight: 1.25,
                fontWeight: isActive ? 900 : 800,
                color,
                transform: `scale(${scale})`,
                transformOrigin: "center center",
                display: "inline-block",
                padding: isActive ? "0 8px" : "0 2px",
                letterSpacing: "-0.01em",
                textShadow: isActive
                  ? "0 6px 24px rgba(250, 204, 21, 0.35)"
                  : "0 2px 10px rgba(0, 0, 0, 0.8)",
                whiteSpace: "pre",
              }}
            >
              {item.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
