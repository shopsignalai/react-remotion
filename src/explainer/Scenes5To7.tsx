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
import {
  ExplainerLightCanvas,
  ExplainerSectionHeader,
} from "./ExplainerShell";

// ================= SCENE 5 (690–870f): Salesman & Stock Team =================
export const ExplainerScene5Roles: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const card1Pop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const card2Pop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 14, stiffness: 185 },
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

  return (
    <AbsoluteFill>
      <ExplainerLightCanvas />
      <AbsoluteFill style={{ opacity: exitFade }}>
        <ExplainerSectionHeader
          tag="05 · ROLE-BASED ACTION"
          title={
            <>
              Right alert to <span className="text-blue-600">each team</span>
            </>
          }
        />

        <div
          className="absolute inset-x-12 flex flex-col items-center justify-center gap-7"
          style={{ top: 430, height: 1020 }}
        >
          {/* Card 1: Sales Advisor (30s Private Tip) */}
          <div
            className="w-full max-w-[860px] rounded-[34px] bg-slate-900 p-8 text-white shadow-2xl"
            style={{
              border: "2.5px solid #2563EB",
              boxShadow: "0 24px 65px rgba(37, 99, 235, 0.25)",
              opacity: card1Pop,
              transform: `translateY(${(1 - card1Pop) * 50}px) scale(${0.92 + card1Pop * 0.08})`,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-2xl">
                  ⚡
                </div>
                <div>
                  <span
                    className="block font-bold uppercase tracking-wider text-blue-300"
                    style={{ fontFamily: monoFont, fontSize: 16 }}
                  >
                    SALES ADVISOR
                  </span>
                  <span
                    className="font-extrabold text-white"
                    style={{ fontFamily: sansFont, fontSize: 28 }}
                  >
                    30s Private Tip
                  </span>
                </div>
              </div>

              <span
                className="rounded-full bg-blue-500/20 px-4 py-1.5 font-bold text-blue-200 border border-blue-400/40"
                style={{ fontFamily: monoFont, fontSize: 16 }}
              >
                INSTANT PUSH
              </span>
            </div>

            <div
              className="mt-5 rounded-2xl bg-white/10 p-5 font-extrabold text-white border border-white/10"
              style={{ fontFamily: sansFont, fontSize: 32, lineHeight: 1.28 }}
            >
              &ldquo;Agle customer ko ₹4,500 cashback + ₹3,625/mo 0% EMI pehle batao.&rdquo;
            </div>
          </div>

          {/* Card 2: Stock Team (Missing Demand Alert) */}
          <div
            className="w-full max-w-[860px] rounded-[34px] bg-white p-8 shadow-2xl"
            style={{
              border: "2.5px solid #F59E0B",
              boxShadow: "0 24px 60px rgba(15, 23, 42, 0.10)",
              opacity: card2Pop,
              transform: `translateY(${(1 - card2Pop) * 50}px) scale(${0.92 + card2Pop * 0.08})`,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
                  📦
                </div>
                <div>
                  <span
                    className="block font-bold uppercase tracking-wider text-amber-700"
                    style={{ fontFamily: monoFont, fontSize: 16 }}
                  >
                    STOCK TEAM
                  </span>
                  <span
                    className="font-extrabold text-slate-900"
                    style={{ fontFamily: sansFont, fontSize: 28 }}
                  >
                    Missing Demand Alert
                  </span>
                </div>
              </div>

              <span
                className="rounded-full bg-red-50 px-4 py-1.5 font-extrabold text-red-600 border border-red-200"
                style={{ fontFamily: monoFont, fontSize: 16 }}
              >
                OUT OF STOCK
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-2xl bg-amber-50/70 px-6 py-5 border border-amber-200">
              <span
                className="font-extrabold text-slate-900"
                style={{ fontFamily: sansFont, fontSize: 29 }}
              >
                55&quot; QLED · Size XL · Ivory Shade
              </span>
              <span
                className="rounded-xl bg-red-600 px-4 py-2 font-extrabold text-white"
                style={{ fontFamily: monoFont, fontSize: 17 }}
              >
                RESTOCK
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ================= SCENE 6 (870–1050f): 9 PM Owner WhatsApp Report =================
export const ExplainerScene6WhatsApp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 175 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 230 },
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

  return (
    <AbsoluteFill>
      <ExplainerLightCanvas />
      <AbsoluteFill style={{ opacity: exitFade }}>
        <ExplainerSectionHeader
          tag="06 · 9:00 PM OWNER DIGEST"
          title={
            <>
              Full store summary{" "}
              <span className="text-emerald-600">on WhatsApp</span>
            </>
          }
        />

        <div
          className="absolute inset-x-12 flex flex-col items-center justify-center gap-8"
          style={{ top: 430, height: 1020 }}
        >
          {/* WhatsApp Business Card */}
          <div
            className="w-full max-w-[860px] overflow-hidden rounded-[36px] bg-white shadow-2xl"
            style={{
              border: "2px solid rgba(15, 23, 42, 0.10)",
              boxShadow: "0 32px 75px rgba(15, 23, 42, 0.15)",
              opacity: cardPop,
              transform: `translateY(${(1 - cardPop) * 60}px) scale(${0.9 + cardPop * 0.1})`,
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-8 py-6 text-white"
              style={{
                background:
                  "linear-gradient(135deg, #075E54 0%, #128C7E 100%)",
              }}
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow">
                  📊
                </div>
                <div>
                  <span
                    className="font-extrabold block"
                    style={{ fontFamily: sansFont, fontSize: 28 }}
                  >
                    ShopSignal · Raat 9:00 Baje Report
                  </span>
                  <span
                    className="font-semibold text-emerald-100"
                    style={{ fontFamily: monoFont, fontSize: 16 }}
                  >
                    WhatsApp Business · Daily Owner Summary
                  </span>
                </div>
              </div>
              <span
                className="rounded-full bg-black/25 px-4 py-1.5 font-bold"
                style={{ fontFamily: monoFont, fontSize: 17 }}
              >
                9:00 PM ✓✓
              </span>
            </div>

            {/* Chat Surface */}
            <div
              className="p-8"
              style={{
                backgroundColor: "#EFEAE2",
                backgroundImage:
                  "radial-gradient(rgba(15,23,42,0.05) 1.5px, transparent 1.5px)",
                backgroundSize: "24px 24px",
              }}
            >
              <div
                className="rounded-[28px] bg-white p-7 shadow-lg"
                style={{ borderTopLeftRadius: 8 }}
              >
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Walk-Outs", value: "18", color: "#DC2626", bg: "#FEF2F2" },
                    { label: "Missed Offers", value: "7", color: "#2563EB", bg: "#EFF6FF" },
                    { label: "Ready Follow-Ups", value: "12", color: "#16A34A", bg: "#F0FDF4" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center rounded-2xl p-5 text-center"
                      style={{
                        backgroundColor: stat.bg,
                        border: `1.5px solid ${stat.color}30`,
                      }}
                    >
                      <span
                        className="font-black tabular-nums"
                        style={{
                          fontFamily: sansFont,
                          fontSize: 54,
                          lineHeight: 1,
                          color: stat.color,
                        }}
                      >
                        {stat.value}
                      </span>
                      <span
                        className="mt-2 font-bold text-slate-700"
                        style={{ fontFamily: sansFont, fontSize: 20 }}
                      >
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between rounded-2xl bg-slate-50 px-6 py-4 border border-slate-200">
                  <span
                    className="font-bold text-slate-700"
                    style={{ fontFamily: sansFont, fontSize: 22 }}
                  >
                    Walk-Outs: 18 | Missed Offers: 7 | Ready Follow-Ups: 12
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Green Badge: No Dashboard Needed */}
          <div
            className="rounded-full bg-emerald-600 px-8 py-4 shadow-xl border-2 border-emerald-300"
            style={{
              opacity: badgePop,
              transform: `scale(${0.8 + badgePop * 0.2})`,
              boxShadow: "0 14px 36px rgba(22, 163, 74, 0.35)",
            }}
          >
            <span
              className="font-extrabold text-white tracking-wide uppercase"
              style={{ fontFamily: monoFont, fontSize: 24 }}
            >
              ✓ No Dashboard Needed
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ================= SCENE 7 (1050–1200f): Brand Outro (Deep Navy #0F172A) =================
export const ExplainerScene7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const bgReveal = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 13, stiffness: 185 },
  });

  const textPop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 15, stiffness: 175 },
  });

  const ctaPop = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 12, stiffness: 210 },
  });

  const ctaGlow = 0.8 + 0.2 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0F172A",
        backgroundImage:
          "radial-gradient(circle at 50% 42%, rgba(37, 99, 235, 0.26) 0%, rgba(15, 23, 42, 0.96) 58%, #090F1E 100%)",
        opacity: bgReveal,
      }}
    >
      <div className="flex h-full w-full flex-col items-center justify-center px-14 text-center">
        {/* Official ShopSignal Logo */}
        <div
          className="flex flex-col items-center"
          style={{
            opacity: logoPop,
            transform: `scale(${0.72 + logoPop * 0.28})`,
          }}
        >
          {logoSrc ? (
            <div
              className="mb-8 overflow-hidden rounded-[44px] shadow-2xl"
              style={{
                width: 210,
                height: 210,
                backgroundColor: "#081026",
                border: "3px solid rgba(59, 130, 246, 0.65)",
                boxShadow:
                  "0 24px 65px rgba(37, 99, 235, 0.45), 0 0 36px rgba(22, 163, 74, 0.22)",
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
              fontSize: 104,
              lineHeight: 1,
              letterSpacing: "-0.04em",
            }}
          >
            Shop<span className="text-blue-500">Signal</span>
          </div>
        </div>

        {/* Tagline */}
        <p
          className="mt-8 max-w-[820px] font-bold text-slate-200"
          style={{
            fontFamily: sansFont,
            fontSize: 42,
            lineHeight: 1.3,
            opacity: textPop,
            transform: `translateY(${(1 - textPop) * 24}px)`,
          }}
        >
          &ldquo;Apne showroom ki har baat ko, sales mein badlein.&rdquo;
        </p>

        {/* CTA Pill */}
        <div
          className="mt-14 rounded-full bg-emerald-600 px-12 py-6 shadow-2xl border-2 border-emerald-300"
          style={{
            opacity: ctaPop,
            transform: `scale(${0.82 + ctaPop * 0.18})`,
            boxShadow: `0 20px 60px rgba(22, 163, 74, ${0.48 * ctaGlow})`,
          }}
        >
          <span
            className="font-extrabold text-white"
            style={{ fontFamily: sansFont, fontSize: 34 }}
          >
            Free 14-Day Pilot · shopsignal.in
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
