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

type StepCardData = {
  readonly num: string;
  readonly title: string;
  readonly detail: string;
  readonly accent: string;
  readonly delay: number;
};

const STEP_CARDS: readonly StepCardData[] = [
  {
    num: "01",
    title: "Counter Phone",
    detail: "Hinglish talks on existing desk phone",
    accent: "#2563EB",
    delay: 8,
  },
  {
    num: "02",
    title: "30s Post-Talk Tip",
    detail: "Instant cashback & EMI pitch",
    accent: "#2563EB",
    delay: 18,
  },
  {
    num: "03",
    title: "9 PM WhatsApp",
    detail: "Walk-out reasons & owner digest",
    accent: "#16A34A",
    delay: 28,
  },
];

const TIMELINE_LABELS = ["TALK", "COACHING", "CLOSED DEALS"] as const;

export const Scene3System: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const stagger = Math.max(5, Math.min(10, Math.round(durationInFrames * 0.1)));

  const lineProgress = interpolate(
    frame,
    [8, Math.max(24, Math.round(durationInFrames * 0.68))],
    [0, 1],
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

  return (
    <AbsoluteFill>
      <CanvasBackground theme="dark" watermark="SYSTEM" />

      <AbsoluteFill style={{ opacity: exitFade }}>
        <SceneHeader theme="dark">Our 3-step system</SceneHeader>

        {/* Centerpiece: 3 Crisp White Vertical Cards + Animated Green Timeline */}
        <div
          className="absolute inset-x-0 flex flex-col items-center justify-center px-12"
          style={{ top: 430, height: 980 }}
        >
          {/* Animated Green Timeline Bar */}
          <div className="relative mb-12 flex w-[920px] items-center justify-between px-10">
            {/* Track background */}
            <div
              className="absolute left-20 right-20 top-1/2 -translate-y-1/2 h-2 rounded-full"
              style={{ backgroundColor: "rgba(255,255,255,0.12)" }}
            />
            {/* Animated Signal Blue -> Growth Emerald fill */}
            <div
              className="absolute left-20 top-1/2 -translate-y-1/2 h-2 rounded-full"
              style={{
                width: `${lineProgress * 760}px`,
                background: "linear-gradient(90deg, #2563EB, #16A34A)",
                boxShadow: "0 0 18px rgba(37, 99, 235, 0.7)",
              }}
            />

            {TIMELINE_LABELS.map((label, idx) => {
              const nodeDelay = 6 + idx * Math.max(8, Math.round(stagger * 1.6));
              const nodePop = spring({
                frame: Math.max(0, frame - nodeDelay),
                fps,
                config: { damping: 13, stiffness: 220 },
              });
              const isFinalDealNode = idx === 2;

              return (
                <div
                  key={label}
                  className="relative z-10 flex items-center gap-2.5 rounded-full px-5 py-2.5 shadow-xl"
                  style={{
                    backgroundColor: isFinalDealNode ? "#052E16" : "#0F172A",
                    border: isFinalDealNode
                      ? "2px solid #4ADE80"
                      : "2px solid #60A5FA",
                    opacity: nodePop,
                    transform: `scale(${0.7 + nodePop * 0.3})`,
                    boxShadow: isFinalDealNode
                      ? "0 0 20px rgba(22, 163, 74, 0.40)"
                      : "0 0 20px rgba(37, 99, 235, 0.40)",
                  }}
                >
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor: isFinalDealNode ? "#4ADE80" : "#60A5FA",
                    }}
                  />
                  <span
                    className="font-bold tracking-wider uppercase"
                    style={{
                      fontFamily: monoFont,
                      fontSize: 19,
                      color: isFinalDealNode ? "#BBF7D0" : "#BFDBFE",
                    }}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* 3 Crisp White Vertical Cards */}
          <div className="flex w-[940px] items-stretch justify-between gap-6">
            {STEP_CARDS.map((card, idx) => {
              const pop = spring({
                frame: Math.max(0, frame - (4 + idx * stagger)),
                fps,
                config: { damping: 14, stiffness: 185, mass: 0.8 },
              });

              const floatY = Math.sin(frame * 0.065 + idx * 1.4) * 5;

              return (
                <div
                  key={card.num}
                  className="flex flex-1 flex-col justify-between rounded-[34px] bg-white p-7 shadow-2xl"
                  style={{
                    height: 460,
                    opacity: pop,
                    transform: `translateY(${(1 - pop) * 70 + floatY}px) scale(${0.86 + pop * 0.14})`,
                    boxShadow:
                      "0 28px 60px rgba(0, 0, 0, 0.45), 0 0 0 2px rgba(255,255,255,0.12)",
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="rounded-xl px-4 py-1.5 font-extrabold text-white"
                        style={{
                          fontFamily: monoFont,
                          fontSize: 22,
                          backgroundColor: card.accent,
                        }}
                      >
                        {card.num}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
                        {idx === 0 && (
                          <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="6"
                              y="2"
                              width="12"
                              height="20"
                              rx="2.5"
                              stroke="#16A34A"
                              strokeWidth="2.4"
                            />
                            <line
                              x1="10"
                              y1="18"
                              x2="14"
                              y2="18"
                              stroke="#16A34A"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                        {idx === 1 && (
                          <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
                              stroke="#0EA5E9"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                        {idx === 2 && (
                          <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                              stroke="#16A34A"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </div>
                    </div>

                    <h2
                      className="mt-7 font-extrabold text-slate-950"
                      style={{
                        fontFamily: sansFont,
                        fontSize: 34,
                        lineHeight: 1.15,
                      }}
                    >
                      {card.title}
                    </h2>
                    <p
                      className="mt-4 font-semibold text-slate-600"
                      style={{
                        fontFamily: sansFont,
                        fontSize: 22,
                        lineHeight: 1.38,
                      }}
                    >
                      {card.detail}
                    </p>
                  </div>

                  {/* Bottom Step Status Bar */}
                  <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
                    <div
                      className="h-2.5 flex-1 rounded-full"
                      style={{ backgroundColor: `${card.accent}22` }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: "100%",
                          backgroundColor: card.accent,
                        }}
                      />
                    </div>
                    <span
                      className="font-bold text-slate-400"
                      style={{ fontFamily: monoFont, fontSize: 15 }}
                    >
                      ACTIVE
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
