import React from "react";
import {
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LOGO_CANDIDATES, resolveStaticFile } from "../data/assets";
import { sansFont } from "../fonts";
import {
  CartoonAvatar,
  CartoonCustomer,
  CartoonManagerBust,
  CartoonOwnerBust,
  CartoonSalesman,
} from "./LiveConceptCharacters";
import {
  BeatTransition,
  CartoonHopefulShowroomBg,
  CartoonShowroomBg,
  CartoonSparkles,
  CartoonStarryNightBg,
  CartoonSunriseOfficeBg,
  CartoonSunriseRaysBg,
} from "./LiveConceptEffects";

const BEAT_SPRING = { damping: 13, stiffness: 130 };
const OUTLINE = "#0F172A";

// ─────────────────────────────────────────────────────────────────────────────
// Scene 1 (0–312f): Beats 1A (0–60f), 1B (60–134f), 1C (134–312f)
// ─────────────────────────────────────────────────────────────────────────────
export const Scene1RetailMath: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1b = Math.round((60 / 312) * durationInFrames);
  const b1c = Math.round((134 / 312) * durationInFrames);

  // Beat 1A: Bright Showroom + Big Happy Salesman + Top-Left "50 AAYE" Pill
  if (frame < b1b) {
    const enter = spring({ frame, fps, config: BEAT_SPRING });
    const count = Math.round(
      interpolate(frame, [0, 20], [0, 50], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    const bgParallax = interpolate(frame, [0, b1b], [12, -12], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <BeatTransition direction="up" beatStart={0} beatDuration={b1b}>
        <div
          style={{
            width: 1080,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            fontFamily: sansFont,
          }}
        >
          <CartoonShowroomBg mood="day" parallaxX={bgParallax} />

          {/* Top-Left Bold White/Black Pill Badge */}
          <div
            style={{
              position: "absolute",
              left: 56,
              top: 56,
              backgroundColor: "#FFFFFF",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 999,
              padding: "18px 40px",
              boxShadow: "0 10px 0 #0F172A",
              transform: `scale(${enter})`,
              zIndex: 5,
            }}
          >
            <span
              style={{
                fontSize: 54,
                fontWeight: 900,
                color: OUTLINE,
                letterSpacing: "-0.02em",
              }}
            >
              {count} AAYE
            </span>
          </div>

          {/* Big Happy Salesman (475px) Greeting Near Counter */}
          <div
            style={{
              position: "absolute",
              left: 255,
              bottom: 60,
              zIndex: 4,
              transform: `translateY(${interpolate(enter, [0, 1], [48, 0])}px)`,
            }}
          >
            <CartoonSalesman height={475} expression="smile" pose="welcome" />
          </div>
        </div>
      </BeatTransition>
    );
  }

  // Beat 1B: 2 Big Customers Exit Right + Shocked Salesman w/ Sweat + "40 BINA KHARIDE GAYE"
  if (frame < b1c) {
    const f = frame - b1b;
    const beatDur = Math.max(1, b1c - b1b);
    const slam = spring({ frame: f, fps, config: BEAT_SPRING });
    const bgParallax = interpolate(f, [0, beatDur], [-6, -24], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const c1X = interpolate(f, [0, 68], [410, 820], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const c2X = interpolate(f, [4, 72], [580, 960], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <BeatTransition direction="left" beatStart={b1b} beatDuration={beatDur}>
        <div
          style={{
            width: 1080,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            fontFamily: sansFont,
          }}
        >
          <CartoonShowroomBg mood="day" parallaxX={bgParallax} showExitDoor={true} />

          {/* Red/White Bold Pill Slam */}
          <div
            style={{
              position: "absolute",
              top: 52,
              left: 56,
              backgroundColor: "#FFFFFF",
              border: "5px solid #DC2626",
              borderRadius: 999,
              padding: "18px 38px",
              boxShadow: "0 10px 0 #DC2626",
              transform: `scale(${interpolate(slam, [0, 1], [1.22, 1])})`,
              opacity: slam,
              zIndex: 6,
            }}
          >
            <span
              style={{
                fontSize: 48,
                fontWeight: 900,
                color: "#DC2626",
                letterSpacing: "-0.02em",
              }}
            >
              40 BINA KHARIDE GAYE
            </span>
          </div>

          {/* Shocked Salesman w/ Sweat Drops */}
          <div style={{ position: "absolute", left: 72, bottom: 64, zIndex: 4 }}>
            <CartoonSalesman height={455} expression="shocked" pose="shocked" />
          </div>

          {/* 2 Big Customers Walking Briskly Right */}
          <div style={{ position: "absolute", left: c1X, bottom: 68, zIndex: 3 }}>
            <CartoonCustomer
              height={435}
              shirtColor="#F97316"
              walking={true}
              walkPhaseOffset={0}
            />
          </div>
          <div style={{ position: "absolute", left: c2X, bottom: 68, zIndex: 2 }}>
            <CartoonCustomer
              height={430}
              shirtColor="#0EA5E9"
              walking={true}
              walkPhaseOffset={1.6}
            />
          </div>
        </div>
      </BeatTransition>
    );
  }

  // Beat 1C: Zoom-In on Big Confused Salesman + "Price?" vs "Staff ki Galti?"
  const f = frame - b1c;
  const beatDur = Math.max(1, durationInFrames - b1c);
  const zoomScale = interpolate(f, [0, beatDur], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const priceDelay = Math.round((64 / 178) * beatDur);
  const staffDelay = Math.round((110 / 178) * beatDur);
  const pricePop = spring({
    frame: Math.max(0, f - priceDelay),
    fps,
    config: BEAT_SPRING,
  });
  const staffPop = spring({
    frame: Math.max(0, f - staffDelay),
    fps,
    config: BEAT_SPRING,
  });

  return (
    <BeatTransition direction="up" beatStart={b1c} beatDuration={beatDur}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
        }}
      >
        <CartoonShowroomBg mood="day" parallaxX={interpolate(f, [0, beatDur], [12, -12])} />

        {/* Zooming Container */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `scale(${zoomScale})`,
            transformOrigin: "center 72%",
            zIndex: 4,
          }}
        >
          {/* Left Pill: Price? (Red) */}
          <div
            style={{
              position: "absolute",
              left: 72,
              top: 390,
              backgroundColor: "#FEF2F2",
              border: "5px solid #DC2626",
              borderRadius: 999,
              padding: "20px 44px",
              boxShadow: "0 10px 0 #DC2626",
              opacity: pricePop,
              transform: `scale(${pricePop}) rotate(-5deg)`,
              zIndex: 6,
            }}
          >
            <span style={{ fontSize: 48, fontWeight: 900, color: "#DC2626" }}>Price?</span>
          </div>

          {/* Right Pill: Staff ki Galti? (Yellow / Black) */}
          <div
            style={{
              position: "absolute",
              right: 64,
              top: 410,
              backgroundColor: "#FACC15",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 999,
              padding: "20px 38px",
              boxShadow: "0 10px 0 #0F172A",
              opacity: staffPop,
              transform: `scale(${staffPop}) rotate(4deg)`,
              zIndex: 6,
            }}
          >
            <span style={{ fontSize: 44, fontWeight: 900, color: OUTLINE }}>
              Staff ki Galti?
            </span>
          </div>

          <div style={{ position: "absolute", left: 405, bottom: 72 }}>
            <CartoonSalesman height={495} expression="confused" pose="confused" />
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 2 (312–476f): Beats 2A (0–99f) & 2B (99–164f)
// ─────────────────────────────────────────────────────────────────────────────
export const Scene2CCTVPunchline: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b2b = Math.round((99 / 164) * durationInFrames);

  // Beat 2A: Dimmed Evening Showroom + Bold CCTV + Light Cone + Departing Customer
  if (frame < b2b) {
    const mutePulse = 1 + 0.08 * Math.sin((frame / fps) * Math.PI * 3.6);
    const blinkOn = Math.floor(frame / 10) % 2 === 0;
    const customerX = interpolate(frame, [0, b2b], [470, 680], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <BeatTransition direction="left" beatStart={0} beatDuration={b2b}>
        <div
          style={{
            width: 1080,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            fontFamily: sansFont,
          }}
        >
          <CartoonShowroomBg mood="evening" parallaxX={interpolate(frame, [0, b2b], [10, -10])} />

          {/* Translucent Grey Light Cone Pointing at Departing Customer */}
          <svg
            width="1080"
            height="1080"
            viewBox="0 0 1080 1080"
            fill="none"
            style={{ position: "absolute", inset: 0, zIndex: 2 }}
          >
            <polygon points="245,195 1010,470 500,1040" fill="#CBD5E1" fillOpacity="0.26" />
            <line
              x1="245"
              y1="195"
              x2="1010"
              y2="470"
              stroke="#E2E8F0"
              strokeWidth="4"
              strokeDasharray="12 12"
            />
            <line
              x1="245"
              y1="195"
              x2="500"
              y2="1040"
              stroke="#E2E8F0"
              strokeWidth="4"
              strokeDasharray="12 12"
            />
          </svg>

          {/* Large Black-Outlined CCTV Camera Top-Left */}
          <div style={{ position: "absolute", left: 42, top: 48, zIndex: 5 }}>
            <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
              <rect
                x="12"
                y="24"
                width="24"
                height="82"
                rx="10"
                fill="#0F172A"
                stroke="#FFFFFF"
                strokeWidth="3"
              />
              <path d="M32 58H78L98 92" stroke="#94A3B8" strokeWidth="14" strokeLinecap="round" />
              <g transform="rotate(24 148 102)">
                <rect
                  x="64"
                  y="52"
                  width="150"
                  height="72"
                  rx="18"
                  fill="#FFFFFF"
                  stroke={OUTLINE}
                  strokeWidth="6"
                />
                <path d="M212 60L240 52V124L212 116V60Z" fill={OUTLINE} />
                <circle cx="226" cy="88" r="12" fill="#2563EB" />
                <circle
                  cx="92"
                  cy="102"
                  r="8"
                  fill="#DC2626"
                  opacity={blinkOn ? 1 : 0.25}
                />
              </g>
            </svg>
          </div>

          {/* Pulsing Red Muted Speaker Badge */}
          <div
            style={{
              position: "absolute",
              left: 312,
              top: 66,
              backgroundColor: "#DC2626",
              border: "4px solid #FFFFFF",
              borderRadius: 999,
              padding: "12px 24px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
              transform: `scale(${mutePulse})`,
              zIndex: 6,
            }}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
              <path
                d="M11 5L6 9H2V15H6L11 19V5Z"
                fill="#FFFFFF"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M22 9L16 15M16 9L22 15" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span style={{ fontSize: 24, fontWeight: 900, color: "#FFFFFF" }}>NO AUDIO</span>
          </div>

          {/* Big Departing Customer */}
          <div style={{ position: "absolute", left: customerX, bottom: 72, zIndex: 4 }}>
            <CartoonCustomer height={450} shirtColor="#F97316" walking={true} />
          </div>
        </div>
      </BeatTransition>
    );
  }

  // Beat 2B: Punch-in Zoom on Customer + Huge Red "?" + Red Stamp Slam
  const f = frame - b2b;
  const beatDur = Math.max(1, durationInFrames - b2b);
  const punch = spring({ frame: f, fps, config: BEAT_SPRING });
  const stampSpring = spring({
    frame: Math.max(0, f - 8),
    fps,
    config: { damping: 11, stiffness: 190 },
  });
  const zoom = interpolate(f, [0, beatDur], [1.04, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <BeatTransition direction="right" beatStart={b2b} beatDuration={beatDur}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
        }}
      >
        <CartoonShowroomBg mood="evening" parallaxX={interpolate(f, [0, beatDur], [-8, -22])} />

        {/* Punch-in Zoomed Customer + Huge Red ? Thought Bubble */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: 190,
            transform: `scale(${zoom})`,
            transformOrigin: "center bottom",
            zIndex: 4,
          }}
        >
          <div
            style={{
              backgroundColor: "#FEF2F2",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 999,
              width: 158,
              height: 124,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
              boxShadow: "0 10px 0 #DC2626",
              transform: `scale(${punch})`,
            }}
          >
            <span style={{ fontSize: 78, fontWeight: 900, color: "#DC2626", lineHeight: 1 }}>
              ?
            </span>
          </div>

          <CartoonCustomer
            height={460}
            shirtColor="#F97316"
            expression="worried"
            walking={true}
          />
        </div>

        {/* Bold Tilted Red Stamp Slam */}
        <div
          style={{
            position: "absolute",
            bottom: 84,
            left: "50%",
            transform: `translateX(-50%) scale(${interpolate(stampSpring, [0, 1], [1.9, 1])}) rotate(-4deg)`,
            opacity: interpolate(stampSpring, [0, 0.25, 1], [0, 1, 1]),
            backgroundColor: "#DC2626",
            border: "5px solid #FFFFFF",
            borderRadius: 24,
            padding: "24px 44px",
            boxShadow: "0 16px 38px rgba(0, 0, 0, 0.45)",
            whiteSpace: "nowrap",
            zIndex: 10,
          }}
        >
          <span style={{ fontSize: 44, fontWeight: 900, color: "#FFFFFF" }}>
            KYUN GAYA? NAHI BATATA!
          </span>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 3 (476–877f): Beats 3A (0–140f), 3B (140–303f), 3C (303–401f)
// ─────────────────────────────────────────────────────────────────────────────
export const Scene3LiveSync: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b3b = Math.round((140 / 401) * durationInFrames);
  const b3c = Math.round((303 / 401) * durationInFrames);

  // Beat 3A: Hopeful Blue-Cream Showroom + Talking -> Customer Walks Out -> LIVE -> Checkmark
  if (frame < b3b) {
    const stepOutStart = Math.round(b3b * 0.52);
    const resultReadyStart = Math.round(b3b * 0.68);
    const customerSteppedOut = frame >= stepOutStart;
    const resultReady = frame >= resultReadyStart;

    const customerX = interpolate(frame, [stepOutStart, b3b - 10], [0, 320], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const customerOp = interpolate(frame, [stepOutStart, stepOutStart + 32], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const phoneCardPop = spring({
      frame: Math.max(0, frame - stepOutStart),
      fps,
      config: BEAT_SPRING,
    });
    const readyPop = spring({
      frame: Math.max(0, frame - resultReadyStart),
      fps,
      config: BEAT_SPRING,
    });

    const waveBars = Array.from({ length: 14 }, (_, i) =>
      Math.round(18 + 44 * Math.abs(Math.sin(frame * 0.3 + i * 0.7))),
    );

    return (
      <BeatTransition direction="up" beatStart={0} beatDuration={b3b}>
        <div
          style={{
            width: 1080,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            fontFamily: sansFont,
          }}
        >
          <CartoonHopefulShowroomBg />
          <CartoonSparkles startFrame={resultReadyStart} />

          {/* Talking Speech Bubbles */}
          {!customerSteppedOut && (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 340,
                  top: 390,
                  backgroundColor: "#FFFFFF",
                  border: `4px solid ${OUTLINE}`,
                  borderRadius: "24px 24px 24px 6px",
                  padding: "14px 28px",
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#2563EB",
                  boxShadow: "0 8px 0 #0F172A",
                  transform: `translateY(${Math.sin(frame * 0.25) * 4}px)`,
                  zIndex: 5,
                }}
              >
                • • •
              </div>
              <div
                style={{
                  position: "absolute",
                  right: 330,
                  top: 430,
                  backgroundColor: "#FFFFFF",
                  border: `4px solid ${OUTLINE}`,
                  borderRadius: "24px 24px 6px 24px",
                  padding: "14px 28px",
                  fontSize: 34,
                  fontWeight: 900,
                  color: "#0F172A",
                  boxShadow: "0 8px 0 #0F172A",
                  transform: `translateY(${Math.cos(frame * 0.25) * 4}px)`,
                  zIndex: 5,
                }}
              >
                • • •
              </div>
            </>
          )}

          {/* Big Salesman */}
          <div style={{ position: "absolute", left: 110, bottom: 72, zIndex: 4 }}>
            <CartoonSalesman
              height={460}
              expression={customerSteppedOut ? "smile" : "smile"}
              pose={customerSteppedOut ? "lookingAtPhone" : "talking"}
              phoneGlow={customerSteppedOut ? "blue" : "none"}
            />
          </div>

          {/* Big Customer Smiling & Walking Off */}
          <div
            style={{
              position: "absolute",
              right: 120 - customerX,
              bottom: 72,
              opacity: customerOp,
              zIndex: 3,
            }}
          >
            <CartoonCustomer
              height={445}
              shirtColor="#0EA5E9"
              facing={customerSteppedOut ? "right" : "left"}
              expression="smile"
              waving={customerSteppedOut}
              walking={customerSteppedOut}
            />
          </div>

          {/* Big Smartphone Result Popup */}
          {customerSteppedOut && (
            <div
              style={{
                position: "absolute",
                right: 76,
                top: 130,
                width: 530,
                backgroundColor: "#FFFFFF",
                border: `5px solid ${OUTLINE}`,
                borderRadius: 30,
                padding: "32px 30px",
                boxShadow: "0 14px 0 #0F172A",
                opacity: phoneCardPop,
                transform: `scale(${interpolate(phoneCardPop, [0, 1], [0.82, 1])})`,
                zIndex: 6,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  backgroundColor: resultReady ? "#DCFCE7" : "#EFF6FF",
                  border: `3px solid ${OUTLINE}`,
                  borderRadius: 999,
                  padding: "8px 20px",
                  marginBottom: 22,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: "#16A34A",
                  }}
                />
                <span style={{ fontSize: 22, fontWeight: 900, color: OUTLINE }}>
                  {resultReady ? "CONVERSATION ENDED" : "• LIVE"}
                </span>
              </div>

              {!resultReady ? (
                <div
                  style={{
                    height: 104,
                    backgroundColor: "#F8FAFC",
                    border: `3px solid ${OUTLINE}`,
                    borderRadius: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                  }}
                >
                  {waveBars.map((h, i) => (
                    <div
                      key={i}
                      style={{
                        width: 12,
                        height: h,
                        borderRadius: 999,
                        backgroundColor: i % 2 === 0 ? "#2563EB" : "#1D4ED8",
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    height: 104,
                    backgroundColor: "#16A34A",
                    border: `4px solid ${OUTLINE}`,
                    borderRadius: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 14,
                    transform: `scale(${interpolate(readyPop, [0, 1], [0.9, 1])})`,
                  }}
                >
                  <span style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF" }}>
                    ✓ TURANT RESULT READY
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </BeatTransition>
    );
  }

  // Beat 3B: Big Relieved Salesman on Left + 2 Black-Outlined White Speech Bubbles on Right
  if (frame < b3c) {
    const f = frame - b3b;
    const beatDur = Math.max(1, b3c - b3b);
    const tip1Delay = Math.round((56 / 163) * beatDur);
    const tip2Delay = Math.round((108 / 163) * beatDur);

    const tip1Pop = spring({
      frame: Math.max(0, f - tip1Delay),
      fps,
      config: BEAT_SPRING,
    });
    const tip2Pop = spring({
      frame: Math.max(0, f - tip2Delay),
      fps,
      config: BEAT_SPRING,
    });

    return (
      <BeatTransition direction="left" beatStart={b3b} beatDuration={beatDur}>
        <div
          style={{
            width: 1080,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            fontFamily: sansFont,
          }}
        >
          <CartoonHopefulShowroomBg />
          <CartoonSparkles startFrame={tip1Delay} />

          {/* Big Relieved/Smiling Salesman on Left */}
          <div style={{ position: "absolute", left: 68, bottom: 72, zIndex: 4 }}>
            <CartoonSalesman
              height={475}
              expression="smile"
              pose="lookingAtPhone"
              phoneGlow="blue"
            />
          </div>

          {/* 2 Bold Black-Outlined White Speech/Card Bubbles on Right */}
          <div
            style={{
              position: "absolute",
              left: 390,
              right: 54,
              top: 230,
              display: "flex",
              flexDirection: "column",
              gap: 32,
              zIndex: 5,
            }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: `5px solid ${OUTLINE}`,
                borderRadius: "28px 28px 28px 8px",
                padding: "30px 32px",
                boxShadow: "0 12px 0 #2563EB",
                opacity: tip1Pop,
                transform: `translateX(${interpolate(tip1Pop, [0, 1], [64, 0])}px)`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 900, color: "#2563EB", marginBottom: 8 }}>
                📱 PHONE TIP #1
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: OUTLINE, lineHeight: 1.2 }}>
                “EMI option batana bhool gaye”
              </div>
            </div>

            <div
              style={{
                backgroundColor: "#FFFFFF",
                border: `5px solid ${OUTLINE}`,
                borderRadius: "28px 28px 28px 8px",
                padding: "30px 32px",
                boxShadow: "0 12px 0 #FACC15",
                opacity: tip2Pop,
                transform: `translateX(${interpolate(tip2Pop, [0, 1], [64, 0])}px)`,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 900, color: "#DC2626", marginBottom: 8 }}>
                📱 PHONE TIP #2
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: OUTLINE, lineHeight: 1.2 }}>
                “Warranty nahi samjhayi”
              </div>
            </div>
          </div>
        </div>
      </BeatTransition>
    );
  }

  // Beat 3C: Sunrise Office Backdrop + Animated Yellow/Blue Lines -> Manager & Owner Big Busts
  const f = frame - b3c;
  const beatDur = Math.max(1, durationInFrames - b3c);
  const managerPop = spring({ frame: Math.max(0, f - 8), fps, config: BEAT_SPRING });
  const ownerPop = spring({ frame: Math.max(0, f - 24), fps, config: BEAT_SPRING });
  const dashOffset = -(f * 3.2);

  return (
    <BeatTransition direction="up" beatStart={b3c} beatDuration={beatDur}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
        }}
      >
        <CartoonSunriseOfficeBg />

        {/* Top Phone Sync Pill */}
        <div
          style={{
            position: "absolute",
            top: 56,
            left: "50%",
            transform: "translateX(-50%)",
            backgroundColor: "#2563EB",
            border: `5px solid ${OUTLINE}`,
            borderRadius: 999,
            padding: "14px 38px",
            boxShadow: "0 10px 0 #0F172A",
            whiteSpace: "nowrap",
            zIndex: 6,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 900, color: "#FFFFFF" }}>
            📱 LIVE COUNTER SYNC
          </span>
        </div>

        {/* Glowing Yellow & Blue Dotted Signal Lines */}
        <svg
          width="1080"
          height="240"
          viewBox="0 0 1080 240"
          fill="none"
          style={{ position: "absolute", top: 120, left: 0, zIndex: 3 }}
        >
          <path
            d="M 540 10 C 540 90, 280 70, 280 200"
            stroke="#2563EB"
            strokeWidth="7"
            strokeDasharray="12 12"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
          <path
            d="M 540 10 C 540 90, 800 70, 800 200"
            stroke="#FACC15"
            strokeWidth="7"
            strokeDasharray="12 12"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>

        {/* Two Side-by-Side Big Cartoon Bust Cards */}
        <div
          style={{
            position: "absolute",
            top: 290,
            left: 52,
            right: 52,
            bottom: 64,
            display: "flex",
            gap: 28,
            zIndex: 5,
          }}
        >
          {/* Left: Big Cartoon Manager */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 32,
              boxShadow: "0 12px 0 #0F172A",
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: managerPop,
              transform: `translateY(${interpolate(managerPop, [0, 1], [36, 0])}px)`,
            }}
          >
            <CartoonManagerBust height={400} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 34, fontWeight: 900, color: OUTLINE }}>Manager</div>
              <div style={{ fontSize: 23, fontWeight: 800, color: "#2563EB", marginTop: 4 }}>
                Live Alert: Walk-out reason
              </div>
            </div>
          </div>

          {/* Right: Big Cartoon Owner */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FFFFFF",
              border: `5px solid ${OUTLINE}`,
              borderRadius: 32,
              boxShadow: "0 12px 0 #0F172A",
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: ownerPop,
              transform: `translateY(${interpolate(ownerPop, [0, 1], [36, 0])}px)`,
            }}
          >
            <CartoonOwnerBust height={400} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 34, fontWeight: 900, color: OUTLINE }}>Owner</div>
              <div style={{ fontSize: 23, fontWeight: 800, color: "#16A34A", marginTop: 4 }}>
                Live Data: Store synced
              </div>
            </div>
          </div>
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 4 (877–1058f): Beats 4A (0–115f) & 4B (115–181f)
// ─────────────────────────────────────────────────────────────────────────────
export const Scene4ZeroHardware: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b4b = Math.round((115 / 181) * durationInFrames);

  // Beat 4A: 3 Bold Black-Outlined Icons Getting Red ❌ Slashes
  if (frame < b4b) {
    const rows = [
      { label: "Extra Hardware", icon: "📦", delay: 4 },
      { label: "Camera", icon: "📹", delay: Math.round(b4b * 0.48) },
      { label: "Mehnga Badge", icon: "🏷️", delay: Math.round(b4b * 0.72) },
    ];

    return (
      <BeatTransition direction="left" beatStart={0} beatDuration={b4b}>
        <div
          style={{
            width: 1080,
            height: 1080,
            position: "relative",
            overflow: "hidden",
            fontFamily: sansFont,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "64px 72px",
            gap: 34,
          }}
        >
          <CartoonSunriseOfficeBg />

          {rows.map((r) => {
            const pop = spring({
              frame: Math.max(0, frame - r.delay),
              fps,
              config: BEAT_SPRING,
            });
            const slashW = interpolate(pop, [0.2, 1], [0, 100], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={r.label}
                style={{
                  width: "100%",
                  backgroundColor: "#FFFFFF",
                  border: `5px solid ${OUTLINE}`,
                  borderRadius: 28,
                  padding: "36px 40px",
                  boxShadow: "0 12px 0 #DC2626",
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                  opacity: pop,
                  transform: `translateX(${interpolate(pop, [0, 1], [-50, 0])}px)`,
                  zIndex: 4,
                }}
              >
                <span style={{ fontSize: 60, lineHeight: 1 }}>❌</span>
                <span style={{ fontSize: 56, lineHeight: 1 }}>{r.icon}</span>
                <span
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    color: OUTLINE,
                    position: "relative",
                  }}
                >
                  {r.label}
                  <div
                    style={{
                      position: "absolute",
                      left: -8,
                      top: "52%",
                      width: `${slashW}%`,
                      height: 8,
                      backgroundColor: "#DC2626",
                      borderRadius: 999,
                    }}
                  />
                </span>
              </div>
            );
          })}
        </div>
      </BeatTransition>
    );
  }

  // Beat 4B: Bright Sunrise + Rays + Big Confident Salesman Holding Up Regular Phone
  const f = frame - b4b;
  const beatDur = Math.max(1, durationInFrames - b4b);
  const badgePop = spring({
    frame: Math.max(0, f - 8),
    fps,
    config: BEAT_SPRING,
  });
  const haloPulse = 0.94 + 0.08 * Math.sin((f / fps) * Math.PI * 3.2);

  return (
    <BeatTransition direction="up" beatStart={b4b} beatDuration={beatDur}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 60,
        }}
      >
        <CartoonSunriseRaysBg />
        <CartoonSparkles startFrame={4} />

        {/* Green Checkmark Burst Pill */}
        <div
          style={{
            position: "absolute",
            top: 72,
            backgroundColor: "#16A34A",
            border: `5px solid ${OUTLINE}`,
            borderRadius: 999,
            padding: "20px 48px",
            boxShadow: "0 12px 0 #0F172A",
            transform: `scale(${badgePop})`,
            zIndex: 6,
          }}
        >
          <span style={{ fontSize: 44, fontWeight: 900, color: "#FFFFFF" }}>
            ✓ STAFF KA APNA PHONE!
          </span>
        </div>

        {/* Big Confident Salesman (500px Tall) */}
        <div style={{ position: "relative", zIndex: 4 }}>
          <div
            style={{
              position: "absolute",
              right: -34,
              top: 12,
              width: 240,
              height: 240,
              borderRadius: 999,
              background:
                "radial-gradient(circle, rgba(22,163,74,0.34) 0%, rgba(22,163,74,0) 70%)",
              transform: `scale(${haloPulse})`,
              zIndex: 0,
            }}
          />
          <CartoonSalesman
            height={500}
            expression="confident"
            pose="holdingPhoneHigh"
            phoneGlow="green"
          />
        </div>
      </div>
    </BeatTransition>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Scene 5 (1058–1276f): Beats 5A (0–95f) & 5B (95–218f)
// ─────────────────────────────────────────────────────────────────────────────
export const Scene5BrandedCTA: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b5b = Math.round((95 / 218) * durationInFrames);
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const lineFill = interpolate(frame, [10, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isCTA = frame >= b5b;
  const ctaPop = isCTA
    ? spring({ frame: Math.max(0, frame - b5b), fps, config: BEAT_SPRING })
    : 0;
  const ctaPulse = isCTA
    ? 1 + 0.045 * Math.sin(((frame - b5b) / fps) * Math.PI * 2.8)
    : 1;

  return (
    <BeatTransition direction="up" beatStart={0} beatDuration={durationInFrames}>
      <div
        style={{
          width: 1080,
          height: 1080,
          position: "relative",
          overflow: "hidden",
          fontFamily: sansFont,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "56px 64px",
          textAlign: "center",
        }}
      >
        <CartoonStarryNightBg />
        {isCTA && <CartoonSparkles startFrame={0} />}

        {/* Glowing Coming Soon Pill */}
        <div
          style={{
            backgroundColor: "rgba(37, 99, 235, 0.25)",
            border: "2.5px solid #60A5FA",
            borderRadius: 999,
            padding: "10px 30px",
            fontSize: 24,
            fontWeight: 900,
            color: "#93C5FD",
            letterSpacing: "0.1em",
            zIndex: 4,
          }}
        >
          COMING SOON
        </div>

        {/* Bold White & Yellow ShopSignal Wordmark + Logo */}
        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 22,
            zIndex: 4,
          }}
        >
          {logoSrc ? (
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 24,
                backgroundColor: "#FFFFFF",
                border: "3px solid #FACC15",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 14,
              }}
            >
              <Img
                src={logoSrc}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          ) : null}
          <div
            style={{
              fontSize: 94,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            <span style={{ color: "#FFFFFF" }}>Shop</span>
            <span style={{ color: "#FACC15" }}>Signal</span>
          </div>
        </div>

        {/* Row of 3 Happy Connected Cartoon Avatars */}
        <div
          style={{
            marginTop: 44,
            position: "relative",
            width: 720,
            height: 215,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 4,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 84,
              right: 84,
              top: 82,
              height: 6,
              backgroundColor: "rgba(255,255,255,0.22)",
              borderRadius: 999,
              zIndex: 0,
            }}
          >
            <div
              style={{
                width: `${lineFill * 100}%`,
                height: "100%",
                backgroundColor: "#FACC15",
                borderRadius: 999,
              }}
            />
          </div>

          {[
            { role: "salesman" as const, label: "Salesman" },
            { role: "manager" as const, label: "Manager" },
            { role: "owner" as const, label: "Owner" },
          ].map((item) => (
            <div
              key={item.role}
              style={{
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <CartoonAvatar role={item.role} size={164} />
              <span style={{ fontSize: 24, fontWeight: 800, color: "#FFFFFF" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Beat 5B: Big Pulsing #FACC15 Yellow Pill CTA Button */}
        {isCTA && (
          <div
            style={{
              marginTop: 44,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
              opacity: ctaPop,
              transform: `translateY(${interpolate(ctaPop, [0, 1], [32, 0])}px)`,
              zIndex: 5,
            }}
          >
            <div
              style={{
                backgroundColor: "#FACC15",
                color: "#000000",
                border: "5px solid #FFFFFF",
                borderRadius: 999,
                padding: "26px 68px",
                fontSize: 52,
                fontWeight: 900,
                letterSpacing: "-0.01em",
                boxShadow: "0 18px 44px rgba(250, 204, 21, 0.38)",
                transform: `scale(${ctaPulse})`,
              }}
            >
              Comment: PILOT
            </div>
            <div style={{ fontSize: 32, fontWeight: 700, color: "#E2E8F0" }}>
              Apne showroom mein test karne ke liye
            </div>
          </div>
        )}
      </div>
    </BeatTransition>
  );
};
