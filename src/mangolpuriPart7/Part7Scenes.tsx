import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { poppinsFont, sansFont } from "../fonts";
import { CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import { ForegroundMarbleCounter } from "../saamneWalaPart6/Showroom25DBackdrop";
import { GarmentCustomer, GarmentSalesman } from "./GarmentCharacters";
import {
  BazaarStreetBackdrop,
  BillingCornerBackdrop,
  GarmentShowroomBackdrop,
  GarmentSplitPanelBackdrop,
  GarmentSpotlightBackdrop,
  MarketEndCardBackdrop,
} from "./MarketLocations";

const SNAP_SPRING = { damping: 12, stiffness: 180 };
const SMOOTH_SPRING = { damping: 14, stiffness: 140 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–128f): Wide Multi-Store Bazaar -> Zoom Into Garments Shop
// ─────────────────────────────────────────────────────────────────────────────
export const Part7Scene1Market: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const camY = interpolate(frame, [0, durationInFrames], [0, 34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const pillPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: SNAP_SPRING,
  });

  const customerWalkX = interpolate(frame, [10, durationInFrames], [-110, 36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const customerWalkScale = interpolate(frame, [10, durationInFrames], [1.0, 0.86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkBob = Math.abs(Math.sin(frame * 0.24)) * 8;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${camY}px) scale(${camScale})`,
          transformOrigin: "50% 62%",
        }}
      >
        <BazaarStreetBackdrop />

        {/* Shopper walking toward the highlighted Men's Apparel / Garments shop */}
        <div
          style={{
            position: "absolute",
            left: 335 + customerWalkX,
            bottom: 465 + walkBob,
            transform: `scale(${customerWalkScale})`,
            transformOrigin: "50% 100%",
            zIndex: 12,
            opacity: 1,
          }}
        >
          <GarmentCustomer
            height={410}
            expression="curious"
            isTalking={false}
          />
        </div>
      </div>

      {/* Location Pill in upper dusk sky (clear of shop signboards & @shopsignalai) */}
      <div
        style={{
          position: "absolute",
          top: 176,
          left: "50%",
          transform: `translateX(-50%) scale(${pillPop})`,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: "2.5px solid #FACC15",
          borderRadius: 999,
          padding: "10px 24px",
          boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
          zIndex: 26,
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 26,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          📍 Mangolpuri | <span style={{ color: "#FFD43B" }}>Kala Mandir Market</span>
        </span>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (128–286f): Inside Garment Showroom — Pant Size / Color Objection
// ─────────────────────────────────────────────────────────────────────────────
export const Part7Scene2Objection: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomReveal = interpolate(frame, [0, 18], [1.14, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const driftZoom = interpolate(frame, [18, durationInFrames], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const panX = interpolate(frame, [0, durationInFrames], [14, -14]);

  const bubblePop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: SNAP_SPRING,
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoomReveal * driftZoom})`,
          transformOrigin: "45% 58%",
        }}
      >
        <GarmentShowroomBackdrop panX={panX} />

        {/* Waist-Up Customer Holding Pant on Hanger */}
        <div
          style={{
            position: "absolute",
            left: 115,
            bottom: 355,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <GarmentCustomer
            height={850}
            expression="shrug"
            holdingPant={true}
            isTalking={frame >= 62 && frame <= 152}
          />
        </div>

        <ForegroundMarbleCounter panX={panX} />
      </div>

      {/* Objection Callout Card (Right/Top Safe Zone) */}
      <div
        style={{
          position: "absolute",
          top: 335,
          right: 54,
          maxWidth: 500,
          transform: `scale(${bubblePop}) rotate(-1.5deg)`,
          backgroundColor: "#0F172A",
          border: "4px solid #FACC15",
          borderRadius: 26,
          padding: "20px 28px",
          boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
          zIndex: 25,
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 22,
            fontWeight: 800,
            color: "#FFD43B",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Customer Objection
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 36,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.2,
          }}
        >
          “Mera size / color nahi hai!”
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (286–538f): Stock Mistake -> Walkout -> Salesman Head-in-Hands
// ─────────────────────────────────────────────────────────────────────────────
export const Part7Scene3Walkout: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat A: 0-112f (Salesman "Sorry, stock nahi hai!")
  // Beat B: 112-182f (Customer turns and walks out toward glass market door)
  // Beat C: 182-252f (Punch-in on Salesman holding head in hands)
  const isBeatC = frame >= 182;
  const isBeatB = frame >= 112 && frame < 182;

  const panX = interpolate(frame, [0, durationInFrames], [-16, 16]);
  const punchZoom = isBeatC
    ? interpolate(frame, [182, 206, durationInFrames], [1.0, 1.13, 1.16], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_CINEMA,
      })
    : 1.0;

  const mistakePop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: SNAP_SPRING,
  });

  const walkOutX = interpolate(frame, [112, 182], [0, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const walkOutOpacity = interpolate(frame, [164, 182], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stressPop = spring({
    frame: Math.max(0, frame - 188),
    fps,
    config: SNAP_SPRING,
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${punchZoom})`,
          transformOrigin: "48% 54%",
        }}
      >
        {/* Red tension tint strictly on background layer ONLY */}
        <GarmentShowroomBackdrop panX={panX} tensionTint={true} />

        {/* Salesman */}
        <div
          style={{
            position: "absolute",
            left: isBeatC ? 175 : 70,
            bottom: 355,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <GarmentSalesman
            height={isBeatC ? 870 : 810}
            pose={isBeatC ? "headInHands" : "sorry"}
            expression={isBeatC ? "frustrated" : "worried"}
            isTalking={frame >= 56 && frame <= 108}
          />
        </div>

        {/* Departing Customer in Beat B */}
        {isBeatB ? (
          <div
            style={{
              position: "absolute",
              left: 440 + walkOutX,
              bottom: 365,
              opacity: walkOutOpacity,
              zIndex: 13,
            }}
          >
            <GarmentCustomer
              height={760}
              expression="neutral"
              walkingOut={true}
            />
          </div>
        ) : null}

        <ForegroundMarbleCounter panX={panX} />
      </div>

      {/* Beat A & B: Red ❌ Mistake Badge */}
      {!isBeatC ? (
        <div
          style={{
            position: "absolute",
            top: 330,
            right: 54,
            transform: `scale(${mistakePop}) rotate(1.5deg)`,
            backgroundColor: "#DC2626",
            border: "4px solid #FFFFFF",
            borderRadius: 24,
            padding: "18px 28px",
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
            zIndex: 25,
          }}
        >
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 34,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.2,
            }}
          >
            {isBeatB ? "🚪 Bina Kharide Bahar!" : "❌ Sorry, stock nahi hai!"}
          </div>
        </div>
      ) : null}

      {/* Beat C: Frustrated Salesman Loss Callout */}
      {isBeatC ? (
        <div
          style={{
            position: "absolute",
            top: 335,
            left: "50%",
            transform: `translateX(-50%) scale(${stressPop})`,
            backgroundColor: "#7F1D1D",
            border: "4px solid #FCA5A5",
            borderRadius: 24,
            padding: "16px 30px",
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
            zIndex: 25,
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              fontFamily: poppinsFont,
              fontSize: 33,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            😩 Ek aur pakki sale gayi!
          </span>
        </div>
      ) : null}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (538–776f): Whip-Wipe to Spotlight Counter -> "SIRF 2 SAWAAL 👇"
// ─────────────────────────────────────────────────────────────────────────────
export const Part7Scene4Spotlight: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy 10-frame whip-wipe entrance
  const whipX = interpolate(frame, [0, 10], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const camScale = interpolate(frame, [10, durationInFrames], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ribbonPop = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: SMOOTH_SPRING,
  });
  const stickerPop = spring({
    frame: Math.max(0, frame - 154),
    fps,
    config: SNAP_SPRING,
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${whipX}px) scale(${camScale})`,
          transformOrigin: "50% 58%",
        }}
      >
        <GarmentSpotlightBackdrop />

        <div
          style={{
            position: "absolute",
            left: 165,
            bottom: 355,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <GarmentSalesman
            height={860}
            pose={frame >= 150 ? "oneFinger" : "openExplain"}
            expression="smile"
            isTalking={frame >= 16 && frame <= 228}
          />
        </div>

        <ForegroundMarbleCounter panX={0} />
      </div>

      {/* Rohini & Mangolpuri Pro Tip Ribbon */}
      <div
        style={{
          position: "absolute",
          top: 325,
          left: "50%",
          transform: `translateX(-50%) scale(${ribbonPop})`,
          backgroundColor: "#065F46",
          border: "3px solid #34D399",
          borderRadius: 999,
          padding: "12px 28px",
          boxShadow: "0 14px 32px rgba(0, 0, 0, 0.38)",
          zIndex: 25,
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 27,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          ✨ Rohini & Mangolpuri <span style={{ color: "#FFD43B" }}>Pro Tip</span>
        </span>
      </div>

      {/* Yellow Sticker: SIRF 2 SAWAAL 👇 */}
      <div
        style={{
          position: "absolute",
          top: 495,
          right: 54,
          transform: `scale(${stickerPop}) rotate(3deg)`,
          backgroundColor: "#FFD43B",
          border: "4px solid #0F172A",
          borderRadius: 24,
          padding: "18px 28px",
          boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
          zIndex: 26,
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 40,
            fontWeight: 900,
            color: "#0F172A",
            letterSpacing: "0.02em",
          }}
        >
          SIRF 2 SAWAAL 👇
        </span>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 5 (776–1002f): Diagonal Split-Panel — Q1 Design vs Color Priority
// ─────────────────────────────────────────────────────────────────────────────
export const Part7Scene5Question1: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wipeIn = interpolate(frame, [0, 12], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const q1Pop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: SNAP_SPRING,
  });
  const insightPop = spring({
    frame: Math.max(0, frame - 144),
    fps,
    config: SNAP_SPRING,
  });
  const panShift = interpolate(frame, [0, durationInFrames], [-10, 10]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      {/* Lower-Right Split Panel: Customer listening & brightening */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: "polygon(0 54%, 100% 41%, 100% 100%, 0 100%)",
          overflow: "hidden",
        }}
      >
        <GarmentSplitPanelBackdrop />
        <div
          style={{
            position: "absolute",
            right: 45,
            bottom: 350,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <GarmentCustomer
            height={720}
            expression={frame >= 140 ? "smiling" : "curious"}
            nod={frame >= 148}
          />
        </div>
        <ForegroundMarbleCounter panX={panShift} />
      </div>

      {/* Upper-Left Split Panel: Salesman asking Q1 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `polygon(0 0, 100% 0, 100% ${41 - wipeIn * 0.4}%, 0 ${54 - wipeIn * 0.5}%)`,
          overflow: "hidden",
        }}
      >
        <GarmentShowroomBackdrop panX={panShift} />
        <div
          style={{
            position: "absolute",
            left: 42,
            top: 280,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <GarmentSalesman
            height={690}
            pose="openExplain"
            expression="smile"
            isTalking={frame >= 18 && frame <= 212}
          />
        </div>
      </div>

      {/* Diagonal Warm Gold Divider Line */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }}
      >
        <line
          x1={0}
          y1={1037}
          x2={1080}
          y2={787}
          stroke="#FACC15"
          strokeWidth={10}
        />
      </svg>

      {/* Frosted Question Card positioned cleanly in upper-right clear zone */}
      <div
        style={{
          position: "absolute",
          top: 470,
          right: 44,
          width: 530,
          transform: `scale(${q1Pop})`,
          transformOrigin: "100% 50%",
          backgroundColor: "rgba(15, 23, 42, 0.93)",
          border: "4px solid #38BDF8",
          borderRadius: 28,
          padding: "20px 26px",
          boxShadow: "0 20px 48px rgba(0, 0, 0, 0.52)",
          zIndex: 25,
          textAlign: "left",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 21,
            fontWeight: 800,
            color: "#38BDF8",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          Question 1 · Priority Check
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 34,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.24,
          }}
        >
          “Design pasand hai ya color zaroori hai?”
        </div>
      </div>

      {/* Emerald Insight Badge beside Customer */}
      <div
        style={{
          position: "absolute",
          top: 1125,
          left: 72,
          transform: `scale(${insightPop}) rotate(-2deg)`,
          backgroundColor: "#16A34A",
          border: "4px solid #FFFFFF",
          borderRadius: 22,
          padding: "16px 26px",
          boxShadow: "0 16px 34px rgba(0, 0, 0, 0.45)",
          zIndex: 26,
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 33,
            fontWeight: 900,
            color: "#FFFFFF",
          }}
        >
          Priority Clear! 💡
        </span>
      </div>

      <CartoonSparkles startFrame={146} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 6 (1002–1374f): Q2 Booking Counter -> ₹500 Advance -> SALE SAVED!
// ─────────────────────────────────────────────────────────────────────────────
export const Part7Scene6Question2: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterScale = interpolate(frame, [0, 12], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [0, durationInFrames], [-14, 14]);

  const q2Pop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SNAP_SPRING,
  });
  const winPop = spring({
    frame: Math.max(0, frame - 268),
    fps,
    config: SNAP_SPRING,
  });

  const isWin = frame >= 265;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${enterScale})`,
          transformOrigin: "50% 55%",
        }}
      >
        <BillingCornerBackdrop panX={panX} />

        {/* Salesman holding WhatsApp/Booking Tablet */}
        <div
          style={{
            position: "absolute",
            left: 15,
            bottom: 355,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <GarmentSalesman
            height={800}
            pose={isWin ? "thumbsUp" : "holdingTablet"}
            expression="smile"
            isTalking={frame >= 36 && frame <= 218}
          />
        </div>

        {/* Customer nodding and smiling when deal is saved */}
        <div
          style={{
            position: "absolute",
            right: 5,
            bottom: 355,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <GarmentCustomer
            height={780}
            expression={isWin ? "smiling" : "curious"}
            nod={isWin}
            isTalking={frame >= 224 && frame <= 264}
          />
        </div>

        <ForegroundMarbleCounter panX={panX} />
      </div>

      {/* Q2 Booking Card */}
      <div
        style={{
          position: "absolute",
          top: 325,
          left: "50%",
          width: 920,
          transform: `translateX(-50%) scale(${q2Pop})`,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          border: "4px solid #FACC15",
          borderRadius: 28,
          padding: "20px 30px",
          boxShadow: "0 20px 48px rgba(0, 0, 0, 0.52)",
          zIndex: 25,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 22,
            fontWeight: 800,
            color: "#FFD43B",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          Question 2 · Same-Day Stock Lock
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 36,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.24,
          }}
        >
          “Kal ghar bhijwa doon — ₹500 se book kar doon?”
        </div>
      </div>

      {/* SALE SAVED! + ₹500 BOOKED Dual Badges */}
      {isWin ? (
        <div
          style={{
            position: "absolute",
            top: 525,
            left: "50%",
            transform: `translateX(-50%) scale(${winPop})`,
            display: "flex",
            gap: 18,
            alignItems: "center",
            zIndex: 26,
            whiteSpace: "nowrap",
          }}
        >
          <div
            style={{
              backgroundColor: "#16A34A",
              border: "4px solid #FFFFFF",
              borderRadius: 22,
              padding: "14px 28px",
              boxShadow: "0 16px 34px rgba(0, 0, 0, 0.45)",
              fontFamily: poppinsFont,
              fontSize: 36,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            SALE SAVED! ✅
          </div>
          <div
            style={{
              backgroundColor: "#FFD43B",
              border: "4px solid #0F172A",
              borderRadius: 22,
              padding: "14px 26px",
              boxShadow: "0 16px 34px rgba(0, 0, 0, 0.45)",
              fontFamily: poppinsFont,
              fontSize: 34,
              fontWeight: 900,
              color: "#0F172A",
            }}
          >
            ₹500 BOOKED
          </div>
        </div>
      ) : null}

      <CartoonSparkles startFrame={268} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 7 (1374–1715f): Hyper-Local Share + Comment "SCRIPT" Magnet
// ─────────────────────────────────────────────────────────────────────────────
export const Part7Scene7Outro: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sharePop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: SNAP_SPRING,
  });
  const bounceY = Math.sin(frame * 0.22) * 5;

  const ctaPop = spring({
    frame: Math.max(0, frame - 118),
    fps,
    config: SNAP_SPRING,
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <MarketEndCardBackdrop />

      <div
        style={{
          position: "absolute",
          left: 165,
          bottom: 355,
          zIndex: 12,
          opacity: 1,
        }}
      >
        <GarmentSalesman
          height={840}
          pose="thumbsUp"
          expression="smile"
          isTalking={frame >= 14 && frame <= 332}
        />
      </div>

      <ForegroundMarbleCounter panX={0} />

      {/* Hyper-Local Share Banner */}
      <div
        style={{
          position: "absolute",
          top: 325 + bounceY,
          left: "50%",
          width: 920,
          transform: `translateX(-50%) scale(${sharePop})`,
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          border: "4px solid #34D399",
          borderRadius: 28,
          padding: "20px 30px",
          boxShadow: "0 20px 44px rgba(0, 0, 0, 0.5)",
          zIndex: 25,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 34,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.25,
          }}
        >
          📤 Mangolpuri, Sultanpuri ya Rohini ke{" "}
          <span style={{ color: "#FFD43B" }}>dukaandaar ko bhejo!</span>
        </div>
      </div>

      {/* Sliding "SCRIPT" Lead Magnet CTA Card */}
      <div
        style={{
          position: "absolute",
          top: 525,
          left: "50%",
          transform: `translateX(-50%) scale(${ctaPop})`,
          backgroundColor: "#FFD43B",
          border: "5px solid #0F172A",
          borderRadius: 30,
          padding: "22px 40px",
          boxShadow: "0 22px 48px rgba(0, 0, 0, 0.52)",
          zIndex: 26,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 44,
            fontWeight: 900,
            color: "#0F172A",
            lineHeight: 1.1,
          }}
        >
          Comment “SCRIPT” 👇
        </div>
        <div
          style={{
            marginTop: 8,
            display: "inline-block",
            backgroundColor: "#16A34A",
            color: "#FFFFFF",
            fontFamily: poppinsFont,
            fontSize: 25,
            fontWeight: 800,
            padding: "6px 20px",
            borderRadius: 999,
          }}
        >
          10 Killer Replies PDF (FREE)
        </div>
      </div>

      <CartoonSparkles startFrame={122} />
    </div>
  );
};
