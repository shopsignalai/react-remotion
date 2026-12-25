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
import { monoFont, sansFont, serifItalicFont } from "../fonts";

export const Scene1Storefront: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardEnter = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 15, stiffness: 170, mass: 0.85 },
  });

  const awningDrop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.75 },
  });

  const openSignPop = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 11, stiffness: 230, mass: 0.7 },
  });

  const tagFloatPop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 13, stiffness: 190 },
  });

  const tvFloatPop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 13, stiffness: 190 },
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

  // Gentle organic bobbing
  const storefrontBob = Math.sin(frame * 0.06) * 6;
  const tagBobY = Math.sin(frame * 0.08 + 0.5) * 12;
  const tagRotate = Math.sin(frame * 0.05) * 3 - 8;
  const tvBobY = Math.cos(frame * 0.075) * 14;
  const tvRotate = Math.cos(frame * 0.05) * 3 + 7;

  // Glass reflection sweep
  const sheenX = interpolate(frame, [14, Math.max(30, durationInFrames - 10)], [-260, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Neon OPEN glow pulse
  const openGlow = 0.72 + 0.28 * Math.sin(frame * 0.22);

  return (
    <AbsoluteFill>
      <CanvasBackground theme="dark" watermark="SHOWROOM" />

      <AbsoluteFill style={{ opacity: exitFade }}>
        <SceneHeader theme="dark">
          If we managed your{" "}
          <span
            style={{
              fontFamily: serifItalicFont,
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: 94,
              color: "#60A5FA",
              letterSpacing: "-0.01em",
            }}
          >
            showroom&apos;s
          </span>{" "}
          sales
        </SceneHeader>

        {/* Centerpiece: 2.5D Illustrated Indian Electronics/Retail Showroom Storefront */}
        <div
          className="absolute inset-x-0 flex items-center justify-center"
          style={{ top: 470, height: 960 }}
        >
          {/* Ambient radial glow behind storefront */}
          <div
            className="absolute rounded-full"
            style={{
              width: 720,
              height: 720,
              background:
                "radial-gradient(circle, rgba(37, 99, 235, 0.24) 0%, rgba(22, 163, 74, 0.10) 45%, transparent 72%)",
              transform: `scale(${0.85 + cardEnter * 0.2})`,
            }}
          />

          {/* Main 2.5D Storefront Container */}
          <div
            className="relative flex flex-col items-center"
            style={{
              width: 720,
              opacity: cardEnter,
              transform: `translateY(${(1 - cardEnter) * 70 + storefrontBob}px) scale(${0.88 + cardEnter * 0.12})`,
            }}
          >
            {/* 2.5D Roof / Awning */}
            <div
              className="relative z-20 w-full overflow-hidden rounded-t-3xl border-b-4 border-slate-900 shadow-2xl"
              style={{
                height: 128,
                background:
                  "repeating-linear-gradient(90deg, #2563EB 0px, #2563EB 45px, #1E3A8A 45px, #1E3A8A 90px)",
                transform: `perspective(900px) rotateX(12deg) scaleY(${0.6 + awningDrop * 0.4})`,
                transformOrigin: "bottom center",
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.45)",
              }}
            >
              {/* Scalloped lower awning trim */}
              <div
                className="absolute inset-x-0 bottom-0 h-4"
                style={{
                  background: "rgba(0,0,0,0.28)",
                }}
              />
              {/* Centered Storefront Signboard */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="rounded-xl px-8 py-2.5 shadow-xl"
                  style={{
                    backgroundColor: "#0F172A",
                    border: "2px solid rgba(96, 165, 250, 0.55)",
                  }}
                >
                  <span
                    className="font-extrabold tracking-widest uppercase text-white"
                    style={{
                      fontFamily: monoFont,
                      fontSize: 32,
                      letterSpacing: "0.22em",
                    }}
                  >
                    SHOWROOM
                  </span>
                </div>
              </div>
            </div>

            {/* 2.5D Storefront Body */}
            <div
              className="relative z-10 w-[94%] rounded-b-3xl p-7 shadow-2xl"
              style={{
                height: 490,
                background:
                  "linear-gradient(180deg, #1E293B 0%, #0F172A 100%)",
                border: "2px solid rgba(255, 255, 255, 0.12)",
                boxShadow:
                  "0 36px 80px rgba(0, 0, 0, 0.65), 14px 18px 0px rgba(20, 83, 45, 0.65)",
              }}
            >
              {/* Glowing Glass Display Grid */}
              <div className="grid grid-cols-12 gap-5 h-full">
                {/* Main Left Display Window */}
                <div
                  className="col-span-8 relative overflow-hidden rounded-2xl p-6 flex flex-col justify-between"
                  style={{
                    background:
                      "linear-gradient(155deg, rgba(56, 189, 248, 0.20) 0%, rgba(15, 23, 42, 0.92) 55%, rgba(34, 197, 94, 0.18) 100%)",
                    border: "2px solid rgba(148, 163, 184, 0.28)",
                    boxShadow: "inset 0 0 40px rgba(56, 189, 248, 0.14)",
                  }}
                >
                  {/* Animated Diagonal Glass Sheen */}
                  <div
                    className="pointer-events-none absolute -top-20 bottom-0 w-28"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)",
                      transform: `translateX(${sheenX}px) skewX(-22deg)`,
                    }}
                  />

                  {/* Top Row: OPEN Neon Sign + Display Tag */}
                  <div className="flex items-start justify-between">
                    <div
                      className="rounded-xl px-4 py-2"
                      style={{
                        backgroundColor: "rgba(5, 46, 22, 0.92)",
                        border: "2px solid #4ADE80",
                        boxShadow: `0 0 ${18 * openGlow}px rgba(74, 222, 128, ${0.75 * openGlow})`,
                        transform: `scale(${openSignPop})`,
                      }}
                    >
                      <span
                        className="font-extrabold tracking-widest uppercase"
                        style={{
                          fontFamily: monoFont,
                          fontSize: 22,
                          color: "#86EFAC",
                        }}
                      >
                        ● OPEN
                      </span>
                    </div>

                    <div
                      className="rounded-lg px-3 py-1.5 text-xs font-bold uppercase tracking-wider"
                      style={{
                        fontFamily: monoFont,
                        backgroundColor: "rgba(255,255,255,0.08)",
                        color: "#CBD5E1",
                      }}
                    >
                      55&quot; QLED HUB
                    </div>
                  </div>

                  {/* Center Product Display: Smart TV + Soundbar Pedestal */}
                  <div className="flex flex-col items-center justify-center my-2">
                    {/* Glowing 55" QLED Screen */}
                    <div
                      className="relative rounded-xl p-1.5 shadow-2xl"
                      style={{
                        width: 280,
                        height: 162,
                        background:
                          "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
                        border: "3px solid #64748B",
                        boxShadow: "0 16px 32px rgba(0, 0, 0, 0.55)",
                      }}
                    >
                      <div
                        className="w-full h-full rounded-lg flex flex-col items-center justify-center relative overflow-hidden"
                        style={{
                          background:
                            "linear-gradient(135deg, #2563EB 0%, #0EA5E9 55%, #16A34A 100%)",
                        }}
                      >
                        <span
                          className="font-extrabold text-white tracking-tight"
                          style={{ fontFamily: sansFont, fontSize: 34 }}
                        >
                          4K QLED
                        </span>
                        <span
                          className="font-bold text-white/90"
                          style={{ fontFamily: monoFont, fontSize: 16 }}
                        >
                          0% EMI • ₹48,000
                        </span>
                      </div>
                    </div>
                    {/* TV Stand & Pedestal */}
                    <div className="w-8 h-5 bg-slate-500" />
                    <div className="w-36 h-3 rounded-full bg-slate-400/70" />
                    <div
                      className="mt-2 w-64 h-6 rounded-t-xl"
                      style={{
                        background:
                          "linear-gradient(90deg, #334155, #475569, #334155)",
                      }}
                    />
                  </div>

                  {/* Floor Reflection */}
                  <div className="h-3 w-full rounded-full bg-emerald-400/15" />
                </div>

                {/* Right Entrance Door + Appliance Shelf */}
                <div className="col-span-4 flex flex-col gap-4">
                  {/* Appliance Shelf */}
                  <div
                    className="flex-1 rounded-2xl p-4 flex flex-col items-center justify-center gap-2"
                    style={{
                      background: "rgba(30, 41, 59, 0.85)",
                      border: "2px solid rgba(148, 163, 184, 0.22)",
                    }}
                  >
                    {/* Smart Refrigerator / Appliance Icon */}
                    <svg width="64" height="82" viewBox="0 0 64 82" fill="none">
                      <rect
                        x="10"
                        y="4"
                        width="44"
                        height="74"
                        rx="7"
                        fill="#334155"
                        stroke="#94A3B8"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="12"
                        y1="32"
                        x2="52"
                        y2="32"
                        stroke="#94A3B8"
                        strokeWidth="2.5"
                      />
                      <rect x="44" y="13" width="3.5" height="12" rx="1.75" fill="#4ADE80" />
                      <rect x="44" y="40" width="3.5" height="18" rx="1.75" fill="#4ADE80" />
                    </svg>
                    <span
                      className="text-xs font-bold text-slate-300 uppercase tracking-wider"
                      style={{ fontFamily: monoFont }}
                    >
                      APPLIANCES
                    </span>
                  </div>

                  {/* Glass Door */}
                  <div
                    className="h-48 rounded-2xl relative flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(56, 189, 248, 0.14), rgba(15, 23, 42, 0.9))",
                      border: "2px solid rgba(148, 163, 184, 0.28)",
                    }}
                  >
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-12 rounded-full bg-emerald-400/80" />
                    <span
                      className="text-xs font-bold text-slate-400 tracking-widest uppercase"
                      style={{ fontFamily: monoFont }}
                    >
                      WALK-IN
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidewalk Base Step */}
            <div
              className="h-5 w-[102%] rounded-full"
              style={{
                background: "linear-gradient(90deg, #1E293B, #334155, #1E293B)",
                boxShadow: "0 18px 36px rgba(0, 0, 0, 0.7)",
              }}
            />

            {/* Floating Price Tag Card (Top Left) */}
            <div
              className="absolute -left-20 top-12 z-30 flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-2xl"
              style={{
                opacity: tagFloatPop,
                transform: `translateY(${tagBobY}px) rotate(${tagRotate}deg) scale(${tagFloatPop})`,
                border: "2px solid rgba(22, 163, 74, 0.25)",
              }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"
                    stroke="#D97706"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="7" cy="7" r="1.5" fill="#D97706" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span
                  className="text-xs font-bold uppercase tracking-wider text-slate-500"
                  style={{ fontFamily: monoFont }}
                >
                  TICKET SIZE
                </span>
                <span
                  className="font-extrabold text-slate-900"
                  style={{ fontFamily: sansFont, fontSize: 26 }}
                >
                  ₹49,990
                </span>
              </div>
            </div>

            {/* Floating Smart TV Card (Bottom Right) */}
            <div
              className="absolute -right-14 bottom-24 z-30 flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-2xl"
              style={{
                backgroundColor: "#2563EB",
                opacity: tvFloatPop,
                transform: `translateY(${tvBobY}px) rotate(${tvRotate}deg) scale(${tvFloatPop})`,
                boxShadow: "0 16px 36px rgba(37, 99, 235, 0.45)",
              }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="2"
                    y="4"
                    width="20"
                    height="13"
                    rx="2"
                    stroke="#FFFFFF"
                    strokeWidth="2.3"
                  />
                  <path
                    d="M8 21h8M12 17v4"
                    stroke="#FFFFFF"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="flex flex-col">
                <span
                  className="text-xs font-bold uppercase tracking-wider text-emerald-100"
                  style={{ fontFamily: monoFont }}
                >
                  LIVE FLOOR
                </span>
                <span
                  className="font-extrabold text-white"
                  style={{ fontFamily: sansFont, fontSize: 24 }}
                >
                  Smart TVs
                </span>
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
