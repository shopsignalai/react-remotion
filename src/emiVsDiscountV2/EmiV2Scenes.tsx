import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { poppinsFont, sansFont } from "../fonts";
import { CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import {
  CheckoutZoneBackdrop,
  SideAngleCounterBackdrop,
  StudioSunburstEndBackdrop,
} from "../saamneWalaPart6/Part6MultiLocations";
import { Showroom25DBackdrop } from "../saamneWalaPart6/Showroom25DBackdrop";
import { MobileCustomer25D, MobileSalesman25D } from "./ElectronicsCharacters";
import {
  IlluminatedGlassPhoneCounter,
  MobileShowroomHookBackdrop,
} from "./ElectronicsShowroomAssets";

const SNAP_SPRING = { damping: 11, stiffness: 195 };
const SMOOTH_SPRING = { damping: 14, stiffness: 140 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–242f): Hook — Glowing Smartphone Box + Crashing ₹30,000 Tag
// ─────────────────────────────────────────────────────────────────────────────
export const EmiV2Scene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  // Impact shake right when the red price tag crashes down at frame 24
  const impactDelta = frame - 24;
  const shakeX =
    impactDelta >= 0 && impactDelta < 14
      ? Math.sin(impactDelta * 2.8) * (14 - impactDelta) * 0.75
      : 0;
  const shakeY =
    impactDelta >= 0 && impactDelta < 14
      ? Math.cos(impactDelta * 3.1) * (14 - impactDelta) * 0.55
      : 0;

  const topBadgePop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: SNAP_SPRING,
  });

  const tagDrop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 10, stiffness: 210, mass: 0.9 },
  });
  const tagY = interpolate(tagDrop, [0, 1], [-360, 505]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${camScale})`,
          transformOrigin: "44% 58%",
        }}
      >
        <MobileShowroomHookBackdrop panX={12} />

        {/* Zoomed-in Customer holding glowing smartphone box */}
        <div
          style={{
            position: "absolute",
            left: 85,
            bottom: 200,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileCustomer25D
            height={870}
            pose="holdingPhoneBox"
            expression="shocked"
            isTalking={false}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={12} />
      </div>

      {/* Top Alert Badge */}
      <div
        style={{
          position: "absolute",
          top: 325,
          left: "50%",
          transform: `translateX(-50%) scale(${topBadgePop})`,
          backgroundColor: "#DC2626",
          border: "4px solid #FFFFFF",
          borderRadius: 24,
          padding: "14px 30px",
          boxShadow: "0 18px 40px rgba(0, 0, 0, 0.48)",
          zIndex: 26,
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 33,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "0.02em",
          }}
        >
          60% WALK-OUT KI ASLI WAJAH! ❌
        </span>
      </div>

      {/* Giant Falling Red Price Sticker "₹30,000" */}
      <div
        style={{
          position: "absolute",
          top: tagY,
          right: 48,
          transform: "rotate(-6deg)",
          backgroundColor: "#DC2626",
          border: "5px solid #FFFFFF",
          borderRadius: 28,
          padding: "20px 34px",
          boxShadow: "0 24px 52px rgba(0, 0, 0, 0.56)",
          zIndex: 27,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 21,
            fontWeight: 800,
            color: "#FEF08A",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          FLAT RATE SHOCK
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 74,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.05,
          }}
        >
          ₹30,000
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (242–614f): Flat Reply "Sir, ₹30,000 ka hai." -> Sweat & Walkout
// ─────────────────────────────────────────────────────────────────────────────
export const EmiV2Scene2Mistake: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy 10-frame horizontal whip-wipe transition
  const whipX = interpolate(frame, [0, 10], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const panX = interpolate(frame, [10, durationInFrames], [-14, 14]);
  const isTension = frame >= 225;

  // Customer turns & walks out toward glass exit door starting around frame 265
  const walkOutX = interpolate(frame, [265, 368], [0, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const walkOutOpacity = interpolate(frame, [340, 368], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const custAskPop = spring({ frame: Math.max(0, frame - 34), fps, config: SNAP_SPRING });
  const flatReplyPop = spring({ frame: Math.max(0, frame - 148), fps, config: SNAP_SPRING });
  const walkBannerPop = spring({ frame: Math.max(0, frame - 248), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${whipX}px)`,
        }}
      >
        {/* Tension vignette strictly on background ONLY */}
        <Showroom25DBackdrop
          panX={panX}
          mood={isTension ? "tension" : "daylight"}
        />

        {/* Salesman on Left giving flat reply */}
        <div
          style={{
            position: "absolute",
            left: 18,
            bottom: 205,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileSalesman25D
            height={790}
            pose="flatReply"
            expression="flat"
            isTalking={frame >= 158 && frame <= 214}
          />
        </div>

        {/* Customer on Right asking price -> sweating & walking out */}
        <div
          style={{
            position: "absolute",
            left: 515 + walkOutX,
            bottom: 205,
            opacity: walkOutOpacity,
            zIndex: 13,
          }}
        >
          <MobileCustomer25D
            height={780}
            pose={isTension ? "sweatingWalk" : "idle"}
            expression={isTension ? "shocked" : "flat"}
            isTalking={frame >= 40 && frame <= 94}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={panX} />
      </div>

      {/* Beat A (34–148f): Customer asks price */}
      {frame >= 32 && frame < 148 ? (
        <div
          style={{
            position: "absolute",
            top: 330,
            right: 46,
            maxWidth: 520,
            transform: `scale(${custAskPop})`,
            backgroundColor: "#0F172A",
            border: "4px solid #FACC15",
            borderRadius: 24,
            padding: "16px 26px",
            boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
            zIndex: 25,
          }}
        >
          <span
            style={{
              fontFamily: poppinsFont,
              fontSize: 31,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            “Bhaiya, yeh phone kitne ka hai?”
          </span>
        </div>
      ) : null}

      {/* Beat B (148–252f): Salesman flat boring reply */}
      {frame >= 148 && frame < 252 ? (
        <div
          style={{
            position: "absolute",
            top: 330,
            left: 46,
            maxWidth: 520,
            transform: `scale(${flatReplyPop})`,
            backgroundColor: "#7F1D1D",
            border: "4px solid #FCA5A5",
            borderRadius: 24,
            padding: "16px 26px",
            boxShadow: "0 16px 36px rgba(0, 0, 0, 0.48)",
            zIndex: 25,
          }}
        >
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 20,
              fontWeight: 800,
              color: "#FECACA",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            ❌ Boring Flat Reply
          </div>
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 34,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            “Sir, ₹30,000 ka hai.”
          </div>
        </div>
      ) : null}

      {/* Beat C (248–372f): Customer overwhelmed & exits */}
      {frame >= 248 ? (
        <div
          style={{
            position: "absolute",
            top: 330,
            left: "50%",
            transform: `translateX(-50%) scale(${walkBannerPop})`,
            backgroundColor: "#DC2626",
            border: "4px solid #FFFFFF",
            borderRadius: 24,
            padding: "16px 30px",
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.48)",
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
            🚪 Rate Bada Laga — WALK-OUT!
          </span>
        </div>
      ) : null}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (614–1080f): Smart Shift — ₹30,000 Flips Into ₹2,500/mo EMI + Combo
// ─────────────────────────────────────────────────────────────────────────────
export const EmiV2Scene3SmartShift: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 3D card flip between frame 145 and 175 (red ₹30,000 -> emerald EMI)
  const flipProgress = interpolate(frame, [145, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const flipAngle = flipProgress * 180;
  const showEmerald = flipProgress >= 0.5;

  const comboPop = spring({
    frame: Math.max(0, frame - 392),
    fps,
    config: SNAP_SPRING,
  });
  const dailyPop = spring({
    frame: Math.max(0, frame - 172),
    fps,
    config: SMOOTH_SPRING,
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "45% 58%",
        }}
      >
        <SideAngleCounterBackdrop />

        <div
          style={{
            position: "absolute",
            left: 26,
            bottom: 200,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileSalesman25D
            height={840}
            pose={frame >= 145 ? "presentEmi" : "oneFinger"}
            expression="smile"
            isTalking={frame >= 8 && frame <= 458}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={0} />
      </div>

      {/* Top Pro Shift Ribbon */}
      <div
        style={{
          position: "absolute",
          top: 245,
          right: 48,
          backgroundColor: "#065F46",
          border: "3px solid #34D399",
          borderRadius: 999,
          padding: "10px 24px",
          boxShadow: "0 14px 32px rgba(0, 0, 0, 0.4)",
          zIndex: 25,
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 24,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          ✨ Pro Salesman <span style={{ color: "#FFD43B" }}>EMI Reframe</span>
        </span>
      </div>

      {/* Hero Price Flip Card (Red ₹30,000 -> Glowing Emerald ₹2,500 / Month EMI) */}
      <div
        style={{
          position: "absolute",
          top: 345,
          right: 44,
          width: 480,
          perspective: 900,
          zIndex: 26,
        }}
      >
        <div
          style={{
            transform: `rotateY(${showEmerald ? flipAngle - 180 : flipAngle}deg)`,
            backgroundColor: showEmerald ? "#16A34A" : "#DC2626",
            border: `4px solid ${showEmerald ? "#86EFAC" : "#FFFFFF"}`,
            borderRadius: 28,
            padding: "22px 26px",
            boxShadow: showEmerald
              ? "0 22px 52px rgba(22, 163, 74, 0.55)"
              : "0 20px 44px rgba(220, 38, 38, 0.48)",
            textAlign: "center",
          }}
        >
          {showEmerald ? (
            <>
              <div
                style={{
                  fontFamily: poppinsFont,
                  fontSize: 21,
                  fontWeight: 800,
                  color: "#DCFCE7",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Aasaan Monthly Plan ✅
              </div>
              <div
                style={{
                  fontFamily: poppinsFont,
                  fontSize: 54,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.08,
                }}
              >
                ₹2,500 <span style={{ fontSize: 28 }}>/ Month EMI</span>
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  fontFamily: poppinsFont,
                  fontSize: 21,
                  fontWeight: 800,
                  color: "#FECACA",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Old Flat Shock ❌
              </div>
              <div
                style={{
                  fontFamily: poppinsFont,
                  fontSize: 60,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  textDecoration: "line-through",
                  lineHeight: 1.08,
                }}
              >
                ₹30,000
              </div>
            </>
          )}
        </div>

        {/* Sub-Pill: ₹80 / Din se bhi kam! */}
        {frame >= 170 ? (
          <div
            style={{
              marginTop: 16,
              transform: `scale(${dailyPop})`,
              backgroundColor: "#0F172A",
              border: "3px solid #FFD43B",
              borderRadius: 20,
              padding: "12px 20px",
              textAlign: "center",
              boxShadow: "0 14px 30px rgba(0, 0, 0, 0.45)",
            }}
          >
            <span
              style={{
                fontFamily: poppinsFont,
                fontSize: 30,
                fontWeight: 900,
                color: "#FFD43B",
              }}
            >
              ⚡ ₹80 / Din se bhi kam!
            </span>
          </div>
        ) : null}

        {/* Golden Add-on Pill: + Screen Guard Combo ✅ */}
        {frame >= 390 ? (
          <div
            style={{
              marginTop: 16,
              transform: `scale(${comboPop}) rotate(1.5deg)`,
              backgroundColor: "#FFD43B",
              border: "4px solid #0F172A",
              borderRadius: 20,
              padding: "14px 22px",
              textAlign: "center",
              boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
            }}
          >
            <span
              style={{
                fontFamily: poppinsFont,
                fontSize: 30,
                fontWeight: 900,
                color: "#0F172A",
              }}
            >
              + Screen Guard Combo ✅
            </span>
          </div>
        ) : null}
      </div>

      <CartoonSparkles startFrame={394} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (1080–1285f): Instant Conversion — Card Out + DEAL CLOSED! 💰
// ─────────────────────────────────────────────────────────────────────────────
export const EmiV2Scene4Conversion: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterScale = interpolate(frame, [0, 12], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const comparePop = spring({ frame: Math.max(0, frame - 6), fps, config: SMOOTH_SPRING });
  const closedPop = spring({ frame: Math.max(0, frame - 88), fps, config: SNAP_SPRING });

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
        <CheckoutZoneBackdrop panX={8} />

        {/* Happy Customer pulling out Card to Pay */}
        <div
          style={{
            position: "absolute",
            left: 115,
            bottom: 200,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileCustomer25D
            height={850}
            pose="holdingCard"
            expression="smile"
            isTalking={false}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={8} />
      </div>

      {/* Top Comparison Contrast */}
      <div
        style={{
          position: "absolute",
          top: 325,
          left: "50%",
          transform: `translateX(-50%) scale(${comparePop})`,
          display: "flex",
          gap: 16,
          alignItems: "center",
          zIndex: 25,
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(127, 29, 29, 0.92)",
            border: "3px solid #FCA5A5",
            borderRadius: 18,
            padding: "10px 22px",
            fontFamily: poppinsFont,
            fontSize: 28,
            fontWeight: 900,
            color: "#FFFFFF",
          }}
        >
          ₹30,000 ❌
        </div>
        <span style={{ fontSize: 32, fontWeight: 900, color: "#FFD43B" }}>→</span>
        <div
          style={{
            backgroundColor: "#16A34A",
            border: "3px solid #FFFFFF",
            borderRadius: 18,
            padding: "10px 24px",
            fontFamily: poppinsFont,
            fontSize: 30,
            fontWeight: 900,
            color: "#FFFFFF",
          }}
        >
          ₹2,500 EMI ✅
        </div>
      </div>

      {/* DEAL CLOSED! 💰 Sparkle Badge */}
      <div
        style={{
          position: "absolute",
          top: 465,
          right: 48,
          transform: `scale(${closedPop}) rotate(-2deg)`,
          backgroundColor: "#FFD43B",
          border: "5px solid #0F172A",
          borderRadius: 28,
          padding: "18px 34px",
          boxShadow: "0 20px 44px rgba(0, 0, 0, 0.5)",
          zIndex: 26,
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 42,
            fontWeight: 900,
            color: "#0F172A",
          }}
        >
          DEAL CLOSED! 💰
        </span>
      </div>

      <CartoonSparkles startFrame={90} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 5 (1285–1691f): Share Trigger + CASH vs EMI Poll + Follow End-Card
// ─────────────────────────────────────────────────────────────────────────────
export const EmiV2Scene5Outro: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sharePop = spring({ frame: Math.max(0, frame - 6), fps, config: SNAP_SPRING });
  const bounceY = Math.sin(frame * 0.22) * 5;
  const pollPop = spring({ frame: Math.max(0, frame - 195), fps, config: SNAP_SPRING });
  const followPop = spring({ frame: Math.max(0, frame - 295), fps, config: SMOOTH_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <StudioSunburstEndBackdrop />

      {/* Salesman smiling with Thumbs Up positioned cleanly below all end-cards */}
      <div
        style={{
          position: "absolute",
          left: 318,
          bottom: 245,
          zIndex: 12,
          opacity: 1,
        }}
      >
        <MobileSalesman25D
          height={610}
          pose="thumbsUp"
          expression="smile"
          isTalking={frame >= 10 && frame <= 398}
        />
      </div>

      <IlluminatedGlassPhoneCounter panX={0} />

      {/* Top Bouncing Specific Share Pill */}
      <div
        style={{
          position: "absolute",
          top: 315 + bounceY,
          left: "50%",
          width: 930,
          transform: `translateX(-50%) scale(${sharePop})`,
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          border: "4px solid #34D399",
          borderRadius: 28,
          padding: "18px 28px",
          boxShadow: "0 20px 44px rgba(0, 0, 0, 0.52)",
          zIndex: 25,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 31,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.28,
          }}
        >
          📤 Us salesman dost ya partner ko bhejo{" "}
          <span style={{ color: "#FFD43B" }}>jo poora rate bolkar customer bhaga deta hai!</span>
        </div>
      </div>

      {/* Center Bold Poll Card */}
      <div
        style={{
          position: "absolute",
          top: 525,
          left: "50%",
          width: 850,
          transform: `translateX(-50%) scale(${pollPop})`,
          backgroundColor: "#FFD43B",
          border: "5px solid #0F172A",
          borderRadius: 30,
          padding: "20px 32px",
          boxShadow: "0 22px 48px rgba(0, 0, 0, 0.54)",
          zIndex: 26,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 29,
            fontWeight: 800,
            color: "#0F172A",
          }}
        >
          Aap kya pasand karte ho?
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 40,
            fontWeight: 900,
            color: "#0F172A",
            marginTop: 4,
          }}
        >
          Comment: “CASH” ya “EMI”! 👇
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 18,
            marginTop: 12,
          }}
        >
          <span
            style={{
              backgroundColor: "#0F172A",
              color: "#FFFFFF",
              fontFamily: poppinsFont,
              fontSize: 24,
              fontWeight: 800,
              padding: "6px 22px",
              borderRadius: 999,
            }}
          >
            💵 CASH
          </span>
          <span
            style={{
              backgroundColor: "#16A34A",
              color: "#FFFFFF",
              fontFamily: poppinsFont,
              fontSize: 24,
              fontWeight: 800,
              padding: "6px 22px",
              borderRadius: 999,
            }}
          >
            💳 EMI
          </span>
        </div>
      </div>

      {/* Follow CTA Pill cleanly between Poll Card and Salesman */}
      <div
        style={{
          position: "absolute",
          top: 805,
          left: "50%",
          transform: `translateX(-50%) scale(${followPop})`,
          backgroundColor: "#0F172A",
          border: "3px solid #FDE68A",
          borderRadius: 999,
          padding: "12px 28px",
          boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
          zIndex: 25,
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 25,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          Follow <span style={{ color: "#FFD43B" }}>@shopsignalai</span> for daily showroom reality!
        </span>
      </div>

      <CartoonSparkles startFrame={205} />
    </div>
  );
};
