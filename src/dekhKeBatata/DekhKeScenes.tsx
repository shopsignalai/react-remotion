import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";
import {
  CartoonCustomer,
  CartoonOwnerBust,
  CartoonSalesman,
} from "../liveConcept/LiveConceptCharacters";
import {
  BeatTransition,
  CartoonShowroomBg,
  CartoonSparkles,
  CartoonSunriseRaysBg,
} from "../liveConcept/LiveConceptEffects";

const OUTLINE = "#0F172A";
const SMOOTH_SPRING = { damping: 14, stiffness: 125 };

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–144f | 0:00–0:04.8): Hook — Neutral Warm Showroom Mood
// ─────────────────────────────────────────────────────────────────────────────
export const DekhKeScene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SMOOTH_SPRING });

  // Subtle camera zoom-in toward Customer's raised-hand exit gesture
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camX = interpolate(frame, [0, durationInFrames], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Customer walks right toward exit door while looking back politely waving
  const customerX = interpolate(frame, [0, durationInFrames], [430, 625], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Speech bubble pops right when "Bhaiya, dekh ke batata hoon!" starts (~84f)
  const bubblePop = spring({
    frame: Math.max(0, frame - Math.round((84 / 144) * durationInFrames)),
    fps,
    config: SMOOTH_SPRING,
  });

  return (
    <BeatTransition direction="up" beatStart={0} beatDuration={durationInFrames}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${camScale}) translateX(${camX}px)`,
            transformOrigin: "68% 68%",
          }}
        >
          <CartoonShowroomBg mood="day" showExitDoor={true} />

          {/* Warm neutral golden showroom lighting wash */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(254, 243, 199, 0.24) 0%, rgba(254, 249, 195, 0.1) 100%)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />

          {/* Salesman standing politely on Left */}
          <div
            style={{
              position: "absolute",
              left: 110,
              bottom: 70,
              zIndex: 3,
              opacity: enter,
              transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
            }}
          >
            <CartoonSalesman height={450} expression="smile" pose="welcome" />
          </div>

          {/* Departing Customer looking back with polite raised hand gesture */}
          <div
            style={{
              position: "absolute",
              left: customerX,
              bottom: 72,
              zIndex: 4,
            }}
          >
            {/* Speech Bubble above Customer */}
            <div
              style={{
                position: "absolute",
                top: -196,
                left: -175,
                width: 390,
                backgroundColor: "#FFFFFF",
                border: `5px solid ${OUTLINE}`,
                borderRadius: "28px 28px 6px 28px",
                padding: "20px 26px",
                boxShadow: "0 10px 0 #0F172A",
                opacity: bubblePop,
                transform: `scale(${bubblePop})`,
                transformOrigin: "bottom right",
                zIndex: 6,
              }}
            >
              <div
                style={{
                  fontSize: 36,
                  fontWeight: 900,
                  color: OUTLINE,
                  lineHeight: 1.2,
                  textAlign: "center",
                }}
              >
                “Bhaiya, dekh ke batata hoon!”
              </div>
            </div>

            <CartoonCustomer
              height={445}
              shirtColor="#F97316"
              facing="left"
              expression="smile"
              waving={true}
              walking={true}
            />
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (144–364f | 0:04.8–0:12.1): The Mistake — Cool / Dim Red-Tinted Mood
// ─────────────────────────────────────────────────────────────────────────────
export const DekhKeScene2Mistake: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillDelay = Math.round((8 / 220) * durationInFrames);
  const replyDelay = Math.round((70 / 220) * durationInFrames);
  const stampDelay = Math.round((122 / 220) * durationInFrames);

  const badgePop = spring({
    frame: Math.max(0, frame - pillDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const replyPop = spring({
    frame: Math.max(0, frame - replyDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const stampPop = spring({
    frame: Math.max(0, frame - stampDelay),
    fps,
    config: { damping: 11, stiffness: 185 },
  });
  const replyFadeOut = interpolate(
    frame,
    [Math.max(0, stampDelay - 6), stampDelay + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Customer briskly walks out the exit door to the right
  const customerExitX = interpolate(frame, [0, 120], [540, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const customerOp = interpolate(frame, [78, 118], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <BeatTransition direction="left" beatStart={0} beatDuration={durationInFrames}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
        }}
      >
        <CartoonShowroomBg mood="evening" showExitDoor={true} />

        {/* Tense Red/Slate Dimmed Vignette Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at center, rgba(220, 38, 38, 0.14) 0%, rgba(15, 23, 42, 0.42) 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />

        {/* Small 90% Galti Badge */}
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 62,
            backgroundColor: "#FEF2F2",
            border: "4px solid #DC2626",
            borderRadius: 999,
            padding: "12px 28px",
            boxShadow: "0 8px 0 #DC2626",
            opacity: badgePop,
            transform: `scale(${badgePop})`,
            zIndex: 6,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 900, color: "#DC2626" }}>
            90% Galti
          </span>
        </div>

        {/* Salesman Weakly Shrugging w/ Neutral/Worried Face */}
        <div style={{ position: "absolute", left: 110, bottom: 72, zIndex: 4 }}>
          {/* Speech Bubble: "Theek hai sir, aaiyega..." */}
          <div
            style={{
              position: "absolute",
              top: -135,
              left: 95,
              width: 390,
              backgroundColor: "#FFFFFF",
              border: `4.5px solid ${OUTLINE}`,
              borderRadius: "26px 26px 26px 6px",
              padding: "18px 24px",
              boxShadow: "0 8px 0 #0F172A",
              opacity: replyPop * replyFadeOut,
              transform: `scale(${replyPop})`,
              transformOrigin: "bottom left",
              zIndex: 6,
            }}
          >
            <div style={{ fontSize: 33, fontWeight: 800, color: "#334155" }}>
              “Theek hai sir, aaiyega...”
            </div>
          </div>

          <CartoonSalesman height={465} expression="worried" pose="shrug" />
        </div>

        {/* Customer Exiting Out Glass Door */}
        <div
          style={{
            position: "absolute",
            left: customerExitX,
            bottom: 72,
            opacity: customerOp,
            zIndex: 3,
          }}
        >
          <CartoonCustomer
            height={440}
            shirtColor="#F97316"
            facing="right"
            walking={true}
          />
        </div>

        {/* Bold Red Rubber-Stamp Slam: ❌ SALE LOST */}
        <div
          style={{
            position: "absolute",
            top: "52%",
            left: "50%",
            transform: `translate(-50%, -50%) scale(${interpolate(stampPop, [0, 1], [1.95, 1])}) rotate(-6deg)`,
            opacity: interpolate(stampPop, [0, 0.2, 1], [0, 1, 1]),
            backgroundColor: "rgba(254, 242, 242, 0.96)",
            border: "7px solid #DC2626",
            borderRadius: 26,
            padding: "26px 52px",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: "#DC2626",
              letterSpacing: "0.02em",
            }}
          >
            ❌ SALE LOST
          </span>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (364–716f | 0:12.1–0:23.9): The Winning Tip — Green/Gold Positive Mood
// ─────────────────────────────────────────────────────────────────────────────
export const DekhKeScene3WinningTip: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardDelay = Math.round((78 / 352) * durationInFrames);
  const lightbulbDelay = Math.round((196 / 352) * durationInFrames);

  // Salesman steps forward gracefully with welcoming smile
  const salesmanX = interpolate(frame, [0, 46], [56, 128], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineCardPop = spring({
    frame: Math.max(0, frame - cardDelay),
    fps,
    config: SMOOTH_SPRING,
  });

  const customerTurned = frame >= cardDelay;
  const customerNodding = frame >= lightbulbDelay;
  const bulbPop = spring({
    frame: Math.max(0, frame - lightbulbDelay),
    fps,
    config: SMOOTH_SPRING,
  });

  return (
    <BeatTransition direction="up" beatStart={0} beatDuration={durationInFrames}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
        }}
      >
        {/* Bright Positive Green / Warm Gold Showroom Lighting */}
        <CartoonShowroomBg mood="day" />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(220, 252, 231, 0.56) 0%, rgba(254, 249, 195, 0.48) 100%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
        <CartoonSparkles startFrame={lightbulbDelay} />

        {/* High-Contrast "Save This Line" Floating Card (Upper-Middle Safe Zone) */}
        <div
          style={{
            position: "absolute",
            top: 56,
            left: 64,
            right: 64,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${OUTLINE}`,
            borderRadius: 30,
            padding: "28px 34px",
            boxShadow: "0 14px 0 #16A34A",
            opacity: lineCardPop,
            transform: `translateY(${interpolate(lineCardPop, [0, 1], [-24, 0])}px) scale(${interpolate(lineCardPop, [0, 1], [0.94, 1])})`,
            zIndex: 8,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "#DCFCE7",
              border: `3px solid ${OUTLINE}`,
              borderRadius: 999,
              padding: "6px 20px",
              fontSize: 22,
              fontWeight: 900,
              color: "#15803D",
              letterSpacing: "0.06em",
              marginBottom: 14,
            }}
          >
            <span>📌</span>
            <span>SAVE THIS LINE</span>
          </div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 900,
              color: OUTLINE,
              lineHeight: 1.24,
            }}
          >
            “Sir, budget mein dikkat lagi ya koi aur design dikhaoon?”
          </div>
        </div>

        {/* Big Smiling Salesman Stepping Forward */}
        <div
          style={{
            position: "absolute",
            left: salesmanX,
            bottom: 68,
            zIndex: 4,
          }}
        >
          <CartoonSalesman height={465} expression="smile" pose="welcome" />
        </div>

        {/* Customer Pauses, Turns Back Smiling & Nods w/ Lightbulb Thought Bubble */}
        <div
          style={{
            position: "absolute",
            right: 120,
            bottom: 68,
            zIndex: 4,
          }}
        >
          {customerNodding && (
            <div
              style={{
                position: "absolute",
                top: -124,
                left: "50%",
                transform: `translateX(-50%) scale(${bulbPop})`,
                backgroundColor: "#FEF9C3",
                border: `4.5px solid ${OUTLINE}`,
                borderRadius: 999,
                padding: "14px 26px",
                boxShadow: "0 8px 0 #0F172A",
                display: "flex",
                alignItems: "center",
                gap: 10,
                whiteSpace: "nowrap",
                zIndex: 6,
              }}
            >
              <span style={{ fontSize: 42, lineHeight: 1 }}>💡</span>
              <span style={{ fontSize: 26, fontWeight: 900, color: OUTLINE }}>
                Asli Wajah!
              </span>
            </div>
          )}

          <CartoonCustomer
            height={450}
            shirtColor="#F97316"
            facing={customerTurned ? "left" : "right"}
            expression={customerTurned ? "smile" : "neutral"}
            nod={customerNodding}
          />
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (716–1005f | 0:23.9–0:33.5): Win-Win Ending (Zero Sales Pitch!)
// ─────────────────────────────────────────────────────────────────────────────
export const DekhKeScene4WinWin: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pairDelay = Math.round((24 / 289) * durationInFrames);
  const shareDelay = Math.round((142 / 289) * durationInFrames);
  const followDelay = Math.round((186 / 289) * durationInFrames);

  const leftCardPop = spring({
    frame: Math.max(0, frame - pairDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const rightCardPop = spring({
    frame: Math.max(0, frame - (pairDelay + 16)),
    fps,
    config: SMOOTH_SPRING,
  });
  const sharePop = spring({
    frame: Math.max(0, frame - shareDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const followPop = spring({
    frame: Math.max(0, frame - followDelay),
    fps,
    config: SMOOTH_SPRING,
  });

  const shareBob = Math.sin(frame * 0.14) * 4;
  const followPulse =
    frame >= followDelay
      ? 1 + 0.035 * Math.sin(((frame - followDelay) / fps) * Math.PI * 2.6)
      : 1;

  return (
    <BeatTransition direction="up" beatStart={0} beatDuration={durationInFrames}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 64px 66px",
        }}
      >
        <CartoonSunriseRaysBg />
        <CartoonSparkles startFrame={10} />

        {/* Top Paired Character Cards: Salesman (Incentive ↑) & Owner (Sale ↑) */}
        <div
          style={{
            display: "flex",
            gap: 32,
            width: "100%",
            position: "relative",
            zIndex: 5,
          }}
        >
          {/* Left Card: Salesman + Incentive ↑ */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 32,
              boxShadow: "0 12px 0 #0F172A",
              padding: "24px 20px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              opacity: leftCardPop,
              transform: `translateY(${interpolate(leftCardPop, [0, 1], [32, 0])}px)`,
            }}
          >
            <CartoonSalesman height={340} expression="confident" pose="welcome" />
            <div style={{ fontSize: 28, fontWeight: 900, color: OUTLINE }}>
              Salesman
            </div>
            <div
              style={{
                backgroundColor: "#16A34A",
                border: `4px solid ${OUTLINE}`,
                borderRadius: 999,
                padding: "12px 32px",
                fontSize: 34,
                fontWeight: 900,
                color: "#FFFFFF",
                boxShadow: "0 6px 0 #0F172A",
              }}
            >
              Incentive ↑
            </div>
          </div>

          {/* Right Card: Owner + Sale ↑ */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 32,
              boxShadow: "0 12px 0 #0F172A",
              padding: "24px 20px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              opacity: rightCardPop,
              transform: `translateY(${interpolate(rightCardPop, [0, 1], [32, 0])}px)`,
            }}
          >
            <CartoonOwnerBust height={340} />
            <div style={{ fontSize: 28, fontWeight: 900, color: OUTLINE }}>
              Showroom Owner
            </div>
            <div
              style={{
                backgroundColor: "#16A34A",
                border: `4px solid ${OUTLINE}`,
                borderRadius: 999,
                padding: "12px 36px",
                fontSize: 34,
                fontWeight: 900,
                color: "#FFFFFF",
                boxShadow: "0 6px 0 #0F172A",
              }}
            >
              Sale ↑
            </div>
          </div>
        </div>

        {/* Bottom Floating Value Pills (ZERO ShopSignal / PILOT pitch!) */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 24,
            flexWrap: "wrap",
            position: "relative",
            zIndex: 6,
          }}
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 999,
              padding: "20px 38px",
              boxShadow: "0 10px 0 #0F172A",
              fontSize: 34,
              fontWeight: 900,
              color: OUTLINE,
              opacity: sharePop,
              transform: `translateY(${shareBob}px) scale(${sharePop})`,
            }}
          >
            📤 Share with Staff
          </div>

          <div
            style={{
              backgroundColor: "#FACC15",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 999,
              padding: "20px 42px",
              boxShadow: "0 10px 0 #0F172A",
              fontSize: 34,
              fontWeight: 900,
              color: OUTLINE,
              opacity: followPop,
              transform: `scale(${followPop * followPulse})`,
            }}
          >
            🔔 Follow for more tips
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};
