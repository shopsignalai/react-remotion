import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";
import { BeatTransition, CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import { LuggageBackdrop } from "./LuggageBackdrop";
import {
  LuggageCustomer,
  LuggageSalesExec,
  SpinnerSuitcase,
} from "./LuggageCharacters";

const OUTLINE = "#1E242B";
const SMOOTH_SPRING = { damping: 14, stiffness: 120 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–266f): Hook — "Bhaiya, last kitna lag jayega?" -> -10% -> TRUST GIRA
// ─────────────────────────────────────────────────────────────────────────────
export const LugScene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [0, durationInFrames], [26, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const bubbleStart = Math.round((34 / 266) * durationInFrames);
  const tagDropStart = Math.round((134 / 266) * durationInFrames);
  const stampStart = Math.round((204 / 266) * durationInFrames);

  const bubblePop = spring({
    frame: Math.max(0, frame - bubbleStart),
    fps,
    config: SMOOTH_SPRING,
  });
  const tagDrop = spring({
    frame: Math.max(0, frame - tagDropStart),
    fps,
    config: { damping: 11, stiffness: 190 },
  });
  const stampPop = spring({
    frame: Math.max(0, frame - stampStart),
    fps,
    config: { damping: 11, stiffness: 185 },
  });

  const stampF = frame - stampStart;
  const microShakeX =
    stampF >= 0 && stampF < 12 ? Math.sin(stampF * 2.2) * (12 - stampF) * 0.65 : 0;

  const isDropped = frame >= tagDropStart;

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
            transform: `scale(${camScale})`,
            transformOrigin: "45% 65%",
          }}
        >
          <LuggageBackdrop panX={panX} mood="warmBoutique" />

          {/* Hero Matte-Navy Hardshell Suitcase + Dropping/Cracking -10% Price Tag */}
          <div style={{ position: "absolute", left: 425, bottom: 76, zIndex: 5 }}>
            <SpinnerSuitcase height={240} variant="matteNavy" />

            {/* Red -10% Price Tag Dropping Onto Handle & Cracking */}
            {isDropped && (
              <div
                style={{
                  position: "absolute",
                  left: 16,
                  top: interpolate(tagDrop, [0, 1], [-120, 4]),
                  backgroundColor: "#EF4444",
                  border: "3.5px solid #1E242B",
                  borderRadius: 14,
                  padding: "8px 18px",
                  boxShadow: "0 12px 26px rgba(239, 68, 68, 0.35)",
                  opacity: tagDrop,
                  transform: `rotate(${interpolate(tagDrop, [0, 1], [-18, -8])}deg) scale(${tagDrop})`,
                  zIndex: 8,
                }}
              >
                <span style={{ fontSize: 28, fontWeight: 900, color: "#FFFFFF" }}>
                  -10%
                </span>
                {/* Stylized crack line */}
                <svg
                  width="32"
                  height="26"
                  viewBox="0 0 32 26"
                  style={{ position: "absolute", right: -6, top: -6 }}
                >
                  <path
                    d="M24 2 L14 12 L20 15 L8 25"
                    stroke="#FEF2F2"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
            )}
          </div>

          {/* Customer Bargaining Beside Suitcase */}
          <div style={{ position: "absolute", left: 175, bottom: 72, zIndex: 4 }}>
            <div
              style={{
                position: "absolute",
                top: -158,
                left: 0,
                width: 410,
                backgroundColor: "#FFFFFF",
                border: `3.5px solid ${OUTLINE}`,
                borderRadius: "28px 28px 28px 8px",
                padding: "16px 24px",
                boxShadow: "0 16px 36px rgba(15, 23, 42, 0.24)",
                opacity: bubblePop,
                transform: `scale(${bubblePop})`,
                transformOrigin: "bottom left",
                zIndex: 8,
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 900, color: OUTLINE, lineHeight: 1.24 }}>
                “Bhaiya, last kitna lag jayega?”
              </div>
            </div>

            <LuggageCustomer
              height={445}
              expression="bargaining"
              facing="right"
              bargainGesture={!isDropped}
              handOnSuitcase={isDropped}
              shadowScale={camScale}
            />
          </div>

          {/* Sales Executive Behind/Beside Hero Luggage */}
          <div style={{ position: "absolute", right: 145, bottom: 72, zIndex: 4 }}>
            <LuggageSalesExec
              height={455}
              expression={isDropped ? "concerned" : "confident"}
              pose="welcome"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* Corner Stamp: TRUST GIRA! (Top-Right safe margin, clear of faces) */}
        <div
          style={{
            position: "absolute",
            right: 60,
            top: 44,
            backgroundColor: "#FEF2F2",
            border: "4.5px solid #DC2626",
            borderRadius: 20,
            padding: "14px 30px",
            boxShadow: "0 18px 40px rgba(220, 38, 38, 0.3)",
            opacity: stampPop,
            transform: `translateX(${microShakeX}px) scale(${interpolate(stampPop, [0, 1], [1.45, 1])}) rotate(3deg)`,
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: 30,
              fontWeight: 900,
              color: "#DC2626",
              letterSpacing: "0.04em",
            }}
          >
            TRUST GIRA!
          </span>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (266–476f): Mistake — Price ↓ & Trust ↓ Graph + Customer Doubt
// ─────────────────────────────────────────────────────────────────────────────
export const LugScene2Mistake: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const shakeX = frame < 18 ? Math.sin(frame * 1.9) * (18 - frame) * 0.45 : 0;

  const badgePop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: SMOOTH_SPRING,
  });
  const graphProg = interpolate(frame, [16, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const thought1Pop = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: SMOOTH_SPRING,
  });
  const thought2Pop = spring({
    frame: Math.max(0, frame - 134),
    fps,
    config: SMOOTH_SPRING,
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
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translateX(${shakeX}px) scale(${camScale})`,
            transformOrigin: "center center",
          }}
        >
          <LuggageBackdrop panX={-24} mood="priceDropTension" />

          {/* Suitcase */}
          <div style={{ position: "absolute", left: 455, bottom: 76, zIndex: 4 }}>
            <SpinnerSuitcase height={230} variant="matteNavy" />
          </div>

          {/* Downward Arrow Graph Card (Price ↓ & Trust ↓) Beside Counter */}
          <div
            style={{
              position: "absolute",
              right: 68,
              top: 196,
              width: 320,
              backgroundColor: "rgba(30, 36, 43, 0.9)",
              border: "3px solid #EF4444",
              borderRadius: 24,
              padding: "18px 22px",
              boxShadow: "0 18px 40px rgba(15, 23, 42, 0.35)",
              opacity: interpolate(frame, [8, 22], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              zIndex: 6,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 22, fontWeight: 900, color: "#FCA5A5" }}>
                Price ↓
              </span>
              <span style={{ fontSize: 22, fontWeight: 900, color: "#EF4444" }}>
                Trust ↓
              </span>
            </div>
            <svg width="272" height="106" viewBox="0 0 272 106">
              <line x1="12" y1="92" x2="260" y2="92" stroke="#475569" strokeWidth="2" />
              <path
                d="M18 18 L110 48 L185 44 L248 86"
                fill="none"
                stroke="#EF4444"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="300"
                strokeDashoffset={300 * (1 - graphProg)}
              />
              {graphProg > 0.85 && (
                <polygon points="248,92 232,84 244,72" fill="#EF4444" />
              )}
            </svg>
          </div>

          {/* Suspicious Customer + Thought Bubbles Above */}
          <div style={{ position: "absolute", left: 165, bottom: 72, zIndex: 5 }}>
            <div
              style={{
                position: "absolute",
                top: -196,
                left: -25,
                width: 380,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                zIndex: 8,
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${OUTLINE}`,
                  borderRadius: 22,
                  padding: "12px 20px",
                  boxShadow: "0 12px 28px rgba(15, 23, 42, 0.25)",
                  opacity: thought1Pop,
                  transform: `scale(${thought1Pop})`,
                  fontSize: 25,
                  fontWeight: 900,
                  color: OUTLINE,
                }}
              >
                💭 “Pehle zyada bataya tha...”
              </div>
              <div
                style={{
                  alignSelf: "flex-end",
                  backgroundColor: "#FEF2F2",
                  border: "3.5px solid #DC2626",
                  borderRadius: 22,
                  padding: "11px 20px",
                  boxShadow: "0 12px 28px rgba(220, 38, 38, 0.25)",
                  opacity: thought2Pop,
                  transform: `scale(${thought2Pop})`,
                  fontSize: 25,
                  fontWeight: 900,
                  color: "#DC2626",
                }}
              >
                “Aur kam karo!”
              </div>
            </div>

            <LuggageCustomer
              height={445}
              expression="suspicious"
              facing="right"
              bargainGesture={true}
              shadowScale={camScale}
            />
          </div>

          {/* Sales Exec Looking Concerned */}
          <div style={{ position: "absolute", right: 130, bottom: 72, zIndex: 4 }}>
            <LuggageSalesExec
              height={445}
              expression="concerned"
              pose="welcome"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* High Red Warning Badge Above (Never Covering Faces) */}
        <div
          style={{
            position: "absolute",
            top: 46,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              backgroundColor: "#FEF2F2",
              border: "4px solid #DC2626",
              borderRadius: 999,
              padding: "14px 36px",
              fontSize: 33,
              fontWeight: 900,
              color: "#DC2626",
              boxShadow: "0 16px 38px rgba(220, 38, 38, 0.28)",
              opacity: badgePop,
              transform: `scale(${badgePop})`,
            }}
          >
            Turant Discount = Doubt ❌
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (476–879f): Value & Combo Offer — 3 Badges + 2nd Cabin Suitcase
// ─────────────────────────────────────────────────────────────────────────────
export const LugScene3Solution: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, 80], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [220, durationInFrames], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const b1Delay = Math.round((62 / 403) * durationInFrames);
  const b2Delay = Math.round((144 / 403) * durationInFrames);
  const case2Delay = Math.round((248 / 403) * durationInFrames);
  const b3Delay = Math.round((316 / 403) * durationInFrames);

  const b1Pop = spring({ frame: Math.max(0, frame - b1Delay), fps, config: SMOOTH_SPRING });
  const b2Pop = spring({ frame: Math.max(0, frame - b2Delay), fps, config: SMOOTH_SPRING });
  const case2Slide = spring({ frame: Math.max(0, frame - case2Delay), fps, config: SMOOTH_SPRING });
  const b3Pop = spring({ frame: Math.max(0, frame - b3Delay), fps, config: SMOOTH_SPRING });

  // Golden light sweep across all three badges when 2nd suitcase snaps in
  const sweepProg = interpolate(frame, [b3Delay + 8, b3Delay + 52], [-0.25, 1.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const callouts = [
    { label: "1. Fixed Best Rate ✅", pop: b1Pop, accent: "#16A34A" },
    { label: "2. Warranty + Free Care Kit 🎁", pop: b2Pop, accent: "#0284C7" },
    { label: "3. 2nd Piece = Combo Offer! 🧳🧳", pop: b3Pop, accent: "#D97706" },
  ];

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
            transform: `scale(${camScale})`,
            transformOrigin: "center 65%",
          }}
        >
          <LuggageBackdrop panX={panX} mood="valueGolden" />
          <CartoonSparkles startFrame={case2Delay} />

          {/* Main Matte-Navy Suitcase */}
          <div style={{ position: "absolute", left: 382 + panX * 0.5, bottom: 76, zIndex: 5 }}>
            <SpinnerSuitcase height={235} variant="matteNavy" />
          </div>

          {/* 2nd Matching Champagne Gold Cabin Suitcase Sliding Beside Main One */}
          <div
            style={{
              position: "absolute",
              left: 500 + panX * 0.5 + interpolate(case2Slide, [0, 1], [150, 0]),
              bottom: 76,
              opacity: case2Slide,
              transform: `scale(${interpolate(case2Slide, [0, 1], [0.85, 1])})`,
              zIndex: 5,
            }}
          >
            <SpinnerSuitcase height={198} variant="champagneGold" />
          </div>

          {/* Confident Sales Executive Standing Tall */}
          <div style={{ position: "absolute", left: 120, bottom: 72, zIndex: 4 }}>
            <LuggageSalesExec
              height={455}
              expression="warm"
              pose={frame >= case2Delay ? "presentCombo" : "openPalm"}
              shadowScale={camScale}
            />
          </div>

          {/* Customer Convinced & Smiling + Nodding */}
          <div style={{ position: "absolute", right: 120, bottom: 72, zIndex: 4 }}>
            <LuggageCustomer
              height={445}
              expression={frame >= b2Delay ? "smiling" : "convinced"}
              facing="left"
              nod={frame >= b2Delay}
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* 3 Sequential Frosted-Glass Value Badges High Above (Never Covering Faces!) */}
        <div
          style={{
            position: "absolute",
            top: 38,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            zIndex: 10,
          }}
        >
          {callouts.map((c, idx) => (
            <div
              key={idx}
              style={{
                position: "relative",
                overflow: "hidden",
                width: "100%",
                maxWidth: 740,
                backgroundColor: "rgba(255, 255, 255, 0.94)",
                border: `3.5px solid ${c.accent}`,
                borderRadius: 22,
                padding: "13px 28px",
                boxShadow: "0 16px 38px rgba(15, 23, 42, 0.22)",
                opacity: c.pop,
                transform: `translateY(${interpolate(c.pop, [0, 1], [18, 0])}px) scale(${interpolate(c.pop, [0, 1], [0.92, 1])})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ fontSize: 30, fontWeight: 900, color: OUTLINE }}>
                {c.label}
              </span>

              {/* Golden Light Sweep Gliding Across Badges */}
              {frame >= b3Delay + 8 && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${sweepProg * 100}%`,
                    width: 140,
                    background:
                      "linear-gradient(90deg, transparent, rgba(251, 191, 36, 0.55), transparent)",
                    transform: "skewX(-20deg)",
                    pointerEvents: "none",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (879–1159f): "Margin nahi, value becho" + Part 6 Cliffhanger Card
// ─────────────────────────────────────────────────────────────────────────────
export const LugScene4Cliffhanger: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const overlayStart = Math.round((78 / 280) * durationInFrames);
  const ctaDelay = Math.round((214 / 280) * durationInFrames);

  const valuePop = spring({ frame, fps, config: SMOOTH_SPRING });
  const overlayFade = interpolate(frame, [overlayStart - 10, overlayStart + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgBlur = interpolate(frame, [overlayStart - 8, overlayStart + 22], [0, 9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoomIn = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const cardPop = spring({
    frame: Math.max(0, frame - overlayStart),
    fps,
    config: SMOOTH_SPRING,
  });
  const ctaPop = spring({
    frame: Math.max(0, frame - ctaDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const arrowNudge = Math.sin(frame * 0.22) * 7;
  const ctaPulse = 1 + Math.sin(frame * 0.22) * 0.035;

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
            transform: `scale(${zoomIn})`,
            filter: `blur(${bgBlur}px)`,
          }}
        >
          <LuggageBackdrop panX={-24} mood="valueGolden" />
          <div style={{ position: "absolute", left: 395, bottom: 76, zIndex: 5 }}>
            <SpinnerSuitcase height={235} variant="matteNavy" />
          </div>
          <div style={{ position: "absolute", left: 505, bottom: 76, zIndex: 5 }}>
            <SpinnerSuitcase height={198} variant="champagneGold" />
          </div>
          <div style={{ position: "absolute", left: 120, bottom: 72, zIndex: 4 }}>
            <LuggageSalesExec height={455} expression="warm" pose="presentCombo" />
          </div>
          <div style={{ position: "absolute", right: 120, bottom: 72, zIndex: 4 }}>
            <LuggageCustomer height={445} expression="smiling" facing="left" nod={true} />
          </div>
        </div>

        {/* Opening Value Badge (Fades Before Cliffhanger Card) */}
        <div
          style={{
            position: "absolute",
            top: 96,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            opacity: valuePop * (1 - overlayFade),
            transform: `scale(${valuePop})`,
            zIndex: 8,
          }}
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "3.5px solid #F59E0B",
              borderRadius: 999,
              padding: "16px 38px",
              fontSize: 33,
              fontWeight: 900,
              color: OUTLINE,
              boxShadow: "0 16px 40px rgba(245, 158, 11, 0.25)",
            }}
          >
            💎 Margin Nahi, Value Becho!
          </div>
        </div>

        {/* Dim Backdrop */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(15, 23, 42, ${0.58 * overlayFade})`,
            pointerEvents: "none",
            zIndex: 7,
          }}
        />

        {/* Sleek Dark-Charcoal & Gold-Bordered Next Part Teaser Card (>= 60px Margin) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 880,
              backgroundColor: "#1E242B",
              border: "3.5px solid #F59E0B",
              borderRadius: 34,
              padding: "46px 44px",
              textAlign: "center",
              boxShadow: "0 28px 70px rgba(0, 0, 0, 0.55)",
              opacity: cardPop,
              transform: `translateY(${interpolate(cardPop, [0, 1], [60, 0])}px) scale(${interpolate(cardPop, [0, 1], [0.92, 1])})`,
            }}
          >
            <div
              style={{
                display: "inline-block",
                backgroundColor: "rgba(245, 158, 11, 0.16)",
                border: "1.5px solid rgba(245, 158, 11, 0.55)",
                borderRadius: 999,
                padding: "8px 26px",
                fontSize: 23,
                fontWeight: 900,
                color: "#FBBF24",
                letterSpacing: "0.14em",
                marginBottom: 24,
              }}
            >
              NEXT PART
            </div>

            <div
              style={{
                fontSize: 46,
                fontWeight: 900,
                color: "#FFFFFF",
                lineHeight: 1.24,
                letterSpacing: "-0.02em",
              }}
            >
              “Saamne wala toh{" "}
              <span style={{ color: "#F59E0B" }}>itne mein</span> de raha hai!”
            </div>
          </div>

          {/* Pulsing Amber CTA Pill w/ Arrow Nudge */}
          <div
            style={{
              backgroundColor: "#F59E0B",
              borderRadius: 999,
              padding: "20px 54px",
              boxShadow: "0 18px 46px rgba(245, 158, 11, 0.42)",
              opacity: ctaPop,
              transform: `scale(${ctaPop * ctaPulse})`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                fontSize: 34,
                fontWeight: 900,
                color: "#1E242B",
                letterSpacing: "-0.01em",
              }}
            >
              Follow for Part 6
            </span>
            <span
              style={{
                display: "inline-block",
                fontSize: 36,
                fontWeight: 900,
                color: "#1E242B",
                transform: `translateX(${arrowNudge}px)`,
              }}
            >
              →
            </span>
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};
