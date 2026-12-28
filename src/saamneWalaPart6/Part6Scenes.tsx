import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { poppinsFont, sansFont } from "../fonts";
import { CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import {
  ForegroundMarbleCounter,
  Showroom25DBackdrop,
} from "./Showroom25DBackdrop";
import { ProSalesman25D, SmartCustomer25D } from "./Showroom25DCharacters";

const SNAP_SPRING = { damping: 12, stiffness: 180 };
const SMOOTH_SPRING = { damping: 14, stiffness: 140 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–110f): Direct Hook — Punch-in Zoom + Comic Speech Bubble + -₹500 Drop
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const shakeX = frame < 14 ? Math.sin(frame * 2.5) * (14 - frame) * 0.55 : 0;

  const bubblePop = spring({ frame: Math.max(0, frame - 8), fps, config: SNAP_SPRING });
  const priceTagPop = spring({ frame: Math.max(0, frame - 42), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${shakeX}px) scale(${camScale})`,
          transformOrigin: "45% 62%",
        }}
      >
        <Showroom25DBackdrop panX={24} mood="daylight" />

        {/* Waist-Up Foreground Characters Masked Cleanly Behind Marble Counter (bottom: 382px) */}
        <div style={{ position: "absolute", left: 48, bottom: 382, zIndex: 12, opacity: 1 }}>
          <SmartCustomer25D
            height={740}
            expression="bargaining"
            isTalking={frame >= 4 && frame <= 102}
            holdingPhone={true}
          />
        </div>

        <div style={{ position: "absolute", right: 28, bottom: 382, zIndex: 12, opacity: 1 }}>
          <ProSalesman25D
            height={760}
            pose="worried"
            expression="worried"
            isTalking={false}
          />
        </div>

        <ForegroundMarbleCounter panX={24} />
      </div>

      {/* Crisp Comic Speech Bubble + Dropping Red -₹500 Tag in Upper Safe Zone */}
      <div
        style={{
          position: "absolute",
          top: 330,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
          zIndex: 25,
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: "5px solid #111827",
            borderRadius: "34px 34px 34px 10px",
            padding: "20px 34px",
            boxShadow: "0 16px 0 #111827, 0 24px 48px rgba(15, 23, 42, 0.28)",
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

        <div
          style={{
            alignSelf: "flex-end",
            marginRight: 40,
            backgroundColor: "#EF4444",
            border: "5px solid #111827",
            borderRadius: 24,
            padding: "14px 34px",
            boxShadow: "0 12px 0 #111827, 0 22px 44px rgba(239, 68, 68, 0.45)",
            opacity: priceTagPop,
            transform: `translateY(${interpolate(priceTagPop, [0, 1], [-80, 0])}px) rotate(-5deg) scale(${priceTagPop})`,
          }}
        >
          <span style={{ fontFamily: poppinsFont, fontSize: 46, fontWeight: 900, color: "#FFFFFF" }}>
            -₹500
          </span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (110–353f): The Two Mistakes — Tension Backdrop Only + Crisp Characters
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene2Mistakes: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const c1Delay = Math.round((68 / 243) * durationInFrames);
  const c2Delay = Math.round((122 / 243) * durationInFrames);
  const pillDelay = Math.round((176 / 243) * durationInFrames);

  const c1Pop = spring({ frame: Math.max(0, frame - c1Delay), fps, config: SNAP_SPRING });
  const c2Pop = spring({ frame: Math.max(0, frame - c2Delay), fps, config: SNAP_SPRING });
  const pillPop = spring({ frame: Math.max(0, frame - pillDelay), fps, config: SNAP_SPRING });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "center 60%",
        }}
      >
        <Showroom25DBackdrop panX={-24} mood="tension" />

        <div style={{ position: "absolute", left: 48, bottom: 382, zIndex: 12, opacity: 1 }}>
          <SmartCustomer25D
            height={740}
            expression="smug"
            isTalking={false}
            holdingPhone={true}
          />
        </div>

        <div style={{ position: "absolute", right: 28, bottom: 382, zIndex: 12, opacity: 1 }}>
          <ProSalesman25D
            height={760}
            pose="worried"
            expression="worried"
            isTalking={false}
          />
        </div>

        <ForegroundMarbleCounter panX={-24} />
      </div>

      {/* Crisp Dark Cards w/ Red ❌ Icons + Bottom Pill Above Character Heads */}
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
            display: "flex",
            gap: 20,
            width: "100%",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#0F172A",
              border: "4px solid #EF4444",
              borderRadius: 26,
              padding: "22px 18px",
              textAlign: "center",
              boxShadow: "0 18px 40px rgba(220, 38, 38, 0.38)",
              opacity: c1Pop,
              transform: `translateX(${interpolate(c1Pop, [0, 1], [-40, 0])}px) scale(${c1Pop})`,
            }}
          >
            <div style={{ fontFamily: poppinsFont, fontSize: 33, fontWeight: 900, color: "#FFFFFF" }}>
              ❌ Rate Girana
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: "#0F172A",
              border: "4px solid #EF4444",
              borderRadius: 26,
              padding: "22px 18px",
              textAlign: "center",
              boxShadow: "0 18px 40px rgba(220, 38, 38, 0.38)",
              opacity: c2Pop,
              transform: `translateX(${interpolate(c2Pop, [0, 1], [40, 0])}px) scale(${c2Pop})`,
            }}
          >
            <div style={{ fontFamily: poppinsFont, fontSize: 33, fontWeight: 900, color: "#FFFFFF" }}>
              ❌ Padosi ki Burai
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: "#DC2626",
            border: "4.5px solid #111827",
            borderRadius: 999,
            padding: "16px 40px",
            boxShadow: "0 10px 0 #111827, 0 22px 44px rgba(220, 38, 38, 0.45)",
            opacity: pillPop,
            transform: `scale(${pillPop})`,
          }}
        >
          <span
            style={{
              fontFamily: poppinsFont,
              fontSize: 34,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: "0.02em",
            }}
          >
            80% SALESMEN KA NUKSAAN
          </span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (353–511f): Smart Shift (Re-Hook) — Golden Spotlight + SIRF 2 SAWAAL 👇
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene3Rehook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, 50], [1.08, 1.02], {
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

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${camScale})`,
          transformOrigin: "56% 58%",
        }}
      >
        <Showroom25DBackdrop panX={0} mood="spotlight" spotlightX={540} />

        {/* Dimmed Customer on Left */}
        <div style={{ position: "absolute", left: -24, bottom: 382, opacity: 0.32, zIndex: 10 }}>
          <SmartCustomer25D height={710} expression="surprised" isTalking={false} holdingPhone={false} />
        </div>

        {/* Centered Lit Pro Salesman (1 Finger Raised, Confident Grin) */}
        <div style={{ position: "absolute", left: 300, bottom: 382, zIndex: 14, opacity: 1 }}>
          <ProSalesman25D
            height={790}
            pose="oneFinger"
            expression="smile"
            isTalking={false}
          />
        </div>

        <ForegroundMarbleCounter panX={0} />
      </div>

      {/* Yellow Sticker Pill Bouncing Above */}
      <div
        style={{
          position: "absolute",
          top: 380,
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
          <span
            style={{
              display: "inline-block",
              fontSize: 44,
              transform: `translateY(${fingerBounce}px)`,
            }}
          >
            👇
          </span>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (511–1118f): The 2-Question Psychology — Emerald-Gold + Ribbon + Q1 & Q2
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene4Questions: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panX = interpolate(frame, [0, durationInFrames], [20, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const haanDelay = Math.round((204 / 607) * durationInFrames);
  const q2Start = Math.round((256 / 607) * durationInFrames);
  const savedDelay = Math.round((492 / 607) * durationInFrames);

  const isQ2 = frame >= q2Start;
  const relQ2 = Math.max(0, frame - q2Start);

  const q1Pop = spring({ frame: Math.max(0, frame - 8), fps, config: SMOOTH_SPRING });
  const haanPop = spring({ frame: Math.max(0, frame - haanDelay), fps, config: SNAP_SPRING });
  const q2Pop = spring({ frame: Math.max(0, relQ2 - 8), fps, config: SMOOTH_SPRING });
  const savedPop = spring({ frame: Math.max(0, frame - savedDelay), fps, config: SNAP_SPRING });

  const salesmanTalking =
    (frame >= 32 && frame <= 192) || (frame >= 298 && frame <= 418);
  const customerTalking =
    (frame >= 226 && frame <= 250) || (frame >= 446 && frame <= 540);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <Showroom25DBackdrop panX={panX} mood="emeraldGold" />
      <CartoonSparkles startFrame={savedDelay} />

      {/* Smooth SVG Bezier Ribbon Curving Behind Characters */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 8 }}
      >
        <path
          d="M-40 940 C 260 770, 740 1120, 1140 880"
          stroke="#10B981"
          strokeWidth="58"
          strokeLinecap="round"
          strokeOpacity="0.28"
          fill="none"
        />
      </svg>

      {/* Waist-Up Characters Above Counter */}
      <div style={{ position: "absolute", left: 42, bottom: 382, zIndex: 12, opacity: 1 }}>
        <SmartCustomer25D
          height={740}
          expression={frame >= haanDelay ? "smiling" : "surprised"}
          isTalking={customerTalking}
          holdingPhone={false}
          nod={frame >= savedDelay - 40}
        />
      </div>

      <div style={{ position: "absolute", right: 28, bottom: 382, zIndex: 12, opacity: 1 }}>
        <ProSalesman25D
          height={760}
          pose="openExplain"
          expression="smile"
          isTalking={salesmanTalking}
        />
      </div>

      <ForegroundMarbleCounter panX={panX} />

      {/* Sequential Question Cards Above Faces */}
      <div
        style={{
          position: "absolute",
          top: 326,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          zIndex: 25,
        }}
      >
        {!isQ2 ? (
          <>
            <div
              style={{
                width: "100%",
                backgroundColor: "rgba(15, 23, 42, 0.92)",
                border: "4px solid #38BDF8",
                borderRadius: 28,
                padding: "22px 30px",
                boxShadow: "0 20px 48px rgba(15, 23, 42, 0.35)",
                opacity: q1Pop,
                transform: `translateY(${interpolate(q1Pop, [0, 1], [24, 0])}px) scale(${q1Pop})`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: "#7DD3FC", marginBottom: 6 }}>
                QUESTION 01
              </div>
              <div style={{ fontFamily: poppinsFont, fontSize: 33, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
                “Agar main bhi ₹500 kam kar doon, toh mujhse loge?”
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#16A34A",
                border: "4.5px solid #111827",
                borderRadius: 999,
                padding: "14px 40px",
                boxShadow: "0 10px 0 #111827, 0 20px 40px rgba(22, 163, 74, 0.45)",
                opacity: haanPop,
                transform: `scale(${haanPop})`,
              }}
            >
              <span style={{ fontFamily: poppinsFont, fontSize: 38, fontWeight: 900, color: "#FFFFFF" }}>
                “Haan!” ✅
              </span>
            </div>
          </>
        ) : (
          <>
            <div
              style={{
                width: "100%",
                backgroundColor: "rgba(15, 23, 42, 0.92)",
                border: "4px solid #F59E0B",
                borderRadius: 28,
                padding: "22px 30px",
                boxShadow: "0 20px 48px rgba(15, 23, 42, 0.35)",
                opacity: q2Pop,
                transform: `translateY(${interpolate(q2Pop, [0, 1], [24, 0])}px) scale(${q2Pop})`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: "#FBBF24", marginBottom: 6 }}>
                QUESTION 02
              </div>
              <div style={{ fontFamily: poppinsFont, fontSize: 33, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.25 }}>
                “Toh fir aap mujhse hi kyun lena chahte hain?”
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#FFD43B",
                border: "4.5px solid #111827",
                borderRadius: 999,
                padding: "14px 42px",
                boxShadow: "0 10px 0 #111827, 0 20px 44px rgba(255, 212, 59, 0.5)",
                opacity: savedPop,
                transform: `scale(${savedPop})`,
              }}
            >
              <span style={{ fontFamily: poppinsFont, fontSize: 38, fontWeight: 900, color: "#111827" }}>
                ₹500 SAVED! 💰
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 5 (1118–1396f): Share Trigger + Comment "SCRIPT" Magnet + Spinning Sunburst
// ─────────────────────────────────────────────────────────────────────────────
export const Part6Scene5Outro: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaDelay = Math.round((130 / 278) * durationInFrames);

  const sharePop = spring({ frame: Math.max(0, frame - 6), fps, config: SNAP_SPRING });
  const ctaPop = spring({ frame: Math.max(0, frame - ctaDelay), fps, config: SNAP_SPRING });
  const ctaPulse = 1 + Math.sin(frame * 0.24) * 0.03;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", fontFamily: sansFont }}>
      <Showroom25DBackdrop panX={0} mood="sunburst" />
      <CartoonSparkles startFrame={12} />

      <div style={{ position: "absolute", left: 42, bottom: 382, zIndex: 12, opacity: 1 }}>
        <SmartCustomer25D
          height={730}
          expression="smiling"
          isTalking={false}
          holdingPhone={false}
          nod={true}
        />
      </div>

      <div style={{ position: "absolute", right: 28, bottom: 382, zIndex: 12, opacity: 1 }}>
        <ProSalesman25D
          height={770}
          pose="thumbsUp"
          expression="smile"
          isTalking={false}
        />
      </div>

      <ForegroundMarbleCounter panX={0} />

      {/* Top Bouncing Emerald Share Pill */}
      <div
        style={{
          position: "absolute",
          top: 328,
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
            border: "4.5px solid #16A34A",
            borderRadius: 28,
            padding: "18px 30px",
            boxShadow: "0 10px 0 #111827, 0 22px 44px rgba(22, 163, 74, 0.35)",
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

      {/* Bold SCRIPT Comment Magnet Card */}
      <div
        style={{
          position: "absolute",
          top: 472,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "center",
          zIndex: 26,
        }}
      >
        <div
          style={{
            backgroundColor: "#0F172A",
            border: "4.5px solid #FFD43B",
            borderRadius: 30,
            padding: "22px 42px",
            textAlign: "center",
            boxShadow: "0 12px 0 #111827, 0 24px 56px rgba(15, 23, 42, 0.55)",
            opacity: ctaPop,
            transform: `translateY(${interpolate(ctaPop, [0, 1], [48, 0])}px) scale(${ctaPop * ctaPulse})`,
          }}
        >
          <div style={{ fontFamily: poppinsFont, fontSize: 42, fontWeight: 900, color: "#FFD43B" }}>
            Comment “SCRIPT” 👇
          </div>
          <div style={{ fontSize: 27, fontWeight: 800, color: "#FFFFFF", marginTop: 4 }}>
            10 Killer Replies PDF (FREE)
          </div>
        </div>
      </div>
    </div>
  );
};
