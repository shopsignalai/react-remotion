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

const OUTLINE = "#181C22";
const SMOOTH_SPRING = { damping: 14, stiffness: 130 };
const SNAP_SPRING = { damping: 11, stiffness: 195 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–150f): Contradiction Hook — Punch-In Zoom + DEAL ❌ -> TRUST ↓
// ─────────────────────────────────────────────────────────────────────────────
export const LugV2Scene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fast punch-in zoom (1.0 -> 1.12)
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const slashStart = Math.round((30 / 150) * durationInFrames);
  const flipStart = Math.round((80 / 150) * durationInFrames);

  const tagPop = spring({ frame, fps, config: SMOOTH_SPRING });
  const slashProg = interpolate(frame, [slashStart, slashStart + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flipPop = spring({
    frame: Math.max(0, frame - flipStart),
    fps,
    config: SNAP_SPRING,
  });

  const shakeF = frame >= slashStart && frame < slashStart + 10 ? frame - slashStart : frame >= flipStart && frame < flipStart + 10 ? frame - flipStart : -1;
  const microShakeX = shakeF >= 0 ? Math.sin(shakeF * 2.4) * (10 - shakeF) * 0.75 : 0;

  const isTrustFlipped = frame >= flipStart;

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
            transform: `translateX(${microShakeX}px) scale(${camScale})`,
            transformOrigin: "50% 56%",
          }}
        >
          <LuggageBackdrop panX={14} mood="priceDropTension" />

          <div style={{ position: "absolute", left: 455, bottom: 76, zIndex: 5 }}>
            <SpinnerSuitcase height={240} variant="matteNavy" />
          </div>

          <div style={{ position: "absolute", left: 165, bottom: 72, zIndex: 4 }}>
            <LuggageCustomer
              height={445}
              expression={isTrustFlipped ? "suspicious" : "bargaining"}
              facing="right"
              handOnSuitcase={true}
              shadowScale={camScale}
            />
          </div>

          <div style={{ position: "absolute", right: 145, bottom: 72, zIndex: 4 }}>
            <LuggageSalesExec
              height={455}
              expression="concerned"
              pose="welcome"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* High Center Kinetic Contradiction Card (Clear of Faces): -10% DEAL ❌ -> TRUST ↓ */}
        <div
          style={{
            position: "absolute",
            top: 48,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            zIndex: 12,
          }}
        >
          {!isTrustFlipped ? (
            <div
              style={{
                position: "relative",
                backgroundColor: "#FEF2F2",
                border: "4.5px solid #EF4444",
                borderRadius: 26,
                padding: "18px 42px",
                boxShadow: "0 20px 50px rgba(239, 68, 68, 0.38)",
                opacity: tagPop,
                transform: `translateX(${microShakeX}px) scale(${tagPop})`,
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <span
                style={{
                  backgroundColor: "#EF4444",
                  color: "#FFFFFF",
                  borderRadius: 12,
                  padding: "6px 16px",
                  fontSize: 32,
                  fontWeight: 900,
                }}
              >
                -10%
              </span>
              <span style={{ fontSize: 40, fontWeight: 900, color: "#DC2626" }}>
                DEAL ❌
              </span>

              {/* Bold Red Slash Across Tag */}
              {slashProg > 0 && (
                <svg
                  width="360"
                  height="96"
                  viewBox="0 0 360 96"
                  style={{
                    position: "absolute",
                    inset: -4,
                    width: "102%",
                    height: "108%",
                    pointerEvents: "none",
                  }}
                >
                  <line
                    x1="18"
                    y1="78"
                    x2={18 + 324 * slashProg}
                    y2={78 - 62 * slashProg}
                    stroke="#DC2626"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </div>
          ) : (
            <div
              style={{
                backgroundColor: "#181C22",
                border: "4.5px solid #EF4444",
                borderRadius: 26,
                padding: "18px 46px",
                boxShadow: "0 20px 50px rgba(239, 68, 68, 0.42)",
                opacity: flipPop,
                transform: `translateX(${microShakeX}px) scale(${interpolate(flipPop, [0, 1], [1.35, 1])})`,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <span style={{ fontSize: 42, fontWeight: 900, color: "#FFFFFF" }}>
                TRUST
              </span>
              <span
                style={{
                  fontSize: 46,
                  fontWeight: 900,
                  color: "#EF4444",
                  transform: `translateY(${Math.sin(frame * 0.45) * 4}px)`,
                }}
              >
                ↓
              </span>
            </div>
          )}
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (150–535f): The Mistake — Fast 2-Beat Cut
// Beat A (0..218f): "Bhaiya, last kitna?" + -10% drop + 80% SALESMEN
// Beat B (218..385f): Cool red/slate vignette + Dual-bar Price↓ / Trust↓ + Thoughts
// ─────────────────────────────────────────────────────────────────────────────
export const LugV2Scene2Mistake: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatBCut = Math.round((218 / 385) * durationInFrames);
  const isBeatB = frame >= beatBCut;
  const relB = Math.max(0, frame - beatBCut);

  const camScale = isBeatB
    ? interpolate(relB, [0, durationInFrames - beatBCut], [1.07, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_CINEMA,
      })
    : interpolate(frame, [0, beatBCut], [1.0, 1.07], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_CINEMA,
      });

  const bubbleAPop = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: SMOOTH_SPRING,
  });
  const badge80Pop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: SNAP_SPRING,
  });
  const tagDropPop = spring({
    frame: Math.max(0, frame - 134),
    fps,
    config: { damping: 11, stiffness: 195 },
  });

  // Beat B meters & thought bubbles
  const barDrop = interpolate(relB, [8, 72], [100, 26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const thought1Pop = spring({
    frame: Math.max(0, relB - 28),
    fps,
    config: SMOOTH_SPRING,
  });
  const thought2Pop = spring({
    frame: Math.max(0, relB - 98),
    fps,
    config: SNAP_SPRING,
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
            transformOrigin: isBeatB ? "center center" : "42% 64%",
          }}
        >
          <LuggageBackdrop
            panX={isBeatB ? -26 : 16}
            mood={isBeatB ? "priceDropTension" : "warmBoutique"}
          />

          {/* Hero Suitcase + Cracking -10% Tag in Beat A */}
          <div style={{ position: "absolute", left: 445, bottom: 76, zIndex: 5 }}>
            <SpinnerSuitcase height={235} variant="matteNavy" />

            {!isBeatB && frame >= 134 && (
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  top: interpolate(tagDropPop, [0, 1], [-115, 4]),
                  backgroundColor: "#EF4444",
                  border: `3.5px solid ${OUTLINE}`,
                  borderRadius: 14,
                  padding: "8px 18px",
                  boxShadow: "0 12px 26px rgba(239, 68, 68, 0.35)",
                  opacity: tagDropPop,
                  transform: `rotate(${interpolate(tagDropPop, [0, 1], [-18, -8])}deg) scale(${tagDropPop})`,
                  zIndex: 8,
                }}
              >
                <span style={{ fontSize: 28, fontWeight: 900, color: "#FFFFFF" }}>
                  -10%
                </span>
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

          {/* Beat B Dual-Bar Meter Dropping Rapidly (Price ↓ & Trust ↓) */}
          {isBeatB && (
            <div
              style={{
                position: "absolute",
                right: 68,
                top: 175,
                width: 340,
                backgroundColor: "rgba(24, 28, 34, 0.92)",
                border: "3px solid #EF4444",
                borderRadius: 24,
                padding: "18px 22px",
                boxShadow: "0 18px 40px rgba(15, 23, 42, 0.38)",
                zIndex: 6,
              }}
            >
              <div style={{ marginBottom: 14 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#FCA5A5",
                    marginBottom: 6,
                  }}
                >
                  <span>Price</span>
                  <span>↓</span>
                </div>
                <div
                  style={{
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.12)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barDrop}%`,
                      height: "100%",
                      backgroundColor: "#F59E0B",
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>

              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#EF4444",
                    marginBottom: 6,
                  }}
                >
                  <span>Trust</span>
                  <span>↓</span>
                </div>
                <div
                  style={{
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.12)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.max(16, barDrop - 10)}%`,
                      height: "100%",
                      backgroundColor: "#EF4444",
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Customer */}
          <div style={{ position: "absolute", left: 165, bottom: 72, zIndex: 5 }}>
            {/* Beat A Speech Bubble */}
            {!isBeatB && (
              <div
                style={{
                  position: "absolute",
                  top: -150,
                  left: 0,
                  width: 360,
                  backgroundColor: "#FFFFFF",
                  border: `3.5px solid ${OUTLINE}`,
                  borderRadius: "28px 28px 28px 8px",
                  padding: "16px 24px",
                  boxShadow: "0 16px 36px rgba(15, 23, 42, 0.24)",
                  opacity: bubbleAPop,
                  transform: `scale(${bubbleAPop})`,
                  transformOrigin: "bottom left",
                  zIndex: 8,
                }}
              >
                <div style={{ fontSize: 32, fontWeight: 900, color: OUTLINE }}>
                  “Bhaiya, last kitna?”
                </div>
              </div>
            )}

            {/* Beat B Sequential Thought Bubbles High Above Raised Arm */}
            {isBeatB && (
              <div
                style={{
                  position: "absolute",
                  top: -200,
                  left: -20,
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
                  💭 “Pehle zyada bataya tha!”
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
            )}

            <LuggageCustomer
              height={445}
              expression={isBeatB ? "suspicious" : "bargaining"}
              facing="right"
              bargainGesture={true}
              shadowScale={camScale}
            />
          </div>

          {/* Sales Executive */}
          <div style={{ position: "absolute", right: 135, bottom: 72, zIndex: 4 }}>
            <LuggageSalesExec
              height={445}
              expression="concerned"
              pose="welcome"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* Top High Badge (80% SALESMEN in Beat A -> Price Drop Trap in Beat B) */}
        <div
          style={{
            position: "absolute",
            top: 44,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          {!isBeatB ? (
            <div
              style={{
                backgroundColor: "#FEF2F2",
                border: "4.5px solid #DC2626",
                borderRadius: 999,
                padding: "13px 38px",
                fontSize: 33,
                fontWeight: 900,
                color: "#DC2626",
                letterSpacing: "0.04em",
                boxShadow: "0 16px 36px rgba(220, 38, 38, 0.28)",
                opacity: badge80Pop,
                transform: `scale(${badge80Pop})`,
              }}
            >
              80% SALESMEN ❌
            </div>
          ) : (
            <div
              style={{
                backgroundColor: "#181C22",
                border: "4px solid #EF4444",
                borderRadius: 999,
                padding: "13px 36px",
                fontSize: 31,
                fontWeight: 900,
                color: "#FCA5A5",
                boxShadow: "0 16px 36px rgba(220, 38, 38, 0.3)",
              }}
            >
              Turant Rate Girane Ka Nuksaan ↓
            </div>
          )}
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (535–678f): Mid-Video Re-Hook — Spotlight Freeze + SIRF YEH 1 LINE 👇
// ─────────────────────────────────────────────────────────────────────────────
export const LugV2Scene3Rehook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Quick snap zoom-out (1.12 -> 1.02)
  const camScale = interpolate(frame, [0, 36], [1.12, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const lineDelay = Math.round((64 / 143) * durationInFrames);
  const badgePop = spring({
    frame: Math.max(0, frame - lineDelay),
    fps,
    config: SNAP_SPRING,
  });
  const handArrowBounce = Math.sin(frame * 0.32) * 5;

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
            transformOrigin: "center 60%",
          }}
        >
          {/* Dimmed background leaving warm spotlight cone on Salesman */}
          <LuggageBackdrop panX={0} mood="spotlightFreeze" spotlightX={540} />

          {/* Soft Dimmed Customer on Right Edge */}
          <div style={{ position: "absolute", right: 110, bottom: 72, opacity: 0.28, zIndex: 3 }}>
            <LuggageCustomer height={435} expression="bargaining" facing="left" />
          </div>

          {/* Warm Spotlight Glow Halo Behind Centered Salesman */}
          <div
            style={{
              position: "absolute",
              left: 340,
              top: 280,
              width: 400,
              height: 520,
              background:
                "radial-gradient(circle, rgba(251, 191, 36, 0.34) 0%, transparent 70%)",
              pointerEvents: "none",
              zIndex: 4,
            }}
          />

          {/* Centered Lit Salesman */}
          <div style={{ position: "absolute", left: 415, bottom: 72, zIndex: 6 }}>
            <LuggageSalesExec
              height={475}
              expression="confident"
              pose="openPalm"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* Bold Glowing Amber Re-Hook Badge Center-Top (Above Salesman Head) */}
        <div
          style={{
            position: "absolute",
            top: 90,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            zIndex: 12,
          }}
        >
          <div
            style={{
              backgroundColor: "#F59E0B",
              border: "4px solid #FFFFFF",
              borderRadius: 999,
              padding: "18px 46px",
              boxShadow: "0 20px 55px rgba(245, 158, 11, 0.55)",
              opacity: badgePop,
              transform: `scale(${interpolate(badgePop, [0, 1], [0.82, 1])})`,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                fontSize: 38,
                fontWeight: 900,
                color: "#181C22",
                letterSpacing: "0.02em",
              }}
            >
              SIRF YEH 1 LINE
            </span>
            <span
              style={{
                display: "inline-block",
                fontSize: 38,
                transform: `translateY(${handArrowBounce}px)`,
              }}
            >
              👇
            </span>
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (678–992f): The Exact Pro Line — 3 Cards + 2nd Suitcase + Golden Sweep
// ─────────────────────────────────────────────────────────────────────────────
export const LugV2Scene4Solution: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, 68], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [160, durationInFrames], [0, -34], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const b1Delay = Math.round((14 / 314) * durationInFrames);
  const b2Delay = Math.round((86 / 314) * durationInFrames);
  const case2Delay = Math.round((176 / 314) * durationInFrames);
  const b3Delay = Math.round((238 / 314) * durationInFrames);

  const b1Pop = spring({ frame: Math.max(0, frame - b1Delay), fps, config: SMOOTH_SPRING });
  const b2Pop = spring({ frame: Math.max(0, frame - b2Delay), fps, config: SMOOTH_SPRING });
  const case2Slide = spring({ frame: Math.max(0, frame - case2Delay), fps, config: SMOOTH_SPRING });
  const b3Pop = spring({ frame: Math.max(0, frame - b3Delay), fps, config: SMOOTH_SPRING });

  const sweepProg = interpolate(frame, [b3Delay + 6, b3Delay + 50], [-0.25, 1.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const callouts = [
    { label: "1. Fixed Best Rate ✅", pop: b1Pop, accent: "#16A34A" },
    { label: "2. Warranty + Free Care Kit 🎁", pop: b2Pop, accent: "#0284C7" },
    { label: "3. 2nd Piece = Combo Offer! 🧳🧳", pop: b3Pop, accent: "#F59E0B" },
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
          <CartoonSparkles startFrame={b3Delay} />

          {/* Hero Matte-Navy Suitcase */}
          <div style={{ position: "absolute", left: 382 + panX * 0.5, bottom: 76, zIndex: 5 }}>
            <SpinnerSuitcase height={235} variant="matteNavy" />
          </div>

          {/* 2nd Matching Cabin Suitcase Sliding Beside Hero */}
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

          {/* Confident Salesman */}
          <div style={{ position: "absolute", left: 120, bottom: 72, zIndex: 4 }}>
            <LuggageSalesExec
              height={455}
              expression="warm"
              pose={frame >= case2Delay ? "presentCombo" : "openPalm"}
              shadowScale={camScale}
            />
          </div>

          {/* Impressed & Nodding Customer */}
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

        {/* 3 Frosted-Glass Value UI Cards Above Faces */}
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

              {frame >= b3Delay + 6 && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    bottom: 0,
                    left: `${sweepProg * 100}%`,
                    width: 145,
                    background:
                      "linear-gradient(90deg, transparent, rgba(251, 191, 36, 0.6), transparent)",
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
// Scene 5 (992–1245f): Dual Share Trigger (Beat A) + Part 6 Cliffhanger (Beat B)
// ─────────────────────────────────────────────────────────────────────────────
export const LugV2Scene5Cliffhanger: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beatBCut = Math.round((118 / 253) * durationInFrames);
  const ctaDelay = Math.round((214 / 253) * durationInFrames);

  const sharePop = spring({ frame, fps, config: SNAP_SPRING });
  const planeSlide = Math.sin(frame * 0.28) * 5;
  const sharePulse = 1 + Math.sin(frame * 0.25) * 0.03;

  const overlayFade = interpolate(frame, [beatBCut - 10, beatBCut + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bgBlur = interpolate(frame, [beatBCut - 8, beatBCut + 20], [0, 9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoomIn = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const cardPop = spring({
    frame: Math.max(0, frame - beatBCut),
    fps,
    config: SMOOTH_SPRING,
  });
  const ctaPop = spring({
    frame: Math.max(0, frame - ctaDelay),
    fps,
    config: SNAP_SPRING,
  });
  const arrowNudge = Math.sin(frame * 0.24) * 7;
  const ctaPulse = 1 + Math.sin(frame * 0.24) * 0.035;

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

        {/* Beat A: Dual Share Trigger Pill Top-Center (Fades Out for Beat B Card) */}
        <div
          style={{
            position: "absolute",
            top: 84,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            opacity: sharePop * (1 - overlayFade),
            transform: `scale(${sharePop * sharePulse})`,
            zIndex: 9,
          }}
        >
          <div
            style={{
              backgroundColor: "#ECFDF5",
              border: "4px solid #16A34A",
              borderRadius: 999,
              padding: "18px 38px",
              boxShadow: "0 18px 46px rgba(22, 163, 74, 0.34)",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                display: "inline-block",
                fontSize: 34,
                transform: `translate(${planeSlide}px, ${-Math.abs(planeSlide) * 0.4}px)`,
              }}
            >
              📤
            </span>
            <span style={{ fontSize: 33, fontWeight: 900, color: "#065F46" }}>
              Sales Staff ko Abhi Bhejo!
            </span>
          </div>
        </div>

        {/* Beat B Dim Backdrop */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(15, 23, 42, ${0.6 * overlayFade})`,
            pointerEvents: "none",
            zIndex: 7,
          }}
        />

        {/* Beat B Sleek Dark-Charcoal & Gold-Bordered Next Part Teaser Card */}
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
            zIndex: 11,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 880,
              backgroundColor: "#181C22",
              border: "3.5px solid #F59E0B",
              borderRadius: 34,
              padding: "46px 44px",
              textAlign: "center",
              boxShadow: "0 28px 70px rgba(0, 0, 0, 0.58)",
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
              NEXT PART • PART 6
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

          <div
            style={{
              backgroundColor: "#F59E0B",
              borderRadius: 999,
              padding: "20px 54px",
              boxShadow: "0 18px 46px rgba(245, 158, 11, 0.44)",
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
                color: "#181C22",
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
                color: "#181C22",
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
