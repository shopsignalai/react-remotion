import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";
import { BeatTransition, CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import { FurnitureBackdrop } from "./FurnitureBackdrop";
import { FurnitureCustomer, InteriorConsultant } from "./FurnitureCharacters";

const OUTLINE = "#1C1917";
const SMOOTH_SPRING = { damping: 14, stiffness: 120 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

const GOLDEN_MOTES = [
  { x: 240, y: 260, dx: 18, dy: -34, r: 4.5 },
  { x: 480, y: 390, dx: -16, dy: -38, r: 5 },
  { x: 640, y: 220, dx: 20, dy: -32, r: 4 },
  { x: 820, y: 340, dx: -18, dy: -36, r: 4.5 },
] as const;

const GoldenDustMotes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}>
      {GOLDEN_MOTES.map((m, i) => {
        const cycle = (frame + i * 16) % 90;
        const t = cycle / 90;
        const x = m.x + interpolate(t, [0, 1], [0, m.dx]);
        const y = m.y + interpolate(t, [0, 1], [0, m.dy]);
        const op = interpolate(t, [0, 0.25, 0.75, 1], [0, 0.78, 0.72, 0]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: m.r * 2,
              height: m.r * 2,
              borderRadius: 999,
              backgroundColor: "#FDE68A",
              opacity: op,
              boxShadow: "0 0 12px rgba(251, 191, 36, 0.85)",
            }}
          />
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–227f): Hook — Pat Sofa w/ ❤️ -> Hesitant Bubble -> 80% DEAL LOST
// ─────────────────────────────────────────────────────────────────────────────
export const FurnScene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [0, durationInFrames], [34, -22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const hesitantStart = Math.round((56 / 227) * durationInFrames);
  const stampStart = Math.round((130 / 227) * durationInFrames);

  const isHesitant = frame >= hesitantStart;
  const bubblePop = spring({
    frame: Math.max(0, frame - hesitantStart),
    fps,
    config: SMOOTH_SPRING,
  });
  const stampPop = spring({
    frame: Math.max(0, frame - stampStart),
    fps,
    config: { damping: 11, stiffness: 185 },
  });
  const stampF = frame - stampStart;
  const microShakeX =
    stampF >= 0 && stampF < 12 ? Math.sin(stampF * 2.1) * (12 - stampF) * 0.6 : 0;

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
            transformOrigin: "55% 65%",
          }}
        >
          <FurnitureBackdrop panX={panX} mood="warmLuxury" />
          <GoldenDustMotes />

          {/* Tiny Floating ❤️ & Sparkles When Customer Loves the Sofa (0..65f) */}
          {frame < hesitantStart + 18 && (
            <div
              style={{
                position: "absolute",
                left: 345,
                top: 470 - frame * 0.9,
                opacity: interpolate(frame, [0, 12, hesitantStart, hesitantStart + 18], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                display: "flex",
                gap: 14,
                fontSize: 34,
                zIndex: 6,
              }}
            >
              <span>❤️</span>
              <span>✨</span>
              <span>❤️</span>
            </div>
          )}

          {/* Customer Loving Sofa -> Raising Hand Hesitantly */}
          <div style={{ position: "absolute", left: 215, bottom: 72, zIndex: 4 }}>
            <div
              style={{
                position: "absolute",
                top: -176,
                left: -20,
                width: 440,
                backgroundColor: "#FFFFFF",
                border: `3.5px solid ${OUTLINE}`,
                borderRadius: "28px 28px 28px 8px",
                padding: "18px 26px",
                boxShadow: "0 16px 36px rgba(28, 25, 23, 0.2)",
                opacity: bubblePop,
                transform: `scale(${bubblePop})`,
                transformOrigin: "bottom left",
                zIndex: 8,
              }}
            >
              <div style={{ fontSize: 33, fontWeight: 900, color: OUTLINE, lineHeight: 1.24 }}>
                “Family se poochkar aaunga!”
              </div>
            </div>

            <FurnitureCustomer
              height={445}
              expression={isHesitant ? "hesitant" : "impressed"}
              facing="right"
              patSofa={!isHesitant}
              raisedHand={isHesitant}
              shadowScale={camScale}
            />
          </div>

          {/* Interior Consultant Welcoming Beside Sofa */}
          <div style={{ position: "absolute", right: 140, bottom: 72, zIndex: 4 }}>
            <InteriorConsultant
              height={455}
              expression="smile"
              pose="welcome"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* Bold Corner Stamp: 80% DEAL LOST (Top-Left safe margin) */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 44,
            backgroundColor: "#FEF2F2",
            border: "4.5px solid #DC2626",
            borderRadius: 20,
            padding: "14px 30px",
            boxShadow: "0 18px 40px rgba(220, 38, 38, 0.28)",
            opacity: stampPop,
            transform: `translateX(${microShakeX}px) scale(${interpolate(stampPop, [0, 1], [1.45, 1])}) rotate(-3deg)`,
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
            80% DEAL LOST
          </span>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (227–462f): The Mistake — Fading Out + Ghost Outline + No Follow-Up
// ─────────────────────────────────────────────────────────────────────────────
export const FurnScene2Mistake: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slight zoom-out + horizontal pan right following departing customer
  const camScale = interpolate(frame, [0, durationInFrames], [1.05, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [0, durationInFrames], [12, -52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const waveDelay = Math.round((42 / 235) * durationInFrames);
  const noNumDelay = Math.round((118 / 235) * durationInFrames);
  const noFolDelay = Math.round((144 / 235) * durationInFrames);

  const wavePop = spring({
    frame: Math.max(0, frame - waveDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const waveFade = interpolate(
    frame,
    [Math.max(0, noNumDelay - 8), noNumDelay + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const noNumPop = spring({
    frame: Math.max(0, frame - noNumDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const noFolPop = spring({
    frame: Math.max(0, frame - noFolDelay),
    fps,
    config: SMOOTH_SPRING,
  });

  // Customer walks right toward exit door and fades into dashed ghost silhouette
  const custX = interpolate(frame, [0, 185], [450, 775], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const custOpacity = interpolate(frame, [95, 185], [1, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ghostOpacity = interpolate(frame, [130, 185], [0, 0.9], {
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
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${camScale})`,
            transformOrigin: "center center",
          }}
        >
          <FurnitureBackdrop panX={panX} mood="coolMistake" />

          {/* Salesman Passively Waving Left */}
          <div style={{ position: "absolute", left: 105, bottom: 72, zIndex: 4 }}>
            <div
              style={{
                position: "absolute",
                top: -154,
                left: 85,
                width: 380,
                backgroundColor: "#FFFFFF",
                border: `3.5px solid ${OUTLINE}`,
                borderRadius: "26px 26px 26px 8px",
                padding: "16px 22px",
                boxShadow: "0 14px 32px rgba(28, 25, 23, 0.2)",
                opacity: wavePop * waveFade,
                transform: `scale(${wavePop})`,
                zIndex: 7,
              }}
            >
              <div style={{ fontSize: 31, fontWeight: 900, color: "#475569" }}>
                “Theek hai sir, aayega...”
              </div>
            </div>

            <InteriorConsultant
              height={450}
              expression="passive"
              pose="passiveWave"
              shadowScale={camScale}
            />
          </div>

          {/* Departing Customer Fading Out + Dashed Ghost Silhouette */}
          <div style={{ position: "absolute", left: custX, bottom: 74, zIndex: 3 }}>
            <div style={{ opacity: custOpacity }}>
              <FurnitureCustomer
                height={440}
                expression="neutral"
                facing="right"
                walking={frame < 185}
              />
            </div>
            {ghostOpacity > 0 && (
              <div style={{ position: "absolute", inset: 0, opacity: ghostOpacity }}>
                <FurnitureCustomer
                  height={440}
                  facing="right"
                  ghostMode={true}
                />
              </div>
            )}
          </div>
        </div>

        {/* Red-Outline Badges Above Empty Space */}
        <div
          style={{
            position: "absolute",
            top: 56,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            gap: 24,
            zIndex: 9,
          }}
        >
          <div
            style={{
              backgroundColor: "#FEF2F2",
              border: "4px solid #DC2626",
              borderRadius: 999,
              padding: "14px 32px",
              fontSize: 32,
              fontWeight: 900,
              color: "#DC2626",
              boxShadow: "0 14px 32px rgba(220, 38, 38, 0.25)",
              opacity: noNumPop,
              transform: `scale(${noNumPop})`,
            }}
          >
            No Number ❌
          </div>

          <div
            style={{
              backgroundColor: "#FEF2F2",
              border: "4px solid #DC2626",
              borderRadius: 999,
              padding: "14px 32px",
              fontSize: 32,
              fontWeight: 900,
              color: "#DC2626",
              boxShadow: "0 14px 32px rgba(220, 38, 38, 0.25)",
              opacity: noFolPop,
              transform: `scale(${noFolPop})`,
            }}
          >
            No Follow-up ❌
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (462–772f): Smart Solution — Warm Golden Glow + WhatsApp UI + Hold Tag
// ─────────────────────────────────────────────────────────────────────────────
export const FurnScene3Solution: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, 80], [1.05, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panY = interpolate(frame, [120, durationInFrames], [0, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const zaroorDelay = Math.round((55 / 310) * durationInFrames);
  const waDelay = Math.round((134 / 310) * durationInFrames);
  const tagDelay = Math.round((204 / 310) * durationInFrames);
  const lockDelay = Math.round((224 / 310) * durationInFrames);

  const zaroorPop = spring({
    frame: Math.max(0, frame - zaroorDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const zaroorFade = interpolate(
    frame,
    [Math.max(0, waDelay - 8), waDelay + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const waPop = spring({
    frame: Math.max(0, frame - waDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const tagDrop = spring({
    frame: Math.max(0, frame - tagDelay),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const lockPop = spring({
    frame: Math.max(0, frame - lockDelay),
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
            transform: `scale(${camScale})`,
            transformOrigin: "center 65%",
          }}
        >
          <FurnitureBackdrop panX={0} panY={panY} mood="goldenEmerald" />
          <GoldenDustMotes />
          <CartoonSparkles startFrame={waDelay} />

          {/* Gold Tag Dropping Gently onto Sofa Arm ("RESERVED FOR YOU • Kal Shaam Tak 🏷️") */}
          <div
            style={{
              position: "absolute",
              left: 332,
              top: 500 + panY + interpolate(tagDrop, [0, 1], [-80, 0]),
              backgroundColor: "#FEF3C7",
              border: "3.5px solid #D97706",
              borderRadius: 16,
              padding: "10px 18px",
              boxShadow: "0 14px 30px rgba(217, 119, 6, 0.28)",
              opacity: tagDrop,
              transform: `rotate(-4deg) scale(${tagDrop})`,
              zIndex: 6,
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 900, color: "#92400E", letterSpacing: "0.04em" }}>
              🏷️ RESERVED FOR YOU
            </div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#B45309" }}>
              Kal Shaam Tak
            </div>
          </div>

          {/* Interior Consultant Smiling & Tapping Phone */}
          <div style={{ position: "absolute", left: 145, bottom: 72, zIndex: 4 }}>
            <div
              style={{
                position: "absolute",
                top: -115,
                left: 85,
                width: 390,
                backgroundColor: "#ECFDF5",
                border: "3.5px solid #059669",
                borderRadius: "24px 24px 24px 6px",
                padding: "14px 22px",
                boxShadow: "0 14px 30px rgba(5, 150, 105, 0.22)",
                opacity: zaroorPop * zaroorFade,
                transform: `scale(${zaroorPop})`,
                zIndex: 7,
              }}
            >
              <div style={{ fontSize: 29, fontWeight: 900, color: "#065F46" }}>
                “Zaroor sir, family ki rai zaroori hai!”
              </div>
            </div>

            <InteriorConsultant
              height={455}
              expression="warm"
              pose={frame >= waDelay - 20 ? "tapPhone" : "welcome"}
              shadowScale={camScale}
            />
          </div>

          {/* Customer Smiling Broadly & Nodding */}
          <div style={{ position: "absolute", right: 155, bottom: 72, zIndex: 4 }}>
            <FurnitureCustomer
              height={445}
              expression={frame >= zaroorDelay ? "smiling" : "relieved"}
              facing="left"
              nod={frame >= waDelay}
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* Sleek Floating WhatsApp Preview Card in Upper Center (>= 60px Margin) */}
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            zIndex: 9,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 760,
              backgroundColor: "#FFFFFF",
              border: "3.5px solid #16A34A",
              borderRadius: 26,
              overflow: "hidden",
              boxShadow: "0 20px 50px rgba(15, 23, 42, 0.2)",
              opacity: waPop,
              transform: `translateY(${interpolate(waPop, [0, 1], [32, 0])}px) scale(${interpolate(waPop, [0, 1], [0.94, 1])})`,
            }}
          >
            {/* WhatsApp Header */}
            <div
              style={{
                backgroundColor: "#075E54",
                padding: "12px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 21, fontWeight: 900, color: "#FFFFFF" }}>
                WhatsApp • Furniture Showroom
              </span>
              <span style={{ fontSize: 19, fontWeight: 700, color: "#A7F3D0" }}>
                Just now
              </span>
            </div>

            {/* Sent Message Body w/ 2 Sofa Photo Thumbnails + Double Blue Ticks */}
            <div
              style={{
                padding: "18px 24px",
                backgroundColor: "#DCF8C6",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {/* Mini Sofa Photo Icons */}
                <div
                  style={{
                    width: 66,
                    height: 54,
                    borderRadius: 10,
                    backgroundColor: "#065F46",
                    border: "2.5px solid #FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                  }}
                >
                  🛋️
                </div>
                <div
                  style={{
                    width: 66,
                    height: 54,
                    borderRadius: 10,
                    backgroundColor: "#047857",
                    border: "2.5px solid #FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                  }}
                >
                  📸
                </div>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: "#0F172A" }}>
                    2 Sofa Photos 📸
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#15803D" }}>
                    Dimensions + Fabric Finish attached
                  </div>
                </div>
              </div>

              <div style={{ fontSize: 26, fontWeight: 900, color: "#2563EB" }}>
                ✓✓
              </div>
            </div>
          </div>

          {/* Deal Warm & Locked Badge */}
          <div
            style={{
              backgroundColor: "#ECFDF5",
              border: "3.5px solid #16A34A",
              borderRadius: 999,
              padding: "11px 30px",
              fontSize: 27,
              fontWeight: 900,
              color: "#15803D",
              boxShadow: "0 12px 28px rgba(22, 163, 74, 0.22)",
              opacity: lockPop,
              transform: `scale(${lockPop})`,
            }}
          >
            Deal Warm & Locked ✅
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (772–986f): Cliffhanger Ending — Next Part 5 Teaser & CTA
// ─────────────────────────────────────────────────────────────────────────────
export const FurnScene4Cliffhanger: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const teaserDelay = Math.round((78 / 214) * durationInFrames);
  const ctaDelay = Math.round((180 / 214) * durationInFrames);
  const isTeaser = frame >= teaserDelay;

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const followBadgePop = spring({ frame, fps, config: SMOOTH_SPRING });
  const teaserPop = spring({
    frame: Math.max(0, frame - teaserDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const ctaPop = spring({
    frame: Math.max(0, frame - ctaDelay),
    fps,
    config: SMOOTH_SPRING,
  });

  const ctaPulse =
    frame >= ctaDelay
      ? 1 + 0.035 * Math.sin(((frame - ctaDelay) / fps) * Math.PI * 2.6)
      : 1;
  const arrowNudge = Math.sin(frame * 0.24) * 8;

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
            transformOrigin: "center center",
          }}
        >
          <FurnitureBackdrop
            panX={-16}
            mood={isTeaser ? "dimmed" : "goldenEmerald"}
          />
          <div style={{ position: "absolute", left: 185, bottom: 72, zIndex: 2 }}>
            <InteriorConsultant height={455} expression="warm" pose="smileOpen" />
          </div>
          <div style={{ position: "absolute", right: 185, bottom: 72, zIndex: 2 }}>
            <FurnitureCustomer height={445} expression="smiling" facing="left" />
          </div>
        </div>

        {/* Short Opening Beat (0..78f): "Follow-up se hi asli sale banti hai" */}
        {!isTeaser && (
          <div
            style={{
              position: "absolute",
              top: 64,
              left: 60,
              right: 60,
              display: "flex",
              justifyContent: "center",
              zIndex: 8,
            }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: "4px solid #D97706",
                borderRadius: 999,
                padding: "18px 40px",
                boxShadow: "0 16px 36px rgba(28, 25, 23, 0.22)",
                transform: `scale(${followBadgePop})`,
              }}
            >
              <span style={{ fontSize: 36, fontWeight: 900, color: "#92400E" }}>
                🔁 Follow-Up se hi Asli Sale banti hai
              </span>
            </div>
          </div>
        )}

        {/* Teaser Blur + Dark-Espresso & Gold-Bordered Teaser Card */}
        {isTeaser && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backdropFilter: "blur(8px)",
              backgroundColor: "rgba(28, 25, 23, 0.66)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 64px",
              gap: 40,
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: "100%",
                backgroundColor: "rgba(28, 25, 23, 0.92)",
                border: "4px solid #FBBF24",
                borderRadius: 34,
                padding: "48px 44px",
                textAlign: "center",
                boxShadow:
                  "0 28px 64px rgba(0, 0, 0, 0.52), 0 0 0 1px rgba(251, 191, 36, 0.25)",
                opacity: teaserPop,
                transform: `translateY(${interpolate(teaserPop, [0, 1], [44, 0])}px) scale(${interpolate(teaserPop, [0, 1], [0.94, 1])})`,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: "rgba(245, 158, 11, 0.16)",
                  border: "1.5px solid #F59E0B",
                  borderRadius: 999,
                  padding: "8px 26px",
                  fontSize: 23,
                  fontWeight: 900,
                  color: "#F59E0B",
                  letterSpacing: "0.14em",
                  marginBottom: 24,
                }}
              >
                NEXT PART
              </div>

              <div
                style={{
                  fontSize: 54,
                  fontWeight: 900,
                  color: "#FFFFFF",
                  lineHeight: 1.24,
                  letterSpacing: "-0.02em",
                }}
              >
                “Thoda aur <span style={{ color: "#FBBF24" }}>discount</span> de do na!”
              </div>
            </div>

            {/* Pulsing Amber CTA Pill Below w/ Arrow Nudge */}
            <div
              style={{
                backgroundColor: "#F59E0B",
                border: "4px solid #FFFFFF",
                borderRadius: 999,
                padding: "24px 56px",
                boxShadow: "0 20px 44px rgba(245, 158, 11, 0.4)",
                display: "flex",
                alignItems: "center",
                gap: 16,
                opacity: ctaPop,
                transform: `scale(${ctaPop * ctaPulse})`,
              }}
            >
              <span style={{ fontSize: 40, fontWeight: 900, color: "#1C1917" }}>
                Follow for Part 5
              </span>
              <span
                style={{
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#1C1917",
                  display: "inline-block",
                  transform: `translateX(${arrowNudge}px)`,
                }}
              >
                →
              </span>
            </div>
          </div>
        )}
      </div>
    </BeatTransition>
  );
};
