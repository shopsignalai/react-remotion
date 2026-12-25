import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LOGO_CANDIDATES, resolveStaticFile } from "../data/assets";
import { monoFont, sansFont } from "../fonts";
import type {
  ExplainerSubtitlePhrase,
  ExplainerTimeline,
} from "./explainerData";

export const ExplainerLightCanvas: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8FAFC",
        backgroundImage: [
          "radial-gradient(circle at 50% 35%, rgba(37, 99, 235, 0.06) 0%, rgba(255, 255, 255, 0.85) 55%, rgba(248, 250, 252, 1) 100%)",
          "linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px)",
          "linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100% 100%, 48px 48px, 48px 48px",
      }}
    />
  );
};

export const ExplainerSectionHeader: React.FC<{
  readonly tag: string;
  readonly title: React.ReactNode;
}> = ({ tag, title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tagPop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.7 },
  });

  const titlePop = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.8 },
  });

  return (
    <div
      className="absolute inset-x-14 flex flex-col items-center text-center"
      style={{ top: 185, zIndex: 20 }}
    >
      <div
        className="mb-5 inline-flex items-center gap-2.5 rounded-full px-5 py-2 shadow-sm"
        style={{
          backgroundColor: "rgba(37, 99, 235, 0.08)",
          border: "1.5px solid rgba(37, 99, 235, 0.25)",
          opacity: tagPop,
          transform: `translateY(${(1 - tagPop) * 14}px) scale(${0.94 + tagPop * 0.06})`,
        }}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
        <span
          className="font-bold uppercase tracking-wider text-blue-700"
          style={{ fontFamily: monoFont, fontSize: 19 }}
        >
          {tag}
        </span>
      </div>

      <h2
        className="font-extrabold tracking-tight text-slate-900"
        style={{
          fontFamily: sansFont,
          fontSize: 64,
          lineHeight: 1.12,
          letterSpacing: "-0.03em",
          opacity: titlePop,
          transform: `translateY(${(1 - titlePop) * 20}px)`,
        }}
      >
        {title}
      </h2>
    </div>
  );
};

export const ExplainerTopHeader: React.FC<{
  readonly timeline: ExplainerTimeline;
}> = ({ timeline }) => {
  const frame = useCurrentFrame();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const isOutro = frame >= timeline.scene7.from;
  const activeSceneIndex =
    frame < timeline.scene2.from
      ? 1
      : frame < timeline.scene3.from
        ? 2
        : frame < timeline.scene4.from
          ? 3
          : frame < timeline.scene5.from
            ? 4
            : frame < timeline.scene6.from
              ? 5
              : frame < timeline.scene7.from
                ? 6
                : 7;

  const progress = interpolate(frame, [0, timeline.totalFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      className="pointer-events-none absolute left-12 right-12 flex items-center justify-between"
      style={{ top: 58, zIndex: 50 }}
    >
      {/* Left: ShopSignal Logo + Wordmark + @shopsignal.in */}
      <div
        className="flex items-center gap-3 rounded-full py-2 pl-2.5 pr-5 shadow-md"
        style={{
          backgroundColor: isOutro
            ? "rgba(15, 23, 42, 0.85)"
            : "rgba(255, 255, 255, 0.94)",
          border: isOutro
            ? "1.5px solid rgba(59, 130, 246, 0.35)"
            : "1.5px solid rgba(15, 23, 42, 0.08)",
          backdropFilter: "blur(12px)",
        }}
      >
        {logoSrc ? (
          <div
            className="overflow-hidden rounded-full shrink-0"
            style={{
              width: 38,
              height: 38,
              backgroundColor: "#081026",
              border: "1.5px solid rgba(37, 99, 235, 0.55)",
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

        <div className="flex items-baseline gap-2">
          <span
            className="font-extrabold tracking-tight"
            style={{
              fontFamily: sansFont,
              fontSize: 22,
              color: isOutro ? "#FFFFFF" : "#0F172A",
            }}
          >
            Shop<span className="text-blue-600">Signal</span>
          </span>
          <span
            className="font-bold uppercase tracking-wider"
            style={{
              fontFamily: monoFont,
              fontSize: 15,
              color: isOutro ? "#94A3B8" : "#64748B",
            }}
          >
            @shopsignal.in
          </span>
        </div>
      </div>

      {/* Right: Clean SaaS Step Counter + Progress Pill */}
      <div
        className="flex items-center gap-3 rounded-full px-5 py-2.5 shadow-md"
        style={{
          backgroundColor: isOutro
            ? "rgba(15, 23, 42, 0.85)"
            : "rgba(255, 255, 255, 0.94)",
          border: isOutro
            ? "1.5px solid rgba(59, 130, 246, 0.35)"
            : "1.5px solid rgba(15, 23, 42, 0.08)",
          backdropFilter: "blur(12px)",
        }}
      >
        <span
          className="font-bold tabular-nums"
          style={{
            fontFamily: monoFont,
            fontSize: 17,
            color: isOutro ? "#93C5FD" : "#2563EB",
          }}
        >
          0{activeSceneIndex} / 07
        </span>
        <div
          className="h-2.5 w-24 overflow-hidden rounded-full"
          style={{
            backgroundColor: isOutro
              ? "rgba(255,255,255,0.14)"
              : "rgba(15,23,42,0.08)",
          }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: "linear-gradient(90deg, #2563EB 0%, #16A34A 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const ExplainerSubtitles: React.FC<{
  readonly phrases: readonly ExplainerSubtitlePhrase[];
}> = ({ phrases }) => {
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
    [activePhrase.endFrame - 4, activePhrase.endFrame],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const activeBg = activePhrase.accent === "emerald" ? "#16A34A" : "#2563EB";
  const activeShadow =
    activePhrase.accent === "emerald"
      ? "0 8px 22px rgba(22, 163, 74, 0.38)"
      : "0 8px 22px rgba(37, 99, 235, 0.38)";

  return (
    <div
      className="pointer-events-none absolute inset-x-0 flex justify-center px-12"
      style={{
        bottom: 160,
        zIndex: 45,
        opacity: Math.min(phraseIn, phraseOut),
        transform: `translateY(${(1 - phraseIn) * 14}px) scale(${0.96 + phraseIn * 0.04})`,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-center rounded-3xl px-7 py-5 shadow-2xl"
        style={{
          maxWidth: 940,
          gap: "8px 11px",
          backgroundColor: activePhrase.darkBg
            ? "rgba(15, 23, 42, 0.90)"
            : "rgba(255, 255, 255, 0.96)",
          border: activePhrase.darkBg
            ? "1.5px solid rgba(59, 130, 246, 0.3)"
            : "1.5px solid rgba(15, 23, 42, 0.10)",
          backdropFilter: "blur(14px)",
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
                config: { damping: 12, stiffness: 360, mass: 0.5 },
              })
            : 0;

          return (
            <span
              key={`${activePhrase.startFrame}-${idx}`}
              className="inline-flex items-center justify-center rounded-2xl font-extrabold leading-tight"
              style={{
                fontSize: 38,
                padding: isActive ? "5px 15px" : "5px 5px",
                backgroundColor: isActive ? activeBg : "transparent",
                color: isActive
                  ? "#FFFFFF"
                  : activePhrase.darkBg
                    ? isSpoken
                      ? "#F8FAFC"
                      : "#94A3B8"
                    : isSpoken
                      ? "#0F172A"
                      : "#64748B",
                transform: `scale(${isActive ? 1 + pop * 0.08 : 1}) translateY(${isActive ? -pop * 2.5 : 0}px)`,
                boxShadow: isActive ? activeShadow : "none",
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
