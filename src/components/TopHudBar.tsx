import React from "react";
import { Img, interpolate, useCurrentFrame } from "remotion";
import { LOGO_CANDIDATES, resolveStaticFile } from "../data/assets";
import { monoFont, sansFont } from "../fonts";
import { getThemeAtFrame } from "../data/subtitles";
import type { VideoTimeline } from "../data/timeline";

type TopHudBarProps = {
  readonly timeline: VideoTimeline;
};

export const TopHudBar: React.FC<TopHudBarProps> = ({ timeline }) => {
  const frame = useCurrentFrame();
  const theme = getThemeAtFrame(frame, timeline);

  // Smoothly climb from 10% in Scene 1 up to 97% by Scene 7
  const closedDealsPercent = interpolate(
    frame,
    [
      0,
      timeline.scene2.from,
      timeline.scene3.from,
      timeline.scene4.from,
      timeline.scene5.from,
      timeline.scene6.from,
      timeline.scene7.from,
      Math.max(timeline.scene7.from + 1, timeline.totalFrames - 25),
      timeline.totalFrames,
    ],
    [10, 18, 28, 40, 58, 76, 88, 97, 97],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const displayPercent = Math.round(closedDealsPercent);
  const dotPulse = 0.65 + 0.35 * Math.sin(frame * 0.16);
  const dotScale = 0.92 + 0.14 * Math.sin(frame * 0.16);

  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  const pillSurface = isLight
    ? "rgba(255, 255, 255, 0.94)"
    : isEmerald
      ? "rgba(10, 58, 30, 0.80)"
      : "rgba(15, 23, 42, 0.86)";

  const pillBorder = isLight
    ? "1px solid rgba(15, 23, 42, 0.10)"
    : isEmerald
      ? "1px solid rgba(255, 255, 255, 0.22)"
      : "1px solid rgba(59, 130, 246, 0.28)";

  const primaryText = isLight ? "#0F172A" : "#F8FAFC";
  const trackBg = isLight
    ? "rgba(15, 23, 42, 0.10)"
    : "rgba(255, 255, 255, 0.16)";
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  return (
    <div
      className="pointer-events-none absolute left-14 right-14 flex items-center justify-between"
      style={{
        top: 62,
        zIndex: 50,
      }}
    >
      {/* Left: Crisp ShopSignal logo + green dot + @shopsignal.in in clean uppercase monospace */}
      <div
        className="flex items-center gap-3 rounded-full py-2 pl-2.5 pr-5 shadow-lg"
        style={{
          backgroundColor: pillSurface,
          border: pillBorder,
          backdropFilter: "blur(12px)",
        }}
      >
        {/* ShopSignal Icon Badge cropped cleanly to the microphone+sparkle mark */}
        {logoSrc ? (
          <div
            className="relative overflow-hidden rounded-full shrink-0"
            style={{
              width: 38,
              height: 38,
              backgroundColor: "#081026",
              border: "1.5px solid rgba(37, 99, 235, 0.55)",
              boxShadow: "0 0 12px rgba(37, 99, 235, 0.35)",
            }}
          >
            <Img
              src={logoSrc}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: "scale(2.28) translateY(9.5%)",
              }}
            />
          </div>
        ) : null}

        {/* Live Green Status Dot */}
        <div className="relative flex items-center justify-center w-3 h-3">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              backgroundColor: "#16A34A",
              opacity: dotPulse * 0.45,
              transform: `scale(${dotScale * 1.7})`,
            }}
          />
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{
              backgroundColor: "#22C55E",
              boxShadow: "0 0 10px #22C55E",
            }}
          />
        </div>

        <span
          className="uppercase tracking-widest font-bold"
          style={{
            fontFamily: monoFont,
            fontSize: 20,
            color: primaryText,
            letterSpacing: "0.08em",
          }}
        >
          @shopsignal.in
        </span>
      </div>

      {/* Right: Pill badge 🏪 CLOSED DEALS + live animated progress bar (10% -> 97%) */}
      <div
        className="flex items-center gap-3.5 rounded-full px-5 py-3 shadow-lg"
        style={{
          backgroundColor: pillSurface,
          border: pillBorder,
          backdropFilter: "blur(12px)",
        }}
      >
        <span
          className="flex items-center gap-2 font-bold tracking-wider uppercase whitespace-nowrap"
          style={{
            fontFamily: sansFont,
            fontSize: 19,
            color: primaryText,
          }}
        >
          <span style={{ fontSize: 21 }}>🏪</span>
          <span>CLOSED DEALS</span>
        </span>

        {/* Progress Bar */}
        <div
          className="relative overflow-hidden rounded-full"
          style={{
            width: 130,
            height: 12,
            backgroundColor: trackBg,
          }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${closedDealsPercent}%`,
              background: isEmerald
                ? "linear-gradient(90deg, #86EFAC 0%, #FFFFFF 100%)"
                : "linear-gradient(90deg, #2563EB 0%, #16A34A 100%)",
              boxShadow: "0 0 12px rgba(37, 99, 235, 0.45)",
            }}
          />
        </div>

        <span
          className="font-bold tabular-nums"
          style={{
            fontFamily: monoFont,
            fontSize: 20,
            color: isLight ? "#16A34A" : "#4ADE80",
            minWidth: 50,
            textAlign: "right",
          }}
        >
          {displayPercent}%
        </span>
      </div>
    </div>
  );
};
