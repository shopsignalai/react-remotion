import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CanvasBackground } from "../components/CanvasBackground";
import { SceneHeader } from "../components/SceneHeader";
import { monoFont, sansFont } from "../fonts";

const STARS = [0, 1, 2, 3, 4] as const;

export const Scene6WhatsApp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.9 },
  });

  // Walk-out recovery rate animates from 18% -> 42%
  const recoveryRate = Math.round(
    interpolate(
      frame,
      [18, Math.max(48, Math.round(durationInFrames * 0.64))],
      [18, 42],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      },
    ),
  );

  // Margin protected progress bar fills to 90%
  const marginBarWidth = interpolate(
    frame,
    [
      Math.round(durationInFrames * 0.35),
      Math.max(60, Math.round(durationInFrames * 0.82)),
    ],
    [0, 90],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const badgePop = spring({
    frame: Math.max(0, frame - Math.round(durationInFrames * 0.44)),
    fps,
    config: { damping: 12, stiffness: 240 },
  });

  const exitFade = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill>
      <CanvasBackground theme="light" watermark="WHATSAPP" />

      <AbsoluteFill style={{ opacity: exitFade }}>
        <SceneHeader theme="light" stepBadge="STEP 03 / 03">
          9:00 PM Owner Digest
        </SceneHeader>

        {/* Centerpiece: Crisp WhatsApp Business Report Card */}
        <div
          className="absolute inset-x-0 flex items-center justify-center px-12"
          style={{ top: 430, height: 960 }}
        >
          <div
            className="w-[840px] overflow-hidden rounded-[38px] bg-white shadow-2xl"
            style={{
              border: "2px solid rgba(15, 23, 42, 0.10)",
              boxShadow: "0 35px 80px rgba(15, 23, 42, 0.18)",
              opacity: cardEnter,
              transform: `translateY(${(1 - cardEnter) * 70}px) scale(${0.88 + cardEnter * 0.12})`,
            }}
          >
            {/* WhatsApp Business Header */}
            <div
              className="flex items-center justify-between px-8 py-6"
              style={{
                background:
                  "linear-gradient(135deg, #075E54 0%, #128C7E 100%)",
              }}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-md">
                  <span className="text-3xl">📊</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="font-extrabold text-white"
                      style={{ fontFamily: sansFont, fontSize: 30 }}
                    >
                      ShopSignal 9 PM Summary
                    </span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-xs font-black text-slate-950">
                      ✓
                    </span>
                  </div>
                  <span
                    className="font-semibold text-emerald-100"
                    style={{ fontFamily: monoFont, fontSize: 17 }}
                  >
                    WhatsApp Business • Verified Digest
                  </span>
                </div>
              </div>

              <span
                className="rounded-full bg-black/25 px-4 py-1.5 font-bold text-white"
                style={{ fontFamily: monoFont, fontSize: 18 }}
              >
                9:00 PM ✓✓
              </span>
            </div>

            {/* WhatsApp Chat Surface */}
            <div
              className="p-8"
              style={{
                backgroundColor: "#EFEAE2",
                backgroundImage:
                  "radial-gradient(rgba(17,24,39,0.05) 1.5px, transparent 1.5px)",
                backgroundSize: "24px 24px",
              }}
            >
              {/* Report Bubble */}
              <div
                className="rounded-[28px] bg-white p-7 shadow-lg"
                style={{ borderTopLeftRadius: 8 }}
              >
                {/* Top Summary Line */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span
                    className="font-bold uppercase tracking-wider text-slate-400"
                    style={{ fontFamily: monoFont, fontSize: 17 }}
                  >
                    TODAY&apos;S STORE REPORT
                  </span>
                  <span
                    className="rounded-full bg-blue-50 px-4 py-1 font-bold text-blue-700"
                    style={{ fontFamily: monoFont, fontSize: 17 }}
                  >
                    12 WALK-OUTS ANALYZED
                  </span>
                </div>

                {/* Animated Recovery Rate + 5 Gold Stars */}
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <span
                      className="block font-bold text-slate-500"
                      style={{ fontFamily: sansFont, fontSize: 22 }}
                    >
                      Walk-out Recovery Rate
                    </span>
                    <div className="mt-1 flex items-baseline gap-4">
                      <span
                        className="font-black tracking-tight text-slate-950 tabular-nums"
                        style={{
                          fontFamily: sansFont,
                          fontSize: 88,
                          lineHeight: 1,
                        }}
                      >
                        {recoveryRate}%
                      </span>
                      <span
                        className="rounded-xl bg-emerald-100 px-3.5 py-1.5 font-extrabold text-emerald-700"
                        style={{ fontFamily: monoFont, fontSize: 22 }}
                      >
                        ↑ from 18%
                      </span>
                    </div>
                  </div>

                  {/* 5 Gold Stars Popping In */}
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-1.5">
                      {STARS.map((starIdx) => {
                        const starDelay =
                          Math.round(durationInFrames * 0.28) +
                          starIdx * Math.round(durationInFrames * 0.06);
                        const starPop = spring({
                          frame: Math.max(0, frame - starDelay),
                          fps,
                          config: { damping: 10, stiffness: 280 },
                        });

                        return (
                          <span
                            key={starIdx}
                            style={{
                              fontSize: 40,
                              color: "#F59E0B",
                              opacity: starPop,
                              transform: `scale(${0.4 + starPop * 0.6}) rotate(${(1 - starPop) * -20}deg)`,
                              display: "inline-block",
                              filter:
                                "drop-shadow(0 4px 8px rgba(245, 158, 11, 0.35))",
                            }}
                          >
                            ★
                          </span>
                        );
                      })}
                    </div>
                    <span
                      className="font-bold text-slate-500"
                      style={{ fontFamily: sansFont, fontSize: 19 }}
                    >
                      Owner Satisfaction 5.0
                    </span>
                  </div>
                </div>

                {/* Top Reason & Follow-up Snippet */}
                <div className="mt-5 rounded-2xl bg-slate-50 px-5 py-4 border border-slate-200/80">
                  <span
                    className="font-semibold text-slate-700"
                    style={{ fontFamily: sansFont, fontSize: 22 }}
                  >
                    Top reason:{" "}
                    <strong className="text-slate-950">
                      EMI clarity &amp; card cashback
                    </strong>{" "}
                    • 6 follow-ups queued
                  </span>
                </div>

                {/* MARGIN PROTECTED ✓ + 90% Progress Bar */}
                <div className="mt-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2 shadow-md"
                      style={{
                        opacity: badgePop,
                        transform: `scale(${0.78 + badgePop * 0.22})`,
                      }}
                    >
                      <span
                        className="font-extrabold text-white tracking-wider uppercase"
                        style={{ fontFamily: monoFont, fontSize: 19 }}
                      >
                        MARGIN PROTECTED ✓
                      </span>
                    </div>

                    <span
                      className="font-extrabold text-emerald-700 tabular-nums"
                      style={{ fontFamily: monoFont, fontSize: 28 }}
                    >
                      {Math.round(marginBarWidth)}%
                    </span>
                  </div>

                  {/* Progress Track */}
                  <div className="h-5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${marginBarWidth}%`,
                        background:
                          "linear-gradient(90deg, #16A34A 0%, #4ADE80 100%)",
                        boxShadow: "0 0 14px rgba(22, 163, 74, 0.45)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
