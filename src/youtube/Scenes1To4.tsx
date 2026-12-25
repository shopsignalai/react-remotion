import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LOGO_CANDIDATES, resolveStaticFile } from "../data/assets";
import { monoFont, sansFont } from "../fonts";
import {
  YouTubeLightCanvas,
  YouTubeSectionHeader,
} from "./YouTubeShell";

/* -------------------------------------------------------------------------- */
/* Scene 1 (0–240f / 0–8s): Animated Top-Down Showroom Floor                  */
/* -------------------------------------------------------------------------- */
export const YouTubeScene1ShowroomFloor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 165, mass: 0.85 },
  });

  // Headline switch around f=105
  const line1Fade = interpolate(frame, [95, 110], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2In = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.8 },
  });

  // Customer couple path inside 760x540 floor plan SVG:
  // Start below glass entrance (240, 505) -> walk past smartphone table (230, 315)
  // -> arrive at sales & billing counter (500, 270) -> pause & talk (f 75..135)
  // -> walk back out empty-handed toward entrance (240, 505)
  const cx = interpolate(
    frame,
    [0, 15, 50, 78, 135, 165, 200],
    [240, 240, 235, 495, 495, 260, 240],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const cy = interpolate(
    frame,
    [0, 15, 50, 78, 135, 165, 200],
    [510, 445, 305, 270, 270, 385, 515],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Partner dot stays close beside primary dot
  const p2x = cx - 32;
  const p2y = cy + 16;

  // Conversation pulse while at counter (78..135)
  const isTalking = frame >= 76 && frame <= 136;
  const talkPulse = isTalking ? 0.5 + 0.5 * Math.sin((frame - 76) * 0.35) : 0;

  // Red walk-out radar pulse & badge after f=136
  const walkoutActive = frame >= 136;
  const radarPop = spring({
    frame: Math.max(0, frame - 138),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const radarRing = ((frame - 136) % 36) / 36;

  const isWalkOutPhase = frame >= 110;
  const walkOutCount = Math.round(
    interpolate(frame, [136, 205], [28, 29], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill>
      <YouTubeLightCanvas />

      <div
        className="relative flex h-full w-full items-center justify-between px-24"
        style={{ paddingTop: 40, paddingBottom: 110 }}
      >
        {/* Left Headline & Showroom Live Metrics Overlay */}
        <div
          className="flex flex-col justify-center"
          style={{
            width: 660,
            opacity: cardIn,
            transform: `translateX(${(1 - cardIn) * -28}px)`,
          }}
        >
          <div
            className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full px-5 py-2 shadow-sm"
            style={{
              backgroundColor: isWalkOutPhase
                ? "rgba(239, 68, 68, 0.1)"
                : "rgba(37, 99, 235, 0.08)",
              border: isWalkOutPhase
                ? "1.5px solid rgba(239, 68, 68, 0.3)"
                : "1.5px solid rgba(37, 99, 235, 0.25)",
            }}
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: isWalkOutPhase ? "#EF4444" : "#2563EB",
              }}
            />
            <span
              className="font-bold uppercase tracking-wider"
              style={{
                fontFamily: monoFont,
                fontSize: 18,
                color: isWalkOutPhase ? "#DC2626" : "#1D4ED8",
              }}
            >
              {isWalkOutPhase
                ? "01 · UNTRACKED WALK-OUT"
                : "01 · SHOWROOM FLOOR"}
            </span>
          </div>

          <div className="relative" style={{ minHeight: 240 }}>
            {/* Headline 1 */}
            <h1
              className="font-extrabold tracking-tight text-slate-900"
              style={{
                fontFamily: sansFont,
                fontSize: 64,
                lineHeight: 1.12,
                opacity: line1Fade,
                position: frame >= 110 ? "absolute" : "relative",
                top: 0,
                left: 0,
                right: 0,
              }}
            >
              Showroom mein roz{" "}
              <span className="text-blue-600">customers</span> aate hain...
            </h1>

            {/* Headline 2 */}
            {frame >= 104 ? (
              <h1
                className="font-extrabold tracking-tight text-slate-900"
                style={{
                  fontFamily: sansFont,
                  fontSize: 64,
                  lineHeight: 1.12,
                  opacity: line2In,
                  transform: `translateY(${(1 - line2In) * 18}px)`,
                }}
              >
                Asli <span className="text-red-600">nuksan</span> woh hai jo
                bina liye nikal jaaye.
              </h1>
            ) : null}
          </div>

          {/* Two clean live KPI pills */}
          <div className="mt-8 grid grid-cols-2 gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
              <div
                className="font-bold uppercase tracking-wider text-slate-500"
                style={{ fontFamily: monoFont, fontSize: 16 }}
              >
                WALK-INS TODAY
              </div>
              <div
                className="mt-1 font-black text-slate-900"
                style={{ fontFamily: sansFont, fontSize: 44 }}
              >
                42
              </div>
            </div>

            <div
              className="rounded-2xl px-6 py-5 shadow-sm"
              style={{
                backgroundColor: walkoutActive ? "#FEF2F2" : "#FFFFFF",
                border: walkoutActive
                  ? "1.5px solid rgba(239, 68, 68, 0.35)"
                  : "1.5px solid #E2E8F0",
              }}
            >
              <div
                className="font-bold uppercase tracking-wider"
                style={{
                  fontFamily: monoFont,
                  fontSize: 16,
                  color: walkoutActive ? "#DC2626" : "#64748B",
                }}
              >
                UNBILLED WALK-OUTS
              </div>
              <div
                className="mt-1 font-black"
                style={{
                  fontFamily: sansFont,
                  fontSize: 44,
                  color: walkoutActive ? "#DC2626" : "#0F172A",
                }}
              >
                {walkOutCount}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Bird's-Eye 2D Architectural Showroom Floor Plan */}
        <div
          className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
          style={{
            width: 920,
            height: 640,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 24}px) scale(${0.96 + cardIn * 0.04})`,
          }}
        >
          <div className="mb-3 flex items-center justify-between px-2">
            <span
              className="font-bold uppercase tracking-widest text-slate-500"
              style={{ fontFamily: monoFont, fontSize: 16 }}
            >
              FLOOR PLAN · TOP-DOWN VIEW
            </span>
            <span
              className="rounded-full bg-slate-100 px-3.5 py-1 font-bold text-slate-600"
              style={{ fontFamily: monoFont, fontSize: 14 }}
            >
              LIVE FOOTFALL TRACE
            </span>
          </div>

          <svg
            viewBox="0 0 760 540"
            className="h-[545px] w-full rounded-2xl border border-slate-200 bg-slate-50"
          >
            <defs>
              <pattern
                id="floor-blueprint-grid"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
              </pattern>
              <radialGradient id="buyer-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="walkout-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EF4444" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Blueprint grid background */}
            <rect width="760" height="540" fill="url(#floor-blueprint-grid)" />

            {/* Exterior architectural walls (with entrance gap at bottom 155..310) */}
            <path
              d="M 40 36 H 720 V 488 H 310 M 155 488 H 40 V 36"
              fill="none"
              stroke="#0F172A"
              strokeWidth="10"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* Glass Sliding Entrance Doors */}
            <line
              x1="155"
              y1="488"
              x2="225"
              y2="488"
              stroke="#2563EB"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="240"
              y1="488"
              x2="310"
              y2="488"
              stroke="#2563EB"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect
              x="162"
              y="498"
              width="142"
              height="26"
              rx="13"
              fill="#DBEAFE"
              stroke="#93C5FD"
              strokeWidth="1.5"
            />
            <text
              x="233"
              y="516"
              textAnchor="middle"
              fill="#1D4ED8"
              fontFamily={monoFont}
              fontSize="12"
              fontWeight="700"
            >
              GLASS ENTRANCE
            </text>

            {/* Zone 1: LED TV Display Wall (Top Left) */}
            <rect
              x="64"
              y="60"
              width="292"
              height="74"
              rx="14"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            {[82, 150, 218, 286].map((tx, idx) => (
              <g key={tx}>
                <rect
                  x={tx}
                  y="72"
                  width="52"
                  height="14"
                  rx="4"
                  fill={idx === 1 ? "#2563EB" : "#0F172A"}
                />
                <rect
                  x={tx + 8}
                  y="90"
                  width="36"
                  height="5"
                  rx="2.5"
                  fill="#94A3B8"
                />
              </g>
            ))}
            <text
              x="210"
              y="120"
              textAnchor="middle"
              fill="#475569"
              fontFamily={monoFont}
              fontSize="12"
              fontWeight="700"
            >
              LED TV WALL · QLED SERIES
            </text>

            {/* Zone 2: Smartphone Display Island (Center-Left) */}
            <rect
              x="120"
              y="220"
              width="176"
              height="108"
              rx="18"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            {[0, 1, 2].map((col) => (
              <g key={col}>
                <rect
                  x={145 + col * 48}
                  y="242"
                  width="30"
                  height="46"
                  rx="5"
                  fill="#EFF6FF"
                  stroke="#93C5FD"
                  strokeWidth="1.5"
                />
                <circle
                  cx={160 + col * 48}
                  cy="265"
                  r="4"
                  fill="#2563EB"
                />
              </g>
            ))}
            <text
              x="208"
              y="312"
              textAnchor="middle"
              fill="#475569"
              fontFamily={monoFont}
              fontSize="12"
              fontWeight="700"
            >
              SMARTPHONE DISPLAY
            </text>

            {/* Zone 3: Sales & Billing Desk (Right) */}
            <rect
              x="530"
              y="148"
              width="136"
              height="250"
              rx="18"
              fill="#0F172A"
            />
            {/* POS terminal & Counter Phone */}
            <rect
              x="555"
              y="182"
              width="86"
              height="52"
              rx="8"
              fill="#1E293B"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <text
              x="598"
              y="213"
              textAnchor="middle"
              fill="#94A3B8"
              fontFamily={monoFont}
              fontSize="11"
              fontWeight="700"
            >
              POS DESK
            </text>
            <rect
              x="568"
              y="280"
              width="58"
              height="36"
              rx="7"
              fill="#1E293B"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text
              x="598"
              y="366"
              textAnchor="middle"
              fill="#CBD5E1"
              fontFamily={monoFont}
              fontSize="12"
              fontWeight="700"
            >
              SALES COUNTER
            </text>

            {/* Sales Advisor Dot behind the counter */}
            <circle cx="556" cy="272" r="22" fill="rgba(22, 163, 74, 0.2)" />
            <circle
              cx="556"
              cy="272"
              r="13"
              fill="#16A34A"
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <text
              x="598"
              y="265"
              textAnchor="middle"
              fill="#86EFAC"
              fontFamily={monoFont}
              fontSize="10"
              fontWeight="700"
            >
              ADVISOR
            </text>

            {/* Dotted walk-in and walk-out trajectory */}
            <path
              d="M 240 485 L 235 305 L 495 270"
              fill="none"
              stroke="#93C5FD"
              strokeWidth="3"
              strokeDasharray="7 7"
            />
            {walkoutActive ? (
              <path
                d="M 495 270 L 260 385 L 240 495"
                fill="none"
                stroke="#FCA5A5"
                strokeWidth="3.5"
                strokeDasharray="7 7"
              />
            ) : null}

            {/* Conversation Pulse Rings when couple speaks with advisor */}
            {isTalking ? (
              <g>
                <circle
                  cx="525"
                  cy="271"
                  r={22 + talkPulse * 24}
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2.5"
                  opacity={0.7 - talkPulse * 0.45}
                />
                <circle
                  cx="525"
                  cy="271"
                  r={12 + talkPulse * 14}
                  fill="none"
                  stroke="#16A34A"
                  strokeWidth="2"
                  opacity={0.8 - talkPulse * 0.5}
                />
              </g>
            ) : null}

            {/* Soft Red Walk-Out Radar Pulse at Counter */}
            {walkoutActive ? (
              <g>
                <circle
                  cx="495"
                  cy="270"
                  r={18 + radarRing * 78}
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="3"
                  opacity={Math.max(0, 1 - radarRing)}
                />
                <circle
                  cx="495"
                  cy="270"
                  r={14 + ((radarRing + 0.45) % 1) * 78}
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="2"
                  opacity={Math.max(0, 1 - ((radarRing + 0.45) % 1))}
                />
              </g>
            ) : null}

            {/* Glowing Customer Couple Dots */}
            <circle
              cx={cx}
              cy={cy}
              r="34"
              fill={walkoutActive ? "url(#walkout-halo)" : "url(#buyer-halo)"}
            />
            <circle
              cx={p2x}
              cy={p2y}
              r="28"
              fill={walkoutActive ? "url(#walkout-halo)" : "url(#buyer-halo)"}
            />
            <circle
              cx={cx}
              cy={cy}
              r="14"
              fill={walkoutActive ? "#EF4444" : "#2563EB"}
              stroke="#FFFFFF"
              strokeWidth="3"
            />
            <circle
              cx={p2x}
              cy={p2y}
              r="12"
              fill={walkoutActive ? "#F87171" : "#3B82F6"}
              stroke="#FFFFFF"
              strokeWidth="3"
            />

            {/* Couple label */}
            <rect
              x={cx - 56}
              y={cy - 44}
              width="112"
              height="24"
              rx="12"
              fill="#0F172A"
            />
            <text
              x={cx}
              y={cy - 28}
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={monoFont}
              fontSize="11"
              fontWeight="700"
            >
              {walkoutActive ? "WALKING OUT" : "BUYER COUPLE"}
            </text>
          </svg>

          {/* Soft Red Radar Walk-Out Badge */}
          {walkoutActive ? (
            <div
              className="absolute flex items-center gap-3 rounded-2xl border-2 border-red-300 bg-red-50 px-5 py-3.5 shadow-xl"
              style={{
                right: 38,
                top: 96,
                opacity: radarPop,
                transform: `scale(${0.86 + radarPop * 0.14})`,
              }}
            >
              <span className="h-3.5 w-3.5 rounded-full bg-red-500" />
              <div className="flex flex-col">
                <span
                  className="font-bold uppercase tracking-wider text-red-600"
                  style={{ fontFamily: monoFont, fontSize: 12 }}
                >
                  WALK-OUT ALERT
                </span>
                <span
                  className="font-extrabold text-slate-900"
                  style={{ fontFamily: sansFont, fontSize: 20 }}
                >
                  Walk-Out: &ldquo;Soch ke batayenge&rdquo;
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 2 (240–450f / 8–15s): The Billing Blind Spot                         */
/* -------------------------------------------------------------------------- */
export const YouTubeScene2BlindSpot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftCardIn = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 16, stiffness: 175, mass: 0.85 },
  });

  const rightCardIn = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 16, stiffness: 175, mass: 0.85 },
  });

  const pulseCycle = (frame % 45) / 45;
  const questionPop = spring({
    frame: Math.max(0, frame - 32),
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.8 },
  });

  return (
    <AbsoluteFill>
      <YouTubeLightCanvas />

      <div className="relative flex h-full w-full flex-col items-center px-24">
        <YouTubeSectionHeader
          tag="02 · THE BILLING BLIND SPOT"
          title={
            <>
              Billing sees <span className="text-emerald-600">sold bills</span>,
              not <span className="text-blue-600">counter talks</span>
            </>
          }
        />

        {/* Widescreen Clean Split-Screen */}
        <div
          className="mt-12 grid w-full max-w-[1520px] grid-cols-2 gap-12"
          style={{ zIndex: 20 }}
        >
          {/* Left: Printed POS Receipt Card */}
          <div
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-10 shadow-lg"
            style={{
              height: 520,
              opacity: leftCardIn,
              transform: `translateX(${(1 - leftCardIn) * -32}px)`,
            }}
          >
            <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-6">
              <div>
                <div
                  className="font-bold uppercase tracking-wider text-slate-400"
                  style={{ fontFamily: monoFont, fontSize: 17 }}
                >
                  POS RECEIPT · INVOICE #4092
                </div>
                <div
                  className="mt-2 font-bold text-slate-700"
                  style={{ fontFamily: sansFont, fontSize: 26 }}
                >
                  55&quot; 4K QLED Smart TV
                </div>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl font-black text-emerald-700">
                ✓
              </div>
            </div>

            <div className="my-auto flex flex-col gap-3">
              <div
                className="font-black tracking-tight text-slate-900"
                style={{ fontFamily: sansFont, fontSize: 64 }}
              >
                ₹48,000 Billed ✓
              </div>
              <div
                className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-5 py-2 font-extrabold text-emerald-700"
                style={{
                  fontFamily: sansFont,
                  fontSize: 22,
                  border: "1.5px solid rgba(22, 163, 74, 0.28)",
                }}
              >
                <span>✓</span>
                <span>Sirf Sold Bills</span>
              </div>
            </div>

            {/* Clean receipt barcode */}
            <div className="border-t border-dashed border-slate-200 pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-end gap-1.5">
                  {[3, 6, 2, 5, 3, 7, 2, 4, 6, 3, 5, 2, 6, 3, 4, 5, 2, 6].map(
                    (w, i) => (
                      <div
                        key={i}
                        className="rounded-sm bg-slate-800"
                        style={{ width: w * 2, height: 34 }}
                      />
                    ),
                  )}
                </div>
                <span
                  className="font-bold uppercase tracking-wider text-emerald-700"
                  style={{ fontFamily: monoFont, fontSize: 16 }}
                >
                  RECORDED IN POS
                </span>
              </div>
            </div>
          </div>

          {/* Right: Dimmed Counter Conversation Card Pulsing with Signal Blue Ring */}
          <div
            className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-blue-300 p-10 shadow-lg"
            style={{
              height: 520,
              backgroundColor: "rgba(239, 246, 255, 0.72)",
              opacity: rightCardIn,
              transform: `translateX(${(1 - rightCardIn) * 32}px)`,
            }}
          >
            {/* Subtle dimmed conversation bars in background */}
            <div className="absolute inset-x-12 top-10 flex flex-col gap-3 opacity-35">
              <div className="h-4 w-3/4 rounded-full bg-slate-400" />
              <div className="h-4 w-1/2 rounded-full bg-slate-400" />
            </div>

            {/* Expanding Signal Blue Question Ring */}
            <div className="relative flex items-center justify-center">
              <div
                className="absolute rounded-full border-2 border-blue-500"
                style={{
                  width: 112 + pulseCycle * 130,
                  height: 112 + pulseCycle * 130,
                  opacity: Math.max(0, 0.75 - pulseCycle * 0.75),
                }}
              />
              <div
                className="absolute rounded-full border-2 border-blue-400"
                style={{
                  width: 112 + ((pulseCycle + 0.5) % 1) * 130,
                  height: 112 + ((pulseCycle + 0.5) % 1) * 130,
                  opacity: Math.max(0, 0.75 - ((pulseCycle + 0.5) % 1) * 0.75),
                }}
              />
              <div
                className="relative flex h-28 w-28 items-center justify-center rounded-full bg-blue-600 text-5xl font-black text-white shadow-xl"
                style={{
                  transform: `scale(${0.85 + questionPop * 0.15})`,
                  boxShadow: "0 18px 40px rgba(37, 99, 235, 0.36)",
                }}
              >
                ?
              </div>
            </div>

            <div className="mt-8 text-center">
              <div
                className="font-extrabold text-slate-900"
                style={{ fontFamily: sansFont, fontSize: 36 }}
              >
                Counter par kya baat hui?
              </div>
              <div
                className="mt-2 font-bold text-blue-700"
                style={{ fontFamily: sansFont, fontSize: 26 }}
              >
                Kisi ko nahi pata.
              </div>
            </div>

            <div
              className="mt-6 rounded-full border border-blue-200 bg-white px-5 py-2 font-bold uppercase tracking-wider text-blue-700 shadow-sm"
              style={{ fontFamily: monoFont, fontSize: 16 }}
            >
              70% WALK-OUTS · ZERO VISIBILITY
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 3 (450–690f / 15–23s): Zero Hardware Reveal                          */
/* -------------------------------------------------------------------------- */
export const YouTubeScene3ZeroHardware: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  // Phase 1 (0..85): Wearable badge icon appears, gets red slash NO BADGES NEEDED, then morphs left/fades
  const oldCardIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.8 },
  });
  const slashProgress = interpolate(frame, [28, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const morphProgress = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 17, stiffness: 160, mass: 0.9 },
  });

  // Tablet UI slides to center as badge morphs away
  const oldOpacity = interpolate(morphProgress, [0, 0.75], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const oldScale = interpolate(morphProgress, [0, 1], [1, 0.72]);
  const oldX = interpolate(morphProgress, [0, 1], [0, -280]);

  const deviceIn = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 17, stiffness: 155, mass: 0.9 },
  });

  const pillIn = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: { damping: 15, stiffness: 200, mass: 0.8 },
  });

  return (
    <AbsoluteFill>
      <YouTubeLightCanvas />

      <div className="relative flex h-full w-full flex-col items-center px-24">
        <YouTubeSectionHeader
          tag="03 · ZERO EXTRA HARDWARE"
          title={
            <>
              No badges. Runs on your{" "}
              <span className="text-blue-600">existing counter phone</span>
            </>
          }
        />

        <div
          className="relative mt-10 flex w-full flex-col items-center justify-center"
          style={{ height: 560, zIndex: 20 }}
        >
          {/* Morphing Stage A: Wearable Badge with Animated Red Slash */}
          {oldOpacity > 0.02 ? (
            <div
              className="absolute flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-14 py-12 shadow-xl"
              style={{
                width: 480,
                opacity: oldCardIn * oldOpacity,
                transform: `translateX(${oldX}px) scale(${(0.9 + oldCardIn * 0.1) * oldScale})`,
                zIndex: 25,
              }}
            >
              <div className="relative flex h-44 w-44 items-center justify-center rounded-3xl bg-slate-100">
                {/* Wearable Lanyard Badge SVG */}
                <svg viewBox="0 0 120 120" className="h-32 w-32">
                  <path
                    d="M 42 12 L 54 34 M 78 12 L 66 34"
                    stroke="#64748B"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <rect
                    x="32"
                    y="34"
                    width="56"
                    height="72"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#475569"
                    strokeWidth="4"
                  />
                  <circle cx="60" cy="60" r="11" fill="#94A3B8" />
                  <rect
                    x="44"
                    y="80"
                    width="32"
                    height="7"
                    rx="3.5"
                    fill="#CBD5E1"
                  />
                </svg>

                {/* Animated Red Diagonal Slash */}
                <svg
                  viewBox="0 0 140 140"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <line
                    x1="22"
                    y1="22"
                    x2={22 + 96 * slashProgress}
                    y2={22 + 96 * slashProgress}
                    stroke="#EF4444"
                    strokeWidth="12"
                    strokeLinecap="round"
                    opacity={slashProgress > 0.02 ? 1 : 0}
                  />
                </svg>
              </div>

              <div
                className="mt-6 rounded-full border border-red-200 bg-red-50 px-6 py-2 font-extrabold uppercase tracking-wider text-red-600"
                style={{
                  fontFamily: monoFont,
                  fontSize: 20,
                  opacity: slashProgress,
                }}
              >
                NO BADGES NEEDED
              </div>
            </div>
          ) : null}

          {/* Morphing Stage B: Counter Tablet / Smartphone UI Frame */}
          <div
            className="flex flex-col items-center"
            style={{
              opacity: deviceIn,
              transform: `scale(${0.88 + deviceIn * 0.12}) translateY(${(1 - deviceIn) * 28}px)`,
            }}
          >
            {/* Dark Slate/Navy Tablet Frame */}
            <div
              className="relative flex flex-col justify-between rounded-[36px] bg-slate-900 p-9 shadow-2xl"
              style={{
                width: 960,
                height: 410,
                border: "6px solid #1E293B",
                boxShadow: "0 30px 65px rgba(15, 23, 42, 0.24)",
              }}
            >
              {/* Tablet Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-5">
                <div className="flex items-center gap-4">
                  {logoSrc ? (
                    <Img
                      src={logoSrc}
                      alt="ShopSignal"
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        objectFit: "contain",
                      }}
                    />
                  ) : null}
                  <div>
                    <div
                      className="font-extrabold text-white"
                      style={{ fontFamily: sansFont, fontSize: 28 }}
                    >
                      Shop<span className="text-blue-400">Signal</span>
                    </div>
                    <div
                      className="font-bold uppercase tracking-wider text-slate-400"
                      style={{ fontFamily: monoFont, fontSize: 14 }}
                    >
                      COUNTER CAPTURE · ACTIVE
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-full border border-blue-500/40 bg-blue-500/15 px-5 py-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span
                    className="font-bold uppercase tracking-wider text-blue-200"
                    style={{ fontFamily: monoFont, fontSize: 16 }}
                  >
                    LISTENING · HINGLISH AI
                  </span>
                </div>
              </div>

              {/* Live Audio Waveform Bars */}
              <div className="my-auto flex h-36 items-center justify-center gap-3 px-6">
                {Array.from({ length: 28 }).map((_, idx) => {
                  const wave =
                    0.35 +
                    0.65 *
                      Math.abs(
                        Math.sin(frame * 0.22 + idx * 0.45) *
                          Math.cos(idx * 0.25),
                      );
                  const heightPx = Math.round(24 + wave * 105);
                  const isCenter = idx >= 9 && idx <= 18;
                  return (
                    <div
                      key={idx}
                      className="rounded-full"
                      style={{
                        width: 14,
                        height: heightPx,
                        background: isCenter
                          ? "linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)"
                          : "linear-gradient(180deg, #3B82F6 0%, #1D4ED8 100%)",
                        opacity: 0.72 + wave * 0.28,
                      }}
                    />
                  );
                })}
              </div>

              {/* Bottom counter prompt */}
              <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-800/75 px-6 py-3.5">
                <span
                  className="font-semibold text-slate-300"
                  style={{ fontFamily: sansFont, fontSize: 21 }}
                >
                  &ldquo;Sir, is 55-inch QLED par 0% EMI aur cashback dono hai...&rdquo;
                </span>
                <span
                  className="font-bold uppercase tracking-wider text-emerald-400"
                  style={{ fontFamily: monoFont, fontSize: 15 }}
                >
                  AUTO SYNCED
                </span>
              </div>
            </div>

            {/* Sleek Desk Stand Foot */}
            <div className="h-3.5 w-80 rounded-b-2xl bg-slate-300" />

            {/* Emerald Hardware Pill */}
            <div
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-emerald-600 px-8 py-3.5 shadow-lg"
              style={{
                opacity: pillIn,
                transform: `translateY(${(1 - pillIn) * 18}px) scale(${0.92 + pillIn * 0.08})`,
                boxShadow: "0 14px 30px rgba(22, 163, 74, 0.28)",
              }}
            >
              <span className="text-xl font-black text-white">✓</span>
              <span
                className="font-extrabold tracking-tight text-white"
                style={{ fontFamily: sansFont, fontSize: 24 }}
              >
                ₹0 Extra Hardware · Existing Counter Phone / Tablet
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 4 (690–1020f / 23–34s): Automated Stage-by-Stage Checklist           */
/* -------------------------------------------------------------------------- */
const CHECKLIST_ITEMS = [
  { label: "1. Product Demo", triggerFrame: 48 },
  { label: "2. 0% EMI Explained", triggerFrame: 102 },
  { label: "3. Bank Cashback", triggerFrame: 156 },
  { label: "4. Exchange Offer", triggerFrame: 210 },
] as const;

export const YouTubeScene4Checklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 17, stiffness: 175, mass: 0.85 },
  });

  const completedCount = CHECKLIST_ITEMS.filter(
    (item) => frame >= item.triggerFrame,
  ).length;

  const auditPercent = Math.round(
    interpolate(frame, [20, 230], [12, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Flowing particle dot along connector line
  const particleT = (frame % 36) / 36;

  return (
    <AbsoluteFill>
      <YouTubeLightCanvas />

      <div className="relative flex h-full w-full flex-col items-center px-20">
        <YouTubeSectionHeader
          tag="04 · AUTO CHECKLIST SCAN"
          title={
            <>
              Every talk checked against your{" "}
              <span className="text-emerald-600">sales playbook</span>
            </>
          }
        />

        {/* Widescreen Left-to-Right Pipeline */}
        <div
          className="mt-12 flex w-full max-w-[1620px] items-center justify-between gap-6"
          style={{
            zIndex: 20,
            opacity: panelIn,
            transform: `translateY(${(1 - panelIn) * 20}px)`,
          }}
        >
          {/* Left Panel: Live Hinglish/Hindi Audio Stream */}
          <div
            className="flex flex-col justify-between rounded-3xl bg-slate-900 p-9 shadow-2xl"
            style={{ width: 690, height: 520 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-3.5 w-3.5 rounded-full bg-blue-400" />
                <span
                  className="font-bold uppercase tracking-wider text-blue-200"
                  style={{ fontFamily: monoFont, fontSize: 17 }}
                >
                  COUNTER AUDIO · HINGLISH
                </span>
              </div>
              <span
                className="rounded-full bg-slate-800 px-4 py-1.5 font-bold text-slate-300"
                style={{ fontFamily: monoFont, fontSize: 15 }}
              >
                00:42 TALK
              </span>
            </div>

            {/* Waveform */}
            <div className="flex h-36 items-center justify-center gap-2.5">
              {Array.from({ length: 22 }).map((_, i) => {
                const wave =
                  0.3 +
                  0.7 *
                    Math.abs(
                      Math.sin(frame * 0.24 + i * 0.42) * Math.cos(i * 0.3),
                    );
                return (
                  <div
                    key={i}
                    className="rounded-full"
                    style={{
                      width: 13,
                      height: Math.round(22 + wave * 96),
                      background:
                        "linear-gradient(180deg, #60A5FA 0%, #2563EB 100%)",
                    }}
                  />
                );
              })}
            </div>

            {/* Captured Quotes */}
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-800/80 p-5">
              <div
                className="font-bold uppercase tracking-wider text-slate-400"
                style={{ fontFamily: monoFont, fontSize: 14 }}
              >
                EXTRACTED SIGNALS
              </div>
              <div
                className="font-semibold text-white"
                style={{ fontFamily: sansFont, fontSize: 22, lineHeight: 1.35 }}
              >
                &ldquo;Customer liked 55&quot; QLED, asked for EMI &amp; old TV
                exchange value...&rdquo;
              </div>
            </div>
          </div>

          {/* Animated Signal Connector Arrow */}
          <div className="relative flex w-24 items-center justify-center">
            <svg viewBox="0 0 96 40" className="h-10 w-24">
              <line
                x1="4"
                y1="20"
                x2="78"
                y2="20"
                stroke="#93C5FD"
                strokeWidth="4"
                strokeDasharray="8 6"
              />
              <polygon points="74,10 92,20 74,30" fill="#2563EB" />
              <circle
                cx={8 + particleT * 68}
                cy="20"
                r="6"
                fill="#16A34A"
              />
            </svg>
          </div>

          {/* Right Panel: 4-Item Checklist Ticking in Sequence */}
          <div
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-9 shadow-xl"
            style={{ width: 790, height: 520 }}
          >
            {/* Header + Audit Progress */}
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="font-extrabold text-slate-900"
                  style={{ fontFamily: sansFont, fontSize: 28 }}
                >
                  Automated Playbook Audit
                </span>
                <span
                  className="rounded-full bg-emerald-50 px-4 py-1.5 font-extrabold text-emerald-700"
                  style={{ fontFamily: monoFont, fontSize: 18 }}
                >
                  {completedCount}/4 VERIFIED · {auditPercent}%
                </span>
              </div>

              <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${auditPercent}%`,
                    background:
                      "linear-gradient(90deg, #2563EB 0%, #16A34A 100%)",
                  }}
                />
              </div>
            </div>

            {/* 4 Checklist Rows */}
            <div className="mt-5 flex flex-col gap-3.5">
              {CHECKLIST_ITEMS.map((item) => {
                const isDone = frame >= item.triggerFrame;
                const checkPop = isDone
                  ? spring({
                      frame: Math.max(0, frame - item.triggerFrame),
                      fps,
                      config: { damping: 12, stiffness: 260, mass: 0.6 },
                    })
                  : 0;

                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-2xl px-6 py-4"
                    style={{
                      backgroundColor: isDone ? "#F0FDF4" : "#F8FAFC",
                      border: isDone
                        ? "1.5px solid rgba(22, 163, 74, 0.35)"
                        : "1.5px solid #E2E8F0",
                      transform: isDone
                        ? `scale(${0.98 + checkPop * 0.02})`
                        : "scale(1)",
                    }}
                  >
                    <span
                      className="font-extrabold"
                      style={{
                        fontFamily: sansFont,
                        fontSize: 26,
                        color: isDone ? "#0F172A" : "#64748B",
                      }}
                    >
                      {item.label}
                    </span>

                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl font-black"
                      style={{
                        backgroundColor: isDone ? "#16A34A" : "#E2E8F0",
                        color: isDone ? "#FFFFFF" : "#94A3B8",
                        fontSize: 22,
                        transform: isDone
                          ? `scale(${0.75 + checkPop * 0.25})`
                          : "scale(1)",
                      }}
                    >
                      ✓
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
