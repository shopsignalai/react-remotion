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
  YouTubeSubtitlePhrase,
  YouTubeTimeline,
} from "./youtubeData";

export const YouTubeLightCanvas: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8FAFC",
        backgroundImage: [
          "radial-gradient(circle at 50% 42%, rgba(37, 99, 235, 0.06) 0%, rgba(255, 255, 255, 0.88) 58%, rgba(248, 250, 252, 1) 100%)",
          "linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px)",
          "linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100% 100%, 48px 48px, 48px 48px",
      }}
    />
  );
};

export const YouTubeSectionHeader: React.FC<{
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
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.8 },
  });

  return (
    <div
      className="flex flex-col items-center text-center"
      style={{ marginTop: 108, zIndex: 20 }}
    >
      <div
        className="mb-3.5 inline-flex items-center gap-2.5 rounded-full px-5 py-1.5 shadow-sm"
        style={{
          backgroundColor: "rgba(37, 99, 235, 0.08)",
          border: "1.5px solid rgba(37, 99, 235, 0.24)",
          opacity: tagPop,
          transform: `translateY(${(1 - tagPop) * 12}px) scale(${0.94 + tagPop * 0.06})`,
        }}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
        <span
          className="font-bold uppercase tracking-wider text-blue-700"
          style={{ fontFamily: monoFont, fontSize: 18 }}
        >
          {tag}
        </span>
      </div>

      <h2
        className="font-extrabold tracking-tight text-slate-900"
        style={{
          fontFamily: sansFont,
          fontSize: 54,
          lineHeight: 1.12,
          opacity: titlePop,
          transform: `translateY(${(1 - titlePop) * 16}px)`,
        }}
      >
        {title}
      </h2>
    </div>
  );
};

export const YouTubeTopHeader: React.FC<{
  readonly timeline: YouTubeTimeline;
}> = ({ timeline }) => {
  const frame = useCurrentFrame();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const isOutro = frame >= timeline.scene7.from;
  const outroBlend = interpolate(
    frame,
    [timeline.scene7.from - 6, timeline.scene7.from + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const progress = interpolate(frame, [0, timeline.totalFrames], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sceneIndex =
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

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-12 pt-8"
      style={{ zIndex: 40 }}
    >
      {/* Persistent Top-Left ShopSignal Logo + @shopsignal.in */}
      <div
        className="flex items-center gap-3.5 rounded-full px-5 py-2.5 shadow-sm"
        style={{
          backgroundColor: isOutro
            ? `rgba(15, 23, 42, ${0.72 * outroBlend + 0.12})`
            : "rgba(255, 255, 255, 0.94)",
          border: isOutro
            ? "1.5px solid rgba(148, 163, 184, 0.25)"
            : "1.5px solid rgba(15, 23, 42, 0.08)",
        }}
      >
        {logoSrc ? (
          <Img
            src={logoSrc}
            alt="ShopSignal"
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              objectFit: "contain",
            }}
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-black text-white">
            S
          </div>
        )}

        <div className="flex items-center gap-2.5">
          <span
            className="font-extrabold tracking-tight"
            style={{
              fontFamily: sansFont,
              fontSize: 22,
              color: isOutro ? "#F8FAFC" : "#0F172A",
            }}
          >
            Shop<span className="text-blue-600">Signal</span>
          </span>
          <span
            className="font-semibold tracking-wide"
            style={{
              fontFamily: monoFont,
              fontSize: 17,
              color: isOutro ? "#94A3B8" : "#64748B",
            }}
          >
            @shopsignal.in
          </span>
        </div>
      </div>

      {/* Top-Right Chapter & Progress Pill */}
      <div
        className="flex items-center gap-3.5 rounded-full px-5 py-2.5 shadow-sm"
        style={{
          backgroundColor: isOutro
            ? "rgba(15, 23, 42, 0.72)"
            : "rgba(255, 255, 255, 0.94)",
          border: isOutro
            ? "1.5px solid rgba(148, 163, 184, 0.25)"
            : "1.5px solid rgba(15, 23, 42, 0.08)",
        }}
      >
        <span
          className="font-bold uppercase tracking-wider"
          style={{
            fontFamily: monoFont,
            fontSize: 17,
            color: isOutro ? "#E2E8F0" : "#0F172A",
          }}
        >
          0{sceneIndex} / 07
        </span>
        <div
          className="h-2.5 w-32 overflow-hidden rounded-full"
          style={{
            backgroundColor: isOutro
              ? "rgba(255, 255, 255, 0.14)"
              : "rgba(15, 23, 42, 0.08)",
          }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${Math.round(progress * 100)}%`,
              background: "linear-gradient(90deg, #2563EB 0%, #16A34A 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const YouTubeLowerThirdSubtitles: React.FC<{
  readonly phrases: readonly YouTubeSubtitlePhrase[];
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
    config: { damping: 18, stiffness: 240, mass: 0.7 },
  });

  const fadeOut = interpolate(
    frame,
    [activePhrase.endFrame - 5, activePhrase.endFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      className="pointer-events-none absolute inset-x-0 flex justify-center px-16"
      style={{
        bottom: 56,
        zIndex: 50,
        opacity: Math.min(phraseIn, fadeOut),
        transform: `translateY(${(1 - phraseIn) * 14}px)`,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 rounded-2xl px-8 py-4 shadow-lg"
        style={{
          maxWidth: 1480,
          backgroundColor: "rgba(255, 255, 255, 0.96)",
          border: "1.5px solid rgba(15, 23, 42, 0.1)",
          boxShadow: "0 16px 36px rgba(15, 23, 42, 0.12)",
        }}
      >
        {activePhrase.words.map((word, index) => {
          const isSpoken = frame >= word.startFrame;
          const isActive = frame >= word.startFrame && frame <= word.endFrame;

          const activePop = isActive
            ? spring({
                frame: Math.max(0, frame - word.startFrame),
                fps,
                config: { damping: 12, stiffness: 280, mass: 0.5 },
              })
            : 1;

          const pillBg =
            word.tone === "emerald" ? "#16A34A" : "#2563EB";

          return (
            <span
              key={`${activePhrase.startFrame}-${index}-${word.text}`}
              className="inline-block rounded-xl px-2.5 py-0.5 font-extrabold tracking-tight"
              style={{
                fontFamily: sansFont,
                fontSize: 38,
                lineHeight: 1.25,
                color: isActive
                  ? "#FFFFFF"
                  : isSpoken
                    ? "#0F172A"
                    : "#64748B",
                backgroundColor: isActive ? pillBg : "transparent",
                transform: isActive
                  ? `scale(${0.95 + activePop * 0.08})`
                  : "scale(1)",
                boxShadow: isActive
                  ? `0 8px 20px ${
                      word.tone === "emerald"
                        ? "rgba(22, 163, 74, 0.34)"
                        : "rgba(37, 99, 235, 0.34)"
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
