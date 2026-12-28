import React, { useId } from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { poppinsFont, sansFont } from "../fonts";
import { CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import {
  CheckoutZoneBackdrop,
  EditorialMistakesBackdrop,
  RivalStreetWindowBackdrop,
  SideAngleCounterBackdrop,
  StudioSunburstEndBackdrop,
} from "./Part6MultiLocations";
import {
  ForegroundMarbleCounter,
  Showroom25DBackdrop,
} from "./Showroom25DBackdrop";
import { ProSalesman25D, SmartCustomer25D } from "./Showroom25DCharacters";

const SNAP_SPRING = { damping: 12, stiffness: 180 };
const SMOOTH_SPRING = { damping: 14, stiffness: 140 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–110f): Close-Up Customer + Rival Ad Phone + Blurred "SALE" Outside
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const shakeX = frame < 14 ? Math.sin(frame * 2.5) * (14 - frame) * 0.6 : 0;

  const bubblePop = spring({ frame: Math.max(0, frame - 8), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${shakeX}px) scale(${camScale})`,
          transformOrigin: "45% 58%",
        }}
      >
        <RivalStreetWindowBackdrop panX={18} />

        {/* Zoomed-In Close-Up Customer Holding Smartphone Showing "₹500 SASTA" */}
        <div style={{ position: "absolute", left: 105, bottom: 375, zIndex: 12, opacity: 1 }}>
          <SmartCustomer25D
            height={920}
            expression="bargaining"
            isTalking={frame >= 4 && frame <= 102}
            holdingPhone={true}
            rivalAdPhone={true}
          />
        </div>

        <ForegroundMarbleCounter panX={18} />
      </div>

      {/* Crisp Comic Speech Bubble */}
      <div
        style={{
          position: "absolute",
          top: 325,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "flex-start",
          zIndex: 25,
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: "5px solid #111827",
            borderRadius: "34px 34px 34px 10px",
            padding: "20px 34px",
            boxShadow: "0 14px 0 #111827, 0 24px 48px rgba(15, 23, 42, 0.28)",
            opacity: bubblePop,
            transform: `scale(${bubblePop})`,
            transformOrigin: "bottom left",
          }}
        >
          <div style={{ fontFamily: poppinsFont, fontSize: 42, fontWeight: 900, color: "#111827" }}>
            “Saamne wala{" "}
            <span style={{ color: "#DC2626" }}>₹500 sasta!</span>”
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (110–353f): Editorial Graphic Cut-Away (NO Characters) + Whip-Wipe
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene2Mistakes: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy horizontal whip-wipe entrance
  const whipX = interpolate(frame, [0, 8], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const c1Delay = Math.round((44 / 243) * durationInFrames);
  const c2Delay = Math.round((118 / 243) * durationInFrames);
  const pillDelay = Math.round((176 / 243) * durationInFrames);

  const c1Pop = spring({ frame: Math.max(0, frame - c1Delay), fps, config: SNAP_SPRING });
  const c2Pop = spring({ frame: Math.max(0, frame - c2Delay), fps, config: SNAP_SPRING });
  const pillPop = spring({ frame: Math.max(0, frame - pillDelay), fps, config: SNAP_SPRING });

  const shatterT = interpolate(frame, [c1Delay + 14, c1Delay + 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shieldCrack = interpolate(frame, [c2Delay + 12, c2Delay + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        fontFamily: sansFont,
        transform: `translateX(${whipX}px)`,
      }}
    >
      <EditorialMistakesBackdrop />

      {/* Dual Editorial Cards Stacked Cleanly Above Bottom Captions */}
      <div
        style={{
          position: "absolute",
          top: 335,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          zIndex: 20,
        }}
      >
        {/* Card 1: Rate Girana + Falling Arrow & Shattering -₹500 Coin */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: "5px solid #111827",
            borderRadius: 34,
            padding: "30px 34px",
            boxShadow: "0 14px 0 #111827, 0 26px 50px rgba(220, 38, 38, 0.22)",
            opacity: c1Pop,
            transform: `translateX(${interpolate(c1Pop, [0, 1], [-55, 0])}px) scale(${c1Pop})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#DC2626", letterSpacing: "0.08em", marginBottom: 6 }}>
              MISTAKE 01
            </div>
            <div style={{ fontFamily: poppinsFont, fontSize: 44, fontWeight: 900, color: "#111827" }}>
              ❌ Rate Girana
            </div>
          </div>

          {/* Animated Falling Profit Arrow + Shattering -₹500 Coin */}
          <svg width="170" height="140" viewBox="0 0 170 140">
            {/* Falling Red Profit Arrow */}
            <path
              d={`M20 28 L65 66 L95 54 L144 ${64 + shatterT * 46}`}
              stroke="#EF4444"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <polygon
              points={`148,${72 + shatterT * 46} 122,${66 + shatterT * 46} 138,${44 + shatterT * 46}`}
              fill="#EF4444"
            />
            {/* -₹500 Coin Shattering Into Pieces */}
            <g transform={`translate(${-shatterT * 10} ${-shatterT * 8})`}>
              <circle cx="72" cy="88" r="34" fill="#FEE2E2" stroke="#DC2626" strokeWidth="4.5" />
              <text x="72" y="97" textAnchor="middle" fill="#DC2626" fontSize="22" fontWeight="900" fontFamily="sans-serif">
                -₹500
              </text>
            </g>
            {shatterT > 0.1 && (
              <>
                <polygon points={`${112 + shatterT * 18},${50 - shatterT * 14} ${124 + shatterT * 18},${56 - shatterT * 14} ${116 + shatterT * 18},${68 - shatterT * 14}`} fill="#EF4444" opacity={1 - shatterT * 0.4} />
                <polygon points={`${34 - shatterT * 16},${106 + shatterT * 16} ${46 - shatterT * 16},${112 + shatterT * 16} ${36 - shatterT * 16},${124 + shatterT * 16}`} fill="#EF4444" opacity={1 - shatterT * 0.4} />
              </>
            )}
          </svg>
        </div>

        {/* Card 2: Padosi ki Burai + Cracked Trust Shield */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: "5px solid #111827",
            borderRadius: 34,
            padding: "30px 34px",
            boxShadow: "0 14px 0 #111827, 0 26px 50px rgba(220, 38, 38, 0.22)",
            opacity: c2Pop,
            transform: `translateX(${interpolate(c2Pop, [0, 1], [55, 0])}px) scale(${c2Pop})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#DC2626", letterSpacing: "0.08em", marginBottom: 6 }}>
              MISTAKE 02
            </div>
            <div style={{ fontFamily: poppinsFont, fontSize: 44, fontWeight: 900, color: "#111827" }}>
              ❌ Padosi ki Burai
            </div>
          </div>

          {/* Animated Cracked Trust Shield */}
          <svg width="150" height="140" viewBox="0 0 150 140">
            <path
              d="M75 14 L126 34 V72 C126 104 102 122 75 130 C48 122 24 104 24 72 V34 Z"
              fill="#FEE2E2"
              stroke="#111827"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {shieldCrack > 0 && (
              <path
                d="M76 24 L62 56 L84 68 L66 102 L78 122"
                stroke="#DC2626"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                strokeDasharray="140"
                strokeDashoffset={140 * (1 - shieldCrack)}
              />
            )}
          </svg>
        </div>

        {/* Bold Bottom Pill */}
        <div
          style={{
            alignSelf: "center",
            marginTop: 6,
            backgroundColor: "#DC2626",
            border: "5px solid #111827",
            borderRadius: 999,
            padding: "18px 46px",
            boxShadow: "0 12px 0 #111827, 0 22px 44px rgba(220, 38, 38, 0.4)",
            opacity: pillPop,
            transform: `scale(${pillPop})`,
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 36, fontWeight: 900, color: "#FFFFFF" }}>
            80% SALESMEN KA NUKSAAN
          </span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (353–511f): Smart Shift — Over-the-Shoulder Hero Shot + SIRF 2 SAWAAL 👇
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene3Rehook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Quick zoom-out reveal back into showroom
  const camScale = interpolate(frame, [0, 34], [1.18, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const badgeDelay = Math.round((68 / 158) * durationInFrames);
  const badgePop = spring({
    frame: Math.max(0, frame - badgeDelay),
    fps,
    config: SNAP_SPRING,
  });
  const fingerBounce = Math.sin(frame * 0.34) * 6;
  const leanIn = interpolate(frame, [10, 40], [0, -1.5], {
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
          transform: `scale(${camScale})`,
          transformOrigin: "62% 56%",
        }}
      >
        <SideAngleCounterBackdrop />

        {/* Out-of-Focus Customer OTS Shoulder Silhouette in Lower-Left Foreground */}
        <div
          style={{
            position: "absolute",
            left: -130,
            bottom: 290,
            zIndex: 18,
            filter: "blur(5px)",
            opacity: 0.72,
            pointerEvents: "none",
          }}
        >
          <svg width="460" height="580" viewBox="0 0 460 580">
            <ellipse cx="185" cy="145" rx="95" ry="110" fill="#0F172A" />
            <path d="M10 340 C40 250 320 250 390 360 L430 580 H0 Z" fill="#1E293B" />
          </svg>
        </div>

        {/* Hero Salesman Leaning In Slightly w/ One Finger Raised */}
        <div
          style={{
            position: "absolute",
            right: 70,
            bottom: 375,
            zIndex: 14,
            opacity: 1,
            transform: `rotate(${leanIn}deg)`,
            transformOrigin: "bottom center",
          }}
        >
          <ProSalesman25D
            height={880}
            pose="oneFinger"
            expression="smile"
            isTalking={false}
          />
        </div>

        <ForegroundMarbleCounter panX={0} />
      </div>

      {/* Bold Yellow Sticker Pill */}
      <div
        style={{
          position: "absolute",
          top: 345,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "center",
          zIndex: 25,
        }}
      >
        <div
          style={{
            backgroundColor: "#FFD43B",
            border: "5px solid #111827",
            borderRadius: 999,
            padding: "20px 48px",
            boxShadow: "0 12px 0 #111827, 0 24px 60px rgba(255, 212, 59, 0.55)",
            opacity: badgePop,
            transform: `scale(${badgePop}) rotate(-1.5deg)`,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 44, fontWeight: 900, color: "#111827" }}>
            SIRF 2 SAWAAL
          </span>
          <span style={{ display: "inline-block", fontSize: 44, transform: `translateY(${fingerBounce}px)` }}>
            👇
          </span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (511–764f): Question 1 — Diagonal Split-Panel Showroom Cut
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene4Question1: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, "");

  // Clean diagonal wipe entrance
  const wipeProg = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const haanDelay = Math.round((198 / 253) * durationInFrames); // right before "Haan!"
  const q1Pop = spring({ frame: Math.max(0, frame - 8), fps, config: SMOOTH_SPRING });
  const haanPop = spring({ frame: Math.max(0, frame - haanDelay), fps, config: SNAP_SPRING });

  const salesmanTalking = frame >= 30 && frame <= 188;
  const customerTalking = frame >= 220 && frame <= 248;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        fontFamily: sansFont,
        clipPath: `polygon(0 0, ${wipeProg * 165}% 0, ${Math.max(0, wipeProg * 165 - 45)}% 100%, 0 100%)`,
      }}
    >
      {/* Top-Left Diagonal Panel: Sunlit Showroom + Tightly Framed Salesman */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: "polygon(0 0, 100% 0, 100% 42%, 0 58%)",
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <Showroom25DBackdrop panX={20} mood="daylight" />
        <div style={{ position: "absolute", left: 38, top: 325, zIndex: 12, opacity: 1 }}>
          <ProSalesman25D
            height={720}
            pose="openExplain"
            expression="smile"
            isTalking={salesmanTalking}
          />
        </div>
      </div>

      {/* Bottom-Right Diagonal Panel: Crisp Emerald/Sky Backdrop + Tightly Framed Customer */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: "polygon(0 58%, 100% 42%, 100% 100%, 0 100%)",
          background: "linear-gradient(155deg, #EFF6FF 0%, #DBEAFE 55%, #E0F2FE 100%)",
          overflow: "hidden",
          zIndex: 2,
        }}
      >
        {/* Subtle Counter Horizon Floor Band Keeping Bottom Captions Clean */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 410,
            background: "linear-gradient(180deg, #F8FAFC 0%, #CBD5E1 100%)",
            borderTop: "5px solid #111827",
            zIndex: 18,
          }}
        />

        <div style={{ position: "absolute", right: 32, bottom: 375, zIndex: 12, opacity: 1 }}>
          <SmartCustomer25D
            height={760}
            expression={frame >= haanDelay ? "smiling" : "surprised"}
            isTalking={customerTalking}
            holdingPhone={false}
            nod={frame >= haanDelay}
          />
        </div>
      </div>

      {/* Crisp Diagonal Split Divider Line */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }}
      >
        <defs>
          <linearGradient id={`${uid}-splitStroke`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>
        </defs>
        <line x1="0" y1="1114" x2="1080" y2="806" stroke="#111827" strokeWidth="18" />
        <line x1="0" y1="1114" x2="1080" y2="806" stroke={`url(#${uid}-splitStroke)`} strokeWidth="7" />
      </svg>

      {/* Frosted Q1 Card Floating in Upper-Right Clear Zone */}
      <div
        style={{
          position: "absolute",
          top: 330,
          right: 54,
          width: 525,
          backgroundColor: "rgba(15, 23, 42, 0.94)",
          border: "4.5px solid #38BDF8",
          borderRadius: 28,
          padding: "22px 26px",
          boxShadow: "0 20px 48px rgba(15, 23, 42, 0.38)",
          opacity: q1Pop,
          transform: `translateY(${interpolate(q1Pop, [0, 1], [24, 0])}px) scale(${q1Pop})`,
          zIndex: 26,
        }}
      >
        <div style={{ fontSize: 21, fontWeight: 900, color: "#7DD3FC", marginBottom: 6 }}>
          QUESTION 01
        </div>
        <div style={{ fontFamily: poppinsFont, fontSize: 31, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.26 }}>
          “Agar main bhi ₹500 kam kar doon, toh mujhse loge?”
        </div>
      </div>

      {/* Emerald "Haan!" ✅ Badge Snapping Beside Customer */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 1135,
          backgroundColor: "#16A34A",
          border: "5px solid #111827",
          borderRadius: 999,
          padding: "16px 42px",
          boxShadow: "0 12px 0 #111827, 0 22px 44px rgba(22, 163, 74, 0.45)",
          opacity: haanPop,
          transform: `scale(${haanPop})`,
          zIndex: 26,
        }}
      >
        <span style={{ fontFamily: poppinsFont, fontSize: 40, fontWeight: 900, color: "#FFFFFF" }}>
          “Haan!” ✅
        </span>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 5 (764–1118f): Question 2 — Bright Checkout Zone + Customer Smile Close-Up
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene5Question2: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scale-through glow transition
  const transScale = interpolate(frame, [0, 16], [1.14, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [0, durationInFrames], [-16, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const savedDelay = Math.round((224 / 354) * durationInFrames); // right around ₹500 bach jayenge!
  const q2Pop = spring({ frame: Math.max(0, frame - 8), fps, config: SMOOTH_SPRING });
  const savedPop = spring({ frame: Math.max(0, frame - savedDelay), fps, config: SNAP_SPRING });

  const customerTalking = frame >= 182 && frame <= 286;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${transScale})`,
          transformOrigin: "center center",
        }}
      >
        <CheckoutZoneBackdrop panX={panX} />
        <CartoonSparkles startFrame={savedDelay} />

        {/* Close-Up Customer Smiling & Nodding Happily in Checkout Zone */}
        <div style={{ position: "absolute", left: 265, bottom: 375, zIndex: 12, opacity: 1 }}>
          <SmartCustomer25D
            height={860}
            expression="smiling"
            isTalking={customerTalking}
            holdingPhone={false}
            nod={true}
          />
        </div>

        <ForegroundMarbleCounter panX={panX} />
      </div>

      {/* Frosted Q2 Card + Flying ₹500 SAVED Badge Above Customer Head */}
      <div
        style={{
          position: "absolute",
          top: 325,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          zIndex: 25,
        }}
      >
        <div
          style={{
            width: "100%",
            backgroundColor: "rgba(15, 23, 42, 0.94)",
            border: "4.5px solid #F59E0B",
            borderRadius: 28,
            padding: "22px 30px",
            boxShadow: "0 20px 48px rgba(15, 23, 42, 0.35)",
            opacity: q2Pop,
            transform: `translateY(${interpolate(q2Pop, [0, 1], [24, 0])}px) scale(${q2Pop})`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: "#FBBF24", marginBottom: 6 }}>
            QUESTION 02
          </div>
          <div style={{ fontFamily: poppinsFont, fontSize: 33, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
            “Toh fir aap mujhse hi kyun lena chahte hain?”
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#16A34A",
            border: "5px solid #111827",
            borderRadius: 999,
            padding: "14px 44px",
            boxShadow: "0 10px 0 #111827, 0 22px 46px rgba(22, 163, 74, 0.45)",
            opacity: savedPop,
            transform: `translateY(${interpolate(savedPop, [0, 1], [45, 0])}px) scale(${savedPop})`,
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
            ₹500 SAVED! 💰
          </span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 6 (1118–1396f): Clean Bright Studio End-Card + Share + Comment "SCRIPT"
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene6Outro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Bright radial sunburst wipe entrance
  const burstR = interpolate(frame, [0, 12], [12, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const ctaDelay = Math.round((130 / 278) * durationInFrames);
  const sharePop = spring({ frame: Math.max(0, frame - 8), fps, config: SNAP_SPRING });
  const ctaPop = spring({ frame: Math.max(0, frame - ctaDelay), fps, config: SNAP_SPRING });
  const ctaPulse = 1 + Math.sin(frame * 0.24) * 0.03;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        fontFamily: sansFont,
        clipPath: `circle(${burstR}% at 50% 45%)`,
      }}
    >
      <StudioSunburstEndBackdrop />
      <CartoonSparkles startFrame={14} />

      {/* Salesman Giving Confident Thumbs-Up in Bottom-Right Corner */}
      <div style={{ position: "absolute", right: 20, bottom: 392, zIndex: 14, opacity: 1 }}>
        <ProSalesman25D
          height={700}
          pose="thumbsUp"
          expression="smile"
          isTalking={false}
        />
      </div>

      {/* Top Bouncing Share Pill */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "center",
          zIndex: 25,
        }}
      >
        <div
          style={{
            backgroundColor: "#ECFDF5",
            border: "5px solid #16A34A",
            borderRadius: 28,
            padding: "18px 28px",
            boxShadow: "0 10px 0 #111827, 0 22px 44px rgba(22, 163, 74, 0.3)",
            opacity: sharePop,
            transform: `scale(${sharePop})`,
            textAlign: "center",
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 31, fontWeight: 900, color: "#065F46" }}>
            📤 Us salesman dost ko bhejo jo rate gira deta hai!
          </span>
        </div>
      </div>

      {/* Bold SCRIPT Comment Magnet Card Cleanly Framed Beside Salesman */}
      <div
        style={{
          position: "absolute",
          top: 545,
          left: 55,
          width: 550,
          backgroundColor: "#0F172A",
          border: "5px solid #FFD43B",
          borderRadius: 32,
          padding: "26px 28px",
          textAlign: "center",
          boxShadow: "0 14px 0 #111827, 0 26px 56px rgba(15, 23, 42, 0.45)",
          opacity: ctaPop,
          transform: `translateY(${interpolate(ctaPop, [0, 1], [54, 0])}px) scale(${ctaPop * ctaPulse})`,
          zIndex: 26,
        }}
      >
        <div style={{ fontFamily: poppinsFont, fontSize: 38, fontWeight: 900, color: "#FFD43B", lineHeight: 1.15 }}>
          Comment “SCRIPT” 👇
        </div>
        <div style={{ fontSize: 25, fontWeight: 800, color: "#FFFFFF", marginTop: 10 }}>
          10 Killer Replies PDF (FREE)
        </div>
      </div>
    </div>
  );
};
