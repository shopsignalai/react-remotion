import React from "react";
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LOGO_CANDIDATES, resolveStaticFile } from "../data/assets";
import { monoFont, sansFont } from "../fonts";
import { getSkitBeats } from "./skitData";

type ProjectorScreenProps = {
  readonly totalFrames: number;
  readonly hasVoiceover: boolean;
};

const BARS = [
  { label: "W1", target: 42 },
  { label: "W2", target: 58 },
  { label: "W3", target: 76 },
  { label: "W4", target: 96 },
] as const;

export const ProjectorScreen: React.FC<ProjectorScreenProps> = ({
  totalFrames,
  hasVoiceover,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beats = getSkitBeats(totalFrames, hasVoiceover);
  const s = totalFrames / (hasVoiceover ? 1420 : 1050);
  const f150 = beats.rootCauseStart;
  const f330 = beats.shockStart;
  const f450 = beats.solutionStart;
  const f660 = beats.conversionStart;
  const f810 = beats.digestStart;
  const f930 = beats.ctaStart;
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const renderSlide = () => {
    // 1. 0–150f (0–5s — The Loss)
    if (frame < f150) {
      const pop1 = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });
      const pop2 = spring({
        frame: Math.max(0, frame - Math.round(28 * s)),
        fps,
        config: { damping: 13, stiffness: 200 },
      });
      const alertPop = spring({
        frame: Math.max(0, frame - Math.round(62 * s)),
        fps,
        config: { damping: 11, stiffness: 240 },
      });
      const pulse = 0.85 + 0.15 * Math.sin(frame * 0.25);

      return (
        <div className="flex h-full w-full flex-col justify-between bg-rose-50/60 p-8">
          <div className="flex items-center justify-between">
            <span
              className="rounded-full bg-red-100 px-4 py-1.5 font-extrabold text-red-700 uppercase"
              style={{ fontFamily: monoFont, fontSize: 18 }}
            >
              ● SHOWROOM DASHBOARD
            </span>
            <span
              className="font-bold text-slate-400"
              style={{ fontFamily: monoFont, fontSize: 18 }}
            >
              MONTHLY AUDIT
            </span>
          </div>

          <div className="flex items-center justify-between gap-6">
            <div
              className="flex-1 rounded-3xl bg-white p-6 shadow-lg border-2 border-slate-200"
              style={{ opacity: pop1, transform: `scale(${0.88 + pop1 * 0.12})` }}
            >
              <span
                className="font-bold uppercase text-slate-400"
                style={{ fontFamily: monoFont, fontSize: 17 }}
              >
                TOTAL FOOTFALL
              </span>
              <div
                className="mt-1 font-black text-slate-900"
                style={{ fontFamily: sansFont, fontSize: 50 }}
              >
                100 Walk-Ins
              </div>
            </div>

            <div className="font-black text-red-500 text-4xl">→</div>

            <div
              className="flex-1 rounded-3xl bg-red-600 p-6 shadow-xl text-white"
              style={{ opacity: pop2, transform: `scale(${0.88 + pop2 * 0.12})` }}
            >
              <span
                className="font-bold uppercase text-red-100"
                style={{ fontFamily: monoFont, fontSize: 17 }}
              >
                70 WALK-OUTS
              </span>
              <div
                className="mt-1 font-black"
                style={{ fontFamily: sansFont, fontSize: 34, lineHeight: 1.15 }}
              >
                &ldquo;Soch ke batayenge&rdquo;
              </div>
            </div>
          </div>

          <div
            className="flex items-center justify-center rounded-2xl bg-red-950 py-4 px-6 shadow-xl border-2 border-red-500"
            style={{
              opacity: alertPop,
              transform: `scale(${(0.88 + alertPop * 0.12) * (0.98 + pulse * 0.02)})`,
            }}
          >
            <span
              className="font-black text-red-300 tracking-tight"
              style={{ fontFamily: sansFont, fontSize: 40 }}
            >
              🚨 -₹4,00,000 Monthly Loss
            </span>
          </div>
        </div>
      );
    }

    // 2. 150–330f (5–11s — The Root Cause)
    if (frame < f330) {
      const lf = frame - f150;
      const cardPop = spring({ frame: lf, fps, config: { damping: 14, stiffness: 190 } });
      const misses = [
        { label: "✕ Missed: 0% EMI", delay: Math.round(30 * s) },
        { label: "✕ Missed: ₹4,500 Cashback", delay: Math.round(62 * s) },
        { label: "✕ Missed: Exchange Offer", delay: Math.round(94 * s) },
      ];

      return (
        <div className="flex h-full w-full flex-col justify-between bg-slate-50 p-8">
          <div className="flex items-center justify-between">
            <span
              className="rounded-full bg-amber-100 px-4 py-1.5 font-extrabold text-amber-800 uppercase"
              style={{ fontFamily: monoFont, fontSize: 18 }}
            >
              ⚠ COUNTER MISTAKE
            </span>
            <span
              className="font-bold text-slate-400"
              style={{ fontFamily: monoFont, fontSize: 18 }}
            >
              ROOT CAUSE
            </span>
          </div>

          <div
            className="rounded-3xl bg-slate-900 px-7 py-6 text-center shadow-xl"
            style={{ opacity: cardPop, transform: `scale(${0.9 + cardPop * 0.1})` }}
          >
            <span
              className="font-bold uppercase tracking-wider text-slate-400"
              style={{ fontFamily: monoFont, fontSize: 17 }}
            >
              WHAT CUSTOMER HEARD
            </span>
            <div
              className="mt-1 font-black text-white"
              style={{ fontFamily: sansFont, fontSize: 44 }}
            >
              &ldquo;Salesman quoted ₹48,000 MRP&rdquo;
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {misses.map((item) => {
              const pop = spring({
                frame: Math.max(0, lf - item.delay),
                fps,
                config: { damping: 12, stiffness: 250 },
              });
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-center rounded-2xl bg-red-50 px-3 py-5 text-center border-2 border-red-300 shadow-md"
                  style={{
                    opacity: pop,
                    transform: `translateY(${(1 - pop) * 24}px) scale(${0.82 + pop * 0.18})`,
                  }}
                >
                  <span
                    className="font-extrabold text-red-600"
                    style={{ fontFamily: sansFont, fontSize: 23, lineHeight: 1.2 }}
                  >
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // 3. 330–450f (11–15s — Shock Reaction)
    if (frame < f450) {
      const lf = frame - f330;
      const qPop = spring({ frame: lf, fps, config: { damping: 9, stiffness: 280 } });
      const textPop = spring({
        frame: Math.max(0, lf - 6),
        fps,
        config: { damping: 14, stiffness: 200 },
      });

      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-amber-50 p-8 text-center">
          <div
            className="flex h-36 w-36 items-center justify-center rounded-full bg-red-600 text-white shadow-2xl"
            style={{
              opacity: qPop,
              transform: `scale(${0.4 + qPop * 0.65}) rotate(${(1 - qPop) * -18}deg)`,
            }}
          >
            <span
              className="font-black"
              style={{ fontFamily: sansFont, fontSize: 96, lineHeight: 1 }}
            >
              ?
            </span>
          </div>

          <div
            className="mt-7 font-black text-slate-900"
            style={{
              fontFamily: sansFont,
              fontSize: 52,
              opacity: textPop,
              transform: `translateY(${(1 - textPop) * 24}px)`,
            }}
          >
            &ldquo;Counter par kya baat hui?&rdquo;
          </div>
          <span
            className="mt-3 rounded-full bg-slate-900 px-6 py-2 font-bold text-amber-300"
            style={{ fontFamily: monoFont, fontSize: 20, opacity: textPop }}
          >
            ZERO VISIBILITY FOR OWNERS
          </span>
        </div>
      );
    }

    // 4. 450–660f (15–22s — ShopSignal Solution)
    if (frame < f660) {
      const lf = frame - f450;
      const phonePop = spring({ frame: lf, fps, config: { damping: 14, stiffness: 185 } });
      const tipPop = spring({
        frame: Math.max(0, lf - Math.round(28 * s)),
        fps,
        config: { damping: 13, stiffness: 200 },
      });
      const waPop = spring({
        frame: Math.max(0, lf - Math.round(95 * s)),
        fps,
        config: { damping: 12, stiffness: 240 },
      });

      return (
        <div className="flex h-full w-full items-center justify-between gap-6 bg-slate-900 p-7 text-white">
          {/* Left Phone Mockup */}
          <div
            className="flex h-full w-[265px] shrink-0 flex-col justify-between rounded-[30px] bg-slate-950 p-4 border-2 border-blue-500/60 shadow-2xl"
            style={{
              opacity: phonePop,
              transform: `translateY(${(1 - phonePop) * 35}px)`,
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="font-extrabold text-blue-400"
                style={{ fontFamily: sansFont, fontSize: 20 }}
              >
                ShopSignal
              </span>
              <span
                className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-bold text-emerald-300"
                style={{ fontFamily: monoFont, fontSize: 13 }}
              >
                ● LIVE
              </span>
            </div>

            <div className="flex h-20 items-center justify-center gap-1.5">
              {Array.from({ length: 12 }, (_, idx) => {
                const h = 16 + Math.abs(Math.sin(frame * 0.25 + idx * 0.7)) * 48;
                return (
                  <div
                    key={idx}
                    className="w-2 rounded-full bg-blue-500"
                    style={{ height: h }}
                  />
                );
              })}
            </div>

            <div className="rounded-xl bg-blue-600/25 px-3 py-2.5 text-center border border-blue-400/35">
              <span
                className="font-bold text-blue-100 block"
                style={{ fontFamily: monoFont, fontSize: 15 }}
              >
                ₹0 Extra Hardware
              </span>
              <span
                className="font-medium text-slate-300 text-xs"
                style={{ fontFamily: sansFont }}
              >
                Uses counter phone
              </span>
            </div>
          </div>

          {/* Right Coaching Tip + 1-Tap WhatsApp */}
          <div className="flex flex-1 flex-col justify-between h-full py-1">
            <div
              className="rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-5 shadow-xl border border-blue-400/50"
              style={{
                opacity: tipPop,
                transform: `translateX(${(1 - tipPop) * 35}px)`,
              }}
            >
              <span
                className="rounded-full bg-white/20 px-3 py-1 font-bold uppercase text-white"
                style={{ fontFamily: monoFont, fontSize: 14 }}
              >
                ⚡ 30-SEC POST-TALK TIP
              </span>
              <div
                className="mt-3 font-extrabold text-white"
                style={{ fontFamily: sansFont, fontSize: 29, lineHeight: 1.2 }}
              >
                &ldquo;Pitch ₹43,500 net price + ₹3,625/mo 0% EMI to next buyer&rdquo;
              </div>
            </div>

            <div
              className="flex items-center justify-between rounded-2xl bg-emerald-600 px-5 py-4 shadow-xl border border-emerald-300/60"
              style={{
                opacity: waPop,
                transform: `scale(${0.86 + waPop * 0.14})`,
              }}
            >
              <span
                className="font-extrabold text-white"
                style={{ fontFamily: sansFont, fontSize: 25 }}
              >
                1-Tap WhatsApp Follow-Up Sent ✓
              </span>
            </div>
          </div>
        </div>
      );
    }

    // 5. 660–810f (22–27s — Conversion Jump)
    if (frame < f810) {
      const lf = frame - f660;
      const headPop = spring({ frame: lf, fps, config: { damping: 14, stiffness: 200 } });
      const barGrow = interpolate(lf, [10, Math.round(95 * s)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

      return (
        <div className="flex h-full w-full flex-col justify-between bg-slate-50 p-8">
          <div
            className="flex items-center justify-between"
            style={{ opacity: headPop }}
          >
            <div>
              <span
                className="font-bold uppercase text-emerald-700"
                style={{ fontFamily: monoFont, fontSize: 17 }}
              >
                ✓ CONVERSION JUMP
              </span>
              <div
                className="font-black text-slate-900"
                style={{ fontFamily: sansFont, fontSize: 42 }}
              >
                Walk-Out Recovery:{" "}
                <span className="text-emerald-600">+18 Deals/Month</span>
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-8 h-[270px] px-4 pt-4">
            {/* Green Upward Bars */}
            <div className="flex items-end gap-5 h-full flex-1">
              {BARS.map((bar, idx) => (
                <div key={bar.label} className="flex flex-1 flex-col items-center gap-2 h-full justify-end">
                  <div
                    className="w-full rounded-t-2xl shadow-lg"
                    style={{
                      height: `${bar.target * barGrow}%`,
                      background:
                        idx === 3
                          ? "linear-gradient(180deg, #22C55E 0%, #16A34A 100%)"
                          : "linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)",
                    }}
                  />
                  <span
                    className="font-bold text-slate-600"
                    style={{ fontFamily: monoFont, fontSize: 17 }}
                  >
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Happy Customer Checkmarks */}
            <div className="flex flex-col gap-3 w-[320px]">
              {[
                "✓ Customer 1: 0% EMI Closed",
                "✓ Customer 2: Cashback Closed",
                "✓ Customer 3: Exchange Closed",
              ].map((row, idx) => {
                const rowPop = spring({
                  frame: Math.max(0, lf - Math.round((25 + idx * 20) * s)),
                  fps,
                  config: { damping: 13, stiffness: 220 },
                });
                return (
                  <div
                    key={row}
                    className="rounded-2xl bg-emerald-600 px-4 py-3 text-white font-bold shadow-md"
                    style={{
                      fontFamily: sansFont,
                      fontSize: 20,
                      opacity: rowPop,
                      transform: `translateX(${(1 - rowPop) * 28}px)`,
                    }}
                  >
                    {row}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    // 6a. 810–930f (27–31s — 9 PM Owner WhatsApp Digest)
    if (frame < f930) {
      const lf = frame - f810;
      const digestPop = spring({ frame: lf, fps, config: { damping: 14, stiffness: 190 } });

      return (
        <div className="flex h-full w-full flex-col justify-center gap-6 bg-[#EFEAE2] p-7">
          <div
            className="flex items-center justify-between rounded-2xl px-6 py-4 text-white shadow-md"
            style={{
              background: "linear-gradient(135deg, #075E54 0%, #128C7E 100%)",
              opacity: digestPop,
            }}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <span
                className="font-extrabold"
                style={{ fontFamily: sansFont, fontSize: 28 }}
              >
                9:00 PM Owner WhatsApp Digest
              </span>
            </div>
            <span
              className="rounded-full bg-black/25 px-3 py-1 font-bold"
              style={{ fontFamily: monoFont, fontSize: 16 }}
            >
              9:00 PM ✓✓
            </span>
          </div>

          <div
            className="rounded-3xl bg-white p-7 shadow-xl flex flex-col gap-5"
            style={{
              opacity: digestPop,
              transform: `scale(${0.92 + digestPop * 0.08})`,
            }}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span
                className="font-bold uppercase tracking-wider text-slate-400"
                style={{ fontFamily: monoFont, fontSize: 16 }}
              >
                DAILY STORE PULSE • 12 WALK-OUTS ANALYZED
              </span>
              <span
                className="rounded-full bg-blue-50 px-3.5 py-1 font-bold text-blue-700"
                style={{ fontFamily: monoFont, fontSize: 15 }}
              >
                AUTO-SENT
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span
                className="font-extrabold text-slate-900"
                style={{ fontFamily: sansFont, fontSize: 38 }}
              >
                Recovery Rate: <span className="text-emerald-600">42% ↑</span>
              </span>
              <span
                className="rounded-full bg-emerald-600 px-5 py-2 font-extrabold text-white"
                style={{ fontFamily: monoFont, fontSize: 17 }}
              >
                MARGIN PROTECTED ✓
              </span>
            </div>
            <div
              className="rounded-2xl bg-slate-50 px-5 py-4 font-semibold text-slate-700 border border-slate-200"
              style={{ fontFamily: sansFont, fontSize: 23 }}
            >
              Walk-out reasons logged • 6 one-tap WhatsApp follow-ups ready
            </div>
          </div>
        </div>
      );
    }

    // 6b. 930–1050f (31–35s — Final Emerald CTA + Logo & @shopsignal.in)
    const lf = frame - f930;
    const ctaPop = spring({ frame: lf, fps, config: { damping: 12, stiffness: 200 } });

    return (
      <div
        className="flex h-full w-full flex-col items-center justify-between p-8 text-center text-white"
        style={{
          background:
            "linear-gradient(145deg, #0F172A 0%, #0A2E1E 55%, #146C38 100%)",
        }}
      >
        <div
          className="flex items-center gap-4"
          style={{ opacity: ctaPop, transform: `scale(${0.86 + ctaPop * 0.14})` }}
        >
          {logoSrc ? (
            <div
              className="overflow-hidden rounded-2xl shadow-xl"
              style={{
                width: 72,
                height: 72,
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
          <div className="text-left">
            <div
              className="font-black tracking-tight"
              style={{ fontFamily: sansFont, fontSize: 44, lineHeight: 1 }}
            >
              Shop<span className="text-blue-400">Signal</span>
            </div>
            <div
              className="mt-1 font-bold text-emerald-300"
              style={{ fontFamily: monoFont, fontSize: 20 }}
            >
              @shopsignal.in
            </div>
          </div>
        </div>

        <div
          className="w-full rounded-3xl bg-emerald-600 px-8 py-7 shadow-2xl border-2 border-emerald-300"
          style={{
            opacity: ctaPop,
            transform: `scale(${0.84 + ctaPop * 0.16})`,
            boxShadow: "0 20px 50px rgba(22, 163, 74, 0.55)",
          }}
        >
          <div
            className="font-black text-white"
            style={{ fontFamily: sansFont, fontSize: 38, lineHeight: 1.2 }}
          >
            Comment &ldquo;PILOT&rdquo; for Free 14-Day Showroom Trial
          </div>
        </div>

        <span
          className="font-bold uppercase tracking-widest text-slate-300"
          style={{ fontFamily: monoFont, fontSize: 18, opacity: ctaPop }}
        >
          ₹0 EXTRA HARDWARE • SETUP IN 5 MINS
        </span>
      </div>
    );
  };

  return (
    <div
      className="absolute left-1/2 flex flex-col items-center"
      style={{
        top: 368,
        width: 940,
        zIndex: 12,
        transform: "translateX(-50%) scale(0.89)",
        transformOrigin: "top center",
      }}
    >
      {/* Ambient Screen Glow Cast Onto Studio Wall */}
      <div
        className="pointer-events-none absolute -inset-10 rounded-[56px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.16) 0%, transparent 72%)",
        }}
      />

      {/* Top Projector Screen Housing Bar */}
      <div
        className="relative z-20 flex h-8 w-[976px] items-center justify-between rounded-full bg-slate-900 px-6 shadow-2xl"
        style={{ border: "2px solid #334155" }}
      >
        <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ADE80]" />
        <div className="h-1.5 w-32 rounded-full bg-slate-700" />
        <div className="h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_8px_#60A5FA]" />
      </div>

      {/* 16:9 Glowing White Projector Screen (940 x 529) */}
      <div
        className="relative z-10 overflow-hidden rounded-b-3xl bg-white shadow-2xl"
        style={{
          width: 940,
          height: 529,
          border: "8px solid #E2E8F0",
          borderTop: "none",
          boxShadow:
            "0 30px 80px rgba(0, 0, 0, 0.65), 0 0 50px rgba(255, 255, 255, 0.14)",
        }}
      >
        {renderSlide()}
      </div>

      {/* Bottom Screen Tension Weight Bar */}
      <div className="h-3.5 w-[954px] rounded-full bg-slate-800 border border-slate-600 shadow-lg" />
    </div>
  );
};
