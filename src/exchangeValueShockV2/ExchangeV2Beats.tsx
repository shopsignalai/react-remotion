import React, { useId } from "react";
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { poppinsFont, sansFont } from "../fonts";
import { CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import { DarkTechCustomer, DarkTechSalesman } from "./DarkTechCharacters";
import {
  DarkGlassReflectiveCounter,
  DarkTechShowroomBackdrop,
} from "./DarkTechShowroomBackdrop";

const RIG_SPRING = { damping: 14, stiffness: 120 };
const SNAP_SPRING = { damping: 12, stiffness: 185 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

// ─────────────────────────────────────────────────────────────────────────────
// Beat 1 (0–142f): Customer Slides In w/ Old Phone -> "OLD PHONE EXCHANGE"
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat1Arrival: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const slideSpring = spring({ frame, fps, config: RIG_SPRING });
  const custX = interpolate(slideSpring, [0, 1], [-260, 115]);
  const tagPop = spring({ frame: Math.max(0, frame - 26), fps, config: SNAP_SPRING });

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
        <DarkTechShowroomBackdrop
          panX={interpolate(frame, [0, durationInFrames], [-10, 12])}
          mood="amber"
        />

        <div
          style={{
            position: "absolute",
            left: custX,
            bottom: 205,
            zIndex: 12,
          }}
        >
          <DarkTechCustomer
            height={830}
            expression="hopeful"
            phoneProp="oldPhone"
            gesture="presenting"
            rimColor="#F59E0B"
          />
        </div>

        <DarkGlassReflectiveCounter panX={8} accentColor="#F59E0B" />
      </div>

      {/* Glowing Amber Tag Above Old Phone */}
      <div
        style={{
          position: "absolute",
          top: 520,
          right: 68,
          transform: `scale(${tagPop})`,
          backgroundColor: "rgba(7, 11, 20, 0.88)",
          border: "2.5px solid #F59E0B",
          borderRadius: 20,
          padding: "14px 26px",
          boxShadow: "0 0 32px rgba(245, 158, 11, 0.35)",
          zIndex: 25,
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 22,
            fontWeight: 800,
            color: "#FDE68A",
            letterSpacing: "0.08em",
          }}
        >
          📱 OLD PHONE EXCHANGE
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 2 (142–350f): Salesman Dismissive -> "₹4,000 ONLY" Slams w/ Micro-Shake
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat2PriceShock: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Word Sync: "4 hazaar" hits around relative frame 128
  const isPriceHit = frame >= 126;
  const tagSlam = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: { damping: 11, stiffness: 220 },
  });
  const shakeDelta = frame - 128;
  const shakeX =
    shakeDelta >= 0 && shakeDelta < 14
      ? Math.sin(shakeDelta * 2.2) * (1 - shakeDelta / 14) * 6
      : 0;
  const shakeY =
    shakeDelta >= 0 && shakeDelta < 14
      ? Math.cos(shakeDelta * 2.5) * (1 - shakeDelta / 14) * 5
      : 0;

  const camScale =
    frame < 105
      ? interpolate(frame, [0, 105], [1.0, 1.04])
      : interpolate(frame, [105, durationInFrames], [1.04, 1.09], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_CINEMA,
        });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${camScale})`,
          transformOrigin: "50% 54%",
        }}
      >
        <DarkTechShowroomBackdrop
          panX={interpolate(frame, [0, durationInFrames], [-12, 12])}
          mood={isPriceHit ? "red" : "amber"}
        />

        {/* Customer on Left holding out phone */}
        <div style={{ position: "absolute", left: 10, bottom: 205, zIndex: 12 }}>
          <DarkTechCustomer
            height={780}
            expression={isPriceHit ? "hurt" : "hopeful"}
            phoneProp="oldPhone"
            gesture="presenting"
            rimColor={isPriceHit ? "#EF4444" : "#F59E0B"}
          />
        </div>

        {/* Dismissive Salesman on Right */}
        <div style={{ position: "absolute", right: 10, bottom: 205, zIndex: 13 }}>
          <DarkTechSalesman
            height={790}
            outfit="slate"
            expression="dismissive"
            gesture="waveDismiss"
            isTalking={frame >= 14 && frame <= 198}
            rimColor={isPriceHit ? "#EF4444" : "#94A3B8"}
          />
        </div>

        <DarkGlassReflectiveCounter
          panX={0}
          accentColor={isPriceHit ? "#EF4444" : "#F59E0B"}
        />
      </div>

      {/* Red Alert Price Tag on "4 hazaar" */}
      {isPriceHit ? (
        <div
          style={{
            position: "absolute",
            top: 345,
            left: "50%",
            transform: `translateX(-50%) scale(${tagSlam}) rotate(-3deg)`,
            backgroundColor: "#EF4444",
            border: "4px solid #FFFFFF",
            borderRadius: 26,
            padding: "16px 40px",
            boxShadow: "0 0 46px rgba(239, 68, 68, 0.72)",
            zIndex: 26,
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 54,
              fontWeight: 900,
              color: "#FFFFFF",
              lineHeight: 1.05,
            }}
          >
            ₹4,000 ONLY
          </div>
        </div>
      ) : null}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 3 (350–628f): "Ego Hurt" Close-Up -> Customer Turns & Walks Out Left
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat3EgoHurt: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "ego hurt" hits ~84f; "bahar nikal gaya" hits ~165f
  const egoHit = frame >= 78;
  const walkStart = frame >= 164;

  const camScale = !walkStart
    ? interpolate(frame, [0, 164], [1.04, 1.12], { easing: EASE_CINEMA })
    : interpolate(frame, [164, durationInFrames], [1.12, 1.03], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const turnFlip = walkStart
    ? interpolate(frame, [164, 184], [1, -1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_CINEMA,
      })
    : 1;
  const walkLeftX = walkStart
    ? interpolate(frame, [172, durationInFrames], [0, -560], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_CINEMA,
      })
    : 0;

  const egoPop = spring({ frame: Math.max(0, frame - 78), fps, config: SNAP_SPRING });
  const lostPop = spring({ frame: Math.max(0, frame - 178), fps, config: SNAP_SPRING });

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
        <DarkTechShowroomBackdrop panX={-10} mood="red" />

        <div
          style={{
            position: "absolute",
            left: 165 + walkLeftX,
            bottom: 195,
            transform: `scaleX(${turnFlip})`,
            zIndex: 13,
          }}
        >
          <DarkTechCustomer
            height={850}
            expression="hurt"
            phoneProp="oldPhone"
            gesture="pullBack"
            rimColor="#EF4444"
          />
        </div>

        <DarkGlassReflectiveCounter panX={-10} accentColor="#EF4444" />
      </div>

      {/* Subtle Red Edge Pulse */}
      {egoHit ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxShadow: "inset 0 0 130px rgba(239, 68, 68, 0.55)",
            pointerEvents: "none",
            zIndex: 22,
          }}
        />
      ) : null}

      {/* Floating Red Badge: EGO HURT ❌ */}
      {egoHit && !walkStart ? (
        <div
          style={{
            position: "absolute",
            top: 345,
            right: 54,
            transform: `scale(${egoPop}) rotate(2deg)`,
            backgroundColor: "rgba(127, 29, 29, 0.92)",
            border: "3px solid #EF4444",
            borderRadius: 22,
            padding: "16px 32px",
            boxShadow: "0 0 36px rgba(239, 68, 68, 0.5)",
            zIndex: 26,
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
            EGO HURT ❌
          </span>
        </div>
      ) : null}

      {/* DEAL LOST • WALK-OUT */}
      {walkStart ? (
        <div
          style={{
            position: "absolute",
            top: 345,
            left: "50%",
            transform: `translateX(-50%) scale(${lostPop})`,
            backgroundColor: "#EF4444",
            border: "4px solid #FFFFFF",
            borderRadius: 24,
            padding: "16px 34px",
            boxShadow: "0 18px 42px rgba(0, 0, 0, 0.5)",
            zIndex: 26,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
            DEAL LOST • WALK-OUT
          </span>
        </div>
      ) : null}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 4 (628–920f): Blurred Backdrop + Dark-Tech Glassmorphism Mistake Card
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat4MistakeGlass: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.05]);
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: RIG_SPRING });
  // Sub-tag slams on "seedhe kam daam" (~rel 196f)
  const subPop = spring({ frame: Math.max(0, frame - 196), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})` }}>
        <DarkTechShowroomBackdrop panX={0} mood="red" blurred={true} />
        <DarkGlassReflectiveCounter panX={0} accentColor="#EF4444" />
      </div>

      {/* Center Dark-Tech Glassmorphism Transcript Card */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: "50%",
          width: 900,
          transform: `translateX(-50%) scale(${cardPop})`,
          backgroundColor: "rgba(15, 23, 42, 0.82)",
          backdropFilter: "blur(18px)",
          border: "2.5px solid rgba(239, 68, 68, 0.68)",
          borderRadius: 34,
          padding: "36px 38px",
          boxShadow: "0 28px 64px rgba(0, 0, 0, 0.6), 0 0 42px rgba(239, 68, 68, 0.25)",
          zIndex: 25,
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 22,
            fontWeight: 800,
            color: "#FCA5A5",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          ❌ COUNTER TRANSCRIPT ANALYSIS
        </div>

        <div
          style={{
            backgroundColor: "rgba(239, 68, 68, 0.16)",
            borderLeft: "6px solid #EF4444",
            borderRadius: 18,
            padding: "22px 28px",
            fontFamily: poppinsFont,
            fontSize: 44,
            fontWeight: 900,
            color: "#FFFFFF",
          }}
        >
          “Sirf ₹4,000 milenge!”
        </div>

        {frame >= 194 ? (
          <div
            style={{
              marginTop: 22,
              transform: `scale(${subPop})`,
              backgroundColor: "#EF4444",
              borderRadius: 18,
              padding: "16px 24px",
              fontFamily: poppinsFont,
              fontSize: 29,
              fontWeight: 800,
              color: "#FFFFFF",
              textAlign: "center",
            }}
          >
            Mistake: Direct low price, ZERO value framing.
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 5 (920–1340f): Emerald Whip-Wipe -> Pro Salesman Framing Shift
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat5EmeraldShift: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wipeProg = interpolate(frame, [0, 22], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const camScale =
    frame < 195
      ? interpolate(frame, [0, 195], [1.0, 1.05])
      : interpolate(frame, [195, durationInFrames], [1.05, 1.11], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_CINEMA,
        });

  const headPop = spring({ frame: Math.max(0, frame - 20), fps, config: SNAP_SPRING });
  const subPop = spring({ frame: Math.max(0, frame - 205), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `polygon(${wipeProg}% 0, 100% 0, 100% 100%, ${Math.max(0, wipeProg - 22)}% 100%)`,
          transform: `scale(${camScale})`,
          transformOrigin: "50% 54%",
        }}
      >
        <DarkTechShowroomBackdrop panX={10} mood="emerald" />

        <div style={{ position: "absolute", left: 165, bottom: 195, zIndex: 13 }}>
          <DarkTechSalesman
            height={850}
            outfit="emeraldPolo"
            expression="proCoach"
            gesture="openPalm"
            isTalking={frame >= 16 && frame <= 405}
            rimColor="#10B981"
          />
        </div>

        <DarkGlassReflectiveCounter panX={10} accentColor="#10B981" />
      </div>

      {/* Emerald Whip Glow Sweep Edge */}
      {wipeProg > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${wipeProg}%`,
            width: 32,
            backgroundColor: "#10B981",
            boxShadow: "0 0 60px #10B981",
            zIndex: 30,
          }}
        />
      ) : null}

      {/* Bold Kinetic Headline */}
      <div
        style={{
          position: "absolute",
          top: 330,
          left: "50%",
          width: 900,
          transform: `translateX(-50%) scale(${headPop})`,
          backgroundColor: "rgba(6, 78, 59, 0.92)",
          border: "3px solid #34D399",
          borderRadius: 26,
          padding: "18px 30px",
          textAlign: "center",
          boxShadow: "0 0 42px rgba(16, 185, 129, 0.45)",
          zIndex: 25,
        }}
      >
        <span style={{ fontFamily: poppinsFont, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
          PRICE WAHI… <span style={{ color: "#FFD43B" }}>BAS FRAMING BADLO! ⚡</span>
        </span>
      </div>

      {/* Sub-beat Shift at 205f so never static > 1.8s */}
      {frame >= 205 ? (
        <div
          style={{
            position: "absolute",
            top: 465,
            left: "50%",
            transform: `translateX(-50%) scale(${subPop})`,
            backgroundColor: "rgba(7, 11, 20, 0.92)",
            border: "2.5px solid #FFD43B",
            borderRadius: 999,
            padding: "12px 30px",
            zIndex: 26,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 28, fontWeight: 800, color: "#FFD43B" }}>
            Same Value ➔ Pro Counter Psychology 🎯
          </span>
        </div>
      ) : null}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 6 (1340–1536f): Holographic Card Tap -> "Base Exchange Value — ₹4,000"
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat6BaseRate: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.06]);
  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: RIG_SPRING });
  // Word Sync: "base rate 4 hazaar" hits around relative frame 98
  const line1Pop = spring({ frame: Math.max(0, frame - 96), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})`, transformOrigin: "45% 55%" }}>
        <DarkTechShowroomBackdrop panX={-8} mood="emerald" />

        <div style={{ position: "absolute", left: 10, bottom: 205, zIndex: 13 }}>
          <DarkTechSalesman
            height={800}
            outfit="emeraldPolo"
            expression="proCoach"
            gesture="tapHolo"
            isTalking={frame >= 10 && frame <= 185}
            rimColor="#38BDF8"
          />
        </div>

        <DarkGlassReflectiveCounter panX={-8} accentColor="#38BDF8" />
      </div>

      {/* Floating Holographic Glass Valuation Card */}
      <div
        style={{
          position: "absolute",
          top: 345,
          right: 44,
          width: 585,
          transform: `scale(${cardPop})`,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          backdropFilter: "blur(16px)",
          border: "2.5px solid rgba(56, 189, 248, 0.55)",
          borderRadius: 28,
          padding: "24px 28px",
          boxShadow: "0 24px 54px rgba(0, 0, 0, 0.55), 0 0 36px rgba(56, 189, 248, 0.2)",
          zIndex: 25,
        }}
      >
        <div
          style={{
            fontFamily: poppinsFont,
            fontSize: 20,
            fontWeight: 800,
            color: "#38BDF8",
            letterSpacing: "0.08em",
            marginBottom: 14,
          }}
        >
          HOLOGRAPHIC VALUATION
        </div>

        <div
          style={{
            opacity: line1Pop,
            transform: `translateY(${interpolate(line1Pop, [0, 1], [16, 0])}px)`,
            backgroundColor: "rgba(51, 65, 85, 0.72)",
            border: "2px solid #94A3B8",
            borderRadius: 18,
            padding: "16px 22px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 25, fontWeight: 800, color: "#E2E8F0" }}>
            Base Exchange Value
          </span>
          <span style={{ fontFamily: poppinsFont, fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
            ₹4,000
          </span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 7 (1536–1770f): "+ Brand Exchange Bonus — ₹2,000 ✨" Drops & Locks
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat7BonusDrop: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.06]);
  // Word Sync: "2 hazaar ka brand exchange bonus" hits ~64f
  const bonusDrop = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: SNAP_SPRING,
  });
  const dropY = interpolate(bonusDrop, [0, 1], [-120, 0]);
  const customerHooked = frame >= 76;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})`, transformOrigin: "50% 56%" }}>
        <DarkTechShowroomBackdrop panX={10} mood="emerald" />

        <div style={{ position: "absolute", left: 10, bottom: 205, zIndex: 13 }}>
          <DarkTechSalesman
            height={770}
            outfit="emeraldPolo"
            expression="proCoach"
            gesture="openPalm"
            isTalking={frame >= 10 && frame <= 220}
            rimColor="#10B981"
          />
        </div>

        <div style={{ position: "absolute", right: 10, bottom: 205, zIndex: 12 }}>
          <DarkTechCustomer
            height={760}
            expression={customerHooked ? "interested" : "hopeful"}
            phoneProp="oldPhone"
            gesture={customerHooked ? "leanIn" : "idle"}
            rimColor="#FFD43B"
          />
        </div>

        <DarkGlassReflectiveCounter panX={10} accentColor="#10B981" />
      </div>

      {/* Centered Stacked Valuation Card Above Both Characters */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: "50%",
          width: 900,
          transform: "translateX(-50%)",
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          backdropFilter: "blur(16px)",
          border: "2.5px solid rgba(16, 185, 129, 0.55)",
          borderRadius: 28,
          padding: "20px 26px",
          boxShadow: "0 24px 54px rgba(0, 0, 0, 0.58)",
          zIndex: 25,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(51, 65, 85, 0.72)",
            border: "2px solid #94A3B8",
            borderRadius: 16,
            padding: "12px 22px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 27, fontWeight: 800, color: "#E2E8F0" }}>
            Base Exchange Value
          </span>
          <span style={{ fontFamily: poppinsFont, fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
            ₹4,000
          </span>
        </div>

        {frame >= 62 ? (
          <div
            style={{
              transform: `translateY(${dropY}px) scale(${bonusDrop})`,
              background: "linear-gradient(90deg, #065F46 0%, #16A34A 100%)",
              border: "3px solid #FFD43B",
              borderRadius: 18,
              padding: "14px 22px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 0 34px rgba(16, 185, 129, 0.55)",
            }}
          >
            <span style={{ fontFamily: poppinsFont, fontSize: 28, fontWeight: 900, color: "#FEF08A" }}>
              + Brand Exchange Bonus ✨
            </span>
            <span style={{ fontFamily: poppinsFont, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
              ₹2,000
            </span>
          </div>
        ) : null}
      </div>

      <CartoonSparkles startFrame={72} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 8 (1770–1978f): Merge Count-Up ₹4,000 -> ₹6,000! + Happy Customer
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat8SixThousandTotal: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07]);
  // Word Sync: "seedha 6 hazaar sasta" hits ~86f
  const countNum = Math.round(
    interpolate(frame, [80, 132], [4000, 6000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_CINEMA,
    }),
  );
  const totalPop = spring({ frame: Math.max(0, frame - 78), fps, config: SNAP_SPRING });
  const sweepX = interpolate(frame, [88, 150], [-200, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})`, transformOrigin: "50% 56%" }}>
        <DarkTechShowroomBackdrop panX={-6} mood="emerald" />

        <div style={{ position: "absolute", left: 165, bottom: 195, zIndex: 13 }}>
          <DarkTechCustomer
            height={850}
            expression="happy"
            phoneProp="newPhone"
            gesture="thumbsUp"
            rimColor="#10B981"
          />
        </div>

        <DarkGlassReflectiveCounter panX={-6} accentColor="#10B981" />
      </div>

      {/* Golden-Emerald TOTAL OFF ₹6,000! ✅ Bar */}
      <div
        style={{
          position: "absolute",
          top: 345,
          left: "50%",
          width: 890,
          transform: `translateX(-50%) scale(${frame >= 78 ? totalPop : 0.94})`,
          background: "linear-gradient(90deg, #047857 0%, #10B981 55%, #D97706 100%)",
          border: "5px solid #FFD43B",
          borderRadius: 28,
          padding: "22px 34px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 0 54px rgba(16, 185, 129, 0.65)",
          overflow: "hidden",
          zIndex: 26,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -30,
            left: sweepX,
            width: 110,
            height: 220,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
            transform: "rotate(20deg)",
          }}
        />
        <span style={{ fontFamily: poppinsFont, fontSize: 36, fontWeight: 900, color: "#FFFFFF" }}>
          TOTAL OFF ✅
        </span>
        <span style={{ fontFamily: poppinsFont, fontSize: 64, fontWeight: 900, color: "#FFD43B" }}>
          ₹{countNum.toLocaleString("en-IN")}!
        </span>
      </div>

      <CartoonSparkles startFrame={86} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 9 (1978–2538f): Deal Saved Split Badge -> ShopSignal Coaching Tip 💡
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat9ShopSignalCoach: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale =
    frame < 240
      ? interpolate(frame, [0, 240], [1.0, 1.05])
      : interpolate(frame, [240, durationInFrames], [1.05, 1.1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const topBadgePop = spring({ frame: Math.max(0, frame - 10), fps, config: SNAP_SPRING });
  // Sub-beat shift at 205f ("Yahi asli counter psychology hai")
  const psychPop = spring({ frame: Math.max(0, frame - 205), fps, config: SNAP_SPRING });
  // Word Sync: "ShopSignal" hits around relative frame 380f
  const tipPop = spring({ frame: Math.max(0, frame - 375), fps, config: SNAP_SPRING });
  const logoPulse = 1 + Math.sin(frame * 0.14) * 0.04;

  const isTipStage = frame >= 370;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})`, transformOrigin: "50% 54%" }}>
        <DarkTechShowroomBackdrop
          panX={interpolate(frame, [0, durationInFrames], [-10, 10])}
          mood={isTipStage ? "coach" : "emerald"}
        />

        {!isTipStage ? (
          <>
            <div style={{ position: "absolute", left: 10, bottom: 205, zIndex: 13 }}>
              <DarkTechSalesman
                height={770}
                outfit="emeraldPolo"
                expression="proCoach"
                gesture="welcoming"
                isTalking={frame >= 10 && frame <= 368}
                rimColor="#10B981"
              />
            </div>
            <div style={{ position: "absolute", right: 10, bottom: 205, zIndex: 12 }}>
              <DarkTechCustomer
                height={760}
                expression="happy"
                phoneProp="newPhone"
                gesture="thumbsUp"
                rimColor="#34D399"
              />
            </div>
          </>
        ) : (
          <div style={{ position: "absolute", left: 165, bottom: 195, zIndex: 13 }}>
            <DarkTechSalesman
              height={810}
              outfit="emeraldPolo"
              expression="welcoming"
              gesture="openPalm"
              isTalking={true}
              rimColor="#34D399"
            />
          </div>
        )}

        <DarkGlassReflectiveCounter panX={0} accentColor="#10B981" />
      </div>

      {/* Top Split Badge */}
      <div
        style={{
          position: "absolute",
          top: 325,
          left: "50%",
          transform: `translateX(-50%) scale(${topBadgePop})`,
          backgroundColor: "rgba(6, 78, 59, 0.94)",
          border: "3px solid #34D399",
          borderRadius: 999,
          padding: "12px 30px",
          zIndex: 25,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ fontFamily: poppinsFont, fontSize: 27, fontWeight: 900, color: "#FFFFFF" }}>
          Same Price • Better Framing • <span style={{ color: "#FFD43B" }}>Deal Saved ✅</span>
        </span>
      </div>

      {/* Mid-beat Sub-card (205–370f) */}
      {frame >= 205 && !isTipStage ? (
        <div
          style={{
            position: "absolute",
            top: 430,
            left: "50%",
            transform: `translateX(-50%) scale(${psychPop})`,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            border: "2.5px solid #FFD43B",
            borderRadius: 24,
            padding: "16px 32px",
            zIndex: 26,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 32, fontWeight: 900, color: "#FFD43B" }}>
            🧠 Real Counter Psychology
          </span>
        </div>
      ) : null}

      {/* ShopSignal Coaching Tip 💡 Glass Card on "ShopSignal" */}
      {isTipStage ? (
        <div
          style={{
            position: "absolute",
            top: 430,
            left: "50%",
            width: 840,
            transform: `translateX(-50%) scale(${tipPop})`,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            backdropFilter: "blur(18px)",
            border: "3px solid #10B981",
            borderRadius: 30,
            padding: "24px 32px",
            display: "flex",
            alignItems: "center",
            gap: 24,
            boxShadow: "0 0 50px rgba(16, 185, 129, 0.48)",
            zIndex: 27,
          }}
        >
          <Img
            src={staticFile("shopsignal-logo.png")}
            style={{
              width: 94,
              height: 94,
              objectFit: "contain",
              borderRadius: 20,
              transform: `scale(${logoPulse})`,
            }}
          />
          <div>
            <div style={{ fontFamily: poppinsFont, fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
              ShopSignal Coaching Tip 💡
            </div>
            <div style={{ fontFamily: poppinsFont, fontSize: 24, fontWeight: 800, color: "#34D399" }}>
              30-Sec Counter Psychology
            </div>
          </div>
        </div>
      ) : null}

      <CartoonSparkles startFrame={375} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Beat 10 (2538–3060f): Bouncing Paper-Plane Share -> Follow @shopsignalai
// ─────────────────────────────────────────────────────────────────────────────
export const ExchangeBeat10Outro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.05]);
  const sharePop = spring({ frame: Math.max(0, frame - 10), fps, config: SNAP_SPRING });
  const planeBob = Math.sin(frame * 0.14) * 10;
  // "@shopsignalai ko follow" hits around relative frame 242f
  const isFollowStage = frame >= 242;
  const followLogoPop = spring({
    frame: Math.max(0, frame - 242),
    fps,
    config: RIG_SPRING,
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${camScale})` }}>
        <DarkTechShowroomBackdrop panX={0} mood="coach" blurred={true} />
        {!isFollowStage ? (
          <div style={{ position: "absolute", left: 265, bottom: 230, zIndex: 13 }}>
            <DarkTechSalesman
              height={700}
              outfit="emeraldPolo"
              expression="welcoming"
              gesture="welcoming"
              isTalking={true}
              rimColor="#10B981"
            />
          </div>
        ) : null}
        <DarkGlassReflectiveCounter panX={0} accentColor="#10B981" />
      </div>

      {/* Stage 1 (0–242f): Bouncing Paper-Plane Share Card */}
      {!isFollowStage ? (
        <div
          style={{
            position: "absolute",
            top: 380 + planeBob * 0.5,
            left: "50%",
            width: 890,
            transform: `translateX(-50%) scale(${sharePop})`,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            backdropFilter: "blur(16px)",
            border: "3px solid #34D399",
            borderRadius: 30,
            padding: "24px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            boxShadow: "0 0 46px rgba(16, 185, 129, 0.4)",
            zIndex: 26,
          }}
        >
          <svg
            width="72"
            height="72"
            viewBox="0 0 64 64"
            style={{ transform: `translateY(${planeBob * 0.6}px)`, flexShrink: 0 }}
          >
            <defs>
              <linearGradient id={`${uid}-dm`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#FFD43B" />
              </linearGradient>
            </defs>
            <polygon points="6,32 58,8 42,56 28,38" fill={`url(#${uid}-dm)`} stroke="#020617" strokeWidth="3.2" />
            <line x1="28" y1="38" x2="58" y2="8" stroke="#020617" strokeWidth="2.8" />
          </svg>
          <span style={{ fontFamily: poppinsFont, fontSize: 34, fontWeight: 900, color: "#FFFFFF", lineHeight: 1.25 }}>
            📤 Apne showroom / mobile shop dost ko bhejo!
          </span>
        </div>
      ) : null}

      {/* Stage 2 (242–522f): Centered Glowing ShopSignal Logo + Follow Pill */}
      {isFollowStage ? (
        <div
          style={{
            position: "absolute",
            top: 430,
            left: "50%",
            transform: `translateX(-50%) scale(${followLogoPop})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            zIndex: 27,
          }}
        >
          <div
            style={{
              padding: 28,
              borderRadius: 44,
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              border: "3px solid rgba(52, 211, 153, 0.7)",
              boxShadow: "0 0 70px rgba(16, 185, 129, 0.55)",
            }}
          >
            <Img
              src={staticFile("shopsignal-logo.png")}
              style={{ width: 220, height: 220, objectFit: "contain", borderRadius: 32 }}
            />
          </div>

          <div
            style={{
              fontFamily: poppinsFont,
              fontSize: 52,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
            }}
          >
            ShopSignal
          </div>

          <div
            style={{
              background: "linear-gradient(90deg, #10B981 0%, #059669 100%)",
              border: "4px solid #FFD43B",
              borderRadius: 999,
              padding: "16px 46px",
              boxShadow: "0 0 42px rgba(16, 185, 129, 0.55)",
            }}
          >
            <span style={{ fontFamily: poppinsFont, fontSize: 36, fontWeight: 900, color: "#FFFFFF" }}>
              Follow <span style={{ color: "#FFD43B" }}>@shopsignalai</span>
            </span>
          </div>
        </div>
      ) : null}

      <CartoonSparkles startFrame={248} />
    </div>
  );
};
