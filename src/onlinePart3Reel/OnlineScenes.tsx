import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";
import { BeatTransition, CartoonSparkles } from "../liveConcept/LiveConceptEffects";
import { ElectronicsBackdrop } from "./ElectronicsBackdrop";
import { ElectronicsSalesExec, MobileShopper } from "./OnlineCharacters";

const OUTLINE = "#0F172A";
const SMOOTH_SPRING = { damping: 14, stiffness: 120 };
const EASE_CINEMA = Easing.bezier(0.22, 1, 0.36, 1);

const DUST_MOTES = [
  { x: 180, y: 210, dx: 22, dy: -34, r: 4.5 },
  { x: 340, y: 380, dx: 18, dy: -40, r: 4 },
  { x: 560, y: 260, dx: -16, dy: -32, r: 5 },
  { x: 760, y: 420, dx: 20, dy: -36, r: 4 },
  { x: 890, y: 290, dx: -18, dy: -30, r: 4.5 },
] as const;

const AmbientMotes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}>
      {DUST_MOTES.map((m, i) => {
        const cycle = (frame + i * 16) % 88;
        const t = cycle / 88;
        const x = m.x + interpolate(t, [0, 1], [0, m.dx]);
        const y = m.y + interpolate(t, [0, 1], [0, m.dy]);
        const op = interpolate(t, [0, 0.25, 0.75, 1], [0, 0.7, 0.65, 0]);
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
              boxShadow: "0 0 10px rgba(254, 249, 195, 0.75)",
            }}
          />
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–222f): Hook — Push-In Zoom, -₹2,000 Online Callout & 90% DEAL LOST
// ─────────────────────────────────────────────────────────────────────────────
export const OnlineScene1Hook: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Fast-smooth push-in zoom (1.0 -> 1.09) toward customer holding up glowing phone
  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [0, durationInFrames], [16, -24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const phoneCalloutPop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: SMOOTH_SPRING,
  });
  const bubblePop = spring({
    frame: Math.max(0, frame - Math.round((34 / 222) * durationInFrames)),
    fps,
    config: SMOOTH_SPRING,
  });

  const stampDelay = Math.round((118 / 222) * durationInFrames);
  const stampPop = spring({
    frame: Math.max(0, frame - stampDelay),
    fps,
    config: { damping: 11, stiffness: 190 },
  });
  // Subtle micro-shake right as 90% DEAL LOST lands
  const stampF = frame - stampDelay;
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
            transformOrigin: "36% 65%",
          }}
        >
          <ElectronicsBackdrop panX={panX} mood="standard" />
          <AmbientMotes />

          {/* Customer Holding Up Glowing Smartphone */}
          <div style={{ position: "absolute", left: 165, bottom: 72, zIndex: 4 }}>
            {/* -₹2,000 Online Phone-Screen Callout Pill */}
            <div
              style={{
                position: "absolute",
                left: 195,
                top: 30,
                backgroundColor: "#FEF2F2",
                border: "3.5px solid #DC2626",
                borderRadius: 18,
                padding: "10px 20px",
                boxShadow: "0 14px 32px rgba(220, 38, 38, 0.25)",
                opacity: phoneCalloutPop,
                transform: `scale(${phoneCalloutPop})`,
                whiteSpace: "nowrap",
                zIndex: 7,
              }}
            >
              <span style={{ fontSize: 27, fontWeight: 900, color: "#DC2626" }}>
                📱 -₹2,000 Online
              </span>
            </div>

            {/* Speech Bubble above Customer */}
            <div
              style={{
                position: "absolute",
                top: -178,
                left: 60,
                width: 445,
                backgroundColor: "#FFFFFF",
                border: `3.5px solid ${OUTLINE}`,
                borderRadius: "28px 28px 28px 8px",
                padding: "18px 26px",
                boxShadow: "0 16px 36px rgba(15, 23, 42, 0.2)",
                opacity: bubblePop,
                transform: `scale(${bubblePop})`,
                transformOrigin: "bottom left",
                zIndex: 8,
              }}
            >
              <div
                style={{
                  fontSize: 33,
                  fontWeight: 900,
                  color: OUTLINE,
                  lineHeight: 1.24,
                }}
              >
                “Bhaiya, online toh 2 hazaar sasta hai!”
              </div>
            </div>

            <MobileShopper
              height={445}
              expression="skeptical"
              facing="right"
              holdingPhoneUp={true}
              shadowScale={camScale}
            />
          </div>

          {/* Royal Blue Sales Executive Across Counter */}
          <div style={{ position: "absolute", right: 170, bottom: 72, zIndex: 4 }}>
            <ElectronicsSalesExec
              height={455}
              expression="smile"
              pose="welcome"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* Upper Corner Stamp: 90% DEAL LOST (Top-Left safe margin, clear of faces & LED TV) */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 44,
            backgroundColor: "#FEF2F2",
            border: "4.5px solid #DC2626",
            borderRadius: 20,
            padding: "14px 30px",
            boxShadow: "0 18px 40px rgba(220, 38, 38, 0.3)",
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
            90% DEAL LOST
          </span>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (222–412f): The Two Mistakes — Dynamic Split-Screen
// ─────────────────────────────────────────────────────────────────────────────
export const OnlineScene2Mistakes: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSlide = spring({ frame, fps, config: SMOOTH_SPRING });
  const rightStart = Math.round((66 / 190) * durationInFrames);
  const rightSlide = spring({
    frame: Math.max(0, frame - rightStart),
    fps,
    config: SMOOTH_SPRING,
  });

  const leftPanX = interpolate(frame, [0, durationInFrames], [24, -22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rightF = Math.max(0, frame - rightStart);
  const rightZoom = interpolate(rightF, [0, Math.max(1, durationInFrames - rightStart)], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const walkAwayX = interpolate(rightF, [20, 120], [250, 440], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const walkAwayOp = interpolate(rightF, [88, 124], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fakeBubblePop = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: SMOOTH_SPRING,
  });

  const xPulse1 = 1 + 0.05 * Math.sin((frame / fps) * Math.PI * 3.2);
  const xPulse2 =
    frame >= rightStart
      ? 1 + 0.05 * Math.sin(((frame - rightStart) / fps) * Math.PI * 3.2)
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
        {/* LEFT PANEL: Salesman Wagging Finger ("Online fake aata hai!") -> Customer Annoyed */}
        <div
          style={{
            width: 540,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            transform: `translateX(${interpolate(leftSlide, [0, 1], [-180, 0])}px)`,
            borderRight: "3px solid #0B1120",
          }}
        >
          <ElectronicsBackdrop panX={leftPanX} mood="mistakePulse" />

          {/* Pulsing ❌ Argument Pill */}
          <div
            style={{
              position: "absolute",
              left: 60,
              right: 28,
              top: 56,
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
                padding: "13px 32px",
                boxShadow: "0 14px 32px rgba(220, 38, 38, 0.3)",
                transform: `scale(${xPulse1})`,
              }}
            >
              <span style={{ fontSize: 32, fontWeight: 900, color: "#DC2626" }}>
                ❌ Argument
              </span>
            </div>
          </div>

          {/* Speech Bubble: "Online fake aata hai!" */}
          <div
            style={{
              position: "absolute",
              left: 56,
              top: 395,
              width: 300,
              backgroundColor: "#FFFFFF",
              border: `3.5px solid ${OUTLINE}`,
              borderRadius: "24px 24px 24px 6px",
              padding: "14px 20px",
              boxShadow: "0 12px 28px rgba(15, 23, 42, 0.22)",
              opacity: fakeBubblePop,
              transform: `scale(${fakeBubblePop})`,
              zIndex: 7,
            }}
          >
            <div style={{ fontSize: 27, fontWeight: 900, color: "#DC2626", lineHeight: 1.2 }}>
              “Online fake aata hai!”
            </div>
          </div>

          {/* Salesman Wagging Finger Defensively */}
          <div style={{ position: "absolute", left: 32, bottom: 72, zIndex: 4 }}>
            <ElectronicsSalesExec
              height={420}
              expression="defensive"
              pose="wagFinger"
            />
          </div>

          {/* Annoyed Customer w/ Anger Steam Puff */}
          <div style={{ position: "absolute", left: 265, bottom: 72, zIndex: 4 }}>
            <MobileShopper height={415} expression="annoyed" facing="left" />
          </div>
        </div>

        {/* RIGHT PANEL: Salesman Silent/Awkward -> Customer Walks Away */}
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
            <ElectronicsBackdrop panX={-240} mood="mistakePulse" />

            {/* Awkward Silent Salesman Looking Down */}
            <div style={{ position: "absolute", left: 38, bottom: 74, zIndex: 4 }}>
              <ElectronicsSalesExec
                height={420}
                expression="awkward"
                pose="lookDownAwkward"
                shadowScale={rightZoom}
              />
            </div>

            {/* Customer Shaking Head & Turning Away */}
            <div
              style={{
                position: "absolute",
                left: walkAwayX,
                bottom: 74,
                opacity: walkAwayOp,
                zIndex: 3,
              }}
            >
              <MobileShopper
                height={410}
                expression="bored"
                facing="right"
                walking={true}
                headShake={true}
              />
            </div>
          </div>

          {/* Pulsing ❌ Silent Pill */}
          <div
            style={{
              position: "absolute",
              left: 28,
              right: 60,
              top: 56,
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
                padding: "13px 36px",
                boxShadow: "0 14px 32px rgba(220, 38, 38, 0.3)",
                transform: `scale(${xPulse2})`,
              }}
            >
              <span style={{ fontSize: 32, fontWeight: 900, color: "#DC2626" }}>
                ❌ Silent
              </span>
            </div>
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (412–732f): Smart Solution — Emerald-Blue Glow & 3 Sequential Pills
// ─────────────────────────────────────────────────────────────────────────────
export const OnlineScene3Solution: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth zoom-out (1.07 -> 1.0) followed by gentle left-to-right pan
  const camScale = interpolate(frame, [0, 82], [1.07, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const panX = interpolate(frame, [82, durationInFrames], [26, -28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const bilkulDelay = Math.round((56 / 320) * durationInFrames);
  const p1Delay = Math.round((96 / 320) * durationInFrames);
  const p2Delay = Math.round((156 / 320) * durationInFrames);
  const p3Delay = Math.round((204 / 320) * durationInFrames);
  const sweepStart = p3Delay + 12;

  const bilkulPop = spring({
    frame: Math.max(0, frame - bilkulDelay),
    fps,
    config: SMOOTH_SPRING,
  });
  const p1Pop = spring({
    frame: Math.max(0, frame - p1Delay),
    fps,
    config: SMOOTH_SPRING,
  });
  const p2Pop = spring({
    frame: Math.max(0, frame - p2Delay),
    fps,
    config: SMOOTH_SPRING,
  });
  const p3Pop = spring({
    frame: Math.max(0, frame - p3Delay),
    fps,
    config: SMOOTH_SPRING,
  });

  const customerExpr =
    frame >= p2Delay ? "smile" : frame >= bilkulDelay ? "surprised" : "skeptical";

  // Soft golden-emerald light sweep passing across pills after all 3 appear
  const sweepX = interpolate(frame, [sweepStart, sweepStart + 36], [-240, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });
  const sweepOp = frame >= sweepStart && frame <= sweepStart + 36 ? 0.85 : 0;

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
          <ElectronicsBackdrop panX={panX} mood="emeraldGold" />
          <AmbientMotes />
          <CartoonSparkles startFrame={p3Delay} />

          {/* Salesman Smiling Warmly w/ Open-Palm Agreeing Gesture */}
          <div style={{ position: "absolute", left: 170, bottom: 72, zIndex: 4 }}>
            <div
              style={{
                position: "absolute",
                top: -102,
                left: 88,
                backgroundColor: "#ECFDF5",
                border: `3.5px solid #059669`,
                borderRadius: "24px 24px 24px 6px",
                padding: "12px 24px",
                boxShadow: "0 12px 28px rgba(5, 150, 105, 0.22)",
                opacity: bilkulPop,
                transform: `scale(${bilkulPop})`,
                whiteSpace: "nowrap",
                zIndex: 7,
              }}
            >
              <span style={{ fontSize: 30, fontWeight: 900, color: "#065F46" }}>
                “Bilkul sir!”
              </span>
            </div>

            <ElectronicsSalesExec
              height={455}
              expression="warm"
              pose="openPalm"
              shadowScale={camScale}
            />
          </div>

          {/* Customer Visibly Relaxes & Smiles */}
          <div style={{ position: "absolute", right: 175, bottom: 72, zIndex: 4 }}>
            <MobileShopper
              height={445}
              expression={customerExpr}
              facing="left"
              shadowScale={camScale}
            />
          </div>
        </div>

        {/* 3 Sleek Frosted-Glass Feature Pills High Above (NEVER covering faces!) */}
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            zIndex: 9,
          }}
        >
          {[
            { text: "1. Saamne Quality Check ✅", pop: p1Pop, accent: "#38BDF8" },
            { text: "2. Aaj Hi Delivery ⚡", pop: p2Pop, accent: "#F59E0B" },
            { text: "3. Seedha Local Support 🤝", pop: p3Pop, accent: "#10B981" },
          ].map((item) => (
            <div
              key={item.text}
              style={{
                position: "relative",
                overflow: "hidden",
                backgroundColor: "rgba(255, 255, 255, 0.94)",
                backdropFilter: "blur(10px)",
                border: `3px solid ${OUTLINE}`,
                borderLeft: `10px solid ${item.accent}`,
                borderRadius: 20,
                padding: "16px 28px",
                boxShadow: "0 14px 34px rgba(15, 23, 42, 0.18)",
                opacity: item.pop,
                transform: `translateY(${interpolate(item.pop, [0, 1], [22, 0])}px) scale(${interpolate(item.pop, [0, 1], [0.94, 1])})`,
              }}
            >
              <span style={{ fontSize: 32, fontWeight: 900, color: OUTLINE }}>
                {item.text}
              </span>
              {sweepOp > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: -20,
                    bottom: -20,
                    left: sweepX,
                    width: 220,
                    background:
                      "linear-gradient(105deg, transparent 0%, rgba(254, 240, 138, 0.68) 50%, transparent 100%)",
                    opacity: sweepOp,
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
// Scene 4 (732–967f): Cliffhanger Ending — Next Part 4 Teaser & CTA
// ─────────────────────────────────────────────────────────────────────────────
export const OnlineScene4Cliffhanger: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const teaserDelay = Math.round((90 / 235) * durationInFrames);
  const ctaDelay = Math.round((194 / 235) * durationInFrames);
  const isTeaser = frame >= teaserDelay;

  const camScale = interpolate(frame, [0, durationInFrames], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMA,
  });

  const trustBadgePop = spring({ frame, fps, config: SMOOTH_SPRING });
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
          <ElectronicsBackdrop
            panX={-18}
            mood={isTeaser ? "dimmed" : "emeraldGold"}
          />
          <div style={{ position: "absolute", left: 195, bottom: 74, zIndex: 2 }}>
            <ElectronicsSalesExec height={455} expression="warm" pose="openPalm" />
          </div>
          <div style={{ position: "absolute", right: 195, bottom: 74, zIndex: 2 }}>
            <MobileShopper height={445} expression="smile" facing="left" />
          </div>
        </div>

        {/* Short First Beat (0..90f): "Customer saste se zyada bharosa kharidta hai" */}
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
                border: "4px solid #059669",
                borderRadius: 999,
                padding: "18px 40px",
                boxShadow: "0 16px 36px rgba(15, 23, 42, 0.2)",
                transform: `scale(${trustBadgePop})`,
              }}
            >
              <span style={{ fontSize: 36, fontWeight: 900, color: "#065F46" }}>
                🤝 Saste se zyada Bharosa bikta hai
              </span>
            </div>
          </div>
        )}

        {/* Teaser Blur + Dark-Glass & Cyan-Bordered Teaser Card */}
        {isTeaser && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              backdropFilter: "blur(8px)",
              backgroundColor: "rgba(11, 17, 32, 0.64)",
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
                backgroundColor: "rgba(15, 23, 42, 0.9)",
                border: "4px solid #38BDF8",
                borderRadius: 34,
                padding: "48px 44px",
                textAlign: "center",
                boxShadow:
                  "0 28px 64px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(56, 189, 248, 0.25)",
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
                “Family se <span style={{ color: "#38BDF8" }}>poochkar</span> aaunga!”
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
              <span style={{ fontSize: 40, fontWeight: 900, color: "#0B1120" }}>
                Follow for Part 4
              </span>
              <span
                style={{
                  fontSize: 42,
                  fontWeight: 900,
                  color: "#0B1120",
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
