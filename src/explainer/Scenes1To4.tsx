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

// ================= SCENE 1 (0–180f): "Soch ke batayenge" Hook =================
export const ExplainerScene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const splitStart = Math.round(durationInFrames * 0.44);

  const alertPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const alertCompact = interpolate(
    frame,
    [splitStart - 6, splitStart + 10],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const splitPopLeft = spring({
    frame: Math.max(0, frame - splitStart),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const splitPopRight = spring({
    frame: Math.max(0, frame - (splitStart + 12)),
    fps,
    config: { damping: 13, stiffness: 195 },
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
          tag="01 · WALK-OUT BLIND SPOT"
          title={
            <>
              Every walk-in isn&apos;t{" "}
              <span className="text-blue-600">a closed bill</span>
            </>
          }
        />

        <div
          className="absolute inset-x-12 flex flex-col items-center justify-center gap-7"
          style={{ top: 430, height: 1020 }}
        >
          {/* Walk-Out Alert Card */}
          <div
            className="w-full max-w-[880px] rounded-[32px] bg-white p-7 shadow-xl"
            style={{
              border: "2px solid rgba(239, 68, 68, 0.25)",
              boxShadow: "0 24px 60px rgba(15, 23, 42, 0.08)",
              opacity: alertPop,
              transform: `translateY(${(1 - alertPop) * 45 - alertCompact * 16}px) scale(${0.92 + alertPop * 0.08 - alertCompact * 0.04})`,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 border border-red-200">
                  <span className="text-2xl">🚶</span>
                </div>
                <span
                  className="font-bold uppercase tracking-wider text-slate-400"
                  style={{ fontFamily: monoFont, fontSize: 18 }}
                >
                  SHOWROOM COUNTER #01
                </span>
              </div>
              <span
                className="rounded-full bg-red-50 px-4 py-1.5 font-extrabold text-red-600 border border-red-200"
                style={{ fontFamily: monoFont, fontSize: 18 }}
              >
                ● Walk-Out
              </span>
            </div>

            <div
              className="mt-4 font-extrabold text-slate-900"
              style={{ fontFamily: sansFont, fontSize: 48, lineHeight: 1.15 }}
            >
              &ldquo;Soch ke batayenge...&rdquo;
            </div>
          </div>

          {/* Clean Split Comparison: Printed POS Bill vs. Blank Question Card */}
          {frame >= splitStart - 2 && (
            <div className="grid w-full max-w-[880px] grid-cols-2 gap-6">
              {/* Left: Printed POS Bill (₹48,000 Billed) */}
              <div
                className="flex flex-col justify-between rounded-[30px] bg-white p-7 shadow-xl"
                style={{
                  height: 390,
                  border: "1.5px solid rgba(15, 23, 42, 0.10)",
                  opacity: splitPopLeft,
                  transform: `translateY(${(1 - splitPopLeft) * 45}px) scale(${0.9 + splitPopLeft * 0.1})`,
                }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="rounded-lg bg-slate-100 px-3 py-1 font-bold text-slate-600"
                      style={{ fontFamily: monoFont, fontSize: 16 }}
                    >
                      POS RECEIPT
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 font-black text-emerald-700">
                      ✓
                    </span>
                  </div>

                  <div className="mt-6 border-t-2 border-dashed border-slate-200 pt-5">
                    <span
                      className="block font-semibold text-slate-400"
                      style={{ fontFamily: monoFont, fontSize: 16 }}
                    >
                      INVOICE #4092
                    </span>
                    <div
                      className="mt-2 font-black text-slate-900"
                      style={{ fontFamily: sansFont, fontSize: 46 }}
                    >
                      ₹48,000 Billed
                    </div>
                  </div>
                </div>

                {/* Thermal Receipt Barcode Graphic */}
                <div className="flex flex-col gap-2 border-t border-slate-100 pt-4">
                  <div className="flex h-9 items-end gap-1">
                    {[6, 3, 8, 2, 5, 9, 3, 7, 4, 8, 2, 6, 4, 9, 3, 6].map(
                      (w, idx) => (
                        <div
                          key={idx}
                          className="h-full bg-slate-800 rounded-xs"
                          style={{ width: w * 2.2, opacity: 0.85 }}
                        />
                      ),
                    )}
                  </div>
                  <span
                    className="font-semibold text-emerald-700"
                    style={{ fontFamily: monoFont, fontSize: 15 }}
                  >
                    RECORDED IN BILLING
                  </span>
                </div>
              </div>

              {/* Right: Blank Question Card (Counter par kya baat hui?) */}
              <div
                className="flex flex-col items-center justify-center rounded-[30px] bg-blue-50/70 p-7 text-center shadow-xl"
                style={{
                  height: 390,
                  border: "2.5px dashed #2563EB",
                  opacity: splitPopRight,
                  transform: `translateY(${(1 - splitPopRight) * 45}px) scale(${0.9 + splitPopRight * 0.1})`,
                }}
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg">
                  <span
                    className="font-black"
                    style={{ fontFamily: sansFont, fontSize: 48 }}
                  >
                    ?
                  </span>
                </div>

                <div
                  className="mt-6 font-extrabold text-slate-900"
                  style={{ fontFamily: sansFont, fontSize: 34, lineHeight: 1.2 }}
                >
                  Counter par kya baat hui?
                </div>
                <span
                  className="mt-3 rounded-full bg-white px-4 py-1.5 font-bold text-blue-700 border border-blue-200"
                  style={{ fontFamily: monoFont, fontSize: 15 }}
                >
                  NO LOG · NO RECORD
                </span>
              </div>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ================= SCENE 2 (180–330f): Billing Blind Spot =================
export const ExplainerScene2BlindSpot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const posFade = interpolate(frame, [10, 46], [1, 0.42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const posScale = interpolate(frame, [10, 46], [1, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulseCardPop = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const pulseLoop = (frame % 44) / 44;
  const ringScale = 0.8 + pulseLoop * 0.7;
  const ringOpacity = interpolate(pulseLoop, [0, 0.2, 1], [0, 0.55, 0]);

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
          tag="02 · BILLING BLIND SPOT"
          title={
            <>
              POS sees <span className="text-slate-400">sold bills,</span>{" "}
              <span className="text-blue-600">not lost talks</span>
            </>
          }
        />

        <div
          className="absolute inset-x-12 flex flex-col items-center justify-center gap-12"
          style={{ top: 430, height: 1020 }}
        >
          {/* Fading POS Dashboard Bar */}
          <div
            className="w-full max-w-[880px] rounded-[28px] bg-white p-7 shadow-lg"
            style={{
              border: "1.5px solid rgba(15, 23, 42, 0.12)",
              opacity: posFade,
              transform: `scale(${posScale})`,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-2xl">
                  🧾
                </div>
                <div>
                  <span
                    className="block font-bold text-slate-400 uppercase"
                    style={{ fontFamily: monoFont, fontSize: 15 }}
                  >
                    LEGACY POS DASHBOARD
                  </span>
                  <span
                    className="font-extrabold text-slate-700"
                    style={{ fontFamily: sansFont, fontSize: 30 }}
                  >
                    Billing Software = Sirf Sold Bills
                  </span>
                </div>
              </div>
              <span
                className="rounded-full bg-slate-100 px-4 py-1.5 font-bold text-slate-500"
                style={{ fontFamily: monoFont, fontSize: 17 }}
              >
                ONLY 30% DATA
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-4">
              {["Invoices: 30", "GST Filed: ✓", "Walk-outs: 0 Data"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-xl bg-slate-50 px-4 py-3 text-center font-bold text-slate-500 border border-slate-200"
                    style={{ fontFamily: monoFont, fontSize: 18 }}
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Glowing Signal Blue Question Pulse: Unheard Counter Talks */}
          <div className="relative flex items-center justify-center w-full max-w-[880px]">
            {/* Expanding Signal Blue Pulses */}
            <div
              className="pointer-events-none absolute rounded-[44px] border-2 border-blue-500"
              style={{
                width: 820,
                height: 310,
                opacity: ringOpacity * pulseCardPop,
                transform: `scale(${ringScale})`,
              }}
            />

            <div
              className="relative z-10 flex w-full flex-col items-center justify-center rounded-[36px] bg-slate-900 p-10 text-center shadow-2xl"
              style={{
                border: "2.5px solid #2563EB",
                boxShadow: "0 28px 75px rgba(37, 99, 235, 0.28)",
                opacity: pulseCardPop,
                transform: `scale(${0.88 + pulseCardPop * 0.12})`,
              }}
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-white shadow-[0_0_30px_rgba(37,99,235,0.65)]">
                <span
                  className="font-black"
                  style={{ fontFamily: sansFont, fontSize: 48 }}
                >
                  ?
                </span>
              </div>

              <div
                className="mt-5 font-black text-white"
                style={{ fontFamily: sansFont, fontSize: 48 }}
              >
                Unheard Counter Talks
              </div>
              <span
                className="mt-2 font-semibold text-blue-300"
                style={{ fontFamily: sansFont, fontSize: 26 }}
              >
                70% customers leave without a trace in billing
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ================= SCENE 3 (330–480f): Zero Hardware ShopSignal Reveal =================
const WAVE_BARS = Array.from({ length: 22 }, (_, i) => i);

export const ExplainerScene3Reveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const devicePop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.9 },
  });

  const pillPop = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 12, stiffness: 220 },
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
          tag="03 · ZERO HARDWARE CAPTURE"
          title={
            <>
              Meet <span className="text-blue-600">ShopSignal</span>
            </>
          }
        />

        <div
          className="absolute inset-x-12 flex flex-col items-center justify-center gap-8"
          style={{ top: 420, height: 1030 }}
        >
          {/* Smartphone / Tablet Frame on Counter */}
          <div
            className="flex flex-col items-center"
            style={{
              opacity: devicePop,
              transform: `translateY(${(1 - devicePop) * 65}px) scale(${0.88 + devicePop * 0.12})`,
            }}
          >
            <div
              className="w-[740px] rounded-[42px] bg-slate-900 p-5 shadow-2xl"
              style={{
                border: "3px solid #334155",
                boxShadow: "0 35px 80px rgba(15, 23, 42, 0.25)",
              }}
            >
              <div className="rounded-[30px] bg-slate-950 p-8 border border-slate-800">
                {/* Top App Header with Official Logo */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                  <div className="flex items-center gap-3.5">
                    {logoSrc ? (
                      <div
                        className="overflow-hidden rounded-2xl shrink-0"
                        style={{
                          width: 54,
                          height: 54,
                          backgroundColor: "#081026",
                          border: "2px solid rgba(59, 130, 246, 0.65)",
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
                    <div>
                      <div
                        className="font-black text-white"
                        style={{ fontFamily: sansFont, fontSize: 30 }}
                      >
                        Shop<span className="text-blue-400">Signal</span>
                      </div>
                      <span
                        className="font-semibold text-slate-400"
                        style={{ fontFamily: monoFont, fontSize: 15 }}
                      >
                        COUNTER CAPTURE · ACTIVE
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-full bg-blue-600/20 px-4 py-1.5 border border-blue-400/40">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-blue-400"
                      style={{ opacity: 0.5 + 0.5 * Math.sin(frame * 0.25) }}
                    />
                    <span
                      className="font-bold text-blue-200"
                      style={{ fontFamily: monoFont, fontSize: 15 }}
                    >
                      LISTENING
                    </span>
                  </div>
                </div>

                {/* Live Audio Waveform */}
                <div className="my-8 flex h-40 items-center justify-center gap-2.5">
                  {WAVE_BARS.map((idx) => {
                    const amp =
                      0.26 +
                      0.74 *
                        Math.abs(
                          Math.sin(frame * 0.24 + idx * 0.52) *
                            Math.cos(frame * 0.12 + idx * 0.24),
                        );
                    const height = Math.round(22 + amp * 116);
                    return (
                      <div
                        key={idx}
                        className="w-3.5 rounded-full"
                        style={{
                          height,
                          background:
                            "linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)",
                          boxShadow: "0 0 14px rgba(37, 99, 235, 0.4)",
                        }}
                      />
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-slate-900 px-5 py-4 text-center border border-slate-800">
                  <span
                    className="font-semibold text-blue-100"
                    style={{ fontFamily: sansFont, fontSize: 23 }}
                  >
                    Runs on your existing counter smartphone or tablet
                  </span>
                </div>
              </div>
            </div>

            {/* Minimal Counter Stand Base */}
            <div
              className="-mt-2 h-6 w-[560px] rounded-full shadow-lg"
              style={{
                background:
                  "linear-gradient(90deg, #CBD5E1, #E2E8F0, #CBD5E1)",
              }}
            />
          </div>

          {/* Crisp Emerald Pill */}
          <div
            className="rounded-full bg-emerald-600 px-8 py-4 shadow-xl border-2 border-emerald-300"
            style={{
              opacity: pillPop,
              transform: `scale(${0.82 + pillPop * 0.18})`,
              boxShadow: "0 16px 38px rgba(22, 163, 74, 0.35)",
            }}
          >
            <span
              className="font-extrabold text-white"
              style={{ fontFamily: sansFont, fontSize: 27 }}
            >
              No Extra Hardware · No Badges · Existing Phone/Tablet
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ================= SCENE 4 (480–690f): Auto Checklist Scan =================
const CHECKLIST_ITEMS = [
  { label: "Product Demo", offset: 48 },
  { label: "0% EMI Explained", offset: 84 },
  { label: "Bank Cashback", offset: 120 },
  { label: "Exchange Offer", offset: 156 },
] as const;

export const ExplainerScene4Checklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const scanProgress = interpolate(frame, [28, 172], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
          tag="04 · AUTO CHECKLIST SCAN"
          title={
            <>
              Every talk checked against{" "}
              <span className="text-emerald-600">your playbook</span>
            </>
          }
        />

        <div
          className="absolute inset-x-12 flex flex-col items-center justify-center"
          style={{ top: 430, height: 1020 }}
        >
          <div
            className="w-full max-w-[860px] rounded-[36px] bg-white p-9 shadow-2xl"
            style={{
              border: "1.5px solid rgba(15, 23, 42, 0.10)",
              boxShadow: "0 30px 75px rgba(15, 23, 42, 0.12)",
              opacity: cardPop,
              transform: `translateY(${(1 - cardPop) * 50}px) scale(${0.9 + cardPop * 0.1})`,
            }}
          >
            {/* Compact Live Audio Waveform Header Transforming into Checklist */}
            <div className="flex items-center justify-between rounded-2xl bg-slate-900 px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-9 items-center gap-1">
                  {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                    <div
                      key={idx}
                      className="w-1.5 rounded-full bg-blue-400"
                      style={{
                        height:
                          10 +
                          Math.abs(Math.sin(frame * 0.3 + idx * 0.8)) * 22,
                      }}
                    />
                  ))}
                </div>
                <span
                  className="font-bold text-blue-200 uppercase"
                  style={{ fontFamily: monoFont, fontSize: 17 }}
                >
                  POST-TALK AUTO AUDIT
                </span>
              </div>
              <span
                className="font-extrabold text-emerald-400 tabular-nums"
                style={{ fontFamily: monoFont, fontSize: 20 }}
              >
                {Math.round(scanProgress)}%
              </span>
            </div>

            {/* Scan Progress Bar */}
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${scanProgress}%`,
                  background:
                    "linear-gradient(90deg, #2563EB 0%, #16A34A 100%)",
                }}
              />
            </div>

            {/* 4 Ticking Sales Checklist Rows */}
            <div className="mt-7 flex flex-col gap-4">
              {CHECKLIST_ITEMS.map((item) => {
                const isChecked = frame >= item.offset;
                const tickPop = isChecked
                  ? spring({
                      frame: frame - item.offset,
                      fps,
                      config: { damping: 11, stiffness: 280 },
                    })
                  : 0;

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-2xl px-6 py-5"
                    style={{
                      backgroundColor: isChecked ? "#F0FDF4" : "#F8FAFC",
                      border: isChecked
                        ? "2px solid #86EFAC"
                        : "1.5px solid #E2E8F0",
                    }}
                  >
                    <span
                      className="font-extrabold"
                      style={{
                        fontFamily: sansFont,
                        fontSize: 32,
                        color: isChecked ? "#0F172A" : "#64748B",
                      }}
                    >
                      {item.label}
                    </span>

                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl font-black text-2xl"
                      style={{
                        backgroundColor: isChecked ? "#16A34A" : "#E2E8F0",
                        color: isChecked ? "#FFFFFF" : "#94A3B8",
                        transform: isChecked
                          ? `scale(${0.7 + tickPop * 0.3})`
                          : "scale(1)",
                        boxShadow: isChecked
                          ? "0 8px 20px rgba(22, 163, 74, 0.35)"
                          : "none",
                      }}
                    >
                      ✓
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
