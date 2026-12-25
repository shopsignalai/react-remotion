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

const WAVE_BARS = Array.from({ length: 24 }, (_, i) => i);

export const Scene4CounterPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Phase 1 (0–78f): Old wearable hardware badge slammed with "NO WEARABLE BADGES"
  const oldHardwareEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const stampSlam = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.7 },
  });

  const oldHardwareFadeOut = interpolate(frame, [66, 78], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2 (58–end): Counter Smartphone + Hinglish Waveform + Floating Stat Cards
  const phoneEnter = spring({
    frame: Math.max(0, frame - 58),
    fps,
    config: { damping: 14, stiffness: 155, mass: 0.9 },
  });

  const greenCardSlide = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const statLeftPop = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const statRightPop = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const exitFade = interpolate(
    frame,
    [durationInFrames - 8, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const statBob1 = Math.sin(frame * 0.08) * 8;
  const statBob2 = Math.cos(frame * 0.075) * 8;

  return (
    <AbsoluteFill>
      <CanvasBackground theme="light" watermark="COUNTER" />

      <AbsoluteFill style={{ opacity: exitFade }}>
        <SceneHeader theme="light" stepBadge="STEP 01 / 03">
          Existing counter phone
        </SceneHeader>

        {/* Centerpiece Stage */}
        <div
          className="absolute inset-x-0 flex items-center justify-center"
          style={{ top: 440, height: 960 }}
        >
          {/* PHASE 1: Old Wearable Hardware Badge + NO WEARABLE BADGES Stamp */}
          {frame < 78 && (
            <div
              className="absolute flex flex-col items-center justify-center"
              style={{
                opacity: oldHardwareEnter * oldHardwareFadeOut,
                transform: `scale(${0.86 + oldHardwareEnter * 0.14}) translateY(${(1 - oldHardwareFadeOut) * -40}px)`,
              }}
            >
              <div
                className="relative flex flex-col items-center justify-center rounded-[36px] bg-white p-12 shadow-2xl"
                style={{
                  width: 500,
                  height: 440,
                  border: "2.5px solid #CBD5E1",
                }}
              >
                {/* Wearable Mic / Clip Badge Illustration */}
                <div className="flex h-44 w-44 items-center justify-center rounded-full bg-slate-100 border-2 border-slate-200">
                  <svg width="96" height="96" viewBox="0 0 64 64" fill="none">
                    <rect
                      x="18"
                      y="10"
                      width="28"
                      height="42"
                      rx="8"
                      fill="#94A3B8"
                      stroke="#475569"
                      strokeWidth="3"
                    />
                    <circle cx="32" cy="24" r="6" fill="#475569" />
                    <line
                      x1="24"
                      y1="38"
                      x2="40"
                      y2="38"
                      stroke="#E2E8F0"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M24 10V6h16v4"
                      stroke="#475569"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <span
                  className="mt-6 font-extrabold text-slate-700"
                  style={{ fontFamily: sansFont, fontSize: 32 }}
                >
                  Expensive Clip-On Mic
                </span>
                <span
                  className="mt-2 font-semibold text-slate-400"
                  style={{ fontFamily: monoFont, fontSize: 20 }}
                >
                  ₹12,000 / staff • Charging hassle
                </span>

                {/* Red Stamp: NO WEARABLE BADGES */}
                {frame >= 26 && (
                  <div
                    className="absolute z-20 rounded-2xl bg-red-600 px-8 py-4 shadow-2xl"
                    style={{
                      border: "4px solid #FFFFFF",
                      opacity: stampSlam,
                      transform: `rotate(-9deg) scale(${1.6 - stampSlam * 0.6})`,
                      boxShadow: "0 20px 50px rgba(220, 38, 38, 0.45)",
                    }}
                  >
                    <span
                      className="font-black tracking-wider text-white uppercase whitespace-nowrap"
                      style={{ fontFamily: sansFont, fontSize: 34 }}
                    >
                      ✕ NO WEARABLE BADGES
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PHASE 2: Smartphone Frame on Counter + Live Hinglish Waveform + Counter Capture Card */}
          {frame >= 54 && (
            <div
              className="relative flex flex-col items-center justify-center"
              style={{
                width: 880,
                opacity: phoneEnter,
                transform: `translateY(${(1 - phoneEnter) * 90}px) scale(${0.86 + phoneEnter * 0.14})`,
              }}
            >
              {/* Smartphone Mockup */}
              <div
                className="relative z-10 flex flex-col rounded-[48px] bg-slate-950 p-4 shadow-2xl"
                style={{
                  width: 460,
                  height: 670,
                  border: "4px solid #334155",
                  boxShadow: "0 35px 80px rgba(17, 24, 39, 0.35)",
                }}
              >
                {/* Top Speaker Notch */}
                <div className="mx-auto mt-2 mb-4 h-6 w-28 rounded-full bg-slate-900 border border-slate-800" />

                {/* Phone Screen */}
                <div
                  className="flex flex-1 flex-col justify-between rounded-[36px] p-6"
                  style={{
                    background:
                      "linear-gradient(180deg, #0F172A 0%, #09152E 100%)",
                  }}
                >
                  {/* Top Live Recording Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-full bg-blue-500/20 px-3.5 py-1.5 border border-blue-400/45">
                      <div
                        className="h-2.5 w-2.5 rounded-full bg-blue-400"
                        style={{
                          opacity: 0.5 + 0.5 * Math.sin(frame * 0.25),
                        }}
                      />
                      <span
                        className="font-bold text-blue-200 uppercase"
                        style={{ fontFamily: monoFont, fontSize: 15 }}
                      >
                        COUNTER MIC ON
                      </span>
                    </div>
                    <span
                      className="font-bold text-slate-400"
                      style={{ fontFamily: monoFont, fontSize: 16 }}
                    >
                      01:24
                    </span>
                  </div>

                  {/* Live Hinglish Voice Waveform */}
                  <div className="my-4 flex flex-col items-center">
                    <div className="flex h-36 items-center justify-center gap-1.5">
                      {WAVE_BARS.map((barIdx) => {
                        const amp =
                          0.28 +
                          0.72 *
                            Math.abs(
                              Math.sin(frame * 0.22 + barIdx * 0.55) *
                                Math.cos(frame * 0.11 + barIdx * 0.25),
                            );
                        const height = Math.round(18 + amp * 96);

                        return (
                          <div
                            key={barIdx}
                            className="w-2.5 rounded-full"
                            style={{
                              height,
                              background:
                                "linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)",
                              boxShadow: "0 0 12px rgba(37, 99, 235, 0.45)",
                            }}
                          />
                        );
                      })}
                    </div>

                    <div
                      className="mt-4 rounded-2xl bg-white/10 px-4 py-3 text-center border border-blue-400/20"
                      style={{ width: "100%" }}
                    >
                      <span
                        className="font-semibold text-blue-100"
                        style={{ fontFamily: sansFont, fontSize: 20 }}
                      >
                        &ldquo;Sir, 55-inch QLED par EMI milegi?&rdquo;
                      </span>
                    </div>
                  </div>

                  {/* Clean Green Counter Capture Card */}
                  <div
                    className="rounded-2xl p-4 shadow-xl"
                    style={{
                      background:
                        "linear-gradient(135deg, #16A34A 0%, #15803D 100%)",
                      opacity: greenCardSlide,
                      transform: `translateY(${(1 - greenCardSlide) * 24}px)`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-extrabold text-white"
                        style={{ fontFamily: sansFont, fontSize: 22 }}
                      >
                        Counter Capture
                      </span>
                      <span
                        className="rounded-full bg-white/20 px-3 py-1 font-bold text-white"
                        style={{ fontFamily: monoFont, fontSize: 13 }}
                      >
                        AUTO-SYNC
                      </span>
                    </div>
                    <span
                      className="mt-1 block font-semibold text-emerald-100"
                      style={{ fontFamily: sansFont, fontSize: 17 }}
                    >
                      Speaker split • Hinglish intent tagged
                    </span>
                  </div>
                </div>
              </div>

              {/* Counter Surface Base */}
              <div
                className="-mt-4 h-8 w-[640px] rounded-full shadow-xl"
                style={{
                  background:
                    "linear-gradient(90deg, #CBD5E1, #E2E8F0, #CBD5E1)",
                  borderBottom: "4px solid #94A3B8",
                }}
              />

              {/* Floating Stat Card Left: ₹0 Hardware */}
              <div
                className="absolute left-0 top-8 z-20 flex items-center gap-3.5 rounded-3xl bg-white px-6 py-4 shadow-2xl"
                style={{
                  border: "2px solid rgba(22, 163, 74, 0.25)",
                  opacity: statLeftPop,
                  transform: `translateY(${statBob1}px) rotate(-4deg) scale(${0.7 + statLeftPop * 0.3})`,
                }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
                  <span
                    className="font-black text-emerald-700"
                    style={{ fontFamily: sansFont, fontSize: 26 }}
                  >
                    ₹0
                  </span>
                </div>
                <div className="flex flex-col">
                  <span
                    className="text-xs font-bold uppercase tracking-wider text-slate-400"
                    style={{ fontFamily: monoFont }}
                  >
                    CAPEX
                  </span>
                  <span
                    className="font-extrabold text-slate-900"
                    style={{ fontFamily: sansFont, fontSize: 26 }}
                  >
                    ₹0 Hardware
                  </span>
                </div>
              </div>

              {/* Floating Stat Card Right: Hinglish AI */}
              <div
                className="absolute right-0 bottom-44 z-20 flex items-center gap-3.5 rounded-3xl px-6 py-4 shadow-2xl"
                style={{
                  backgroundColor: "#0F172A",
                  border: "2px solid rgba(59, 130, 246, 0.55)",
                  opacity: statRightPop,
                  transform: `translateY(${statBob2}px) rotate(4deg) scale(${0.7 + statRightPop * 0.3})`,
                }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600/25">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2v20M7 6v12M17 6v12M3 10v4M21 10v4"
                      stroke="#60A5FA"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span
                    className="text-xs font-bold uppercase tracking-wider text-blue-400"
                    style={{ fontFamily: monoFont }}
                  >
                    VOICE ENGINE
                  </span>
                  <span
                    className="font-extrabold text-white"
                    style={{ fontFamily: sansFont, fontSize: 26 }}
                  >
                    Hinglish AI
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
