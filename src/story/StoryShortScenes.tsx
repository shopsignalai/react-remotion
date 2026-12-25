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
import {
  ManagerFigure,
  SalesmanCharacter,
  ShopperFigure,
} from "./StoryCharacters";

/* -------------------------------------------------------------------------- */
/* Scene 1 (0–344f / 0–11.45s): Hook & Walk-Out #5 + Lost Commission          */
/* -------------------------------------------------------------------------- */
export const ShortScene1HookAndLoss: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom on advisor during opening pitch -> whip pan as shopper walks out (120f = 4.0s)
  const zoomIn = interpolate(frame, [0, 128], [1.0, 1.13], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });
  const whipPan = interpolate(frame, [118, 168], [0, -60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  // Shopper walks out empty-handed ("phir bhi customer khaali haath nikal gaya", 4.03s = 121f)
  const walkOutProgress = interpolate(frame, [120, 212], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });
  const shopperX = interpolate(walkOutProgress, [0, 1], [595, 1140]);
  const shopperOpacity = interpolate(walkOutProgress, [0.7, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillIn = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: CINEMATIC_SPRING,
  });

  // Roll #1 -> #3 -> #5 hitting #5 right on "Aaj subah se paanchvi baar hai" (~7.69s = 231f)
  const rollStage = interpolate(
    frame,
    [18, 125, 145, 212, 232],
    [0, 0, 1, 1, 2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CINEMATIC_EASE,
    },
  );
  const redPulse = 0.5 + 0.5 * Math.sin(frame * 0.24);

  // Commission ₹0 sub-pill pops cleanly when "Yaar, aaj ka bhi commission gaya" hits (~8.92s = 268f)
  const commIn = spring({
    frame: Math.max(0, frame - 266),
    fps,
    config: CINEMATIC_SPRING,
  });
  const isStressed = frame >= 262;

  return (
    <AbsoluteFill>
      <ShowroomBackgroundLayer
        mood={isStressed ? "evening" : "day"}
        blurPx={isStressed ? 4 : 2}
        zoomScale={zoomIn}
        panX={whipPan}
      />

      <div
        className="absolute inset-0"
        style={{
          zIndex: 12,
          transformOrigin: "50% 48%",
          transform: `translate3d(${whipPan}px, 0px, 0px) scale(${zoomIn})`,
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
            expression={isStressed ? "stressed" : "confused"}
            armPose={isStressed ? "holdingHead" : "explaining"}
            isTalking={frame < 120}
          />
        </div>

        <div
          className="absolute"
          style={{
            left: shopperX,
            top: 728,
            width: 325,
            height: 572,
            opacity: shopperOpacity,
          }}
        >
          <ShopperFigure
            frame={frame}
            mood="walkingOut"
            walkProgress={walkOutProgress}
          />
        </div>
      </div>

      <ShowroomCounterForeground
        mood={isStressed ? "evening" : "day"}
        panX={whipPan}
        zoomScale={zoomIn}
      />

      <CinemaFilmOverlay />

      {/* Upper Safe Zone Alert Stack (top: 248px) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-4"
        style={{
          top: 248,
          zIndex: 50,
          opacity: pillIn,
          transform: `translateY(${(1 - pillIn) * -16}px)`,
        }}
      >
        <div
          className="inline-flex items-center gap-3.5 rounded-2xl px-7 py-4 shadow-2xl"
          style={{
            backgroundColor: "rgba(239, 68, 68, 0.88)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.25)",
            boxShadow: `0 18px 44px rgba(239, 68, 68, ${0.32 + redPulse * 0.24})`,
          }}
        >
          <span className="h-3.5 w-3.5 rounded-full bg-white" />
          <span
            className="font-extrabold tracking-tight text-white"
            style={{ fontFamily: sansFont, fontSize: 36 }}
          >
            Walk-Out #
          </span>
          <div
            className="relative -ml-3.5 -mr-1 inline-block overflow-hidden text-center"
            style={{ width: 24, height: 46 }}
          >
            <div
              className="flex flex-col font-black text-white"
              style={{
                fontFamily: monoFont,
                fontSize: 36,
                lineHeight: "46px",
                transform: `translateY(${-rollStage * 46}px)`,
              }}
            >
              <span>1</span>
              <span>3</span>
              <span>5</span>
            </div>
          </div>
          <span
            className="font-extrabold tracking-tight text-white"
            style={{ fontFamily: sansFont, fontSize: 36 }}
          >
            Today!
          </span>
        </div>

        {/* Sub-pill on "aaj ka bhi commission gaya" */}
        {frame >= 262 ? (
          <div
            className="inline-flex items-center gap-3 rounded-full px-6 py-2.5 shadow-xl"
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.88)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(239, 68, 68, 0.55)",
              opacity: commIn,
              transform: `scale(${0.9 + commIn * 0.1})`,
            }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span
              className="font-bold tracking-tight text-red-200"
              style={{ fontFamily: monoFont, fontSize: 23 }}
            >
              Commission Today: ₹0
            </span>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 2 (344–539f / 11.45–17.95s): Evening Manager Question                */
/* -------------------------------------------------------------------------- */
export const ShortScene2Confrontation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wipeSpring = spring({
    frame,
    fps,
    config: CINEMATIC_SPRING,
  });
  const clipRight = Math.round(interpolate(wipeSpring, [0, 1], [100, 0]));

  const shakeX = Math.sin(frame * 0.9) * 2.8 + Math.cos(frame * 1.45) * 0.8;
  const shakeY = Math.cos(frame * 1.15) * 2.2 + Math.sin(frame * 0.65) * 0.7;
  const tensionPulse = 0.5 + 0.5 * Math.sin(frame * 0.22);

  // Bubble pops smoothly before "customer kyun gaya?" (14.43s = local 90f)
  const bubbleIn = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: CINEMATIC_SPRING,
  });
  // "?" halo pops on "Aur mere paas koi jawab nahi" (16.09s = local 139f)
  const qPop = spring({
    frame: Math.max(0, frame - 128),
    fps,
    config: CINEMATIC_SPRING,
  });

  return (
    <AbsoluteFill
      style={{
        clipPath: `polygon(${clipRight}% 0%, 100% 0%, 100% 100%, ${Math.max(0, clipRight - 18)}% 100%)`,
      }}
    >
      <ShowroomBackgroundLayer
        mood="evening"
        blurPx={2}
        zoomScale={1.04}
        panX={shakeX}
        panY={shakeY}
      />

      <div
        className="absolute inset-0"
        style={{
          zIndex: 15,
          opacity: 1,
          transform: `translate3d(${shakeX}px, ${shakeY}px, 0px)`,
        }}
      >
        <div
          className="absolute"
          style={{
            left: 110,
            top: 720,
            width: 350,
            height: 580,
          }}
        >
          <ManagerFigure frame={frame} isTalking={frame >= 6 && frame < 124} />
        </div>

        <div
          className="absolute"
          style={{
            left: 550,
            top: 725,
            width: 340,
            height: 575,
          }}
        >
          <SalesmanCharacter
            frame={frame}
            expression="confused"
            armPose="idle"
            isTalking={false}
          />
        </div>
      </div>

      <ShowroomCounterForeground
        mood="evening"
        panX={shakeX}
        zoomScale={1.04}
      />

      <CinemaFilmOverlay tensionPulse={tensionPulse} />

      <div
        className="absolute"
        style={{
          left: 64,
          top: 248,
          maxWidth: 660,
          zIndex: 50,
          opacity: bubbleIn,
          transform: `translateY(${(1 - bubbleIn) * 16}px) scale(${0.92 + bubbleIn * 0.08})`,
        }}
      >
        <div
          className="rounded-3xl px-8 py-6 shadow-2xl"
          style={{
            backgroundColor: "rgba(248, 250, 252, 0.96)",
            backdropFilter: "blur(10px)",
            border: "2px solid #EF4444",
            boxShadow: "0 20px 48px rgba(2, 6, 23, 0.45)",
          }}
        >
          <div
            className="mb-2 font-extrabold uppercase tracking-wider text-red-600"
            style={{ fontFamily: monoFont, fontSize: 16, lineHeight: 1.25 }}
          >
            STORE MANAGER · EVENING
          </div>
          <div
            className="font-black text-slate-900"
            style={{
              fontFamily: sansFont,
              fontSize: 38,
              lineHeight: 1.22,
              letterSpacing: "-0.02em",
            }}
          >
            &ldquo;Customer kyun gaya?&rdquo;
          </div>
        </div>
      </div>

      <div
        className="absolute flex items-center justify-center"
        style={{
          left: 660,
          top: 560,
          width: 118,
          height: 118,
          zIndex: 50,
          opacity: qPop,
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            backgroundColor: "rgba(37, 99, 235, 0.25)",
            transform: `scale(${1 + 0.18 * Math.sin(frame * 0.22)})`,
          }}
        />
        <div
          className="relative flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-5xl font-black text-white shadow-2xl"
          style={{
            border: "2px solid rgba(255, 255, 255, 0.5)",
            boxShadow: "0 16px 36px rgba(37, 99, 235, 0.48)",
          }}
        >
          ?
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 3 (539–867f / 17.95–28.90s): 3 Blind Spots Cards                     */
/* -------------------------------------------------------------------------- */
const SHORT_BLIND_SPOTS = [
  {
    code: "01",
    title: "Over-Explaining",
    detail: "You talked 80% | Customer 20%",
    accent: "#2563EB",
    direction: -1,
    // Synced to "Kabhi hum zyada bol jaate hain" (23.55s = local 168f)
    delay: 162,
  },
  {
    code: "02",
    title: "Missed Doubt",
    detail: '"Online sasta hai / Delivery time?"',
    accent: "#EF4444",
    direction: 1,
    // Synced to "kabhi uska doubt miss ho jaata hai" (25.25s = local 219f)
    delay: 212,
  },
  {
    code: "03",
    title: "Weak Closing",
    detail: "No closing question asked",
    accent: "#F59E0B",
    direction: -1,
    // Synced to "ya closing sawaal hi nahi poochte" (27.07s = local 274f)
    delay: 266,
  },
] as const;

export const ShortScene3BlindSpots: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({
    frame,
    fps,
    config: CINEMATIC_SPRING,
  });

  return (
    <AbsoluteFill>
      <ShowroomBackgroundLayer mood="evening" blurPx={10} zoomScale={1.04} />
      <ShowroomCounterForeground mood="evening" zoomScale={1.04} blurPx={8} />

      <AbsoluteFill
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.84)",
          backdropFilter: "blur(10px)",
          zIndex: 25,
        }}
      />

      <CinemaFilmOverlay />

      <div
        className="relative flex h-full w-full flex-col items-center"
        style={{ paddingTop: 245, paddingBottom: 490, zIndex: 50 }}
      >
        <div
          className="mb-8 flex flex-col items-center text-center"
          style={{
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 16}px)`,
          }}
        >
          <span
            className="mb-3 rounded-full px-5 py-1.5 font-bold uppercase tracking-wider text-red-300"
            style={{
              fontFamily: monoFont,
              fontSize: 17,
              backgroundColor: "rgba(239, 68, 68, 0.14)",
              border: "1px solid rgba(239, 68, 68, 0.32)",
            }}
          >
            HIDDEN BLIND SPOTS
          </span>
          <h2
            className="font-extrabold text-white"
            style={{
              fontFamily: sansFont,
              fontSize: 50,
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
            }}
          >
            3 Reasons Deals Slip Away
          </h2>
        </div>

        <div className="flex w-full max-w-[800px] flex-col gap-6">
          {SHORT_BLIND_SPOTS.map((item) => {
            const cardSpring = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: CINEMATIC_SPRING,
            });
            const slideX = (1 - cardSpring) * 190 * item.direction;

            return (
              <div
                key={item.code}
                className="flex items-center gap-6 rounded-3xl px-8 py-7 shadow-2xl"
                style={{
                  backgroundColor: "rgba(15, 23, 42, 0.88)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 24px 48px rgba(2, 6, 23, 0.55)",
                  opacity: cardSpring,
                  transform: `translateX(${slideX}px) scale(${0.95 + cardSpring * 0.05})`,
                }}
              >
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl font-black text-white"
                  style={{
                    fontFamily: monoFont,
                    fontSize: 24,
                    backgroundColor: `${item.accent}24`,
                    border: `1.5px solid ${item.accent}88`,
                    color: item.accent,
                  }}
                >
                  {item.code}
                </div>

                <div className="flex flex-col gap-1">
                  <div
                    className="font-extrabold text-white"
                    style={{
                      fontFamily: sansFont,
                      fontSize: 33,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {item.code} · {item.title}
                  </div>
                  <div
                    className="italic font-semibold text-slate-300"
                    style={{ fontFamily: sansFont, fontSize: 25 }}
                  >
                    {item.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 4 (867–1143f / 28.90–38.10s): ShopSignal Light-Mode Phone UI         */
/* -------------------------------------------------------------------------- */
export const ShortScene4MirrorPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const phoneGlide = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: CINEMATIC_SPRING,
  });

  const tiltX = interpolate(phoneGlide, [0, 1], [8, 0]);
  const tiltY = interpolate(phoneGlide, [0, 1], [-4, 0]);
  const slideY = interpolate(phoneGlide, [0, 1], [480, 0]);

  // "30 second mein aapke phone par..." (32.62s = local 112f) -> Talk Ratio bar
  const ratioSpring = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: CINEMATIC_SPRING,
  });
  const youPct = Math.round(interpolate(ratioSpring, [0, 1], [50, 82]));
  const custPct = 100 - youPct;

  // "kya miss hua," (35.32s = local 193f) -> Missed Cue badge
  const cuePop = spring({
    frame: Math.max(0, frame - 184),
    fps,
    config: CINEMATIC_SPRING,
  });

  // "aur agli deal kaise close karni hai." (36.07s = local 215f) -> Coach Tip
  const coachPop = spring({
    frame: Math.max(0, frame - 210),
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

          <div
            className="h-full w-full p-[4px] shadow-2xl"
            style={{
              borderRadius: 56,
              background:
                "linear-gradient(135deg, #E2E8F0 0%, #64748B 38%, #94A3B8 72%, #334155 100%)",
              boxShadow: "0 40px 90px rgba(2, 6, 23, 0.72)",
            }}
          >
            <div
              className="flex h-full w-full flex-col bg-[#0B1120] p-3"
              style={{ borderRadius: 52 }}
            >
              <div
                className="flex h-full w-full flex-col justify-between overflow-hidden px-6 pb-7 pt-4"
                style={{
                  borderRadius: 42,
                  background:
                    "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
                }}
              >
                <div className="mx-auto flex h-6 w-32 items-center justify-end rounded-full bg-slate-950 px-2.5">
                  <div className="h-2 w-2 rounded-full bg-slate-700 ring-1 ring-blue-400/30" />
                </div>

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
/* Scene 5 (1143–1241f / 38.10–41.35s): Turnaround & Commission ↑             */
/* -------------------------------------------------------------------------- */
export const ShortScene5Turnaround: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomOut = interpolate(frame, [0, 22], [1.13, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  const statGlide = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: CINEMATIC_SPRING,
  });

  const closingPct = Math.round(
    interpolate(frame, [10, 82], [18, 42], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CINEMATIC_EASE,
    }),
  );

  const bonusAmt = Math.round(
    interpolate(frame, [10, 82], [0, 18500], {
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
          transform: `translateY(${(1 - statGlide) * 40}px) scale(${0.93 + statGlide * 0.07})`,
        }}
      >
        <div
          className="grid grid-cols-2 gap-6 rounded-3xl p-7 shadow-2xl"
          style={{
            width: 790,
            backgroundColor: "rgba(15, 23, 42, 0.8)",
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
/* Scene 6 (1241–1415f / 41.35–47.17s): Brand Outro & CTA                     */
/* -------------------------------------------------------------------------- */
export const ShortScene6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const reveal = spring({
    frame,
    fps,
    config: CINEMATIC_SPRING,
  });

  const logoIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: CINEMATIC_SPRING,
  });

  const headlineIn = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: CINEMATIC_SPRING,
  });

  // Synced to "Free 14-day pilot — shopsignal.in par." (44.38s = local 91f)
  const ctaIn = spring({
    frame: Math.max(0, frame - 82),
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
