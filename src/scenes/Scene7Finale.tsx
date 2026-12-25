import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CanvasBackground } from "../components/CanvasBackground";
import { SceneHeader } from "../components/SceneHeader";
import { LOGO_CANDIDATES, resolveStaticFile } from "../data/assets";
import { monoFont, sansFont } from "../fonts";

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;
const TYPED_COMMENT = "Walk-outs say soch ke batayenge...";

type Scene7FinaleProps = {
  readonly partBStart?: number;
  readonly partCStart?: number;
};

export const Scene7Finale: React.FC<Scene7FinaleProps> = ({
  partBStart = 75,
  partCStart = 135,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const partADuration = partBStart;
  const partBDuration = Math.max(30, partCStart - partBStart);
  const partCDuration = Math.max(30, durationInFrames - partCStart);

  // ================= PART A =================
  const strikeStart = Math.round(partADuration * 0.36);
  const strikeEnd = Math.round(partADuration * 0.5);
  const calendarStart = Math.round(partADuration * 0.52);

  const walkInPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const strikeProgress = interpolate(frame, [strikeStart, strikeEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const walkInExit = interpolate(
    frame,
    [calendarStart - 2, calendarStart + 6],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const calendarPop = spring({
    frame: Math.max(0, frame - calendarStart),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const closedWeekCount = Math.round(
    interpolate(frame, [calendarStart + 6, partADuration - 7], [0, 47], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const partAExit = interpolate(
    frame,
    [partADuration - 6, partADuration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // ================= PART B =================
  const bFrame = Math.max(0, frame - partBStart);
  const typingEnd = Math.round(partBDuration * 0.66);
  const cursorStart = Math.round(partBDuration * 0.52);
  const clickFrame = Math.round(partBDuration * 0.76);

  const commentCardPop = spring({
    frame: Math.max(0, bFrame - 4),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const charsTyped = Math.floor(
    interpolate(bFrame, [10, typingEnd], [0, TYPED_COMMENT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const cursorApproach = interpolate(
    bFrame,
    [cursorStart, clickFrame - 1],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const sendPressed = bFrame >= clickFrame && bFrame <= clickFrame + 6;
  const isSent = bFrame >= clickFrame + 2;
  const partBExit = interpolate(
    bFrame,
    [partBDuration - 6, partBDuration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // ================= PART C =================
  const cFrame = Math.max(0, frame - partCStart);
  const outroCursorStart = Math.round(partCDuration * 0.22);
  const followClickFrame = Math.round(partCDuration * 0.48);

  const logoPop = spring({
    frame: Math.max(0, cFrame - 2),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const followBtnPop = spring({
    frame: Math.max(0, cFrame - 8),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const outroCursorMove = interpolate(
    cFrame,
    [outroCursorStart, followClickFrame - 1],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const followClicked = cFrame >= followClickFrame;
  const followSpring = followClicked
    ? spring({
        frame: cFrame - followClickFrame,
        fps,
        config: { damping: 10, stiffness: 260 },
      })
    : 0;

  // ---------------- PART A RENDER ----------------
  if (frame < partBStart) {
    return (
      <AbsoluteFill>
        <CanvasBackground theme="emerald" watermark="DEALS" />

        <AbsoluteFill style={{ opacity: partAExit }}>
          <SceneHeader theme="emerald">
            Footfall <span className="text-emerald-200">≠</span> closed deals
          </SceneHeader>

          <div
            className="absolute inset-x-0 flex items-center justify-center px-12"
            style={{ top: 430, height: 960 }}
          >
            {/* Walk-Ins Card with Animated Strikethrough */}
            {frame < calendarStart + 8 && (
              <div
                className="absolute flex flex-col items-center justify-center rounded-[36px] bg-white/12 px-12 py-12 backdrop-blur-md shadow-2xl"
                style={{
                  width: 780,
                  border: "2px solid rgba(255,255,255,0.28)",
                  opacity: walkInPop * walkInExit,
                  transform: `scale(${0.86 + walkInPop * 0.14}) translateY(${(1 - walkInExit) * -35}px)`,
                }}
              >
                <div className="relative inline-flex items-center gap-4">
                  <span style={{ fontSize: 54 }}>👁</span>
                  <span
                    className="font-black text-white"
                    style={{ fontFamily: sansFont, fontSize: 66 }}
                  >
                    100 Walk-Ins
                  </span>

                  {/* Animated Strikethrough Line */}
                  {frame >= strikeStart && (
                    <div
                      className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-3 rounded-full bg-red-400 shadow-[0_0_16px_rgba(248,113,113,0.85)]"
                      style={{
                        width: `${strikeProgress * 100}%`,
                      }}
                    />
                  )}
                </div>
                <span
                  className="mt-4 font-bold text-emerald-100"
                  style={{ fontFamily: sansFont, fontSize: 34 }}
                >
                  ...but 43 walked out?
                </span>
              </div>
            )}

            {/* Weekly Calendar Filling with Green Checkmarks: Closed This Week: 47 */}
            {frame >= calendarStart - 1 && (
              <div
                className="flex w-[840px] flex-col rounded-[38px] bg-white p-9 shadow-2xl"
                style={{
                  opacity: calendarPop,
                  transform: `translateY(${(1 - calendarPop) * 60}px) scale(${0.88 + calendarPop * 0.12})`,
                  boxShadow: "0 35px 80px rgba(0, 0, 0, 0.35)",
                }}
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                  <span
                    className="font-extrabold text-slate-900"
                    style={{ fontFamily: sansFont, fontSize: 34 }}
                  >
                    Weekly Sales Calendar
                  </span>
                  <span
                    className="rounded-full bg-emerald-100 px-5 py-2 font-extrabold text-emerald-700"
                    style={{ fontFamily: monoFont, fontSize: 20 }}
                  >
                    LIVE TRACKER
                  </span>
                </div>

                {/* 7-Day Columns */}
                <div className="mt-6 grid grid-cols-7 gap-3">
                  {DAYS.map((day, idx) => {
                    const dayActiveFrame = calendarStart + 6 + idx * 4;
                    const dayActive = frame >= dayActiveFrame;
                    const checkPop = dayActive
                      ? spring({
                          frame: Math.max(0, frame - dayActiveFrame),
                          fps,
                          config: { damping: 11, stiffness: 300 },
                        })
                      : 0;

                    return (
                      <div
                        key={day}
                        className="flex flex-col items-center rounded-2xl bg-slate-50 py-4 border border-slate-200/70"
                      >
                        <span
                          className="font-bold text-slate-500"
                          style={{ fontFamily: monoFont, fontSize: 17 }}
                        >
                          {day}
                        </span>
                        <div
                          className="mt-3 flex h-14 w-14 items-center justify-center rounded-2xl"
                          style={{
                            backgroundColor: dayActive
                              ? "#16A34A"
                              : "#E2E8F0",
                            transform: dayActive
                              ? `scale(${0.7 + checkPop * 0.3})`
                              : "scale(1)",
                            boxShadow: dayActive
                              ? "0 8px 18px rgba(22, 163, 74, 0.4)"
                              : "none",
                          }}
                        >
                          <span className="font-black text-white text-2xl">
                            ✓
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Counter */}
                <div className="mt-7 flex items-center justify-between rounded-2xl bg-emerald-950 px-7 py-5">
                  <span
                    className="font-bold text-emerald-300 uppercase tracking-wider"
                    style={{ fontFamily: monoFont, fontSize: 22 }}
                  >
                    Closed This Week:
                  </span>
                  <span
                    className="font-black text-white tabular-nums"
                    style={{ fontFamily: sansFont, fontSize: 56, lineHeight: 1 }}
                  >
                    {closedWeekCount}
                  </span>
                </div>
              </div>
            )}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // ---------------- PART B RENDER ----------------
  if (frame < partCStart) {
    return (
      <AbsoluteFill>
        <CanvasBackground theme="light" watermark="DEALS" />

        <AbsoluteFill style={{ opacity: partBExit }}>
          <SceneHeader theme="light">
            What&apos;s your biggest challenge?
          </SceneHeader>

          <div
            className="absolute inset-x-0 flex items-center justify-center px-12"
            style={{ top: 430, height: 960 }}
          >
            {/* Interactive Comment Card (Showroom Owner) */}
            <div
              className="relative w-[840px] rounded-[36px] bg-white p-8 shadow-2xl"
              style={{
                border: "2px solid rgba(17, 24, 39, 0.10)",
                boxShadow: "0 30px 75px rgba(17, 24, 39, 0.16)",
                opacity: commentCardPop,
                transform: `translateY(${(1 - commentCardPop) * 55}px) scale(${0.9 + commentCardPop * 0.1})`,
              }}
            >
              {/* User Header */}
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 border-2 border-emerald-300">
                  <span className="text-3xl">🏪</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="font-extrabold text-slate-950"
                      style={{ fontFamily: sansFont, fontSize: 28 }}
                    >
                      Showroom Owner
                    </span>
                    <span
                      className="rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-600"
                      style={{ fontFamily: monoFont, fontSize: 15 }}
                    >
                      ELECTRONICS RETAIL
                    </span>
                  </div>
                  <span
                    className="font-medium text-slate-400"
                    style={{ fontFamily: sansFont, fontSize: 19 }}
                  >
                    Commenting on @shopsignal.in
                  </span>
                </div>
              </div>

              {/* Typing Input Box */}
              <div
                className="mt-6 flex items-center justify-between rounded-2xl bg-slate-50 px-6 py-5"
                style={{
                  border: "2px solid #CBD5E1",
                  minHeight: 108,
                }}
              >
                <div
                  className="font-bold text-slate-900"
                  style={{ fontFamily: sansFont, fontSize: 30 }}
                >
                  <span>{TYPED_COMMENT.slice(0, charsTyped)}</span>
                  {!isSent && (
                    <span
                      className="inline-block w-1 h-8 ml-1 align-middle bg-emerald-600"
                      style={{
                        opacity: Math.floor(bFrame / 6) % 2 === 0 ? 1 : 0,
                      }}
                    />
                  )}
                </div>

                {/* Send Button */}
                <div
                  className="relative flex items-center gap-2 rounded-xl px-6 py-3.5 shadow-lg"
                  style={{
                    backgroundColor: isSent ? "#16A34A" : "#2563EB",
                    transform: `scale(${sendPressed ? 0.9 : 1})`,
                  }}
                >
                  <span
                    className="font-extrabold text-white"
                    style={{ fontFamily: sansFont, fontSize: 24 }}
                  >
                    {isSent ? "Sent ✓" : "Send"}
                  </span>
                </div>
              </div>

              {/* Animated Cursor Hand Pressing Send */}
              {bFrame >= cursorStart - 2 && (
                <div
                  className="pointer-events-none absolute z-30"
                  style={{
                    right: interpolate(cursorApproach, [0, 1], [-10, 56]),
                    bottom: interpolate(cursorApproach, [0, 1], [-24, 16]),
                    opacity: interpolate(
                      bFrame,
                      [cursorStart - 2, cursorStart + 3],
                      [0, 1],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      },
                    ),
                    transform: `scale(${sendPressed ? 0.85 : 1})`,
                  }}
                >
                  <svg width="54" height="54" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 3l14 9-6.5 1.8L9 20 5 3z"
                      fill="#111827"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // ---------------- PART C RENDER (Dark Outro) ----------------
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  return (
    <AbsoluteFill>
      <CanvasBackground theme="dark" watermark="DEALS" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-12">
        {/* Glow Behind Logo & Wordmark */}
        <div
          className="absolute rounded-full"
          style={{
            width: 720,
            height: 720,
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, rgba(22, 163, 74, 0.12) 48%, transparent 72%)",
          }}
        />

        {/* Official ShopSignal Logo + Wordmark */}
        <div
          className="relative z-10 flex flex-col items-center"
          style={{
            opacity: logoPop,
            transform: `scale(${0.72 + logoPop * 0.28}) translateY(${(1 - logoPop) * 32}px)`,
          }}
        >
          {/* Official ShopSignal Logo Emblem from public/shopsignal-logo.png */}
          {logoSrc ? (
            <div
              className="mb-9 overflow-hidden rounded-[42px] shadow-2xl"
              style={{
                width: 196,
                height: 196,
                backgroundColor: "#081026",
                border: "3px solid rgba(59, 130, 246, 0.65)",
                boxShadow:
                  "0 24px 60px rgba(37, 99, 235, 0.45), 0 0 36px rgba(22, 163, 74, 0.22)",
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

          <div
            className="font-black tracking-tight text-white"
            style={{
              fontFamily: sansFont,
              fontSize: 108,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            Shop<span style={{ color: "#3B82F6" }}>Signal</span>
          </div>

          <div
            className="mt-5 font-bold uppercase tracking-widest text-blue-200"
            style={{
              fontFamily: monoFont,
              fontSize: 26,
              letterSpacing: "0.24em",
            }}
          >
            TALK • COACHING • GROWTH
          </div>
        </div>

        {/* Interactive Follow Pill Button */}
        <div
          className="relative z-10 mt-16"
          style={{
            opacity: followBtnPop,
            transform: `translateY(${(1 - followBtnPop) * 30}px) scale(${followClicked ? 1 + followSpring * 0.08 : 1})`,
          }}
        >
          <div
            className="flex items-center gap-3 rounded-full px-12 py-6 shadow-2xl"
            style={{
              backgroundColor: followClicked ? "#16A34A" : "#2563EB",
              border: followClicked
                ? "3px solid #86EFAC"
                : "3px solid rgba(147, 197, 253, 0.65)",
              boxShadow: followClicked
                ? "0 20px 60px rgba(22, 163, 74, 0.55)"
                : "0 20px 55px rgba(37, 99, 235, 0.5)",
            }}
          >
            <span
              className="font-extrabold text-white"
              style={{
                fontFamily: sansFont,
                fontSize: 34,
              }}
            >
              {followClicked
                ? "Following ✓ @shopsignal.in"
                : "Follow @shopsignal.in"}
            </span>
          </div>

          {/* Animated Cursor Clicking Button */}
          {cFrame >= outroCursorStart && (
            <div
              className="pointer-events-none absolute z-30"
              style={{
                right: interpolate(outroCursorMove, [0, 1], [-45, 36]),
                bottom: interpolate(outroCursorMove, [0, 1], [-48, -10]),
                transform: `scale(${cFrame >= followClickFrame - 1 && cFrame <= followClickFrame + 3 ? 0.82 : 1})`,
              }}
            >
              <svg width="58" height="58" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 3l14 9-6.5 1.8L9 20 5 3z"
                  fill="#4ADE80"
                  stroke="#0F172A"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
