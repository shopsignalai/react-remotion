import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { poppinsFont } from "../fonts";
import { buildWordSchedule } from "../liveConcept/SyncedCaptions";

type ChunkyReelCaptionsProps = {
  words: string[];
  startFrame: number;
  endFrame: number;
  activeScale?: number;
  strokeColor?: string;
};

/**
 * Chunky High-Retention Instagram Reel Subtitles:
 * - Centered at bottom: ~390px inside 9:16 & 3:4 safe zone
 * - Extra-bold Poppins 900 with thick #0F172A stroke + hard drop shadow
 * - Active spoken word pops (1.12x) in Sunshine Yellow (#FFD43B)
 */
export const ChunkyReelCaptions: React.FC<ChunkyReelCaptionsProps> = ({
  words,
  startFrame,
  endFrame,
  activeScale = 1.12,
  strokeColor = "#0F172A",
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
    config: { damping: 12, stiffness: 180 },
  });

  const fadeIn = interpolate(frame, [startFrame - 2, startFrame + 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(startFrame, endFrame - 3), endFrame + 2],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 375,
        left: 64,
        right: 90,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
        opacity: Math.min(fadeIn, fadeOut),
        transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
        zIndex: 45,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          columnGap: 15,
          rowGap: 6,
          maxWidth: 910,
          textAlign: "center",
        }}
      >
        {schedule.map((item, idx) => {
          const isActive =
            frame >= item.start &&
            (frame < item.end || idx === schedule.length - 1);

          const activePop = isActive
            ? spring({
                frame: Math.max(0, frame - item.start),
                fps,
                config: { damping: 12, stiffness: 210 },
              })
            : 0;

          const scale = isActive ? interpolate(activePop, [0, 1], [1.0, activeScale]) : 1;

          return (
            <span
              key={`${idx}-${item.text}`}
              style={{
                fontFamily: poppinsFont,
                fontSize: 50,
                fontWeight: 900,
                lineHeight: 1.2,
                color: isActive ? "#FFD43B" : "#FFFFFF",
                WebkitTextStroke: `9px ${strokeColor}`,
                paintOrder: "stroke fill",
                textShadow: `0 6px 0 ${strokeColor}, 0 12px 24px rgba(2, 6, 23, 0.55)`,
                transform: `scale(${scale})`,
                transformOrigin: "center center",
                display: "inline-block",
                padding: isActive ? "0 6px" : "0 2px",
                letterSpacing: "-0.015em",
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
