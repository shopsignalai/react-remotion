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
import { CINEMATIC_EASE, CINEMATIC_SPRING } from "../story/storyData";
import { SalesmanCharacter, ShopperFigure } from "../story/StoryCharacters";
import {
  WidescreenCounterForeground,
  WidescreenFilmOverlay,
  WidescreenShowroomBackground,
} from "./WidescreenShowroom";

/* -------------------------------------------------------------------------- */
/* Scene 5 (1538–2051f / "Apni hi galti..." -> "agli deal kaise close...")    */
/* -------------------------------------------------------------------------- */
export const WidescreenScene5MirrorPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const leftIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: CINEMATIC_SPRING,
  });

  const phoneGlide = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: CINEMATIC_SPRING,
  });
  const tiltX = interpolate(phoneGlide, [0, 1], [8, 0]);
  const tiltY = interpolate(phoneGlide, [0, 1], [-4, 0]);
  const slideY = interpolate(phoneGlide, [0, 1], [320, 0]);

  // Word-synced inside-screen reveals (324f, 388f, 438f)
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

  const bullets = [
    {
      label: "Talk-to-Listen Ratio Tracked",
      sub: "Instantly spots over-explaining after every walk-out",
      activeAt: 324,
    },
    {
      label: "Unanswered Buyer Doubts",
      sub: "Flags missed delivery, online price & EMI cues",
      activeAt: 388,
    },
    {
      label: "30-Second Private Coaching Tip",
      sub: "Shows exact pitch tweak before your next customer",
      activeAt: 438,
    },
  ] as const;

  return (
    <AbsoluteFill>
      <WidescreenShowroomBackground mood="evening" blurPx={10} zoomScale={1.03} />
      <WidescreenCounterForeground mood="evening" zoomScale={1.03} blurPx={8} />

      <AbsoluteFill
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.8)",
          backdropFilter: "blur(10px)",
          zIndex: 25,
        }}
      />

      <WidescreenFilmOverlay />

      {/* Balanced 16:9 Split Layout (Outer 80px safe + clear above bottom: 64px captions) */}
      <div
        className="relative flex h-full w-full items-start justify-between"
        style={{
          paddingLeft: 120,
          paddingRight: 150,
          paddingTop: 84,
          zIndex: 50,
        }}
      >
        {/* Left Column: Feature Headline & Subtle Context Bullets */}
        <div
          className="flex flex-col justify-center pt-12"
          style={{
            width: 840,
            opacity: leftIn,
            transform: `translateX(${(1 - leftIn) * -28}px)`,
          }}
        >
          <span
            className="mb-5 w-fit rounded-full px-5 py-1.5 font-bold uppercase tracking-wider text-blue-300"
            style={{
              fontFamily: monoFont,
              fontSize: 17,
              backgroundColor: "rgba(37, 99, 235, 0.16)",
              border: "1px solid rgba(59, 130, 246, 0.35)",
            }}
          >
            30-SECOND MIRROR
          </span>

          <h2
            className="font-extrabold text-white"
            style={{
              fontFamily: sansFont,
              fontSize: 56,
              lineHeight: 1.14,
              letterSpacing: "-0.025em",
            }}
          >
            Your counter phone turns into a{" "}
            <span className="text-blue-400">private sales mirror</span>
          </h2>

          <p
            className="mt-5 font-medium text-slate-300"
            style={{ fontFamily: sansFont, fontSize: 24, lineHeight: 1.45 }}
          >
            Zero wearable badges. Zero extra hardware. Instant feedback right
            after every customer leaves.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            {bullets.map((b, i) => {
              const isLit = frame >= b.activeAt;
              return (
                <div
                  key={b.label}
                  className="flex items-start gap-4 rounded-2xl px-6 py-4"
                  style={{
                    backgroundColor: isLit
                      ? "rgba(37, 99, 235, 0.18)"
                      : "rgba(15, 23, 42, 0.7)",
                    border: isLit
                      ? "1px solid rgba(59, 130, 246, 0.55)"
                      : "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-black"
                    style={{
                      fontFamily: monoFont,
                      fontSize: 16,
                      backgroundColor: isLit ? "#2563EB" : "#1E293B",
                      color: isLit ? "#FFFFFF" : "#94A3B8",
                    }}
                  >
                    0{i + 1}
                  </div>
                  <div>
                    <div
                      className="font-extrabold text-white"
                      style={{ fontFamily: sansFont, fontSize: 22 }}
                    >
                      {b.label}
                    </div>
                    <div
                      className="mt-0.5 font-medium text-slate-300"
                      style={{ fontFamily: sansFont, fontSize: 18 }}
                    >
                      {b.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Tall Narrow Vertical Smartphone (420px x 800px, CRISP LIGHT MODE) */}
        <div
          className="relative"
          style={{
            width: 420,
            height: 800,
            opacity: phoneGlide,
            transform: `translateY(${slideY}px) perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          }}
        >
          {/* Side Hardware Buttons */}
          <div
            className="absolute -left-1 top-32 h-11 w-1 rounded-l-md"
            style={{ background: "linear-gradient(180deg, #94A3B8, #475569)" }}
          />
          <div
            className="absolute -left-1 top-48 h-11 w-1 rounded-l-md"
            style={{ background: "linear-gradient(180deg, #94A3B8, #475569)" }}
          />
          <div
            className="absolute -right-1 top-36 h-16 w-1 rounded-r-md"
            style={{ background: "linear-gradient(180deg, #CBD5E1, #475569)" }}
          />

          {/* Metallic Outer Frame */}
          <div
            className="h-full w-full p-[4px] shadow-2xl"
            style={{
              borderRadius: 48,
              background:
                "linear-gradient(135deg, #E2E8F0 0%, #64748B 38%, #94A3B8 72%, #334155 100%)",
              boxShadow: "0 36px 80px rgba(2, 6, 23, 0.72)",
            }}
          >
            {/* Slim Dark Bezel */}
            <div
              className="flex h-full w-full flex-col bg-[#0B1120] p-2.5"
              style={{ borderRadius: 44 }}
            >
              {/* Pure White / Soft Slate Light-Mode Screen */}
              <div
                className="flex h-full w-full flex-col justify-between overflow-hidden px-5 pb-5 pt-3.5"
                style={{
                  borderRadius: 36,
                  background:
                    "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
                }}
              >
                {/* Dynamic Island */}
                <div className="mx-auto flex h-5 w-24 items-center justify-end rounded-full bg-slate-950 px-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                </div>

                {/* App Header: ShopSignal Logo + Shift Active */}
                <div className="mt-2.5 flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2.5">
                    {logoSrc ? (
                      <Img
                        src={logoSrc}
                        alt="ShopSignal"
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 9,
                          objectFit: "contain",
                        }}
                      />
                    ) : null}
                    <div>
                      <div
                        className="font-black text-slate-900"
                        style={{ fontFamily: sansFont, fontSize: 19 }}
                      >
                        Shop<span className="text-blue-600">Signal</span>
                      </div>
                      <div
                        className="font-semibold text-slate-500"
                        style={{ fontFamily: monoFont, fontSize: 10 }}
                      >
                        NO EXTRA HARDWARE
                      </div>
                    </div>
                  </div>

                  <div
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
                    style={{
                      backgroundColor: "#ECFDF5",
                      border: "1px solid #16A34A",
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    <span
                      className="font-extrabold uppercase tracking-wider text-emerald-800"
                      style={{ fontFamily: monoFont, fontSize: 10 }}
                    >
                      Shift Active
                    </span>
                  </div>
                </div>

                {/* Mirror Title */}
                <div className="mt-2 flex items-center justify-between">
                  <span
                    className="font-extrabold text-slate-900"
                    style={{ fontFamily: sansFont, fontSize: 17 }}
                  >
                    30s Post-Talk Mirror
                  </span>
                  <span
                    className="rounded-md bg-slate-100 px-2 py-0.5 font-bold text-slate-600"
                    style={{
                      fontFamily: monoFont,
                      fontSize: 10,
                      border: "1px solid #E2E8F0",
                    }}
                  >
                    COUNTER #01
                  </span>
                </div>

                {/* Talk Ratio Card (#F1F5F9) */}
                <div
                  className="mt-2 rounded-2xl p-4"
                  style={{
                    backgroundColor: "#F1F5F9",
                    border: "1px solid #E2E8F0",
                  }}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span
                      className="font-bold uppercase tracking-wider text-slate-600"
                      style={{ fontFamily: monoFont, fontSize: 11 }}
                    >
                      TALK RATIO
                    </span>
                    <span
                      className="font-extrabold uppercase tracking-wider text-red-600"
                      style={{ fontFamily: monoFont, fontSize: 11 }}
                    >
                      TOO HIGH
                    </span>
                  </div>

                  <div className="flex h-10 w-full overflow-hidden rounded-xl bg-slate-200 p-1">
                    <div
                      className="flex items-center justify-center rounded-l-lg font-extrabold text-white"
                      style={{
                        width: `${youPct}%`,
                        fontFamily: monoFont,
                        fontSize: 14,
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
                        fontSize: 11,
                      }}
                    >
                      {custPct}%
                    </div>
                  </div>

                  <div className="mt-2 flex justify-between">
                    <span
                      className="font-extrabold text-slate-900"
                      style={{ fontFamily: sansFont, fontSize: 14 }}
                    >
                      You: {youPct}%
                    </span>
                    <span
                      className="font-semibold text-slate-600"
                      style={{ fontFamily: sansFont, fontSize: 14 }}
                    >
                      Customer: {custPct}%
                    </span>
                  </div>
                </div>

                {/* Missed Cue Badge (#FEF2F2 / #DC2626) */}
                <div
                  className="mt-2 flex items-center gap-2.5 rounded-xl px-3.5 py-3"
                  style={{
                    backgroundColor: "#FEF2F2",
                    border: "1px solid #FECACA",
                    opacity: cuePop,
                    transform: `translateY(${(1 - cuePop) * 12}px)`,
                  }}
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-600" />
                  <span
                    className="font-extrabold"
                    style={{
                      fontFamily: sansFont,
                      fontSize: 15,
                      color: "#DC2626",
                      lineHeight: 1.25,
                    }}
                  >
                    Missed Cue · Delivery timeline doubt
                  </span>
                </div>

                {/* Coach Tip Card (#ECFDF5, #16A34A border, #065F46 text) */}
                <div
                  className="mt-2 rounded-2xl p-4"
                  style={{
                    backgroundColor: "#ECFDF5",
                    border: "1.5px solid #16A34A",
                    boxShadow: "0 8px 20px rgba(22, 163, 74, 0.14)",
                    opacity: coachPop,
                    transform: `scale(${0.93 + coachPop * 0.07})`,
                  }}
                >
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-black text-white">
                      ✓
                    </span>
                    <span
                      className="font-extrabold uppercase tracking-wider text-emerald-800"
                      style={{ fontFamily: monoFont, fontSize: 11 }}
                    >
                      PRIVATE COACH TIP
                    </span>
                  </div>
                  <div
                    className="font-black"
                    style={{
                      fontFamily: sansFont,
                      fontSize: 20,
                      lineHeight: 1.28,
                      color: "#065F46",
                    }}
                  >
                    &ldquo;Pehle customer ka doubt clear karo, phir pitch!&rdquo;
                  </div>
                </div>

                <div className="mx-auto mt-3 h-1.5 w-24 rounded-full bg-slate-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 6 (2051–2241f / "Ab har din..." -> "aur commission bhi")           */
/* -------------------------------------------------------------------------- */
export const WidescreenScene6Turnaround: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomOut = interpolate(frame, [0, 28], [1.12, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  const cardGlide = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: CINEMATIC_SPRING,
  });

  const closingPct = Math.round(
    interpolate(frame, [20, 152], [18, 42], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CINEMATIC_EASE,
    }),
  );

  const bonusAmt = Math.round(
    interpolate(frame, [20, 152], [0, 18500], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CINEMATIC_EASE,
    }),
  );

  return (
    <AbsoluteFill>
      <WidescreenShowroomBackground
        mood="bright"
        blurPx={1.5}
        zoomScale={zoomOut}
      />

      {/* Left: Smiling Shared SalesmanCharacter + Happy Customer Behind Counter */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 12,
          transformOrigin: "30% 55%",
          transform: `scale(${zoomOut})`,
        }}
      >
        <div
          className="absolute"
          style={{
            left: 250,
            top: 358,
            width: 262,
            height: 438,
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
            left: 580,
            top: 362,
            width: 248,
            height: 434,
          }}
        >
          <ShopperFigure frame={frame} mood="happy" />
        </div>
      </div>

      <WidescreenCounterForeground mood="bright" zoomScale={zoomOut} />

      <WidescreenFilmOverlay />

      {/* Right Column: Floating Dark-Glass Stat Card (Closing Rate ↑ & Commission ↑) */}
      <div
        className="absolute"
        style={{
          right: 110,
          top: 210,
          zIndex: 50,
          opacity: cardGlide,
          transform: `translateY(${(1 - cardGlide) * 44}px) scale(${0.93 + cardGlide * 0.07})`,
        }}
      >
        <div
          className="flex flex-col gap-6 rounded-3xl p-8 shadow-2xl"
          style={{
            width: 780,
            backgroundColor: "rgba(15, 23, 42, 0.82)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 28px 60px rgba(2, 6, 23, 0.48)",
          }}
        >
          <div className="grid grid-cols-2 gap-6">
            <div
              className="flex flex-col rounded-2xl px-6 py-6"
              style={{
                backgroundColor: "rgba(22, 163, 74, 0.16)",
                border: "1px solid rgba(22, 163, 74, 0.45)",
              }}
            >
              <span
                className="font-bold uppercase tracking-wider text-emerald-300"
                style={{ fontFamily: monoFont, fontSize: 15 }}
              >
                SALES PERFORMANCE
              </span>
              <div
                className="mt-2 flex items-center gap-2 font-black text-white"
                style={{ fontFamily: sansFont, fontSize: 38 }}
              >
                <span>Closing Rate</span>
                <span className="text-emerald-400">↑</span>
              </div>
              <span
                className="mt-2 font-extrabold text-emerald-400"
                style={{ fontFamily: monoFont, fontSize: 24 }}
              >
                18% → {closingPct}%
              </span>
            </div>

            <div
              className="flex flex-col rounded-2xl px-6 py-6"
              style={{
                backgroundColor: "rgba(22, 163, 74, 0.16)",
                border: "1px solid rgba(22, 163, 74, 0.45)",
              }}
            >
              <span
                className="font-bold uppercase tracking-wider text-emerald-300"
                style={{ fontFamily: monoFont, fontSize: 15 }}
              >
                ADVISOR EARNINGS
              </span>
              <div
                className="mt-2 flex items-center gap-2 font-black text-white"
                style={{ fontFamily: sansFont, fontSize: 38 }}
              >
                <span>Commission</span>
                <span className="text-emerald-400">↑</span>
              </div>
              <span
                className="mt-2 font-extrabold text-emerald-400"
                style={{ fontFamily: monoFont, fontSize: 24 }}
              >
                +₹{bonusAmt.toLocaleString("en-IN")} / mo
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 py-4">
            <span
              className="font-bold text-slate-200"
              style={{ fontFamily: sansFont, fontSize: 22 }}
            >
              Consistent listening drives higher deal velocity
            </span>
            <span
              className="font-extrabold uppercase tracking-wider text-emerald-400"
              style={{ fontFamily: monoFont, fontSize: 16 }}
            >
              GROWTH MODE ✓
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 7 (2241–2471f / "ShopSignal — jasoosi nahi" -> end of audio)        */
/* -------------------------------------------------------------------------- */
export const WidescreenScene7Outro: React.FC = () => {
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
      <WidescreenFilmOverlay />

      <div
        className="relative flex h-full w-full flex-col items-center justify-center px-24 text-center"
        style={{ paddingBottom: 110, zIndex: 50 }}
      >
        <div
          className="flex items-center gap-7"
          style={{
            opacity: logoIn,
            transform: `scale(${0.86 + logoIn * 0.14})`,
          }}
        >
          {logoSrc ? (
            <div
              className="flex h-36 w-36 items-center justify-center rounded-[32px] p-4 shadow-2xl"
              style={{
                backgroundColor: "rgba(37, 99, 235, 0.16)",
                border: "1px solid rgba(255, 255, 255, 0.18)",
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 28px 65px rgba(37, 99, 235, 0.38)",
              }}
            >
              <Img
                src={logoSrc}
                alt="ShopSignal"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 20,
                  objectFit: "contain",
                }}
              />
            </div>
          ) : null}

          <div
            className="font-black text-white"
            style={{
              fontFamily: sansFont,
              fontSize: 106,
              lineHeight: 1,
              letterSpacing: "-0.03em",
            }}
          >
            Shop<span className="text-blue-400">Signal</span>
          </div>
        </div>

        <h2
          className="mt-8 font-extrabold text-slate-100"
          style={{
            fontFamily: sansFont,
            fontSize: 48,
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
          className="mt-12 inline-flex items-center justify-center rounded-full bg-emerald-600 px-12 py-5 shadow-2xl"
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
              fontSize: 34,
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
