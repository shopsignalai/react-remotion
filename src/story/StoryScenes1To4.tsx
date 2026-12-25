import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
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
/* Scene 1 (0–180f / Showroom Hook & Walk-Out)                              */
/* -------------------------------------------------------------------------- */
export const StoryScene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Eased zoom-in across opening pitch -> whip-pan when shopper walks out ("Phir bhi woh khaali haath nikal gaya", ~204f)
  const zoomIn = interpolate(frame, [0, 210], [1.0, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });
  const whipPan = interpolate(frame, [196, 248], [0, -64], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  const walkOutProgress = interpolate(frame, [198, 292], [0, 1], {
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
    frame: Math.max(0, frame - 30),
    fps,
    config: CINEMATIC_SPRING,
  });

  // Rolls 1 -> 3 during walkout, hits 5 right on "yeh paanchvi baar hai" (~292f)
  const rollStage = interpolate(
    frame,
    [30, 185, 205, 272, 292],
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
      <ShowroomBackgroundLayer
        mood="day"
        blurPx={2}
        zoomScale={zoomIn}
        panX={whipPan}
      />

      {/* Midground Characters Layer (Both legs & shoes cleanly visible at y=725..1300) */}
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
            expression="confused"
            armPose="explaining"
            isTalking={frame < 195}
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
        mood="day"
        panX={whipPan}
        zoomScale={zoomIn}
      />

      <CinemaFilmOverlay />

      {/* Sleek Frosted-Glass Red Alert Pill (top: 250px) */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{
          top: 250,
          zIndex: 50,
          opacity: pillIn,
          transform: `translateY(${(1 - pillIn) * -18}px) scale(${0.92 + pillIn * 0.08})`,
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
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 2 (180–330f / Head in Hands & Lost Commission)                       */
/* -------------------------------------------------------------------------- */
export const StoryScene2LostCommission: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rackBlur = interpolate(frame, [0, 26], [2, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });
  const dramaticZoom = interpolate(frame, [0, 165], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CINEMATIC_EASE,
  });

  const thoughtIn = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: CINEMATIC_SPRING,
  });

  // Reveals right as "Yaar, aaj ka bhi commission gaya" lands (~13.88s = local 86f)
  const pillIn = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: CINEMATIC_SPRING,
  });

  return (
    <AbsoluteFill>
      <ShowroomBackgroundLayer
        mood="evening"
        blurPx={rackBlur}
        zoomScale={dramaticZoom * 0.96}
      />

      {/* Same Shared SalesmanCharacter Framed in Tight Vertical Close-Up */}
      <div
        className="absolute inset-x-0 flex justify-center"
        style={{
          top: 585,
          zIndex: 14,
          transformOrigin: "50% 35%",
          transform: `scale(${dramaticZoom})`,
        }}
      >
        <div style={{ width: 650, height: 1140 }}>
          <SalesmanCharacter
            frame={frame}
            expression="stressed"
            armPose="holdingHead"
            showLegs={false}
          />
        </div>
      </div>

      <ShowroomCounterForeground
        mood="evening"
        zoomScale={dramaticZoom}
        blurPx={6}
      />

      <CinemaFilmOverlay />

      {/* Centered Dark-Glass Thought Card (top: 268px) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center"
        style={{
          top: 268,
          zIndex: 50,
          opacity: thoughtIn,
          transform: `translateY(${(1 - thoughtIn) * 22}px)`,
        }}
      >
        <div
          className="flex flex-col items-center rounded-3xl px-9 py-7 text-center shadow-2xl"
          style={{
            width: 780,
            backgroundColor: "rgba(15, 23, 42, 0.78)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 28px 60px rgba(2, 6, 23, 0.5)",
          }}
        >
          <span
            className="mb-2 font-bold uppercase tracking-widest text-slate-300"
            style={{ fontFamily: monoFont, fontSize: 16 }}
          >
            INNER THOUGHT
          </span>
          <div
            className="font-extrabold text-white"
            style={{
              fontFamily: sansFont,
              fontSize: 40,
              lineHeight: 1.24,
              letterSpacing: "-0.02em",
            }}
          >
            &ldquo;Yaar, aaj ka bhi commission gaya...&rdquo;
          </div>

          <div
            className="mt-5 inline-flex items-center gap-3 rounded-full px-6 py-2.5"
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.18)",
              border: "1px solid rgba(239, 68, 68, 0.45)",
              opacity: pillIn,
              transform: `scale(${0.92 + pillIn * 0.08})`,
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
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 3 (330–510f / Evening Manager Confrontation)                         */
/* -------------------------------------------------------------------------- */
export const StoryScene3Confrontation: React.FC = () => {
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

  // Pops cleanly before "customer kyun laut gaya?" (19.39s = local ~85f)
  const bubbleIn = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: CINEMATIC_SPRING,
  });
  // Pulsing "?" pops during "koi jawaab nahi / galti kahan hui" (~21.5s = local ~148f)
  const qPop = spring({
    frame: Math.max(0, frame - 142),
    fps,
    config: CINEMATIC_SPRING,
  });

  return (
    <AbsoluteFill
      style={{
        clipPath: `polygon(${clipRight}% 0%, 100% 0%, 100% 100%, ${Math.max(0, clipRight - 18)}% 100%)`,
      }}
    >
      {/* Evening backdrop stays strictly BEHIND characters (zIndex: 1) */}
      <ShowroomBackgroundLayer
        mood="evening"
        blurPx={2}
        zoomScale={1.04}
        panX={shakeX}
        panY={shakeY}
      />

      {/* Midground Characters Layer (zIndex: 15, opacity: 1, NO dark overlay above faces!) */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 15,
          opacity: 1,
          transform: `translate3d(${shakeX}px, ${shakeY}px, 0px)`,
        }}
      >
        {/* Stern Store Manager: Both legs, both shoes, both arms, clipboard clearly visible */}
        <div
          className="absolute"
          style={{
            left: 110,
            top: 720,
            width: 350,
            height: 580,
          }}
        >
          <ManagerFigure frame={frame} isTalking={frame >= 6 && frame < 126} />
        </div>

        {/* Shared SalesmanCharacter: Identical warm skin (#E0A87A), navy polo (#1D4ED8), both legs/shoes */}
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

      {/* Light edge-only vignette (keeps center faces & clothes bright and well-lit) */}
      <CinemaFilmOverlay tensionPulse={tensionPulse} />

      {/* Top Dialogue Bubble Above Manager (top: 248px, crisp clear text with zero clipping) */}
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

      {/* Faint Pulsing "?" Halo Above Advisor */}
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
/* Scene 4 (510–750f / The Hidden Blind Spots)                                */
/* -------------------------------------------------------------------------- */
const BLIND_SPOTS = [
  {
    code: "01",
    title: "Over-Explaining",
    detail: "You talked 80% | Customer 20%",
    accent: "#2563EB",
    direction: -1,
    // Synced to "Kabhi hum saamne wale ki sunne ke bajaye..." (~37.22s = local 349f)
    delay: 342,
  },
  {
    code: "02",
    title: "Missed Doubt",
    detail: '"Online sasta hai / Delivery time?"',
    accent: "#EF4444",
    direction: 1,
    // Synced to "Kabhi uska asli doubt..." (~41.01s = local 463f)
    delay: 456,
  },
  {
    code: "03",
    title: "Weak Closing",
    detail: "No closing question asked",
    accent: "#F59E0B",
    direction: -1,
    // Synced to "Aur kabhi poori baat-cheet ke baad..." (~46.14s = local 617f)
    delay: 608,
  },
] as const;

export const StoryScene4BlindSpots: React.FC = () => {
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
            THE HIDDEN BLIND SPOTS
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
          {BLIND_SPOTS.map((item) => {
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
