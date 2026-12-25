import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { monoFont, sansFont } from "../fonts";
import type { SceneTheme } from "../data/subtitles";

type SceneHeaderProps = {
  readonly stepBadge?: string;
  readonly theme: SceneTheme;
  readonly children: React.ReactNode;
};

export const SceneHeader: React.FC<SceneHeaderProps> = ({
  stepBadge,
  theme,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgePop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.7 },
  });

  const titlePop = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.8 },
  });

  const isLight = theme === "light";
  const isEmerald = theme === "emerald";

  return (
    <div
      className="absolute left-14 right-14 flex flex-col items-center text-center"
      style={{ top: 190, zIndex: 20 }}
    >
      {stepBadge ? (
        <div
          className="mb-6 inline-flex items-center gap-3 rounded-full px-6 py-2.5 shadow-md"
          style={{
            fontFamily: monoFont,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.08em",
            backgroundColor: isLight
              ? "rgba(37, 99, 235, 0.10)"
              : isEmerald
                ? "rgba(255, 255, 255, 0.16)"
                : "rgba(37, 99, 235, 0.18)",
            border: isLight
              ? "1.5px solid rgba(37, 99, 235, 0.35)"
              : "1.5px solid rgba(96, 165, 250, 0.45)",
            color: isLight ? "#2563EB" : "#93C5FD",
            opacity: badgePop,
            transform: `translateY(${(1 - badgePop) * 18}px) scale(${0.92 + badgePop * 0.08})`,
          }}
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{
              backgroundColor: isLight ? "#2563EB" : "#60A5FA",
              boxShadow: "0 0 8px rgba(37, 99, 235, 0.65)",
            }}
          />
          <span>{stepBadge}</span>
        </div>
      ) : null}

      <h1
        className="font-extrabold tracking-tight"
        style={{
          fontFamily: sansFont,
          fontSize: 78,
          lineHeight: 1.08,
          letterSpacing: "-0.03em",
          color: isLight ? "#0F172A" : "#FFFFFF",
          opacity: titlePop,
          transform: `translateY(${(1 - titlePop) * 26}px)`,
        }}
      >
        {children}
      </h1>
    </div>
  );
};
