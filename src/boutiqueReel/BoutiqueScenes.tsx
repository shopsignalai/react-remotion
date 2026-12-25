import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";
import { BeatTransition, CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import { BoutiqueShowroomBg } from "./BoutiqueBackdrop";
import {
  BoutiqueSalesExec,
  BoutiqueShopper,
  BoutiqueStoreIcon,
} from "./BoutiqueCharacters";

const NAVY_OUTLINE = "#1E293B";
const SMOOTH_SPRING = { damping: 14, stiffness: 125 };

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–144f | 0:00–0:04.8): Hook — Warm Boutique Lighting
// ─────────────────────────────────────────────────────────────────────────────
export const BoutiqueScene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: SMOOTH_SPRING });

  // Gentle zoom-in camera pan toward the departing Shopper & glass boutique door
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camX = interpolate(frame, [0, durationInFrames], [0, -32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shopper walks slowly toward the glass boutique door on the right
  const shopperX = interpolate(frame, [0, durationInFrames], [435, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bubblePop = spring({
    frame: Math.max(0, frame - Math.round((82 / 144) * durationInFrames)),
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
          <BoutiqueShowroomBg mood="warm" />

          {/* Warm Boutique Ambient Wash */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(254, 243, 199, 0.22) 0%, rgba(251, 146, 60, 0.08) 100%)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />

          {/* Sales Executive standing near clothing rack */}
          <div
            style={{
              position: "absolute",
              left: 118,
              bottom: 68,
              zIndex: 3,
              opacity: enter,
              transform: `translateY(${interpolate(enter, [0, 1], [28, 0])}px)`,
            }}
          >
            <BoutiqueSalesExec height={455} expression="smile" pose="welcome" />
          </div>

          {/* Shopper turning back slightly with polite raised hand */}
          <div
            style={{
              position: "absolute",
              left: shopperX,
              bottom: 70,
              zIndex: 4,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -195,
                left: -175,
                width: 390,
                backgroundColor: "#FFFFFF",
                border: `3.5px solid ${NAVY_OUTLINE}`,
                borderRadius: "28px 28px 8px 28px",
                padding: "20px 26px",
                boxShadow: "0 14px 32px rgba(15, 23, 42, 0.14)",
                opacity: bubblePop,
                transform: `scale(${bubblePop})`,
                transformOrigin: "bottom right",
                zIndex: 6,
              }}
            >
              <div
                style={{
                  fontSize: 35,
                  fontWeight: 900,
                  color: NAVY_OUTLINE,
                  lineHeight: 1.2,
                  textAlign: "center",
                }}
              >
                “Bhaiya, dekh ke batata hoon!”
              </div>
            </div>

            <BoutiqueShopper
              height={445}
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
// Scene 2 (144–364f | 0:04.8–0:12.1): The Mistake — Muted Slate / Coral Tint
// ─────────────────────────────────────────────────────────────────────────────
export const BoutiqueScene2Mistake: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pillDelay = Math.round((8 / 220) * durationInFrames);
  const replyDelay = Math.round((70 / 220) * durationInFrames);
  const stampDelay = Math.round((122 / 220) * durationInFrames);

  const pillPop = spring({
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

  // Shopper walks out past the glass door on the right
  const shopperExitX = interpolate(frame, [0, 120], [540, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shopperOp = interpolate(frame, [78, 118], [1, 0], {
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
        <BoutiqueShowroomBg mood="mistake" />

        {/* Cool Muted Slate + Soft Coral-Red Warning Vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at center, rgba(251, 113, 133, 0.14) 0%, rgba(15, 23, 42, 0.42) 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />

        {/* Small Coral Pill: 90% Yahi Galti */}
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 60,
            backgroundColor: "#FFF1F2",
            border: "3.5px solid #F43F5E",
            borderRadius: 999,
            padding: "12px 28px",
            boxShadow: "0 12px 28px rgba(244, 63, 94, 0.2)",
            opacity: pillPop,
            transform: `scale(${pillPop})`,
            zIndex: 6,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 900, color: "#E11D48" }}>
            90% Yahi Galti
          </span>
        </div>

        {/* Sales Executive Standing Behind/Beside Clothing Rack Shrugging Softly */}
        <div style={{ position: "absolute", left: 118, bottom: 70, zIndex: 4 }}>
          <div
            style={{
              position: "absolute",
              top: -132,
              left: 96,
              width: 380,
              backgroundColor: "#FFFFFF",
              border: `3.5px solid ${NAVY_OUTLINE}`,
              borderRadius: "26px 26px 26px 8px",
              padding: "18px 24px",
              boxShadow: "0 14px 30px rgba(15, 23, 42, 0.16)",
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

          <BoutiqueSalesExec height={460} expression="worried" pose="shrug" />
        </div>

        {/* Shopper Exiting Out Past Boutique Door */}
        <div
          style={{
            position: "absolute",
            left: shopperExitX,
            bottom: 70,
            opacity: shopperOp,
            zIndex: 3,
          }}
        >
          <BoutiqueShopper height={440} facing="right" walking={true} />
        </div>

        {/* Bold Coral-Red Badge Stamp: ❌ SALE GAYI */}
        <div
          style={{
            position: "absolute",
            top: "52%",
            left: "50%",
            transform: `translate(-50%, -50%) scale(${interpolate(stampPop, [0, 1], [1.95, 1])}) rotate(-5deg)`,
            opacity: interpolate(stampPop, [0, 0.2, 1], [0, 1, 1]),
            backgroundColor: "#FFF1F2",
            border: "6px solid #E11D48",
            borderRadius: 26,
            padding: "26px 56px",
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.35)",
            whiteSpace: "nowrap",
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: "#E11D48",
              letterSpacing: "0.02em",
            }}
          >
            ❌ SALE GAYI
          </span>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (364–716f | 0:12.1–0:23.9): Winning Tip — Bright Mint & Warm Gold Glow
// ─────────────────────────────────────────────────────────────────────────────
export const BoutiqueScene3WinningTip: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardDelay = Math.round((78 / 352) * durationInFrames);
  const bulbDelay = Math.round((196 / 352) * durationInFrames);

  const execX = interpolate(frame, [0, 46], [56, 128], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineCardPop = spring({
    frame: Math.max(0, frame - cardDelay),
    fps,
    config: SMOOTH_SPRING,
  });

  const shopperTurned = frame >= cardDelay;
  const shopperNodding = frame >= bulbDelay;
  const bulbPop = spring({
    frame: Math.max(0, frame - bulbDelay),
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
        <BoutiqueShowroomBg mood="bright" />

        {/* Bright Mint & Warm Gold Spotlight Glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 35%, rgba(254, 240, 138, 0.55) 0%, rgba(45, 212, 191, 0.24) 65%, rgba(240, 253, 250, 0.2) 100%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
        <CartoonSparkles startFrame={bulbDelay} />

        {/* Floating White Card w/ Crisp Teal (#0D9488) Top Border */}
        <div
          style={{
            position: "absolute",
            top: 56,
            left: 64,
            right: 64,
            backgroundColor: "#FFFFFF",
            border: `3.5px solid ${NAVY_OUTLINE}`,
            borderTop: "12px solid #0D9488",
            borderRadius: 28,
            padding: "26px 34px",
            boxShadow: "0 20px 48px rgba(15, 23, 42, 0.14)",
            opacity: lineCardPop,
            transform: `translateY(${interpolate(lineCardPop, [0, 1], [-22, 0])}px) scale(${interpolate(lineCardPop, [0, 1], [0.94, 1])})`,
            zIndex: 8,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "#CCFBF1",
              border: "2px solid #0D9488",
              borderRadius: 999,
              padding: "6px 20px",
              fontSize: 21,
              fontWeight: 900,
              color: "#0F766E",
              letterSpacing: "0.08em",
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
              color: NAVY_OUTLINE,
              lineHeight: 1.24,
            }}
          >
            “Sir, budget mein dikkat lagi ya koi aur design dikhaoon?”
          </div>
        </div>

        {/* Sales Executive Stepping Forward Smiling Warmly */}
        <div style={{ position: "absolute", left: execX, bottom: 68, zIndex: 4 }}>
          <BoutiqueSalesExec height={465} expression="smile" pose="welcome" />
        </div>

        {/* Shopper Stops Near Door, Turns Back Smiling & Nods w/ Lightbulb */}
        <div style={{ position: "absolute", right: 120, bottom: 68, zIndex: 4 }}>
          {shopperNodding && (
            <div
              style={{
                position: "absolute",
                top: -120,
                left: "50%",
                transform: `translateX(-50%) scale(${bulbPop})`,
                backgroundColor: "#FEF9C3",
                border: `3.5px solid ${NAVY_OUTLINE}`,
                borderRadius: 999,
                padding: "13px 26px",
                boxShadow: "0 12px 26px rgba(15, 23, 42, 0.14)",
                display: "flex",
                alignItems: "center",
                gap: 10,
                whiteSpace: "nowrap",
                zIndex: 6,
              }}
            >
              <span style={{ fontSize: 40, lineHeight: 1 }}>💡</span>
              <span style={{ fontSize: 26, fontWeight: 900, color: NAVY_OUTLINE }}>
                Asli Wajah!
              </span>
            </div>
          )}

          <BoutiqueShopper
            height={445}
            facing={shopperTurned ? "left" : "right"}
            expression={shopperTurned ? "smile" : "neutral"}
            nod={shopperNodding}
          />
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (716–1005f | 0:23.9–0:33.5): Win-Win Ending (Zero Sales Pitch)
// ─────────────────────────────────────────────────────────────────────────────
export const BoutiqueScene4WinWin: React.FC<{ durationInFrames: number }> = ({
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
          background:
            "linear-gradient(180deg, #F0FDFA 0%, #FAF5ED 55%, #FEF3C7 100%)",
        }}
      >
        <CartoonSparkles startFrame={10} />

        {/* Paired Cards: Sales Executive (Incentive ↑) & Store Icon (Sale ↑) */}
        <div
          style={{
            display: "flex",
            gap: 32,
            width: "100%",
            position: "relative",
            zIndex: 5,
          }}
        >
          {/* Left: Sales Exec + Incentive ↑ Mint/Emerald Pill */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              border: `3.5px solid ${NAVY_OUTLINE}`,
              borderTop: "10px solid #0D9488",
              borderRadius: 30,
              boxShadow: "0 20px 44px rgba(15, 23, 42, 0.1)",
              padding: "24px 20px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              opacity: leftCardPop,
              transform: `translateY(${interpolate(leftCardPop, [0, 1], [30, 0])}px)`,
            }}
          >
            <BoutiqueSalesExec height={340} expression="confident" pose="welcome" />
            <div style={{ fontSize: 27, fontWeight: 900, color: NAVY_OUTLINE }}>
              Sales Executive
            </div>
            <div
              style={{
                backgroundColor: "#CCFBF1",
                border: "3px solid #0D9488",
                borderRadius: 999,
                padding: "12px 32px",
                fontSize: 33,
                fontWeight: 900,
                color: "#0F766E",
              }}
            >
              Incentive ↑
            </div>
          </div>

          {/* Right: Boutique Store Icon + Sale ↑ Mint/Emerald Pill */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              border: `3.5px solid ${NAVY_OUTLINE}`,
              borderTop: "10px solid #FB923C",
              borderRadius: 30,
              boxShadow: "0 20px 44px rgba(15, 23, 42, 0.1)",
              padding: "24px 20px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              opacity: rightCardPop,
              transform: `translateY(${interpolate(rightCardPop, [0, 1], [30, 0])}px)`,
            }}
          >
            <BoutiqueStoreIcon size={325} />
            <div style={{ fontSize: 27, fontWeight: 900, color: NAVY_OUTLINE }}>
              Showroom Store
            </div>
            <div
              style={{
                backgroundColor: "#DCFCE7",
                border: "3px solid #16A34A",
                borderRadius: 999,
                padding: "12px 38px",
                fontSize: 33,
                fontWeight: 900,
                color: "#15803D",
              }}
            >
              Sale ↑
            </div>
          </div>
        </div>

        {/* Bottom Clean Pills inside Stage (ZERO ShopSignal / PILOT pitch!) */}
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
              border: `3.5px solid ${NAVY_OUTLINE}`,
              borderRadius: 999,
              padding: "20px 38px",
              boxShadow: "0 12px 28px rgba(15, 23, 42, 0.12)",
              fontSize: 33,
              fontWeight: 900,
              color: NAVY_OUTLINE,
              opacity: sharePop,
              transform: `translateY(${shareBob}px) scale(${sharePop})`,
            }}
          >
            📤 Share with Staff
          </div>

          <div
            style={{
              backgroundColor: "#FB923C",
              border: `3.5px solid ${NAVY_OUTLINE}`,
              borderRadius: 999,
              padding: "20px 42px",
              boxShadow: "0 12px 28px rgba(251, 146, 60, 0.28)",
              fontSize: 33,
              fontWeight: 900,
              color: "#FFFFFF",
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
