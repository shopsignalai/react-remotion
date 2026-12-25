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
import { CINEMATIC_EASE, CINEMATIC_SPRING } from "./storyData";
import {
  CinemaFilmOverlay,
  ShowroomBackgroundLayer,
  ShowroomCounterForeground,
} from "./ShowroomBackdrop";
import { SalesmanCharacter, ShopperFigure } from "./StoryCharacters";

/* -------------------------------------------------------------------------- */
/* Scene 5 (750–1050f / Tall Vertical Smartphone in CRISP LIGHT MODE)         */
/* -------------------------------------------------------------------------- */
export const StoryScene5MirrorPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  // Phone glides up as Scene 5 opens ("Apni hi galti..."), cards reveal word-synced:
  // "ki aapne kitni der bola" (62.60s = local 340f) -> Talk Ratio bar
  // "kaunsa doubt adhoora reh gaya" (64.48s = local 396f) -> Missed Cue
  // "aur agli deal kaise close karni hai" (66.10s = local 445f) -> Private Coach Tip
  const phoneGlide = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: CINEMATIC_SPRING,
  });

  const tiltX = interpolate(phoneGlide, [0, 1], [8, 0]);
  const tiltY = interpolate(phoneGlide, [0, 1], [-4, 0]);
  const slideY = interpolate(phoneGlide, [0, 1], [480, 0]);

  const ratioSpring = spring({
    frame: Math.max(0, frame - 324),
    fps,
    config: CINEMATIC_SPRING,
  });
  const youPct = Math.round(interpolate(ratioSpring, [0, 1], [50, 82]));
  const custPct = 100 - youPct;

  const cuePop = spring({
    frame: Math.max(0, frame - 388),
    fps,
    config: CINEMATIC_SPRING,
  });

  const coachPop = spring({
    frame: Math.max(0, frame - 438),
    fps,
    config: CINEMATIC_SPRING,
  });

  return (
    <AbsoluteFill>
      <ShowroomBackgroundLayer mood="evening" blurPx={10} zoomScale={1.04} />
      <ShowroomCounterForeground mood="evening" zoomScale={1.04} blurPx={8} />

      <AbsoluteFill
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.78)",
          backdropFilter: "blur(10px)",
          zIndex: 25,
        }}
      />

      <CinemaFilmOverlay />

      {/* Tall Narrow Vertical Smartphone Frame (width: 560px, height: 1020px, radius: 56px) */}
      <div
        className="relative flex h-full w-full items-start justify-center"
        style={{ paddingTop: 238, zIndex: 50 }}
      >
        <div
          className="relative"
          style={{
            width: 560,
            height: 1020,
            opacity: phoneGlide,
            transform: `translateY(${slideY}px) perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          }}
        >
          {/* Side Hardware Buttons */}
          <div
            className="absolute -left-1.5 top-40 h-14 w-1.5 rounded-l-md"
            style={{ background: "linear-gradient(180deg, #94A3B8, #475569)" }}
          />
          <div
            className="absolute -left-1.5 top-60 h-14 w-1.5 rounded-l-md"
            style={{ background: "linear-gradient(180deg, #94A3B8, #475569)" }}
          />
          <div
            className="absolute -right-1.5 top-48 h-20 w-1.5 rounded-r-md"
            style={{ background: "linear-gradient(180deg, #CBD5E1, #475569)" }}
          />

          {/* Slim Metallic Outer Chassis */}
          <div
            className="h-full w-full p-[4px] shadow-2xl"
            style={{
              borderRadius: 56,
              background:
                "linear-gradient(135deg, #E2E8F0 0%, #64748B 38%, #94A3B8 72%, #334155 100%)",
              boxShadow: "0 40px 90px rgba(2, 6, 23, 0.72)",
            }}
          >
            {/* Slim Obsidian Inner Bezel */}
            <div
              className="flex h-full w-full flex-col bg-[#0B1120] p-3"
              style={{ borderRadius: 52 }}
            >
              {/* Pure White / Soft Slate Light-Mode App Screen */}
              <div
                className="flex h-full w-full flex-col justify-between overflow-hidden px-6 pb-7 pt-4"
                style={{
                  borderRadius: 42,
                  background:
                    "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
                }}
              >
                {/* Top Dynamic Island */}
                <div className="mx-auto flex h-6 w-32 items-center justify-end rounded-full bg-slate-950 px-2.5">
                  <div className="h-2 w-2 rounded-full bg-slate-700 ring-1 ring-blue-400/30" />
                </div>

                {/* App Header: ShopSignal Logo + Shift Active */}
                <div className="mt-4 flex items-center justify-between border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-3">
                    {logoSrc ? (
                      <Img
                        src={logoSrc}
                        alt="ShopSignal"
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 11,
                          objectFit: "contain",
                        }}
                      />
                    ) : null}
                    <div>
                      <div
                        className="font-black text-slate-900"
                        style={{
                          fontFamily: sansFont,
                          fontSize: 24,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        Shop<span className="text-blue-600">Signal</span>
                      </div>
                      <div
                        className="font-semibold text-slate-500"
                        style={{ fontFamily: monoFont, fontSize: 12 }}
                      >
                        NO EXTRA HARDWARE
                      </div>
                    </div>
                  </div>

                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5"
                    style={{
                      backgroundColor: "#ECFDF5",
                      border: "1px solid #16A34A",
                    }}
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-600" />
                    <span
                      className="font-extrabold uppercase tracking-wider text-emerald-800"
                      style={{ fontFamily: monoFont, fontSize: 12 }}
                    >
                      Shift Active
                    </span>
                  </div>
                </div>

                {/* Section Title */}
                <div className="mt-3 flex items-center justify-between">
                  <span
                    className="font-extrabold text-slate-900"
                    style={{
                      fontFamily: sansFont,
                      fontSize: 22,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    30s Post-Talk Mirror
                  </span>
                  <span
                    className="rounded-lg bg-slate-100 px-2.5 py-1 font-bold text-slate-600"
                    style={{
                      fontFamily: monoFont,
                      fontSize: 12,
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    COUNTER #01
                  </span>
                </div>

                {/* 1. Light-Mode Talk Ratio Card (#F1F5F9) */}
                <div
                  className="mt-3 rounded-2xl p-5"
                  style={{
                    backgroundColor: "#F1F5F9",
                    border: "1px solid #E2E8F0",
                    boxShadow: "0 6px 20px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className="font-bold uppercase tracking-wider text-slate-600"
                      style={{ fontFamily: monoFont, fontSize: 14 }}
                    >
                      TALK RATIO
                    </span>
                    <span
                      className="font-extrabold uppercase tracking-wider text-red-600"
                      style={{ fontFamily: monoFont, fontSize: 13 }}
                    >
                      TOO HIGH
                    </span>
                  </div>

                  <div className="flex h-12 w-full overflow-hidden rounded-xl bg-slate-200 p-1">
                    <div
                      className="flex items-center justify-center rounded-l-lg font-extrabold text-white"
                      style={{
                        width: `${youPct}%`,
                        fontFamily: monoFont,
                        fontSize: 17,
                        background:
                          "linear-gradient(90deg, #EF4444 0%, #2563EB 100%)",
                      }}
                    >
                      You: {youPct}%
                    </div>
                    <div
                      className="flex items-center justify-center rounded-r-lg font-bold text-slate-700"
                      style={{
                        width: `${custPct}%`,
                        backgroundColor: "#CBD5E1",
                        fontFamily: monoFont,
                        fontSize: 13,
                      }}
                    >
                      {custPct}%
                    </div>
                  </div>

                  <div className="mt-3 flex justify-between">
                    <span
                      className="font-extrabold text-slate-900"
                      style={{ fontFamily: sansFont, fontSize: 18 }}
                    >
                      You: {youPct}%
                    </span>
                    <span
                      className="font-semibold text-slate-600"
                      style={{ fontFamily: sansFont, fontSize: 18 }}
                    >
                      Customer: {custPct}%
                    </span>
                  </div>
                </div>

                {/* 2. Missed Cue Badge (Soft Red #FEF2F2 + Dark Red Text #DC2626) */}
                <div
                  className="mt-3 flex items-center gap-3 rounded-2xl px-4 py-4"
                  style={{
                    backgroundColor: "#FEF2F2",
                    border: "1px solid #FECACA",
                    boxShadow: "0 4px 14px rgba(239, 68, 68, 0.08)",
                    opacity: cuePop,
                    transform: `translateY(${(1 - cuePop) * 14}px)`,
                  }}
                >
                  <span className="h-3 w-3 shrink-0 rounded-full bg-red-600" />
                  <span
                    className="font-extrabold"
                    style={{
                      fontFamily: sansFont,
                      fontSize: 20,
                      color: "#DC2626",
                      lineHeight: 1.3,
                    }}
                  >
                    Missed Cue · Delivery timeline doubt
                  </span>
                </div>

                {/* 3. Crisp Emerald Coach Tip Card (#ECFDF5 + #16A34A Border + #065F46 Text) */}
                <div
                  className="mt-3 rounded-2xl p-5"
                  style={{
                    backgroundColor: "#ECFDF5",
                    border: "1.5px solid #16A34A",
                    boxShadow: "0 10px 24px rgba(22, 163, 74, 0.14)",
                    opacity: coachPop,
                    transform: `scale(${0.93 + coachPop * 0.07})`,
                  }}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-xs font-black text-white">
                      ✓
                    </span>
                    <span
                      className="font-extrabold uppercase tracking-wider text-emerald-800"
                      style={{ fontFamily: monoFont, fontSize: 13 }}
                    >
                      PRIVATE COACH TIP
                    </span>
                  </div>
                  <div
                    className="font-black"
                    style={{
                      fontFamily: sansFont,
                      fontSize: 27,
                      lineHeight: 1.28,
                      letterSpacing: "-0.02em",
                      color: "#065F46",
                    }}
                  >
                    &ldquo;Pehle customer ka doubt clear karo, phir pitch!&rdquo;
                  </div>
                </div>

                {/* Home Indicator Pill */}
                <div className="mx-auto mt-4 h-1.5 w-32 rounded-full bg-slate-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 6 (1050–1200f / Turnaround & Growth)                                 */
/* -------------------------------------------------------------------------- */
export const StoryScene6Turnaround: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomOut = interpolate(frame, [0, 28], [1.14, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  const statGlide = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: CINEMATIC_SPRING,
  });

  const closingPct = Math.round(
    interpolate(frame, [24, 152], [18, 42], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CINEMATIC_EASE,
    }),
  );

  const bonusAmt = Math.round(
    interpolate(frame, [24, 152], [0, 18500], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CINEMATIC_EASE,
    }),
  );

  return (
    <AbsoluteFill>
      <ShowroomBackgroundLayer
        mood="bright"
        blurPx={2}
        zoomScale={zoomOut}
      />

      {/* Same Shared SalesmanCharacter (happy + idle) + Happy Shopper */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 12,
          transformOrigin: "50% 48%",
          transform: `scale(${zoomOut})`,
        }}
      >
        <div
          className="absolute"
          style={{
            left: 145,
            top: 725,
            width: 345,
            height: 575,
          }}
        >
          <SalesmanCharacter
            frame={frame}
            expression="happy"
            armPose="idle"
            isTalking={false}
          />
        </div>

        <div
          className="absolute"
          style={{
            left: 555,
            top: 728,
            width: 325,
            height: 572,
          }}
        >
          <ShopperFigure frame={frame} mood="happy" />
        </div>
      </div>

      <ShowroomCounterForeground mood="bright" zoomScale={zoomOut} />

      <CinemaFilmOverlay />

      <div
        className="absolute inset-x-0 flex justify-center"
        style={{
          top: 256,
          zIndex: 50,
          opacity: statGlide,
          transform: `translateY(${(1 - statGlide) * 44}px) scale(${0.93 + statGlide * 0.07})`,
        }}
      >
        <div
          className="grid grid-cols-2 gap-6 rounded-3xl p-7 shadow-2xl"
          style={{
            width: 790,
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 28px 60px rgba(2, 6, 23, 0.45)",
          }}
        >
          <div
            className="flex flex-col rounded-2xl px-6 py-5"
            style={{
              backgroundColor: "rgba(22, 163, 74, 0.16)",
              border: "1px solid rgba(22, 163, 74, 0.42)",
            }}
          >
            <span
              className="font-bold uppercase tracking-wider text-emerald-300"
              style={{ fontFamily: monoFont, fontSize: 15 }}
            >
              SALES PERFORMANCE
            </span>
            <div
              className="mt-1 flex items-center gap-2 font-black text-white"
              style={{
                fontFamily: sansFont,
                fontSize: 36,
                letterSpacing: "-0.02em",
              }}
            >
              <span>Closing Rate</span>
              <span className="text-emerald-400">↑</span>
            </div>
            <span
              className="mt-1 font-extrabold text-emerald-400"
              style={{ fontFamily: monoFont, fontSize: 22 }}
            >
              18% → {closingPct}%
            </span>
          </div>

          <div
            className="flex flex-col rounded-2xl px-6 py-5"
            style={{
              backgroundColor: "rgba(22, 163, 74, 0.16)",
              border: "1px solid rgba(22, 163, 74, 0.42)",
            }}
          >
            <span
              className="font-bold uppercase tracking-wider text-emerald-300"
              style={{ fontFamily: monoFont, fontSize: 15 }}
            >
              ADVISOR EARNINGS
            </span>
            <div
              className="mt-1 flex items-center gap-2 font-black text-white"
              style={{
                fontFamily: sansFont,
                fontSize: 36,
                letterSpacing: "-0.02em",
              }}
            >
              <span>Commission</span>
              <span className="text-emerald-400">↑</span>
            </div>
            <span
              className="mt-1 font-extrabold text-emerald-400"
              style={{ fontFamily: monoFont, fontSize: 22 }}
            >
              +₹{bonusAmt.toLocaleString("en-IN")} / mo
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 7 (1200–1350f / Brand Outro)                                         */
/* -------------------------------------------------------------------------- */
export const StoryScene7Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const reveal = spring({
    frame,
    fps,
    config: CINEMATIC_SPRING,
  });

  const logoIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: CINEMATIC_SPRING,
  });

  const headlineIn = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: CINEMATIC_SPRING,
  });

  // Synced to "Free 14-day pilot book karein shopsignal.in par" (79.02s = local 129f)
  const ctaIn = spring({
    frame: Math.max(0, frame - 118),
    fps,
    config: CINEMATIC_SPRING,
  });

  const ctaPulse = 1 + 0.024 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0F172A",
        backgroundImage: [
          "radial-gradient(circle at 50% 42%, rgba(37, 99, 235, 0.32) 0%, rgba(15, 23, 42, 0.96) 64%, rgba(15, 23, 42, 1) 100%)",
          "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
          "linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100% 100%, 54px 54px, 54px 54px",
        opacity: reveal,
      }}
    >
      <CinemaFilmOverlay />

      <div
        className="relative flex h-full w-full flex-col items-center justify-center px-16 text-center"
        style={{ paddingTop: 220, paddingBottom: 490, zIndex: 50 }}
      >
        {logoSrc ? (
          <div
            className="flex h-36 w-36 items-center justify-center rounded-[34px] p-4 shadow-2xl"
            style={{
              backgroundColor: "rgba(37, 99, 235, 0.16)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              boxShadow:
                "inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 28px 65px rgba(37, 99, 235, 0.38)",
              opacity: logoIn,
              transform: `scale(${0.84 + logoIn * 0.16})`,
            }}
          >
            <Img
              src={logoSrc}
              alt="ShopSignal"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 22,
                objectFit: "contain",
              }}
            />
          </div>
        ) : null}

        <div
          className="mt-6 font-black text-white"
          style={{
            fontFamily: sansFont,
            fontSize: 78,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            opacity: logoIn,
          }}
        >
          Shop<span className="text-blue-400">Signal</span>
        </div>

        <h2
          className="mt-7 font-extrabold text-slate-100"
          style={{
            maxWidth: 780,
            fontFamily: sansFont,
            fontSize: 44,
            lineHeight: 1.24,
            letterSpacing: "-0.02em",
            opacity: headlineIn,
            transform: `translateY(${(1 - headlineIn) * 18}px)`,
          }}
        >
          &ldquo;Jasusi nahi —{" "}
          <span className="text-emerald-400">Aapka Personal Sales Coach</span>
          &rdquo;
        </h2>

        <div
          className="mt-10 inline-flex items-center justify-center rounded-full bg-emerald-600 px-10 py-5 shadow-2xl"
          style={{
            opacity: ctaIn,
            transform: `scale(${(0.88 + ctaIn * 0.12) * ctaPulse})`,
            border: "1px solid rgba(134, 239, 172, 0.6)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 22px 54px rgba(22, 163, 74, 0.5)",
          }}
        >
          <span
            className="font-extrabold text-white"
            style={{
              fontFamily: sansFont,
              fontSize: 32,
              letterSpacing: "-0.015em",
            }}
          >
            Free 14-Day Pilot · shopsignal.in
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
