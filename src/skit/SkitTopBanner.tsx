import React from "react";
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LOGO_CANDIDATES, resolveStaticFile } from "../data/assets";
import { monoFont, sansFont } from "../fonts";
import { getSkitBeats } from "./skitData";

type SkitTopBannerProps = {
  readonly totalFrames: number;
  readonly hasVoiceover: boolean;
};

export const SkitTopBanner: React.FC<SkitTopBannerProps> = ({
  totalFrames,
  hasVoiceover,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beats = getSkitBeats(totalFrames, hasVoiceover);
  const switchFrame = beats.solutionStart;
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const isSolutionPhase = frame >= switchFrame;

  const badgePop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 220 },
  });

  const bannerSwap = isSolutionPhase
    ? spring({
        frame: frame - switchFrame,
        fps,
        config: { damping: 14, stiffness: 200 },
      })
    : spring({
        frame: Math.max(0, frame - 3),
        fps,
        config: { damping: 14, stiffness: 200 },
      });

  const progressPct = Math.round(
    interpolate(frame, [0, totalFrames], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <div
      className="pointer-events-none absolute inset-x-12 flex flex-col gap-4"
      style={{ top: 56, zIndex: 50 }}
    >
      {/* Top Row: ShopSignal Logo + @shopsignal.in Badge & Episode Pill */}
      <div className="flex items-center justify-between">
        <div
          className="flex items-center gap-3 rounded-full py-2 pl-2.5 pr-5 shadow-xl"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.88)",
            border: "1.5px solid rgba(59, 130, 246, 0.45)",
            backdropFilter: "blur(10px)",
            opacity: badgePop,
          }}
        >
          {logoSrc ? (
            <div
              className="overflow-hidden rounded-full shrink-0"
              style={{
                width: 38,
                height: 38,
                backgroundColor: "#081026",
                border: "1.5px solid rgba(59, 130, 246, 0.6)",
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
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ADE80]" />
          <span
            className="font-bold uppercase tracking-widest text-white"
            style={{ fontFamily: monoFont, fontSize: 20 }}
          >
            @shopsignal.in
          </span>
        </div>

        <div
          className="flex items-center gap-3 rounded-full px-5 py-2.5 shadow-xl"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.88)",
            border: "1.5px solid rgba(255, 255, 255, 0.16)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span
            className="font-bold uppercase tracking-wider text-amber-300"
            style={{ fontFamily: monoFont, fontSize: 18 }}
          >
            🎬 SHOWROOM SKIT
          </span>
          <span
            className="font-bold text-slate-400 tabular-nums"
            style={{ fontFamily: monoFont, fontSize: 17 }}
          >
            {progressPct}%
          </span>
        </div>
      </div>

      {/* Bold Top Headline Banner */}
      <div
        className="mx-auto flex w-full items-center justify-center rounded-3xl px-7 py-4 text-center shadow-2xl"
        style={{
          backgroundColor: isSolutionPhase ? "#0F172A" : "#1F1418",
          border: isSolutionPhase
            ? "2.5px solid #2563EB"
            : "2.5px solid #EF4444",
          boxShadow: isSolutionPhase
            ? "0 18px 42px rgba(37, 99, 235, 0.35)"
            : "0 18px 42px rgba(239, 68, 68, 0.28)",
          transform: `scale(${0.92 + bannerSwap * 0.08}) translateY(${(1 - bannerSwap) * -12}px)`,
        }}
      >
        {!isSolutionPhase ? (
          <div
            className="font-black tracking-tight text-white"
            style={{ fontFamily: sansFont, fontSize: 42, lineHeight: 1.15 }}
          >
            <span className="text-red-400">70% Walk-Outs</span> ={" "}
            <span className="text-amber-300">₹4 Lakh/Month Loss</span>
          </div>
        ) : (
          <div
            className="font-black tracking-tight text-white"
            style={{ fontFamily: sansFont, fontSize: 40, lineHeight: 1.15 }}
          >
            How <span className="text-blue-400">ShopSignal</span>{" "}
            <span className="text-emerald-400">Recovers Walk-Out Sales</span>
          </div>
        )}
      </div>
    </div>
  );
};
