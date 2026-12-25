import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";
import { BeatTransition, CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import { ProSalesExec, ShowroomCustomer } from "./BasDekhCharacters";
import { ShowroomBackdrop } from "./ShowroomBackdrop";

const OUTLINE = "#1E293B";
const SMOOTH_SPRING = { damping: 14, stiffness: 120 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

const MOTES = [
  { x: 140, y: 240, dx: 24, dy: -36, r: 5 },
  { x: 215, y: 390, dx: 18, dy: -44, r: 4 },
  { x: 270, y: 520, dx: 28, dy: -32, r: 6 },
  { x: 185, y: 640, dx: 22, dy: -40, r: 4.5 },
  { x: 325, y: 310, dx: 20, dy: -38, r: 5 },
  { x: 360, y: 470, dx: 25, dy: -35, r: 3.5 },
] as const;

const SunbeamMotes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}>
      {MOTES.map((m, i) => {
        const cycle = (frame + i * 14) % 90;
        const t = cycle / 90;
        const x = m.x + interpolate(t, [0, 1], [0, m.dx]);
        const y = m.y + interpolate(t, [0, 1], [0, m.dy]);
        const op = interpolate(t, [0, 0.25, 0.75, 1], [0, 0.75, 0.7, 0]);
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
              backgroundColor: "#FEF9C3",
              opacity: op,
              boxShadow: "0 0 10px rgba(254, 249, 195, 0.8)",
            }}
          />
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–237f): Hook — Door Swings Open, Push-In Zoom, 90% Stamp
// ─────────────────────────────────────────────────────────────────────────────
export const BasDekhScene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth push-in zoom (1.0 -> 1.08) + left-to-right entrance pan
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [0, durationInFrames], [18, -30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  // Glass door swings smoothly open as customer steps inside
  const doorSwing = interpolate(frame, [0, 36], [0.15, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const customerX = interpolate(frame, [0, 62], [115, 295], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const isWalkingIn = frame < 60;

  const bubbleDelay = Math.round((82 / 237) * durationInFrames);
  const stampDelay = Math.round((150 / 237) * durationInFrames);

  const bubblePop = spring({
    frame: Math.max(0, frame - bubbleDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const badgePop = spring({
    frame: Math.max(0, frame - stampDelay),
    fps,
    config: { damping: 12, stiffness: 165 },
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
        {/* Camera Zoom & Parallax Container */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${camScale})`,
            transformOrigin: "45% 65%",
          }}
        >
          <ShowroomBackdrop panX={panX} mood="warm" doorSwing={doorSwing} />
          <SunbeamMotes />

          {/* Customer Stepping Inside w/ Polite Raised Hand */}
          <div
            style={{
              position: "absolute",
              left: customerX,
              bottom: 74,
              zIndex: 4,
            }}
          >
            {/* Speech Bubble above Customer (never overlapping face!) */}
            <div
              style={{
                position: "absolute",
                top: -176,
                left: 65,
                width: 440,
                backgroundColor: "#FFFFFF",
                border: `3.5px solid ${OUTLINE}`,
                borderRadius: "28px 28px 28px 8px",
                padding: "20px 26px",
                boxShadow: "0 16px 36px rgba(15, 23, 42, 0.16)",
                opacity: bubblePop,
                transform: `scale(${bubblePop})`,
                transformOrigin: "bottom left",
                zIndex: 8,
              }}
            >
              <div
                style={{
                  fontSize: 34,
                  fontWeight: 900,
                  color: OUTLINE,
                  lineHeight: 1.24,
                }}
              >
                “Bas dekh raha hoon, kuch lena nahi hai.”
              </div>
            </div>

            <ShowroomCustomer
              height={445}
              expression="guarded"
              facing="right"
              walking={isWalkingIn}
              raisedHand={frame >= 52}
              shadowScale={camScale}
            />
          </div>

          {/* Sales Executive Welcoming Politely on Right */}
          <div
            style={{
              position: "absolute",
              right: 175,
              bottom: 72,
              zIndex: 4,
            }}
          >
            <ProSalesExec
              height={455}
              expression="smile"
              pose="welcome"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* Red-Amber Corner Stamp: 90% YAHI HAARTE HAIN (Top-Left Safe Margin >= 60px, clear of BEST-SELLERS) */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 46,
            backgroundColor: "#FEF2F2",
            border: "4px solid #DC2626",
            borderRadius: 20,
            padding: "14px 28px",
            boxShadow: "0 16px 36px rgba(220, 38, 38, 0.25)",
            opacity: badgePop,
            transform: `scale(${interpolate(badgePop, [0, 1], [1.4, 1])}) rotate(-2.5deg)`,
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: "#DC2626",
              letterSpacing: "0.02em",
            }}
          >
            90% YAHI HAARTE HAIN
          </span>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (237–535f): The Two Mistakes — Dynamic Split-Screen
// ─────────────────────────────────────────────────────────────────────────────
export const BasDekhScene2Mistakes: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSlide = spring({ frame, fps, config: SMOOTH_SPRING });
  const rightStart = Math.round((108 / 298) * durationInFrames);
  const rightSlide = spring({
    frame: Math.max(0, frame - rightStart),
    fps,
    config: SMOOTH_SPRING,
  });

  // Left Panel Camera: gentle pan left following hovering salesman
  const leftPanX = interpolate(frame, [0, durationInFrames], [28, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Right Panel Camera: slight zoom-in on phone-scrolling salesman while customer walks out
  const rightF = Math.max(0, frame - rightStart);
  const rightZoom = interpolate(rightF, [0, durationInFrames - rightStart], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const walkOutX = interpolate(rightF, [24, 165], [240, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkOutOp = interpolate(rightF, [120, 165], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const xPulse1 = 1 + 0.06 * Math.sin((frame / fps) * Math.PI * 3.2);
  const xPulse2 =
    frame >= rightStart
      ? 1 + 0.06 * Math.sin(((frame - rightStart) / fps) * Math.PI * 3.2)
      : 1;

  return (
    <BeatTransition direction="left" beatStart={0} beatDuration={durationInFrames}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
          display: "flex",
        }}
      >
        {/* LEFT PANEL: Hovering Salesman -> Customer Sweat/Irritated */}
        <div
          style={{
            width: 540,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            transform: `translateX(${interpolate(leftSlide, [0, 1], [-180, 0])}px)`,
            borderRight: "3px solid #1E242B",
          }}
        >
          <ShowroomBackdrop panX={leftPanX} mood="coralMistake" />

          {/* Pulsing ❌ Irritate Pill (Safe Left >= 60px) */}
          <div
            style={{
              position: "absolute",
              left: 60,
              right: 28,
              top: 62,
              display: "flex",
              justifyContent: "center",
              zIndex: 8,
            }}
          >
            <div
              style={{
                backgroundColor: "#FEF2F2",
                border: "4px solid #DC2626",
                borderRadius: 999,
                padding: "14px 34px",
                boxShadow: "0 14px 32px rgba(220, 38, 38, 0.28)",
                transform: `scale(${xPulse1})`,
              }}
            >
              <span style={{ fontSize: 34, fontWeight: 900, color: "#DC2626" }}>
                ❌ Irritate
              </span>
            </div>
          </div>

          {/* Hovering Salesman Way Too Close Behind Customer */}
          <div style={{ position: "absolute", left: 48, bottom: 72, zIndex: 3 }}>
            <ProSalesExec height={425} expression="eager" pose="hoverClose" />
          </div>
          <div style={{ position: "absolute", left: 215, bottom: 72, zIndex: 4 }}>
            <ShowroomCustomer
              height={420}
              expression="irritated"
              facing="right"
              walking={true}
            />
          </div>
        </div>

        {/* RIGHT PANEL: Salesman Scrolling Phone -> Customer Walks Out */}
        <div
          style={{
            width: 540,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            opacity: rightSlide,
            transform: `translateX(${interpolate(rightSlide, [0, 1], [180, 0])}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${rightZoom})`,
              transformOrigin: "30% 65%",
            }}
          >
            <ShowroomBackdrop panX={-240} mood="coralMistake" doorSwing={0.85} />

            {/* Salesman Leaning & Scrolling Glowing Phone */}
            <div style={{ position: "absolute", left: 32, bottom: 74, zIndex: 4 }}>
              <ProSalesExec
                height={430}
                expression="bored"
                pose="scrollPhone"
                shadowScale={rightZoom}
              />
            </div>

            {/* Customer Turning & Shaking Head Walking Out Door */}
            <div
              style={{
                position: "absolute",
                left: walkOutX,
                bottom: 74,
                opacity: walkOutOp,
                zIndex: 3,
              }}
            >
              <ShowroomCustomer
                height={415}
                expression="bored"
                facing="right"
                walking={true}
                headShake={true}
              />
            </div>
          </div>

          {/* Pulsing ❌ Ignore Pill (Safe Right >= 60px) */}
          <div
            style={{
              position: "absolute",
              left: 28,
              right: 60,
              top: 62,
              display: "flex",
              justifyContent: "center",
              zIndex: 8,
            }}
          >
            <div
              style={{
                backgroundColor: "#FEF2F2",
                border: "4px solid #DC2626",
                borderRadius: 999,
                padding: "14px 36px",
                boxShadow: "0 14px 32px rgba(220, 38, 38, 0.28)",
                transform: `scale(${xPulse2})`,
              }}
            >
              <span style={{ fontSize: 34, fontWeight: 900, color: "#DC2626" }}>
                ❌ Ignore
              </span>
            </div>
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (535–923f): The Pro Solution — Bright Golden-Hour Glow
// ─────────────────────────────────────────────────────────────────────────────
export const BasDekhScene3ProSolution: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera: smooth zoom-out (1.06 -> 1.0) then gentle pan right toward glowing BEST-SELLERS rack
  const camScale = interpolate(frame, [0, 95], [1.06, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [95, durationInFrames], [18, -38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const lineDelay = Math.round((112 / 388) * durationInFrames);
  const pill1Delay = Math.round((312 / 388) * durationInFrames);
  const pill2Delay = Math.round((336 / 388) * durationInFrames);

  const lineCardPop = spring({
    frame: Math.max(0, frame - lineDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const pill1Pop = spring({
    frame: Math.max(0, frame - pill1Delay),
    fps,
    config: SMOOTH_SPRING,
  });
  const pill2Pop = spring({
    frame: Math.max(0, frame - pill2Delay),
    fps,
    config: SMOOTH_SPRING,
  });

  const customerRelaxed = frame >= lineDelay;
  const customerStrollX = interpolate(frame, [lineDelay + 35, durationInFrames - 20], [500, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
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
          <ShowroomBackdrop
            panX={panX}
            mood="goldenPro"
            highlightBestSellers={true}
          />
          <SunbeamMotes />
          <CartoonSparkles startFrame={pill1Delay} />

          {/* Salesman Smiling Warmly & Gesturing Casually Toward BEST-SELLERS Rack */}
          <div style={{ position: "absolute", left: 165, bottom: 72, zIndex: 4 }}>
            <ProSalesExec
              height={455}
              expression="warm"
              pose="gestureRack"
              shadowScale={camScale}
            />
          </div>

          {/* Customer Visibly Relaxes, Smiles & Walks Toward Best-Sellers */}
          <div
            style={{
              position: "absolute",
              left: customerStrollX,
              bottom: 72,
              zIndex: 4,
            }}
          >
            <ShowroomCustomer
              height={445}
              expression={customerRelaxed ? "smile" : "relaxed"}
              facing="right"
              walking={frame >= lineDelay + 35 && frame < durationInFrames - 30}
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* Frosted-White Card High in Upper Center (NEVER covering faces, >= 60px margin) */}
        <div
          style={{
            position: "absolute",
            top: 44,
            left: 60,
            right: 60,
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            backdropFilter: "blur(10px)",
            border: `3.5px solid ${OUTLINE}`,
            borderTop: "10px solid #0D9488",
            borderRadius: 28,
            padding: "22px 30px",
            boxShadow: "0 20px 48px rgba(15, 23, 42, 0.16)",
            opacity: lineCardPop,
            transform: `translateY(${interpolate(lineCardPop, [0, 1], [34, 0])}px)`,
            zIndex: 8,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "#ECFDF5",
              border: "2px solid #0D9488",
              borderRadius: 999,
              padding: "5px 18px",
              fontSize: 19,
              fontWeight: 900,
              color: "#0F766E",
              letterSpacing: "0.08em",
              marginBottom: 10,
            }}
          >
            <span>📌</span>
            <span>SAVE THIS LINE</span>
          </div>
          <div
            style={{
              fontSize: 33,
              fontWeight: 900,
              color: OUTLINE,
              lineHeight: 1.24,
            }}
          >
            “Bilkul sir, aaram se dekhiye! Is hafte ke best-sellers us side lage hain — madad lage toh main yahin hoon.”
          </div>
        </div>

        {/* Sequential Emerald Pills Above Character Heads */}
        <div
          style={{
            position: "absolute",
            top: 290,
            left: 60,
            right: 60,
            display: "flex",
            justifyContent: "center",
            gap: 20,
            zIndex: 9,
          }}
        >
          <div
            style={{
              backgroundColor: "#ECFDF5",
              border: "3.5px solid #16A34A",
              borderRadius: 999,
              padding: "12px 28px",
              fontSize: 28,
              fontWeight: 900,
              color: "#15803D",
              boxShadow: "0 12px 28px rgba(22, 163, 74, 0.22)",
              opacity: pill1Pop,
              transform: `scale(${pill1Pop})`,
            }}
          >
            Pressure Khatam ✅
          </div>

          <div
            style={{
              backgroundColor: "#ECFDF5",
              border: "3.5px solid #16A34A",
              borderRadius: 999,
              padding: "12px 28px",
              fontSize: 28,
              fontWeight: 900,
              color: "#15803D",
              boxShadow: "0 12px 28px rgba(22, 163, 74, 0.22)",
              opacity: pill2Pop,
              transform: `scale(${pill2Pop})`,
            }}
          >
            Trust Shuru ✅
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (923–1286f): Cliffhanger Ending — Next Part Teaser + CTA
// ─────────────────────────────────────────────────────────────────────────────
export const BasDekhScene4Cliffhanger: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const teaserDelay = Math.round((115 / 363) * durationInFrames);
  const ctaDelay = Math.round((275 / 363) * durationInFrames);
  const isTeaser = frame >= teaserDelay;

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const helpBadgePop = spring({ frame, fps, config: SMOOTH_SPRING });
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
  const arrowNudge = Math.sin(frame * 0.22) * 8;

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
        {/* Slow Zooming Showroom (Dims & Blurs smoothly on Teaser Reveal) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${camScale})`,
            transformOrigin: "center center",
          }}
        >
          <ShowroomBackdrop
            panX={-24}
            mood={isTeaser ? "dimmed" : "goldenPro"}
            highlightBestSellers={true}
          />
          <div style={{ position: "absolute", left: 195, bottom: 76, zIndex: 2 }}>
            <ProSalesExec height={455} expression="warm" pose="welcome" />
          </div>
          <div style={{ position: "absolute", right: 205, bottom: 76, zIndex: 2 }}>
            <ShowroomCustomer height={445} expression="smile" facing="left" />
          </div>
        </div>

        {/* First Beat (0..115f): "Help > Sell" Pill Before Teaser */}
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
                border: "4px solid #0D9488",
                borderRadius: 999,
                padding: "18px 40px",
                boxShadow: "0 16px 36px rgba(15, 23, 42, 0.16)",
                transform: `scale(${helpBadgePop})`,
              }}
            >
              <span style={{ fontSize: 36, fontWeight: 900, color: "#0F766E" }}>
                🤝 Bechne nahi — Kharidne mein madad karo
              </span>
            </div>
          </div>
        )}

        {/* Teaser Blur & Dark Vignette Overlay */}
        {isTeaser && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backdropFilter: "blur(8px)",
              backgroundColor: "rgba(15, 23, 42, 0.62)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 64px",
              gap: 40,
              zIndex: 10,
            }}
          >
            {/* Dark-Glass & Gold-Bordered Teaser Card */}
            <div
              style={{
                width: "100%",
                backgroundColor: "rgba(30, 36, 43, 0.92)",
                border: "4px solid #F59E0B",
                borderRadius: 34,
                padding: "48px 44px",
                textAlign: "center",
                boxShadow:
                  "0 28px 64px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(245, 158, 11, 0.25)",
                opacity: teaserPop,
                transform: `translateY(${interpolate(teaserPop, [0, 1], [48, 0])}px) scale(${interpolate(teaserPop, [0, 1], [0.94, 1])})`,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: "rgba(52, 211, 153, 0.16)",
                  border: "1.5px solid #34D399",
                  borderRadius: 999,
                  padding: "8px 26px",
                  fontSize: 23,
                  fontWeight: 900,
                  color: "#34D399",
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
                “Bhaiya, <span style={{ color: "#F59E0B" }}>online</span> toh sasta mil raha hai!”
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
              <span
                style={{
                  fontSize: 40,
                  fontWeight: 900,
                  color: "#111827",
                }}
              >
                Follow for Part 3
              </span>
              <span
                style={{
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#111827",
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
