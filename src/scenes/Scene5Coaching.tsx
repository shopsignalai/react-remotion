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

const GRID_TILES = Array.from({ length: 16 }, (_, i) => i);

export const Scene5Coaching: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const coachingStart = Math.round(durationInFrames * 0.25);
  const gridStart = Math.round(durationInFrames * 0.45);
  const fillStart = Math.round(durationInFrames * 0.52);
  const fillEnd = Math.max(fillStart + 28, durationInFrames - 26);

  const alertPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const coachingPop = spring({
    frame: Math.max(0, frame - coachingStart),
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.9 },
  });

  const gridPop = spring({
    frame: Math.max(0, frame - gridStart),
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  const dealsBadgePop = spring({
    frame: Math.max(0, frame - Math.round((fillStart + fillEnd) / 2)),
    fps,
    config: { damping: 11, stiffness: 250 },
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

  // Outward signal pulse rings from walk-out alert -> coaching card
  const pulseCycle = (frame % 36) / 36;
  const pulseScale = 0.85 + pulseCycle * 0.65;
  const pulseOpacity = interpolate(pulseCycle, [0, 0.2, 1], [0, 0.6, 0]);

  const filledDealsCount = Math.min(
    14,
    Math.max(
      0,
      Math.floor(
        interpolate(frame, [fillStart, fillEnd], [0, 14], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      ),
    ),
  );

  return (
    <AbsoluteFill>
      <CanvasBackground theme="dark" watermark="COACHING" />

      <AbsoluteFill style={{ opacity: exitFade }}>
        <SceneHeader theme="dark" stepBadge="STEP 02 / 03">
          30-sec post-talk coaching
        </SceneHeader>

        {/* Centerpiece: Split Counter Card + Pulsing Coaching Card + Conversion Grid */}
        <div
          className="absolute inset-x-0 flex flex-col items-center justify-center px-12"
          style={{ top: 430, height: 990 }}
        >
          {/* Top Card: Walk-Out Alert */}
          <div
            className="relative z-10 w-[860px] rounded-[30px] p-6 shadow-2xl"
            style={{
              backgroundColor: "#1F1B1D",
              border: "2px solid rgba(248, 113, 113, 0.45)",
              opacity: alertPop,
              transform: `translateY(${(1 - alertPop) * 40}px) scale(${0.9 + alertPop * 0.1})`,
              boxShadow: "0 20px 50px rgba(239, 68, 68, 0.18)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-4 w-4 rounded-full bg-red-500 shadow-[0_0_12px_#EF4444]" />
                <span
                  className="font-bold tracking-wider text-red-400 uppercase"
                  style={{ fontFamily: monoFont, fontSize: 19 }}
                >
                  WALK-OUT ALERT • 00:08 AGO
                </span>
              </div>
              <span
                className="rounded-full bg-red-500/15 px-4 py-1 font-bold text-red-300"
                style={{ fontFamily: monoFont, fontSize: 16 }}
              >
                COUNTER #02
              </span>
            </div>

            <div
              className="mt-3 font-extrabold text-white"
              style={{ fontFamily: sansFont, fontSize: 33, lineHeight: 1.25 }}
            >
              &ldquo;55-inch QLED ₹48k budget se bahar&rdquo;
            </div>
          </div>

          {/* Pulsing Signal Bridge */}
          <div className="relative my-3 flex h-16 w-full items-center justify-center">
            {frame >= 24 && (
              <>
                <div
                  className="absolute h-16 w-16 rounded-full border-2 border-blue-400"
                  style={{
                    opacity: pulseOpacity,
                    transform: `scale(${pulseScale})`,
                  }}
                />
                <div
                  className="relative z-10 flex items-center gap-2 rounded-full px-5 py-1.5 shadow-lg"
                  style={{
                    backgroundColor: "#2563EB",
                    opacity: coachingPop,
                    boxShadow: "0 0 24px rgba(37, 99, 235, 0.65)",
                  }}
                >
                  <span
                    className="font-extrabold text-white uppercase tracking-wider"
                    style={{ fontFamily: monoFont, fontSize: 17 }}
                  >
                    ⚡ AI TIP IN 18 SEC
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Hero Card: Deep Navy + Signal Blue & Growth Emerald ShopSignal Coaching Card */}
          <div
            className="relative z-10 w-[860px] rounded-[34px] p-7 shadow-2xl"
            style={{
              background:
                "linear-gradient(145deg, #0F172A 0%, #0B1938 60%, #062C22 100%)",
              border: "2.5px solid #3B82F6",
              opacity: coachingPop,
              transform: `translateY(${(1 - coachingPop) * 50}px) scale(${0.88 + coachingPop * 0.12})`,
              boxShadow:
                "0 24px 70px rgba(37, 99, 235, 0.35), inset 0 1px 0 rgba(255,255,255,0.18)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-black text-xl">
                  ⚡
                </div>
                <span
                  className="font-extrabold tracking-wide text-blue-300 uppercase"
                  style={{ fontFamily: monoFont, fontSize: 20 }}
                >
                  ShopSignal Coaching Tip
                </span>
              </div>
              <span
                className="rounded-full bg-blue-500/20 px-4 py-1 font-bold text-blue-200 border border-blue-400/40"
                style={{ fontFamily: monoFont, fontSize: 16 }}
              >
                PRIVATE • AUDIO + TEXT
              </span>
            </div>

            <div
              className="mt-4 font-extrabold text-white"
              style={{ fontFamily: sansFont, fontSize: 38, lineHeight: 1.2 }}
            >
              &ldquo;Pitch ₹4,500 HDFC Cashback + ₹3,625/mo 0% EMI&rdquo;
            </div>

            <div className="mt-5 flex items-center gap-4">
              <span
                className="rounded-full bg-emerald-600 px-5 py-2 font-extrabold text-white"
                style={{ fontFamily: monoFont, fontSize: 19 }}
              >
                Effective: ₹43,500 ✓
              </span>
              <span
                className="font-semibold text-emerald-300"
                style={{ fontFamily: sansFont, fontSize: 22 }}
              >
                Zero flat discount needed
              </span>
            </div>
          </div>

          {/* Bottom Mini Conversion Grid Filling with Green Checkmarks (+14 Deals) */}
          <div
            className="mt-6 flex w-[860px] items-center justify-between rounded-[30px] bg-zinc-900/95 px-7 py-5 shadow-2xl"
            style={{
              border: "1.5px solid rgba(255,255,255,0.12)",
              opacity: gridPop,
              transform: `translateY(${(1 - gridPop) * 35}px)`,
            }}
          >
            <div className="flex flex-col">
              <span
                className="font-bold tracking-wider text-zinc-400 uppercase"
                style={{ fontFamily: monoFont, fontSize: 17 }}
              >
                WEEKLY RECOVERIES
              </span>
              <div className="mt-2 grid grid-cols-8 gap-2.5">
                {GRID_TILES.map((idx) => {
                  const isChecked = idx < filledDealsCount;
                  const tileAppearFrame =
                    fillStart + Math.round((idx / 14) * (fillEnd - fillStart));
                  const checkPop = isChecked
                    ? spring({
                        frame: Math.max(0, frame - tileAppearFrame),
                        fps,
                        config: { damping: 11, stiffness: 320 },
                      })
                    : 0;

                  return (
                    <div
                      key={idx}
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: isChecked
                          ? "#16A34A"
                          : "rgba(255,255,255,0.07)",
                        border: isChecked
                          ? "1.5px solid #86EFAC"
                          : "1.5px solid rgba(255,255,255,0.10)",
                        transform: isChecked
                          ? `scale(${0.75 + checkPop * 0.25})`
                          : "scale(1)",
                        boxShadow: isChecked
                          ? "0 0 14px rgba(34, 197, 94, 0.45)"
                          : "none",
                      }}
                    >
                      {isChecked ? (
                        <span className="font-black text-white text-xl">✓</span>
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-zinc-600" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* +14 Deals Pill */}
            <div
              className="flex flex-col items-center justify-center rounded-2xl bg-emerald-500 px-6 py-4 shadow-xl"
              style={{
                opacity: dealsBadgePop,
                transform: `scale(${0.75 + dealsBadgePop * 0.25})`,
                boxShadow: "0 14px 30px rgba(22, 163, 74, 0.45)",
              }}
            >
              <span
                className="font-black text-slate-950"
                style={{ fontFamily: sansFont, fontSize: 38, lineHeight: 1 }}
              >
                +{filledDealsCount} Deals
              </span>
              <span
                className="mt-1 font-bold text-emerald-950 uppercase"
                style={{ fontFamily: monoFont, fontSize: 15 }}
              >
                SAVED THIS WEEK
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
