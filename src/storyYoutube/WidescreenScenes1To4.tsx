import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { monoFont, sansFont } from "../fonts";
import { CINEMATIC_EASE, CINEMATIC_SPRING } from "../story/storyData";
import {
  ManagerFigure,
  SalesmanCharacter,
  ShopperFigure,
} from "../story/StoryCharacters";
import {
  WidescreenCounterForeground,
  WidescreenFilmOverlay,
  WidescreenShowroomBackground,
} from "./WidescreenShowroom";

/* -------------------------------------------------------------------------- */
/* Scene 1 (0–330f / 0s -> "paanchvi baar hai"): Showroom Hook & Walk-Out     */
/* -------------------------------------------------------------------------- */
export const WidescreenScene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomIn = interpolate(frame, [0, 220], [1.0, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });
  const panShift = interpolate(frame, [196, 260], [0, -48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  // Shopper walks out empty-handed toward the right exit
  const walkOutProgress = interpolate(frame, [198, 298], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });
  const shopperX = interpolate(walkOutProgress, [0, 1], [860, 1980]);
  const shopperOpacity = interpolate(walkOutProgress, [0.75, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillIn = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: CINEMATIC_SPRING,
  });

  const rollStage = interpolate(
    frame,
    [26, 185, 205, 272, 292],
    [0, 0, 1, 1, 2],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CINEMATIC_EASE,
    },
  );
  const redPulse = 0.5 + 0.5 * Math.sin(frame * 0.24);

  return (
    <AbsoluteFill>
      <WidescreenShowroomBackground
        mood="day"
        blurPx={1.5}
        zoomScale={zoomIn}
        panX={panShift}
      />

      {/* Midground Characters Behind Foreground Counter (top: 790) */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 12,
          transformOrigin: "45% 55%",
          transform: `translate3d(${panShift}px, 0px, 0px) scale(${zoomIn})`,
        }}
      >
        <div
          className="absolute"
          style={{
            left: 500,
            top: 358,
            width: 262,
            height: 438,
          }}
        >
          <SalesmanCharacter
            frame={frame}
            expression="confused"
            armPose="explaining"
            isTalking={frame < 195}
          />
        </div>

        <div
          className="absolute"
          style={{
            left: shopperX,
            top: 362,
            width: 248,
            height: 434,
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

      <WidescreenCounterForeground
        mood="day"
        panX={panShift}
        zoomScale={zoomIn}
      />

      <WidescreenFilmOverlay />

      {/* Sleek Frosted-Glass Red Alert Pill in Upper-Right (outer 80px safe) */}
      <div
        className="absolute"
        style={{
          top: 84,
          right: 84,
          zIndex: 50,
          opacity: pillIn,
          transform: `translateY(${(1 - pillIn) * -16}px) scale(${0.92 + pillIn * 0.08})`,
        }}
      >
        <div
          className="inline-flex items-center gap-3.5 rounded-2xl px-8 py-4 shadow-2xl"
          style={{
            backgroundColor: "rgba(239, 68, 68, 0.9)",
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
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 2 (330–497f / "Mann mein..." -> "aaj ka bhi commission gaya")       */
/* -------------------------------------------------------------------------- */
export const WidescreenScene2LostCommission: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rackBlur = interpolate(frame, [0, 26], [1.5, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });
  const dramaticZoom = interpolate(frame, [0, 165], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  const cardIn = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: CINEMATIC_SPRING,
  });

  const pillIn = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: CINEMATIC_SPRING,
  });

  return (
    <AbsoluteFill>
      <WidescreenShowroomBackground
        mood="evening"
        blurPx={rackBlur}
        zoomScale={dramaticZoom * 0.96}
      />

      {/* Left Column: Exhausted Shared SalesmanCharacter Holding Forehead */}
      <div
        className="absolute"
        style={{
          left: 255,
          top: 210,
          zIndex: 14,
          transformOrigin: "50% 35%",
          transform: `scale(${dramaticZoom})`,
        }}
      >
        <div style={{ width: 470, height: 820 }}>
          <SalesmanCharacter
            frame={frame}
            expression="stressed"
            armPose="holdingHead"
            showLegs={false}
          />
        </div>
      </div>

      <WidescreenCounterForeground
        mood="evening"
        zoomScale={dramaticZoom}
        blurPx={6}
      />

      <WidescreenFilmOverlay />

      {/* Right Column: Floating Dark-Glass Thought Card (outer 80px safe) */}
      <div
        className="absolute"
        style={{
          right: 120,
          top: 245,
          zIndex: 50,
          opacity: cardIn,
          transform: `translateY(${(1 - cardIn) * 24}px)`,
        }}
      >
        <div
          className="flex flex-col items-start rounded-3xl px-11 py-9 shadow-2xl"
          style={{
            width: 820,
            backgroundColor: "rgba(15, 23, 42, 0.8)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 28px 60px rgba(2, 6, 23, 0.55)",
          }}
        >
          <span
            className="mb-3 font-bold uppercase tracking-widest text-slate-300"
            style={{ fontFamily: monoFont, fontSize: 17 }}
          >
            INNER THOUGHT
          </span>
          <div
            className="font-extrabold text-white"
            style={{
              fontFamily: sansFont,
              fontSize: 48,
              lineHeight: 1.22,
              letterSpacing: "-0.02em",
            }}
          >
            &ldquo;Yaar, aaj ka bhi commission gaya...&rdquo;
          </div>

          <div
            className="mt-7 inline-flex items-center gap-3 rounded-full px-7 py-3"
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.18)",
              border: "1px solid rgba(239, 68, 68, 0.45)",
              opacity: pillIn,
              transform: `scale(${0.92 + pillIn * 0.08})`,
            }}
          >
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span
              className="font-bold tracking-tight text-red-200"
              style={{ fontFamily: monoFont, fontSize: 25 }}
            >
              Commission Today: ₹0
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 3 (497–767f / "Upar se shaam ko..." -> "galti kahan hui")          */
/* -------------------------------------------------------------------------- */
export const WidescreenScene3Confrontation: React.FC = () => {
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

  const bubbleIn = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: CINEMATIC_SPRING,
  });
  const qPop = spring({
    frame: Math.max(0, frame - 142),
    fps,
    config: CINEMATIC_SPRING,
  });

  return (
    <AbsoluteFill
      style={{
        clipPath: `polygon(${clipRight}% 0%, 100% 0%, 100% 100%, ${Math.max(0, clipRight - 14)}% 100%)`,
      }}
    >
      {/* Evening backdrop stays strictly BEHIND characters (zIndex: 1) */}
      <WidescreenShowroomBackground
        mood="evening"
        blurPx={1.5}
        zoomScale={1.03}
        panX={shakeX}
        panY={shakeY}
      />

      {/* Midground Characters Layer (Both legs, shoes, arms & hands clearly lit above counter) */}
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
            left: 510,
            top: 356,
            width: 266,
            height: 440,
          }}
        >
          <ManagerFigure frame={frame} isTalking={frame >= 6 && frame < 126} />
        </div>

        <div
          className="absolute"
          style={{
            left: 1120,
            top: 360,
            width: 260,
            height: 436,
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

      <WidescreenCounterForeground
        mood="evening"
        panX={shakeX}
        zoomScale={1.03}
      />

      <WidescreenFilmOverlay tensionPulse={tensionPulse} />

      {/* Crisp Speech Bubble Cleanly Above Manager (outer 80px safe, zero border clipping) */}
      <div
        className="absolute"
        style={{
          left: 340,
          top: 96,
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
            STORE MANAGER · 8:30 PM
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
            &ldquo;Customer kyun laut gaya?&rdquo;
          </div>
        </div>
      </div>

      {/* Pulsing "?" Halo Above Advisor */}
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: 1192,
          top: 205,
          width: 116,
          height: 116,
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
/* Scene 4 (767–1538f / "Sach kahoon?" -> "closing sawaal...")               */
/* -------------------------------------------------------------------------- */
const BLIND_SPOTS = [
  {
    code: "01",
    title: "Over-Explaining",
    detail: "You talked 80% | Customer 20%",
    accent: "#2563EB",
    delay: 342,
  },
  {
    code: "02",
    title: "Missed Doubt",
    detail: '"Online sasta hai / Delivery time?"',
    accent: "#EF4444",
    delay: 456,
  },
  {
    code: "03",
    title: "Weak Closing",
    detail: "No closing question asked",
    accent: "#F59E0B",
    delay: 608,
  },
] as const;

export const WidescreenScene4BlindSpots: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerIn = spring({
    frame,
    fps,
    config: CINEMATIC_SPRING,
  });

  return (
    <AbsoluteFill>
      <WidescreenShowroomBackground mood="evening" blurPx={10} zoomScale={1.03} />
      <WidescreenCounterForeground mood="evening" zoomScale={1.03} blurPx={8} />

      {/* Deep Navy Frosted Overlay */}
      <AbsoluteFill
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.84)",
          backdropFilter: "blur(10px)",
          zIndex: 25,
        }}
      />

      <WidescreenFilmOverlay />

      <div
        className="relative flex h-full w-full flex-col items-center px-24"
        style={{ paddingTop: 120, zIndex: 50 }}
      >
        <div
          className="mb-14 flex flex-col items-center text-center"
          style={{
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 16}px)`,
          }}
        >
          <span
            className="mb-4 rounded-full px-5 py-1.5 font-bold uppercase tracking-wider text-red-300"
            style={{
              fontFamily: monoFont,
              fontSize: 18,
              backgroundColor: "rgba(239, 68, 68, 0.14)",
              border: "1px solid rgba(239, 68, 68, 0.32)",
            }}
          >
            THE HIDDEN BLIND SPOTS
          </span>
          <h2
            className="font-extrabold text-white"
            style={{
              fontFamily: sansFont,
              fontSize: 60,
              lineHeight: 1.12,
              letterSpacing: "-0.025em",
            }}
          >
            3 Reasons Deals Slip Away
          </h2>
        </div>

        {/* 3 Horizontal SaaS Cards Laid Out Side-by-Side (maxWidth: 1620px) */}
        <div className="grid w-full max-w-[1620px] grid-cols-3 gap-9">
          {BLIND_SPOTS.map((item) => {
            const cardSpring = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: CINEMATIC_SPRING,
            });
            const slideY = (1 - cardSpring) * 70;

            return (
              <div
                key={item.code}
                className="flex flex-col justify-between rounded-3xl p-9 shadow-2xl"
                style={{
                  height: 360,
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 24px 48px rgba(2, 6, 23, 0.55)",
                  opacity: cardSpring,
                  transform: `translateY(${slideY}px) scale(${0.94 + cardSpring * 0.06})`,
                }}
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl font-black"
                  style={{
                    fontFamily: monoFont,
                    fontSize: 25,
                    backgroundColor: `${item.accent}24`,
                    border: `1.5px solid ${item.accent}88`,
                    color: item.accent,
                  }}
                >
                  {item.code}
                </div>

                <div>
                  <div
                    className="font-extrabold text-white"
                    style={{
                      fontFamily: sansFont,
                      fontSize: 36,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {item.code} · {item.title}
                  </div>
                  <div
                    className="mt-3 italic font-semibold text-slate-300"
                    style={{ fontFamily: sansFont, fontSize: 27, lineHeight: 1.35 }}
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
