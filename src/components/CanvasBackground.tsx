import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sansFont } from "../fonts";
import type { SceneTheme } from "../data/subtitles";

type Particle = {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly speed: number;
  readonly phase: number;
  readonly baseOpacity: number;
};

// Deterministic floating dust particles (no Math.random at render time)
const PARTICLES: readonly Particle[] = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: ((i * 197 + 43) % 1000) / 10,
  y: ((i * 313 + 71) % 1000) / 10,
  size: 2.5 + (i % 4) * 1.4,
  speed: 0.14 + (i % 5) * 0.055,
  phase: i * 1.17,
  baseOpacity: 0.15 + (i % 4) * 0.07,
}));

type CanvasBackgroundProps = {
  readonly theme: SceneTheme;
  readonly watermark: string;
};

export const CanvasBackground: React.FC<CanvasBackgroundProps> = ({
  theme,
  watermark,
}) => {
  const frame = useCurrentFrame();

  const watermarkDriftX = interpolate(frame, [0, 180], [28, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
  });

  const isDarkOrEmerald = theme === "dark" || theme === "emerald";

  const backgroundStyle: React.CSSProperties =
    theme === "dark"
      ? {
          backgroundColor: "#0F172A",
          backgroundImage: [
            "radial-gradient(circle at 50% 38%, rgba(37, 99, 235, 0.22) 0%, rgba(15, 23, 42, 0.94) 52%, #090F1E 92%)",
            "radial-gradient(circle at 80% 78%, rgba(22, 163, 74, 0.12) 0%, transparent 50%)",
          ].join(", "),
        }
      : theme === "emerald"
        ? {
            backgroundColor: "#146C38",
            backgroundImage:
              "radial-gradient(circle at 50% 38%, #16A34A 0%, #146C38 56%, #0B4624 100%)",
          }
        : {
            backgroundColor: "#F8FAFC",
            backgroundImage: [
              "radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.92) 0%, rgba(248, 250, 252, 0.45) 70%)",
              "linear-gradient(to right, rgba(15, 23, 42, 0.045) 1px, transparent 1px)",
              "linear-gradient(to bottom, rgba(15, 23, 42, 0.045) 1px, transparent 1px)",
            ].join(", "),
            backgroundSize: "100% 100%, 48px 48px, 48px 48px",
          };

  return (
    <AbsoluteFill style={{ ...backgroundStyle, overflow: "hidden" }}>
      {/* Giant Low-Opacity Watermark */}
      <div
        className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center gap-12"
        style={{
          fontFamily: sansFont,
          opacity: 0.04,
          color: isDarkOrEmerald ? "#FFFFFF" : "#0F172A",
          transform: `translate3d(${watermarkDriftX}px, 0px, 0px) rotate(-8deg)`,
        }}
      >
        <div
          className="font-extrabold tracking-tighter uppercase whitespace-nowrap leading-none"
          style={{ fontSize: 220 }}
        >
          {watermark}
        </div>
        <div
          className="font-extrabold tracking-tighter uppercase whitespace-nowrap leading-none"
          style={{
            fontSize: 220,
            transform: `translateX(${-watermarkDriftX * 1.4}px)`,
          }}
        >
          {watermark}
        </div>
      </div>

      {/* Subtle Floating Dust Particles on Dark & Emerald Themes */}
      {isDarkOrEmerald &&
        PARTICLES.map((p) => {
          const yPos = ((p.y - frame * p.speed + 120) % 110) - 5;
          const xWobble = Math.sin(frame * 0.04 + p.phase) * 10;
          const pulse = 0.65 + 0.35 * Math.sin(frame * 0.06 + p.phase);

          const particleColor =
            theme === "emerald"
              ? "rgba(255, 255, 255, 0.85)"
              : p.id % 3 === 0
                ? "rgba(59, 130, 246, 0.85)"
                : p.id % 3 === 1
                  ? "rgba(34, 197, 94, 0.78)"
                  : "rgba(255, 255, 255, 0.7)";

          const particleGlow =
            p.id % 3 === 0
              ? "0 0 10px rgba(37, 99, 235, 0.5)"
              : p.id % 3 === 1
                ? "0 0 10px rgba(22, 163, 74, 0.45)"
                : "none";

          return (
            <div
              key={p.id}
              className="pointer-events-none absolute rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${yPos}%`,
                width: p.size,
                height: p.size,
                backgroundColor: particleColor,
                opacity: p.baseOpacity * pulse,
                transform: `translate3d(${xWobble}px, 0, 0)`,
                boxShadow: particleGlow,
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};
