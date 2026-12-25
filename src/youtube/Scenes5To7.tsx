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
  YouTubeLightCanvas,
  YouTubeSectionHeader,
} from "./YouTubeShell";

/* -------------------------------------------------------------------------- */
/* Scene 5 (1020–1290f / 34–43s): Advisor 30s Tip & Stock Alert               */
/* -------------------------------------------------------------------------- */
export const YouTubeScene5RoleAlerts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.85 },
  });

  const rightIn = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.85 },
  });

  const whatsappPop = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  return (
    <AbsoluteFill>
      <YouTubeLightCanvas />

      <div className="relative flex h-full w-full flex-col items-center px-24">
        <YouTubeSectionHeader
          tag="05 · ROLE-BASED ALERTS"
          title={
            <>
              Right action for <span className="text-blue-600">advisors</span>{" "}
              &amp; <span className="text-emerald-600">stock team</span>
            </>
          }
        />

        {/* Clean 2-Column Side-by-Side Dashboard Cards */}
        <div
          className="mt-12 grid w-full max-w-[1560px] grid-cols-2 gap-12"
          style={{ zIndex: 20 }}
        >
          {/* Left Card: For Floor Advisors (Deep Navy + Electric Blue + Emerald CTA) */}
          <div
            className="flex flex-col justify-between rounded-3xl bg-slate-900 p-10 shadow-2xl"
            style={{
              height: 520,
              opacity: leftIn,
              transform: `translateY(${(1 - leftIn) * 26}px)`,
              boxShadow: "0 24px 55px rgba(15, 23, 42, 0.22)",
            }}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-black text-white">
                    ⚡
                  </div>
                  <div>
                    <div
                      className="font-bold uppercase tracking-wider text-blue-300"
                      style={{ fontFamily: monoFont, fontSize: 16 }}
                    >
                      FOR FLOOR ADVISORS
                    </div>
                    <div
                      className="font-extrabold text-white"
                      style={{ fontFamily: sansFont, fontSize: 28 }}
                    >
                      30s Private Post-Talk Tip
                    </div>
                  </div>
                </div>

                <span
                  className="rounded-full border border-blue-400/35 bg-blue-500/20 px-4 py-1.5 font-bold uppercase tracking-wider text-blue-200"
                  style={{ fontFamily: monoFont, fontSize: 14 }}
                >
                  INSTANT PUSH
                </span>
              </div>

              <div
                className="mt-7 rounded-2xl border border-slate-700 bg-slate-800/90 p-7"
                style={{
                  fontFamily: sansFont,
                  fontSize: 30,
                  lineHeight: 1.38,
                  color: "#F8FAFC",
                  fontWeight: 700,
                }}
              >
                &ldquo;Agle buyer ko{" "}
                <span className="text-emerald-400">₹4,500 cashback</span> +{" "}
                <span className="text-blue-300">₹3,625/mo 0% EMI</span> pehle
                batao.&rdquo;
              </div>
            </div>

            <div
              className="flex items-center justify-between rounded-2xl bg-emerald-600 px-6 py-4 shadow-lg"
              style={{
                opacity: whatsappPop,
                transform: `scale(${0.92 + whatsappPop * 0.08})`,
              }}
            >
              <span
                className="font-extrabold text-white"
                style={{ fontFamily: sansFont, fontSize: 23 }}
              >
                1-Tap WhatsApp Follow-Up Ready
              </span>
              <span className="text-2xl font-black text-white">✓</span>
            </div>
          </div>

          {/* Right Card: For Stock Team (Crisp White + Amber/Red Demand Alert) */}
          <div
            className="flex flex-col justify-between rounded-3xl border-2 border-amber-300 bg-white p-10 shadow-xl"
            style={{
              height: 520,
              opacity: rightIn,
              transform: `translateY(${(1 - rightIn) * 26}px)`,
            }}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
                    📦
                  </div>
                  <div>
                    <div
                      className="font-bold uppercase tracking-wider text-amber-700"
                      style={{ fontFamily: monoFont, fontSize: 16 }}
                    >
                      FOR STOCK TEAM
                    </div>
                    <div
                      className="font-extrabold text-slate-900"
                      style={{ fontFamily: sansFont, fontSize: 28 }}
                    >
                      Missing Stock Demand Alert
                    </div>
                  </div>
                </div>

                <span
                  className="rounded-full border border-red-200 bg-red-50 px-4 py-1.5 font-extrabold uppercase tracking-wider text-red-600"
                  style={{ fontFamily: monoFont, fontSize: 14 }}
                >
                  OUT OF STOCK
                </span>
              </div>

              <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50/75 p-7">
                <div
                  className="font-bold uppercase tracking-wider text-amber-800"
                  style={{ fontFamily: monoFont, fontSize: 15 }}
                >
                  REQUESTED BUT UNAVAILABLE
                </div>
                <div
                  className="mt-2 font-black tracking-tight text-slate-900"
                  style={{ fontFamily: sansFont, fontSize: 32, lineHeight: 1.3 }}
                >
                  55&quot; QLED · Size XL · Ivory Shade
                </div>
                <div
                  className="mt-2 font-extrabold text-red-600"
                  style={{ fontFamily: monoFont, fontSize: 19 }}
                >
                  — Out of Stock
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4">
              <span
                className="font-bold text-slate-700"
                style={{ fontFamily: sansFont, fontSize: 22 }}
              >
                3 Walk-Outs Logged Today
              </span>
              <span
                className="rounded-xl bg-red-600 px-4 py-1.5 font-extrabold uppercase tracking-wider text-white"
                style={{ fontFamily: monoFont, fontSize: 15 }}
              >
                RESTOCK ALERT
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 6 (1290–1530f / 43–51s): 9:00 PM Owner WhatsApp Digest               */
/* -------------------------------------------------------------------------- */
export const YouTubeScene6WhatsAppDigest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.85 },
  });

  const walkOuts = Math.round(
    interpolate(frame, [24, 64], [0, 18], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const missedOffers = Math.round(
    interpolate(frame, [32, 72], [0, 7], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const followUps = Math.round(
    interpolate(frame, [40, 80], [0, 12], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const badgeIn = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: { damping: 14, stiffness: 210, mass: 0.75 },
  });

  return (
    <AbsoluteFill>
      <YouTubeLightCanvas />

      <div className="relative flex h-full w-full flex-col items-center px-24">
        <YouTubeSectionHeader
          tag="06 · 9:00 PM OWNER DIGEST"
          title={
            <>
              Full daily store clarity on{" "}
              <span className="text-emerald-600">WhatsApp</span>
            </>
          }
        />

        {/* Centered Sleek WhatsApp Business Report Card */}
        <div
          className="mt-10 flex flex-col items-center"
          style={{
            zIndex: 20,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 26}px) scale(${0.94 + cardIn * 0.06})`,
          }}
        >
          <div
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            style={{ width: 1080 }}
          >
            {/* WhatsApp Header */}
            <div
              className="flex items-center justify-between px-9 py-6"
              style={{ backgroundColor: "#075E54" }}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-2xl font-black text-emerald-700 shadow-sm">
                  S
                </div>
                <div>
                  <div
                    className="font-extrabold text-white"
                    style={{ fontFamily: sansFont, fontSize: 28 }}
                  >
                    ShopSignal · Raat 9:00 Baje Report
                  </div>
                  <div
                    className="font-semibold text-emerald-100"
                    style={{ fontFamily: monoFont, fontSize: 16 }}
                  >
                    WhatsApp Business · Automated Owner Summary
                  </div>
                </div>
              </div>

              <span
                className="rounded-full bg-black/20 px-5 py-2 font-bold text-white"
                style={{ fontFamily: monoFont, fontSize: 18 }}
              >
                9:00 PM ✓✓
              </span>
            </div>

            {/* Chat Surface */}
            <div className="p-8" style={{ backgroundColor: "#EFEAE2" }}>
              <div className="rounded-2xl bg-white p-7 shadow-sm">
                <div className="grid grid-cols-3 gap-6">
                  {/* Stat Pill 1 */}
                  <div className="flex flex-col items-center rounded-2xl border border-red-200 bg-red-50 px-6 py-6 text-center">
                    <div
                      className="font-black text-red-600"
                      style={{ fontFamily: sansFont, fontSize: 56 }}
                    >
                      {walkOuts}
                    </div>
                    <div
                      className="mt-1 font-extrabold text-slate-800"
                      style={{ fontFamily: sansFont, fontSize: 22 }}
                    >
                      Walk-Outs: {walkOuts}
                    </div>
                  </div>

                  {/* Stat Pill 2 */}
                  <div className="flex flex-col items-center rounded-2xl border border-blue-200 bg-blue-50 px-6 py-6 text-center">
                    <div
                      className="font-black text-blue-600"
                      style={{ fontFamily: sansFont, fontSize: 56 }}
                    >
                      {missedOffers}
                    </div>
                    <div
                      className="mt-1 font-extrabold text-slate-800"
                      style={{ fontFamily: sansFont, fontSize: 22 }}
                    >
                      Missed Offers: {missedOffers}
                    </div>
                  </div>

                  {/* Stat Pill 3 */}
                  <div className="flex flex-col items-center rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-6 text-center">
                    <div
                      className="font-black text-emerald-600"
                      style={{ fontFamily: sansFont, fontSize: 56 }}
                    >
                      {followUps}
                    </div>
                    <div
                      className="mt-1 font-extrabold text-slate-800"
                      style={{ fontFamily: sansFont, fontSize: 22 }}
                    >
                      Ready Follow-Ups: {followUps}
                    </div>
                  </div>
                </div>

                <div
                  className="mt-5 rounded-xl bg-slate-50 px-5 py-3.5 text-center font-semibold text-slate-600"
                  style={{ fontFamily: sansFont, fontSize: 20 }}
                >
                  Top Walk-Out Reason: EMI not pitched on ₹45k+ QLED inquiries ·
                  1-Tap templates attached
                </div>
              </div>
            </div>
          </div>

          {/* Emerald Pill: No Dashboard Needed */}
          <div
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-emerald-600 px-9 py-3.5 shadow-xl"
            style={{
              opacity: badgeIn,
              transform: `scale(${0.86 + badgeIn * 0.14})`,
              boxShadow: "0 16px 34px rgba(22, 163, 74, 0.32)",
            }}
          >
            <span className="text-2xl font-black text-white">✓</span>
            <span
              className="font-extrabold tracking-wide text-white"
              style={{ fontFamily: sansFont, fontSize: 26 }}
            >
              No Dashboard Needed
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 7 (1530–1740f / 51–58s): Widescreen Brand Outro                      */
/* -------------------------------------------------------------------------- */
export const YouTubeScene7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const bgReveal = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 150, mass: 0.9 },
  });

  const logoIn = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.8 },
  });

  const taglineIn = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.85 },
  });

  const ctaIn = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.8 },
  });

  const ctaPulse = 1 + 0.02 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0F172A",
        backgroundImage:
          "radial-gradient(circle at 50% 44%, rgba(37, 99, 235, 0.24) 0%, rgba(15, 23, 42, 1) 66%)",
        opacity: bgReveal,
      }}
    >
      <div
        className="flex h-full w-full flex-col items-center justify-center px-24 text-center"
        style={{ paddingBottom: 80 }}
      >
        {/* Logo + Wordmark Horizontal Lockup */}
        <div
          className="flex items-center gap-7"
          style={{
            opacity: logoIn,
            transform: `scale(${0.86 + logoIn * 0.14})`,
          }}
        >
          {logoSrc ? (
            <div
              className="flex h-36 w-36 items-center justify-center rounded-3xl p-4 shadow-2xl"
              style={{
                backgroundColor: "rgba(37, 99, 235, 0.14)",
                border: "2px solid rgba(59, 130, 246, 0.38)",
                boxShadow: "0 24px 60px rgba(37, 99, 235, 0.28)",
              }}
            >
              <Img
                src={logoSrc}
                alt="ShopSignal Logo"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 18,
                  objectFit: "contain",
                }}
              />
            </div>
          ) : null}

          <div
            className="font-black tracking-tight text-white"
            style={{ fontFamily: sansFont, fontSize: 108, lineHeight: 1 }}
          >
            Shop<span className="text-blue-400">Signal</span>
          </div>
        </div>

        {/* Hindi Tagline */}
        <p
          className="mt-8 font-bold text-slate-200"
          style={{
            fontFamily: sansFont,
            fontSize: 42,
            lineHeight: 1.3,
            opacity: taglineIn,
            transform: `translateY(${(1 - taglineIn) * 18}px)`,
          }}
        >
          &ldquo;Apne showroom ki har baat ko,{" "}
          <span className="text-emerald-400">sales</span> mein badlein.&rdquo;
        </p>

        {/* Emerald CTA Pill */}
        <div
          className="mt-12 inline-flex items-center gap-4 rounded-full bg-emerald-600 px-12 py-5 shadow-2xl"
          style={{
            opacity: ctaIn,
            transform: `scale(${(0.88 + ctaIn * 0.12) * ctaPulse})`,
            border: "2px solid rgba(134, 239, 172, 0.55)",
            boxShadow: "0 22px 50px rgba(22, 163, 74, 0.44)",
          }}
        >
          <span
            className="font-extrabold tracking-tight text-white"
            style={{ fontFamily: sansFont, fontSize: 34 }}
          >
            Book Free 14-Day Pilot · shopsignal.in
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
