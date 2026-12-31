import React, { useId } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  MobileCustomer25D,
  MobileSalesman25D,
} from "../emiVsDiscountV2/ElectronicsCharacters";
import {
  IlluminatedGlassPhoneCounter,
  MobileShowroomHookBackdrop,
} from "../emiVsDiscountV2/ElectronicsShowroomAssets";
import { poppinsFont, sansFont } from "../fonts";
import { CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import {
  CheckoutZoneBackdrop,
  SideAngleCounterBackdrop,
  StudioSunburstEndBackdrop,
} from "../saamneWalaPart6/Part6MultiLocations";
import { Showroom25DBackdrop } from "../saamneWalaPart6/Showroom25DBackdrop";

const SNAP_SPRING = { damping: 11, stiffness: 210 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * Floating ambient showroom light motes & warm bokeh rays
 * Keeps subtle micro-motion alive on every single frame without cluttering text.
 */
const AmbientShowroomBokeh: React.FC = () => {
  const frame = useCurrentFrame();
  const motes = [
    { x: 140, y: 420, r: 16, speed: 0.7, color: "#FDE68A" },
    { x: 920, y: 510, r: 22, speed: 0.55, color: "#38BDF8" },
    { x: 260, y: 980, r: 14, speed: 0.9, color: "#FDE68A" },
    { x: 840, y: 1120, r: 18, speed: 0.65, color: "#34D399" },
    { x: 520, y: 380, r: 12, speed: 0.8, color: "#FFFFFF" },
  ];
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 14,
        overflow: "hidden",
      }}
    >
      {motes.map((m, idx) => {
        const dy = Math.sin(frame * 0.04 * m.speed + idx * 1.4) * 28;
        const dx = Math.cos(frame * 0.03 * m.speed + idx) * 18;
        const op = 0.16 + Math.sin(frame * 0.07 + idx) * 0.07;
        return (
          <div
            key={`mote-${idx}`}
            style={{
              position: "absolute",
              left: m.x + dx,
              top: m.y + dy,
              width: m.r * 2,
              height: m.r * 2,
              borderRadius: "50%",
              backgroundColor: m.color,
              opacity: op,
              filter: "blur(2px)",
            }}
          />
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 1 (0–152f): 10 Customer Silhouettes -> 6 Turn Red & Slide Out ("6 / 10 OUT! ❌")
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat1WalkoutStats: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Rapid camera push in two energy steps (never static > 2.5s)
  const camScale =
    frame < 75
      ? interpolate(frame, [0, 75], [1.0, 1.06], { easing: EASE_CINEMA })
      : interpolate(frame, [75, durationInFrames], [1.06, 1.13], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_CINEMA,
        });

  const counterPop = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: SNAP_SPRING,
  });

  const isExitPhase = frame >= 68;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 52%",
        }}
      >
        <MobileShowroomHookBackdrop panX={interpolate(frame, [0, durationInFrames], [-12, 16])} />
        <AmbientShowroomBokeh />

        {/* 10 Mini Customer Silhouettes (2 rows of 5) */}
        <div
          style={{
            position: "absolute",
            top: 635,
            left: "50%",
            width: 820,
            transform: "translateX(-50%)",
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            rowGap: 36,
            columnGap: 20,
            justifyItems: "center",
            zIndex: 16,
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => {
            const pop = spring({
              frame: Math.max(0, frame - i * 3),
              fps,
              config: SNAP_SPRING,
            });
            const leaves = i >= 4; // 6 out of 10 leave
            const exitDelay = (i - 4) * 5;
            const slideX =
              isExitPhase && leaves
                ? interpolate(frame, [68 + exitDelay, 118 + exitDelay], [0, 760], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE_CINEMA,
                  })
                : 0;
            const fadeOut =
              isExitPhase && leaves
                ? interpolate(frame, [96 + exitDelay, 122 + exitDelay], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            const color = isExitPhase && leaves ? "#EF4444" : "#FACC15";

            return (
              <div
                key={`cust-icon-${i}`}
                style={{
                  transform: `translateX(${slideX}px) scale(${pop})`,
                  opacity: fadeOut,
                }}
              >
                <svg width="96" height="124" viewBox="0 0 80 104">
                  <circle cx="40" cy="24" r="18" fill={color} stroke="#0F172A" strokeWidth="4" />
                  <path
                    d="M14 96 C14 58, 66 58, 66 96 Z"
                    fill={color}
                    stroke="#0F172A"
                    strokeWidth="4"
                  />
                </svg>
              </div>
            );
          })}
        </div>

        <IlluminatedGlassPhoneCounter panX={interpolate(frame, [0, durationInFrames], [-12, 16])} />
      </div>

      {/* Animated Counter Banner */}
      <div
        style={{
          position: "absolute",
          top: 335,
          left: "50%",
          transform: `translateX(-50%) scale(${isExitPhase ? counterPop : 1})`,
          backgroundColor: isExitPhase ? "#DC2626" : "rgba(15, 23, 42, 0.92)",
          border: `4px solid ${isExitPhase ? "#FFFFFF" : "#FACC15"}`,
          borderRadius: 26,
          padding: "16px 34px",
          boxShadow: "0 20px 44px rgba(0, 0, 0, 0.48)",
          zIndex: 25,
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: isExitPhase ? 46 : 34,
            fontWeight: 900,
            color: "#FFFFFF",
          }}
        >
          {isExitPhase ? "6 / 10 OUT! ❌" : "📱 INDIAN MOBILE SHOWROOM"}
        </span>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 2 (152–244f): Whip-Pan Close-Up -> Nervous Salesman + "1 BADI GALTI! ⚠️"
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat2MistakeAlert: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const whipX = interpolate(frame, [0, 9], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const camScale = interpolate(frame, [9, durationInFrames], [1.04, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ribbonPop = spring({ frame: Math.max(0, frame - 14), fps, config: SNAP_SPRING });
  const flashOpacity = frame % 16 < 8 ? 1 : 0.72;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${whipX}px) scale(${camScale})`,
          transformOrigin: "50% 56%",
        }}
      >
        <Showroom25DBackdrop panX={14} mood="tension" />
        <AmbientShowroomBokeh />

        <div
          style={{
            position: "absolute",
            left: 195,
            bottom: 195,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileSalesman25D
            height={890}
            pose="oneFinger"
            expression="worried"
            isTalking={frame >= 10 && frame <= 84}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={14} />
      </div>

      {/* Flashing Red Warning Ribbon */}
      <div
        style={{
          position: "absolute",
          top: 335,
          left: "50%",
          transform: `translateX(-50%) scale(${ribbonPop}) rotate(-1.5deg)`,
          backgroundColor: "#DC2626",
          border: "5px solid #FACC15",
          borderRadius: 24,
          padding: "16px 38px",
          boxShadow: "0 20px 44px rgba(0, 0, 0, 0.54)",
          opacity: flashOpacity,
          zIndex: 26,
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            fontFamily: poppinsFont,
            fontSize: 44,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "0.03em",
          }}
        >
          1 BADI GALTI! ⚠️
        </span>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 3 (244–344f): Customer Points at Box + Comic Speech Bubble
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat3Question: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [0, durationInFrames], [-14, 14]);
  const bubblePop = spring({ frame: Math.max(0, frame - 36), fps, config: SNAP_SPRING });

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
        <AmbientShowroomBokeh />

        <div
          style={{
            position: "absolute",
            left: 110,
            bottom: 200,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileCustomer25D
            height={860}
            pose="holdingPhoneBox"
            expression="flat"
            isTalking={frame >= 38 && frame <= 96}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={panX} />
      </div>

      {/* Comic Speech Bubble */}
      <div
        style={{
          position: "absolute",
          top: 345,
          right: 46,
          maxWidth: 540,
          transform: `scale(${bubblePop})`,
          backgroundColor: "#0F172A",
          border: "4px solid #38BDF8",
          borderRadius: 28,
          padding: "20px 28px",
          boxShadow: "0 20px 44px rgba(0, 0, 0, 0.48)",
          zIndex: 26,
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 20,
            fontWeight: 800,
            color: "#38BDF8",
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          💬 Customer Asked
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
          “Bhaiya, ye phone kitne ka hai?”
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 4 (344–472f): Punch-In Zoom on Flat Salesman + GIANT ₹30,000 Shake Stamp
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat4PriceSlam: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const punchZoom = interpolate(frame, [0, 56, durationInFrames], [1.02, 1.16, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  // Stamp crashes down at frame 62 -> 8-frame jitter shake
  const stampPop = spring({ frame: Math.max(0, frame - 60), fps, config: SNAP_SPRING });
  const delta = frame - 62;
  const shakeX =
    delta >= 0 && delta < 9 ? Math.sin(delta * 3.4) * (9 - delta) * 2.2 : 0;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${shakeX}px) scale(${punchZoom})`,
          transformOrigin: "45% 52%",
        }}
      >
        <Showroom25DBackdrop panX={0} mood="daylight" />
        <AmbientShowroomBokeh />

        <div
          style={{
            position: "absolute",
            left: 165,
            bottom: 195,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileSalesman25D
            height={880}
            pose="flatReply"
            expression="flat"
            isTalking={frame >= 60 && frame <= 112}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={0} />
      </div>

      {/* GIANT Heavy Red Price Stamp */}
      {frame >= 58 ? (
        <div
          style={{
            position: "absolute",
            top: 345,
            left: "50%",
            transform: `translateX(-50%) scale(${stampPop}) rotate(-4deg)`,
            backgroundColor: "#DC2626",
            border: "6px solid #FFFFFF",
            borderRadius: 30,
            padding: "20px 44px",
            boxShadow: "0 24px 52px rgba(0, 0, 0, 0.58)",
            zIndex: 26,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 22,
              fontWeight: 800,
              color: "#FEF08A",
              letterSpacing: "0.08em",
            }}
          >
            DIRECT FLAT REPLY ❌
          </div>
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 82,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.04,
            }}
          >
            ₹30,000
          </div>
        </div>
      ) : null}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 5 (472–616f): Sweat + Shocked Eyes -> Customer Spins & Walks Out
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat5WalkoutExit: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  // Phase A (0..70f): tight shock; Phase B (70..144f): spins & walks briskly out right
  const isWalking = frame >= 68;
  const walkX = isWalking
    ? interpolate(frame, [68, durationInFrames], [0, 560], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_CINEMA,
      })
    : 0;
  const flipX = isWalking ? -1 : 1;
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 54%",
        }}
      >
        <Showroom25DBackdrop panX={18} mood="tension" />
        <AmbientShowroomBokeh />

        {/* Huge Looming Red ₹30,000 Tag Behind Him */}
        <div
          style={{
            position: "absolute",
            top: 345,
            left: 58,
            transform: "rotate(-6deg)",
            backgroundColor: "rgba(185, 28, 28, 0.92)",
            border: "5px solid #FCA5A5",
            borderRadius: 26,
            padding: "16px 32px",
            boxShadow: "0 20px 44px rgba(0, 0, 0, 0.5)",
            zIndex: 11,
          }}
        >
          <span
            style={{
              fontFamily: poppinsFont,
              fontSize: 64,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            ₹30,000! 😱
          </span>
        </div>

        {/* Sweating Customer Spinning & Walking Briskly Out */}
        <div
          style={{
            position: "absolute",
            left: 265 + walkX,
            bottom: 200,
            transform: `scaleX(${flipX})`,
            zIndex: 13,
            opacity: 1,
          }}
        >
          <MobileCustomer25D
            height={850}
            pose="sweatingWalk"
            expression="shocked"
            isTalking={false}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={18} />
      </div>

      {isWalking ? (
        <div
          style={{
            position: "absolute",
            top: 495,
            right: 48,
            backgroundColor: "#DC2626",
            border: "4px solid #FFFFFF",
            borderRadius: 22,
            padding: "14px 26px",
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.48)",
            zIndex: 25,
          }}
        >
          <span
            style={{
              fontFamily: poppinsFont,
              fontSize: 34,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            🚪 WALK-OUT!
          </span>
        </div>
      ) : null}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 6 (616–780f): Diagonal Whip-Wipe -> Shattering Tag + Smiling Pro Salesman
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat6ProShift: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wipeProg = interpolate(frame, [0, 12], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07]);

  // Shatter red tag apart between frames 18 and 58
  const splitDelta = interpolate(frame, [18, 54], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const shatterFade = interpolate(frame, [42, 62], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgePop = spring({ frame: Math.max(0, frame - 66), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `polygon(${wipeProg}% 0, 100% 0, 100% 100%, ${Math.max(0, wipeProg - 20)}% 100%)`,
          transform: `scale(${camScale})`,
          transformOrigin: "45% 55%",
        }}
      >
        <SideAngleCounterBackdrop />
        <AmbientShowroomBokeh />

        <div
          style={{
            position: "absolute",
            left: 165,
            bottom: 195,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileSalesman25D
            height={870}
            pose="oneFinger"
            expression="smile"
            isTalking={frame >= 110 && frame <= 160}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={0} />
      </div>

      {/* Shattering Red ₹30,000 Tag */}
      {shatterFade > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 380,
            right: 70,
            opacity: shatterFade,
            zIndex: 24,
            display: "flex",
            gap: 8,
          }}
        >
          <div
            style={{
              transform: `translate(-${splitDelta}px, ${splitDelta * 0.4}px) rotate(-14deg)`,
              backgroundColor: "#DC2626",
              border: "4px solid #FFFFFF",
              borderRadius: "20px 0 0 20px",
              padding: "16px 14px 16px 26px",
              fontFamily: poppinsFont,
              fontSize: 52,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            ₹30,
          </div>
          <div
            style={{
              transform: `translate(${splitDelta}px, ${splitDelta * 0.5}px) rotate(16deg)`,
              backgroundColor: "#DC2626",
              border: "4px solid #FFFFFF",
              borderRadius: "0 20px 20px 0",
              padding: "16px 26px 16px 14px",
              fontFamily: poppinsFont,
              fontSize: 52,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            000 💥
          </div>
        </div>
      ) : null}

      {/* Pro Salesman Sticker */}
      {frame >= 64 ? (
        <div
          style={{
            position: "absolute",
            top: 345,
            right: 48,
            transform: `scale(${badgePop}) rotate(2deg)`,
            backgroundColor: "#FFD43B",
            border: "5px solid #0F172A",
            borderRadius: 24,
            padding: "16px 30px",
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
            zIndex: 26,
          }}
        >
          <span
            style={{
              fontFamily: poppinsFont,
              fontSize: 36,
              fontWeight: 900,
              color: "#0F172A",
            }}
          >
            PRO SALESMAN 💡
          </span>
        </div>
      ) : null}

      <CartoonSparkles startFrame={28} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 7 (780–864f): Macro Visual Cut — Emerald Coin + Chai Cup (< ₹80/day)
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat7MacroEighty: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07]);
  const coinFlip = spring({ frame: Math.max(0, frame - 4), fps, config: SNAP_SPRING });
  const chaiPop = spring({ frame: Math.max(0, frame - 24), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <Showroom25DBackdrop panX={0} mood="spotlight" />
        <AmbientShowroomBokeh />
      </div>

      {/* Center Emerald Coin / Badge */}
      <div
        style={{
          position: "absolute",
          top: 410,
          left: "50%",
          transform: `translateX(-50%) scale(${coinFlip})`,
          backgroundColor: "#16A34A",
          border: "8px solid #86EFAC",
          borderRadius: 40,
          padding: "32px 46px",
          boxShadow: "0 26px 60px rgba(22, 163, 74, 0.58)",
          textAlign: "center",
          zIndex: 25,
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 26,
            fontWeight: 800,
            color: "#DCFCE7",
            letterSpacing: "0.08em",
          }}
        >
          DAILY EFFECTIVE COST
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 56,
            fontWeight: 900,
            color: "#FFFFFF",
            marginTop: 6,
          }}
        >
          ₹80 / DIN SE BHI KAM!
        </div>
      </div>

      {/* Chai / Coffee Comparison Pop Card */}
      <div
        style={{
          position: "absolute",
          top: 720,
          left: "50%",
          transform: `translateX(-50%) scale(${chaiPop}) rotate(-2deg)`,
          backgroundColor: "#0F172A",
          border: "4px solid #FFD43B",
          borderRadius: 28,
          padding: "22px 36px",
          display: "flex",
          alignItems: "center",
          gap: 22,
          boxShadow: "0 20px 44px rgba(0, 0, 0, 0.5)",
          zIndex: 26,
          whiteSpace: "nowrap",
        }}
      >
        <svg width="84" height="84" viewBox="0 0 84 84">
          <rect x="16" y="30" width="44" height="40" rx="8" fill="#D97706" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M60 38 Q74 38 74 49 Q74 60 60 60" stroke="#FFFFFF" strokeWidth="4" fill="none" />
          <path d="M28 18 Q32 10 28 4" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M44 18 Q48 10 44 4" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
        <div>
          <div style={{ fontFamily: poppinsFont, fontSize: 22, fontWeight: 800, color: "#FFD43B" }}>
            EK CHAI / COFFEE SE SASTA ☕
          </div>
          <div style={{ fontFamily: poppinsFont, fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
            Dimag ko easy lagta hai!
          </div>
        </div>
      </div>

      <IlluminatedGlassPhoneCounter panX={0} />
      <CartoonSparkles startFrame={10} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 8 (864–1012f): Sleek Emerald EMI Card + Salesman Presenting Box
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat8MonthlyEmi: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07]);
  const panShift = interpolate(frame, [0, durationInFrames], [-14, 18]);
  const emiPop = spring({ frame: Math.max(0, frame - 6), fps, config: SNAP_SPRING });
  const homePop = spring({ frame: Math.max(0, frame - 74), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "45% 56%",
        }}
      >
        <MobileShowroomHookBackdrop panX={panShift} />
        <AmbientShowroomBokeh />

        <div
          style={{
            position: "absolute",
            left: 25,
            bottom: 200,
            zIndex: 12,
            opacity: 1,
          }}
        >
          <MobileSalesman25D
            height={830}
            pose="presentEmi"
            expression="smile"
            isTalking={true}
          />
        </div>

        <IlluminatedGlassPhoneCounter panX={panShift} />
      </div>

      {/* Sleek Emerald EMI Card Beside Smartphone Box Visual */}
      <div
        style={{
          position: "absolute",
          top: 345,
          right: 44,
          width: 490,
          transform: `scale(${emiPop})`,
          backgroundColor: "#16A34A",
          border: "5px solid #86EFAC",
          borderRadius: 30,
          padding: "24px 28px",
          boxShadow: "0 24px 54px rgba(22, 163, 74, 0.56)",
          zIndex: 25,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 22,
            fontWeight: 800,
            color: "#DCFCE7",
            letterSpacing: "0.06em",
          }}
        >
          EASY EMI ✅
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 64,
            fontWeight: 900,
            color: "#FFFFFF",
            lineHeight: 1.06,
          }}
        >
          ₹2,500
        </div>
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 30,
            fontWeight: 800,
            color: "#FEF08A",
          }}
        >
          / MONTH
        </div>
      </div>

      {/* Sub-beat 8B (at frame 74): Today Take-Home Badge */}
      {frame >= 74 ? (
        <div
          style={{
            position: "absolute",
            top: 635,
            right: 44,
            width: 490,
            transform: `scale(${homePop})`,
            backgroundColor: "#0F172A",
            border: "4px solid #FFD43B",
            borderRadius: 24,
            padding: "16px 24px",
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.48)",
            zIndex: 26,
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: poppinsFont,
              fontSize: 31,
              fontWeight: 900,
              color: "#FFD43B",
            }}
          >
            🏠 Aaj Hi Ghar Le Jaaiye!
          </span>
        </div>
      ) : null}

      <CartoonSparkles startFrame={16} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 9 (1012–1078f): Side-Panel Smartphone + Gleaming "+ Screen Guard Combo"
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat9ScreenGuard: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideX = interpolate(frame, [0, 12], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const snapPop = spring({ frame: Math.max(0, frame - 18), fps, config: SNAP_SPRING });
  const gleamX = interpolate(frame, [16, durationInFrames], [-220, 460]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <SideAngleCounterBackdrop />
      <AmbientShowroomBokeh />

      {/* Center Snapping Phone + Screen Guard Glass Panel */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: "50%",
          width: 820,
          transform: `translateX(calc(-50% + ${slideX}px))`,
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          border: "5px solid #38BDF8",
          borderRadius: 34,
          padding: "36px 34px",
          boxShadow: "0 26px 60px rgba(0, 0, 0, 0.56)",
          zIndex: 25,
          overflow: "hidden",
        }}
      >
        {/* Gleam Sweep */}
        <div
          style={{
            position: "absolute",
            top: -40,
            left: gleamX,
            width: 110,
            height: 620,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0) 100%)",
            transform: "rotate(20deg)",
            pointerEvents: "none",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          {/* Vector Phone + Guard Snapping */}
          <svg width="210" height="270" viewBox="0 0 180 230">
            <rect x="20" y="20" width="110" height="190" rx="18" fill="#1E293B" stroke="#38BDF8" strokeWidth="5" />
            <rect x="32" y="34" width="86" height="156" rx="10" fill="#1D4ED8" />
            <rect
              x={interpolate(snapPop, [0, 1], [68, 26])}
              y={interpolate(snapPop, [0, 1], [-10, 26])}
              width="98"
              height="174"
              rx="14"
              fill="#FFFFFF"
              opacity="0.28"
              stroke="#FFD43B"
              strokeWidth="4"
            />
          </svg>

          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "inline-block",
                backgroundColor: "#FFD43B",
                color: "#0F172A",
                fontFamily: poppinsFont,
                fontSize: 23,
                fontWeight: 900,
                padding: "6px 18px",
                borderRadius: 999,
                marginBottom: 12,
              }}
            >
              SMART ADD-ON UPSELL ✨
            </div>
            <div
              style={{
                fontFamily: poppinsFont,
                fontSize: 48,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 1.15,
              }}
            >
              + Screen Guard Combo ✅
            </div>
          </div>
        </div>
      </div>

      <IlluminatedGlassPhoneCounter panX={0} />
      <CartoonSparkles startFrame={14} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 10 (1078–1285f): Side-by-Side Split Wipe -> Zoom Into Card Conversion 💰
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat10SplitConversion: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // At frame 135, smoothly zoom into the winning right conversion side
  const focusRightZoom =
    frame >= 135
      ? interpolate(frame, [135, durationInFrames], [1.0, 1.14], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_CINEMA,
        })
      : interpolate(frame, [0, 135], [1.0, 1.04]);

  const dealPop = spring({ frame: Math.max(0, frame - 138), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${focusRightZoom})`,
          transformOrigin: "72% 55%",
        }}
      >
        <CheckoutZoneBackdrop panX={0} />
        <AmbientShowroomBokeh />

        {/* Left Dim Red Half */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 424,
            width: "49%",
            backgroundColor: "rgba(127, 29, 29, 0.72)",
            borderRight: "4px solid #FACC15",
            zIndex: 10,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            paddingTop: 425,
          }}
        >
          <div
            style={{
              backgroundColor: "#DC2626",
              border: "4px solid #FCA5A5",
              borderRadius: 22,
              padding: "14px 24px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: poppinsFont, fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>
              ₹30,000
            </div>
            <div style={{ fontFamily: poppinsFont, fontSize: 28, fontWeight: 800, color: "#FECACA" }}>
              Walkout ❌
            </div>
          </div>
          <div style={{ position: "absolute", bottom: -135, opacity: 0.85 }}>
            <MobileCustomer25D height={680} pose="sweatingWalk" expression="shocked" />
          </div>
        </div>

        {/* Right Bright Emerald Half */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 424,
            width: "51%",
            backgroundColor: "rgba(6, 95, 70, 0.58)",
            zIndex: 10,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            paddingTop: 425,
          }}
        >
          <div
            style={{
              backgroundColor: "#16A34A",
              border: "4px solid #FFFFFF",
              borderRadius: 22,
              padding: "14px 24px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: poppinsFont, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
              ₹2,500/mo
            </div>
            <div style={{ fontFamily: poppinsFont, fontSize: 26, fontWeight: 800, color: "#DCFCE7" }}>
              Card / UPI Tap ✅
            </div>
          </div>
          <div style={{ position: "absolute", bottom: -135 }}>
            <MobileCustomer25D height={680} pose="holdingCard" expression="smile" />
          </div>
        </div>

        <IlluminatedGlassPhoneCounter panX={0} />
      </div>

      {/* DEAL CLOSED! 💰 Slam */}
      {frame >= 136 ? (
        <div
          style={{
            position: "absolute",
            top: 665,
            left: "50%",
            transform: `translateX(-50%) scale(${dealPop}) rotate(-2deg)`,
            backgroundColor: "#FFD43B",
            border: "6px solid #0F172A",
            borderRadius: 28,
            padding: "18px 36px",
            boxShadow: "0 24px 52px rgba(0, 0, 0, 0.55)",
            zIndex: 27,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 44, fontWeight: 900, color: "#0F172A" }}>
            DEAL CLOSED! 💰
          </span>
        </div>
      ) : null}

      <CartoonSparkles startFrame={136} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 11 (1285–1495f): Radial Zoom-Out + Bouncing Paper-Plane + Share Trigger
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat11ShareTrigger: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoomOut = interpolate(frame, [0, 14, durationInFrames], [1.14, 1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const sharePop = spring({ frame: Math.max(0, frame - 8), fps, config: SNAP_SPRING });
  const subPop = spring({ frame: Math.max(0, frame - 96), fps, config: SNAP_SPRING });
  const planeBob = Math.sin(frame * 0.25) * 10;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoomOut})`,
          transformOrigin: "50% 50%",
        }}
      >
        <StudioSunburstEndBackdrop />
        <AmbientShowroomBokeh />
      </div>

      {/* Bouncing DM Paper-Plane SVG + Share Pill */}
      <div
        style={{
          position: "absolute",
          top: 335 + planeBob * 0.4,
          left: "50%",
          width: 910,
          transform: `translateX(-50%) scale(${sharePop})`,
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          border: "4px solid #34D399",
          borderRadius: 28,
          padding: "20px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
          boxShadow: "0 22px 48px rgba(0, 0, 0, 0.52)",
          zIndex: 25,
        }}
      >
        <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: `translateY(${planeBob * 0.5}px)` }}>
          <defs>
            <linearGradient id={`${uid}-plane`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#FFD43B" />
            </linearGradient>
          </defs>
          <polygon points="8,32 56,10 42,54 28,38" fill={`url(#${uid}-plane)`} stroke="#0F172A" strokeWidth="3.5" />
          <line x1="28" y1="38" x2="56" y2="10" stroke="#0F172A" strokeWidth="3" />
        </svg>
        <span style={{ fontFamily: poppinsFont, fontSize: 36, fontWeight: 900, color: "#FFFFFF" }}>
          📤 Us salesman dost ko abhi bhejo!
        </span>
      </div>

      {/* Second sub-beat pill popping at frame 96 */}
      {frame >= 96 ? (
        <div
          style={{
            position: "absolute",
            top: 500,
            left: "50%",
            width: 860,
            transform: `translateX(-50%) scale(${subPop})`,
            backgroundColor: "#7F1D1D",
            border: "4px solid #FCA5A5",
            borderRadius: 22,
            padding: "14px 28px",
            textAlign: "center",
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.48)",
            zIndex: 26,
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 30, fontWeight: 900, color: "#FEF08A" }}>
            Jo seedha poora rate bolkar customer bhaga deta hai! ⚠️
          </span>
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          left: 250,
          bottom: 205,
          zIndex: 12,
          opacity: 1,
        }}
      >
        <MobileSalesman25D height={730} pose="thumbsUp" expression="smile" isTalking={true} />
      </div>

      <IlluminatedGlassPhoneCounter panX={0} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 12 (1495–1691f): Dual-Button Poll Card + Follow @shopsignalai Badge
// ─────────────────────────────────────────────────────────────────────────────
export const ZeroFreezeBeat12PollFollow: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.06]);
  const pollPop = spring({ frame: Math.max(0, frame - 4), fps, config: SNAP_SPRING });
  const followPop = spring({ frame: Math.max(0, frame - 88), fps, config: SNAP_SPRING });
  const cashPulse = 1 + Math.max(0, Math.sin(frame * 0.25)) * 0.06;
  const emiPulse = 1 + Math.max(0, -Math.sin(frame * 0.25)) * 0.06;
  const followPulse = 1 + Math.sin(frame * 0.2) * 0.03;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <StudioSunburstEndBackdrop />
        <AmbientShowroomBokeh />
      </div>

      {/* Big Bold Dual-Button Poll Card */}
      <div
        style={{
          position: "absolute",
          top: 340,
          left: "50%",
          width: 890,
          transform: `translateX(-50%) scale(${pollPop})`,
          backgroundColor: "#FFD43B",
          border: "6px solid #0F172A",
          borderRadius: 32,
          padding: "24px 32px",
          boxShadow: "0 24px 54px rgba(0, 0, 0, 0.54)",
          textAlign: "center",
          zIndex: 25,
        }}
      >
        <div style={{ fontFamily: poppinsFont, fontSize: 30, fontWeight: 800, color: "#0F172A" }}>
          Comment mein batao 👇
        </div>
        <div
          style={{
            marginTop: 14,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              transform: `scale(${cashPulse})`,
              backgroundColor: "#0F172A",
              color: "#FFFFFF",
              fontFamily: poppinsFont,
              fontSize: 38,
              fontWeight: 900,
              padding: "12px 32px",
              borderRadius: 20,
              border: "3px solid #FFFFFF",
            }}
          >
            💵 CASH
          </div>
          <span style={{ fontFamily: poppinsFont, fontSize: 32, fontWeight: 900, color: "#0F172A" }}>
            vs
          </span>
          <div
            style={{
              transform: `scale(${emiPulse})`,
              backgroundColor: "#16A34A",
              color: "#FFFFFF",
              fontFamily: poppinsFont,
              fontSize: 38,
              fontWeight: 900,
              padding: "12px 36px",
              borderRadius: 20,
              border: "3px solid #FFFFFF",
            }}
          >
            💳 EMI
          </div>
        </div>
      </div>

      {/* Bottom Pulsing Follow Badge (Frame 88+) */}
      <div
        style={{
          position: "absolute",
          top: 595,
          left: "50%",
          transform: `translateX(-50%) scale(${followPop * followPulse})`,
          backgroundColor: "#0F172A",
          border: "4px solid #34D399",
          borderRadius: 999,
          padding: "14px 34px",
          boxShadow: "0 18px 40px rgba(0, 0, 0, 0.5)",
          zIndex: 26,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ fontFamily: poppinsFont, fontSize: 32, fontWeight: 900, color: "#FFFFFF" }}>
          Follow <span style={{ color: "#FFD43B" }}>@shopsignalai</span> ✨
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 265,
          bottom: 205,
          zIndex: 12,
          opacity: 1,
        }}
      >
        <MobileSalesman25D height={700} pose="thumbsUp" expression="smile" isTalking={true} />
      </div>

      <IlluminatedGlassPhoneCounter panX={0} />
      <CartoonSparkles startFrame={14} />
    </div>
  );
};
