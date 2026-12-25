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

export const Scene2Coupons: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Scale slash trigger cleanly to scene duration (35f on 90f, ~28f on 74f)
  const SLASH_START = Math.round(durationInFrames * 0.38);

  const backCardLeft = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const backCardRight = spring({
    frame: Math.max(0, frame - 7),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const heroCoupon = spring({
    frame: Math.max(0, frame - 11),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  // Animated thick red slash
  const slashProgress = interpolate(
    frame,
    [SLASH_START, SLASH_START + 10],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Impact micro-jolt when slash hits
  const joltX =
    frame >= SLASH_START && frame < SLASH_START + 10
      ? Math.sin((frame - SLASH_START) * 2.4) *
        interpolate(frame, [SLASH_START, SLASH_START + 10], [10, 0])
      : 0;

  const stampPop = spring({
    frame: Math.max(0, frame - (SLASH_START + 5)),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.7 },
  });

  const marginPill = spring({
    frame: Math.max(0, frame - (SLASH_START + 10)),
    fps,
    config: { damping: 14, stiffness: 230 },
  });

  const profitPill = spring({
    frame: Math.max(0, frame - (SLASH_START + 14)),
    fps,
    config: { damping: 14, stiffness: 230 },
  });

  const couponDim = interpolate(
    frame,
    [SLASH_START + 3, SLASH_START + 14],
    [1, 0.52],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const exitFade = interpolate(
    frame,
    [durationInFrames - 7, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const slashLength = 860;

  return (
    <AbsoluteFill>
      <CanvasBackground theme="light" watermark="STRATEGY" />

      <AbsoluteFill style={{ opacity: exitFade }}>
        <SceneHeader theme="light">Not flat discounts</SceneHeader>

        {/* Centerpiece: Layered Discount Coupons */}
        <div
          className="absolute inset-x-0 flex flex-col items-center justify-center"
          style={{
            top: 430,
            height: 980,
            transform: `translateX(${joltX}px)`,
          }}
        >
          <div className="relative flex items-center justify-center w-[860px] h-[560px]">
            {/* Back Left Coupon: BUY 1 GET 1 */}
            <div
              className="absolute left-8 top-6 flex flex-col items-center justify-center rounded-3xl px-8 py-7 shadow-xl"
              style={{
                width: 410,
                height: 230,
                backgroundColor: "#FFEDD5",
                border: "3px dashed #FB923C",
                opacity: backCardLeft * couponDim,
                transform: `translateY(${(1 - backCardLeft) * 60}px) rotate(-11deg) scale(${0.85 + backCardLeft * 0.15})`,
              }}
            >
              <span
                className="text-sm font-bold uppercase tracking-widest text-orange-600"
                style={{ fontFamily: monoFont }}
              >
                CLEARANCE DEAL
              </span>
              <span
                className="mt-1 font-extrabold text-orange-950"
                style={{ fontFamily: sansFont, fontSize: 44 }}
              >
                BUY 1 GET 1
              </span>
            </div>

            {/* Back Right Coupon: FESTIVE 20% OFF */}
            <div
              className="absolute right-8 top-10 flex flex-col items-center justify-center rounded-3xl px-8 py-7 shadow-xl"
              style={{
                width: 420,
                height: 235,
                backgroundColor: "#DBEAFE",
                border: "3px dashed #60A5FA",
                opacity: backCardRight * couponDim,
                transform: `translateY(${(1 - backCardRight) * 60}px) rotate(10deg) scale(${0.85 + backCardRight * 0.15})`,
              }}
            >
              <span
                className="text-sm font-bold uppercase tracking-widest text-blue-600"
                style={{ fontFamily: monoFont }}
              >
                SEASONAL OFFER
              </span>
              <span
                className="mt-1 font-extrabold text-blue-950"
                style={{ fontFamily: sansFont, fontSize: 42 }}
              >
                FESTIVE 20% OFF
              </span>
            </div>

            {/* Front Hero Coupon: Large Yellow FLAT 30% OFF */}
            <div
              className="relative z-10 flex flex-col items-center justify-center rounded-[36px] px-12 py-10 shadow-2xl"
              style={{
                width: 680,
                height: 330,
                marginTop: 90,
                background:
                  "linear-gradient(135deg, #FDE047 0%, #FACC15 100%)",
                border: "4px dashed #854D0E",
                boxShadow: "0 30px 70px rgba(17, 24, 39, 0.22)",
                opacity: heroCoupon,
                filter: `saturate(${couponDim})`,
                transform: `translateY(${(1 - heroCoupon) * 80}px) scale(${0.84 + heroCoupon * 0.16}) rotate(-2deg)`,
              }}
            >
              {/* Ticket Cutout Notches */}
              <div
                className="absolute -left-7 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full"
                style={{ backgroundColor: "#F8FAFC" }}
              />
              <div
                className="absolute -right-7 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full"
                style={{ backgroundColor: "#F8FAFC" }}
              />

              <span
                className="rounded-full bg-amber-950 px-5 py-1.5 text-sm font-bold uppercase tracking-widest text-yellow-300"
                style={{ fontFamily: monoFont }}
              >
                STOREWIDE COUPON
              </span>
              <div
                className="mt-4 font-black tracking-tight text-slate-950"
                style={{ fontFamily: sansFont, fontSize: 82, lineHeight: 1 }}
              >
                FLAT 30% OFF
              </div>
              <span
                className="mt-3 font-bold text-amber-950/80"
                style={{ fontFamily: sansFont, fontSize: 24 }}
              >
                No strategy • Instant margin bleed
              </span>
            </div>

            {/* Animated Thick Red Slash Across the Hero Coupon (starts frame 155 / local 35) */}
            {frame >= SLASH_START && (
              <svg
                className="pointer-events-none absolute inset-0 z-20"
                width="860"
                height="560"
                viewBox="0 0 860 560"
                fill="none"
              >
                <line
                  x1="125"
                  y1="445"
                  x2="735"
                  y2="145"
                  stroke="#DC2626"
                  strokeWidth="26"
                  strokeLinecap="round"
                  strokeDasharray={slashLength}
                  strokeDashoffset={slashLength * (1 - slashProgress)}
                  style={{
                    filter: "drop-shadow(0 8px 16px rgba(220, 38, 38, 0.45))",
                  }}
                />
              </svg>
            )}

            {/* Red Stamp Badge: ✕ NOT STEP ONE */}
            {frame >= SLASH_START + 6 && (
              <div
                className="absolute z-30 flex items-center gap-3 rounded-2xl bg-red-600 px-8 py-4 shadow-2xl"
                style={{
                  bottom: 38,
                  border: "4px solid #FFFFFF",
                  opacity: stampPop,
                  transform: `rotate(-6deg) scale(${1.55 - stampPop * 0.55})`,
                  boxShadow: "0 20px 50px rgba(220, 38, 38, 0.48)",
                }}
              >
                <span
                  className="font-black text-white tracking-wider uppercase"
                  style={{ fontFamily: sansFont, fontSize: 36 }}
                >
                  ✕ NOT STEP ONE
                </span>
              </div>
            )}
          </div>

          {/* Bottom Warning Pills: ↓ MARGIN  ↓ PROFIT */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <div
              className="flex items-center gap-3 rounded-full bg-red-50 px-8 py-4 shadow-lg"
              style={{
                border: "2.5px solid #FCA5A5",
                opacity: marginPill,
                transform: `translateY(${(1 - marginPill) * 28}px) scale(${0.9 + marginPill * 0.1})`,
              }}
            >
              <span
                className="font-extrabold text-red-600"
                style={{ fontFamily: sansFont, fontSize: 34 }}
              >
                ↓ MARGIN
              </span>
            </div>

            <div
              className="flex items-center gap-3 rounded-full bg-red-50 px-8 py-4 shadow-lg"
              style={{
                border: "2.5px solid #FCA5A5",
                opacity: profitPill,
                transform: `translateY(${(1 - profitPill) * 28}px) scale(${0.9 + profitPill * 0.1})`,
              }}
            >
              <span
                className="font-extrabold text-red-600"
                style={{ fontFamily: sansFont, fontSize: 34 }}
              >
                ↓ PROFIT
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
