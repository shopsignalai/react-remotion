import React, { useId } from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const INK = "#020617";
const STROKE = 3.5;

type MouthState = "closed" | "half" | "wide";

const getTalkingMouth = (frame: number, isTalking: boolean): MouthState => {
  if (!isTalking) return "closed";
  // Smooth 60fps lip-sync cadence (changes every 6 frames = 100ms)
  const cycle = Math.floor(frame / 6) % 4;
  if (cycle === 1) return "half";
  if (cycle === 2) return "wide";
  if (cycle === 3) return "half";
  return "closed";
};

const renderMouth = (
  cx: number,
  cy: number,
  mouthState: MouthState,
  expr: "hopeful" | "hurt" | "interested" | "happy" | "dismissive" | "regret" | "proCoach" | "welcoming",
  beardMode = false,
) => {
  if (mouthState === "wide") {
    return (
      <g>
        <path
          d={`M${cx - 19} ${cy - 4} Q${cx} ${cy - 2} ${cx + 19} ${cy - 4} Q${cx + 17} ${cy + 19} ${cx} ${cy + 19} Q${cx - 17} ${cy + 19} ${cx - 19} ${cy - 4}Z`}
          fill="#7F1D1D"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d={`M${cx - 14} ${cy - 2} Q${cx} ${cy + 1} ${cx + 14} ${cy - 2} L${cx + 11} ${cy + 5} L${cx - 11} ${cy + 5} Z`}
          fill="#FFFFFF"
        />
        <ellipse cx={cx} cy={cy + 12} rx="9" ry="4" fill="#F43F5E" />
      </g>
    );
  }
  if (mouthState === "half") {
    return (
      <g>
        <path
          d={`M${cx - 15} ${cy - 2} Q${cx} ${cy} ${cx + 15} ${cy - 2} Q${cx + 12} ${cy + 10} ${cx} ${cy + 10} Q${cx - 12} ${cy + 10} ${cx - 15} ${cy - 2}Z`}
          fill="#7F1D1D"
          stroke={INK}
          strokeWidth="2.8"
        />
        <rect x={cx - 9} y={cy - 1} width="18" height="3.8" rx="1.8" fill="#FFFFFF" />
      </g>
    );
  }

  if (expr === "hurt" || expr === "regret") {
    return (
      <path
        d={`M${cx - 16} ${cy + 7} Q${cx} ${cy - 5} ${cx + 16} ${cy + 7}`}
        stroke={beardMode ? "#F8FAFC" : INK}
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  if (expr === "dismissive") {
    return (
      <line
        x1={cx - 15}
        y1={cy + 2}
        x2={cx + 15}
        y2={cy + 2}
        stroke={beardMode ? "#F8FAFC" : INK}
        strokeWidth="3.8"
        strokeLinecap="round"
      />
    );
  }
  if (expr === "interested") {
    return (
      <path
        d={`M${cx - 14} ${cy + 1} Q${cx} ${cy + 9} ${cx + 14} ${cy + 1}`}
        stroke={beardMode ? "#F8FAFC" : INK}
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  return (
    <path
      d={`M${cx - 18} ${cy - 2} Q${cx} ${cy + 15} ${cx + 18} ${cy - 2}`}
      stroke={beardMode ? "#F8FAFC" : INK}
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2.5D Dark-Tech Customer (Soft Gradients + Spring Rigging + Breathing)
// ─────────────────────────────────────────────────────────────────────────────
export type DarkCustomerExpr = "hopeful" | "hurt" | "interested" | "happy";
export type DarkCustomerGesture =
  | "presenting"
  | "pullBack"
  | "leanIn"
  | "thumbsUp"
  | "idle";

export const DarkTechCustomer: React.FC<{
  height?: number;
  expression?: DarkCustomerExpr;
  phoneProp?: "oldPhone" | "newPhone" | "none";
  gesture?: DarkCustomerGesture;
  isTalking?: boolean;
  rimColor?: string;
}> = ({
  height = 820,
  expression = "hopeful",
  phoneProp = "oldPhone",
  gesture = "presenting",
  isTalking = false,
  rimColor = "#F59E0B",
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous natural breathing (scaleY 1.0 -> 1.02)
  const breathCycle = (Math.sin(frame / 22) + 1) * 0.5;
  const scaleY = interpolate(breathCycle, [0, 1], [1.0, 1.02]);
  const shoulderShift = Math.sin(frame / 24) * 2.5;
  const headTilt =
    expression === "hurt"
      ? -3.5
      : expression === "interested"
        ? 4
        : Math.sin(frame / 30) * 1.5;

  // Periodic natural eye blink every ~2.8s (168 frames at 60fps, open on frame 0)
  const blinkClosed = frame % 168 >= 161;

  // Smooth spring-physics arm rigging
  const armSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const gestureWave = Math.sin(frame / 14) * 4;
  const leanX = gesture === "leanIn" ? interpolate(armSpring, [0, 1], [0, 12]) : 0;

  const mouthState = getTalkingMouth(frame, isTalking);

  return (
    <svg
      width={height * 0.72}
      height={height}
      viewBox="0 0 380 530"
      style={{ overflow: "visible", opacity: 1 }}
    >
      <defs>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F2C4A7" />
          <stop offset="55%" stopColor="#E0A98A" />
          <stop offset="100%" stopColor="#C68663" />
        </linearGradient>
        <linearGradient id={`${uid}-jacket`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="60%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${uid}-hair`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>

      <g
        transform={`translate(${leanX} 415) scale(1 ${scaleY}) translate(0 -415)`}
      >
        {/* Neck */}
        <rect
          x="164"
          y="150"
          width="52"
          height="52"
          rx="16"
          fill={`url(#${uid}-skin)`}
          stroke={INK}
          strokeWidth={STROKE}
        />

        {/* Back Arm (Left) */}
        <g transform={`translate(0 ${shoulderShift})`}>
          {gesture === "thumbsUp" ? (
            <g transform={`translate(0 ${gestureWave * 0.5})`}>
              <path
                d="M116 218 Q70 256 68 202"
                stroke={INK}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M116 218 Q70 256 68 202"
                stroke={`url(#${uid}-jacket)`}
                strokeWidth="30"
                strokeLinecap="round"
                fill="none"
              />
              <rect
                x="50"
                y="154"
                width="34"
                height="40"
                rx="14"
                fill={`url(#${uid}-skin)`}
                stroke={INK}
                strokeWidth={STROKE}
              />
              <rect
                x="62"
                y="128"
                width="16"
                height="32"
                rx="8"
                fill={`url(#${uid}-skin)`}
                stroke={INK}
                strokeWidth="3.2"
              />
            </g>
          ) : (
            <g>
              <path
                d="M116 218 Q76 282 78 342"
                stroke={INK}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M116 218 Q76 282 78 342"
                stroke={`url(#${uid}-jacket)`}
                strokeWidth="30"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="78" cy="348" r="17" fill={`url(#${uid}-skin)`} stroke={INK} strokeWidth={STROKE} />
            </g>
          )}
        </g>

        {/* Torso (Modern Casual Overshirt + Rim Highlight) */}
        <g transform={`translate(0 ${shoulderShift * 0.6})`}>
          <path
            d="M110 204 Q190 190 270 204 L282 420 L98 420 Z"
            fill={`url(#${uid}-jacket)`}
            stroke={INK}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <path d="M268 206 L256 206 L268 418 L280 418 Z" fill={rimColor} opacity="0.28" />
          {/* Inner Tee Collar */}
          <polygon points="156,196 190,236 224,196" fill="#E2E8F0" stroke={INK} strokeWidth="3.2" />
          <polygon points="152,196 190,236 168,244 142,204" fill="#1E293B" stroke={INK} strokeWidth="3.2" />
          <polygon points="228,196 190,236 212,244 238,204" fill="#1E293B" stroke={INK} strokeWidth="3.2" />
        </g>

        {/* Right Arm + Phone Prop */}
        <g transform={`translate(0 ${shoulderShift + gestureWave * 0.4})`}>
          {gesture === "presenting" || phoneProp !== "none" ? (
            <g>
              <path
                d={`M266 220 Q${interpolate(armSpring, [0, 1], [300, 326])} 262 ${gesture === "pullBack" ? 278 : 316} ${gesture === "pullBack" ? 286 : 246}`}
                stroke={INK}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M266 220 Q${interpolate(armSpring, [0, 1], [300, 326])} 262 ${gesture === "pullBack" ? 278 : 316} ${gesture === "pullBack" ? 286 : 246}`}
                stroke={`url(#${uid}-jacket)`}
                strokeWidth="30"
                strokeLinecap="round"
                fill="none"
              />
              {phoneProp === "oldPhone" ? (
                <g transform={`translate(${gesture === "pullBack" ? 256 : 292} ${gesture === "pullBack" ? 202 : 162}) rotate(${gesture === "pullBack" ? -8 : 10})`}>
                  <rect x="0" y="0" width="58" height="98" rx="10" fill="#334155" stroke="#94A3B8" strokeWidth="3.5" />
                  <rect x="6" y="10" width="46" height="72" rx="6" fill="#0F172A" />
                  {/* Subtle worn crack line */}
                  <polyline points="14,22 28,36 20,48 34,60" stroke="#94A3B8" strokeWidth="2" fill="none" opacity="0.65" />
                </g>
              ) : phoneProp === "newPhone" ? (
                <g transform="translate(292 154) rotate(8)">
                  <rect x="-4" y="-4" width="68" height="112" rx="14" fill="#10B981" opacity="0.32" />
                  <rect x="0" y="0" width="60" height="104" rx="12" fill="#0F172A" stroke="#34D399" strokeWidth="3.5" />
                  <rect x="7" y="10" width="46" height="82" rx="7" fill="#10B981" opacity="0.85" />
                  <circle cx="20" cy="24" r="5" fill="#020617" />
                  <circle cx="20" cy="38" r="5" fill="#020617" />
                </g>
              ) : null}
              <circle
                cx={gesture === "pullBack" ? 276 : 314}
                cy={gesture === "pullBack" ? 284 : 244}
                r="17"
                fill={`url(#${uid}-skin)`}
                stroke={INK}
                strokeWidth={STROKE}
              />
            </g>
          ) : (
            <g>
              <path
                d="M266 218 Q304 282 302 342"
                stroke={INK}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M266 218 Q304 282 302 342"
                stroke={`url(#${uid}-jacket)`}
                strokeWidth="30"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="302" cy="348" r="17" fill={`url(#${uid}-skin)`} stroke={INK} strokeWidth={STROKE} />
            </g>
          )}
        </g>

        {/* Head w/ Smooth Tilt */}
        <g transform={`translate(190 120) rotate(${headTilt}) translate(-190 -120)`}>
          <ellipse cx="122" cy="112" rx="14" ry="20" fill="#C68663" stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="258" cy="112" rx="14" ry="20" fill="#C68663" stroke={INK} strokeWidth={STROKE} />
          <rect
            x="128"
            y="40"
            width="124"
            height="136"
            rx="58"
            fill={`url(#${uid}-skin)`}
            stroke={INK}
            strokeWidth={STROKE}
          />
          <path
            d="M126 86 Q126 24 192 26 Q254 26 254 86 Q230 58 190 60 Q150 58 126 86 Z"
            fill={`url(#${uid}-hair)`}
            stroke={INK}
            strokeWidth={STROKE}
          />
          <path d="M148 44 Q190 34 228 46" stroke={rimColor} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.5" />

          {/* Eyebrows */}
          <path
            d={
              expression === "hurt"
                ? "M146 80 Q162 88 176 86"
                : expression === "interested"
                  ? "M146 76 Q162 66 176 76"
                  : "M148 84 Q162 76 176 84"
            }
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={
              expression === "hurt"
                ? "M204 86 Q218 88 234 80"
                : expression === "interested"
                  ? "M204 76 Q218 66 234 76"
                  : "M204 84 Q218 76 232 84"
            }
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eyes */}
          {blinkClosed ? (
            <g>
              <path d="M150 100 Q162 106 174 100" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />
              <path d="M206 100 Q218 106 230 100" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <g>
              <circle cx="162" cy="100" r={expression === "interested" ? 13 : 11} fill="#FFFFFF" stroke={INK} strokeWidth="3" />
              <circle cx="164" cy="100" r="5.5" fill={INK} />
              <circle cx="166" cy="98" r="2.2" fill="#FFFFFF" />
              <circle cx="218" cy="100" r={expression === "interested" ? 13 : 11} fill="#FFFFFF" stroke={INK} strokeWidth="3" />
              <circle cx="220" cy="100" r="5.5" fill={INK} />
              <circle cx="222" cy="98" r="2.2" fill="#FFFFFF" />
            </g>
          )}

          <path d="M190 100 L185 119 L196 121" stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <ellipse cx="146" cy="118" rx="9" ry="5" fill="#F43F5E" opacity="0.24" />
          <ellipse cx="234" cy="118" rx="9" ry="5" fill="#F43F5E" opacity="0.24" />

          {renderMouth(190, 146, mouthState, expression, false)}
        </g>
      </g>
    </svg>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2.5D Dark-Tech Salesman (Outfit shifts from Slate -> Dark-Emerald Polo)
// ─────────────────────────────────────────────────────────────────────────────
export type DarkSalesmanExpr = "dismissive" | "regret" | "proCoach" | "welcoming";
export type DarkSalesmanGesture =
  | "waveDismiss"
  | "tapHolo"
  | "openPalm"
  | "welcoming"
  | "idle";

export const DarkTechSalesman: React.FC<{
  height?: number;
  expression?: DarkSalesmanExpr;
  outfit?: "slate" | "emeraldPolo";
  gesture?: DarkSalesmanGesture;
  isTalking?: boolean;
  rimColor?: string;
}> = ({
  height = 820,
  expression = "proCoach",
  outfit = "slate",
  gesture = "openPalm",
  isTalking = false,
  rimColor = "#10B981",
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const breathCycle = (Math.sin((frame + 18) / 22) + 1) * 0.5;
  const scaleY = interpolate(breathCycle, [0, 1], [1.0, 1.02]);
  const shoulderShift = Math.sin((frame + 14) / 24) * 2.5;
  const headTilt =
    expression === "dismissive" ? -2.5 : expression === "proCoach" ? 2.5 : Math.sin(frame / 28) * 1.5;

  const blinkClosed = (frame + 45) % 168 >= 161;
  const armSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const gestureWave = Math.sin(frame / 13) * 5;
  const mouthState = getTalkingMouth(frame, isTalking);

  const isEmerald = outfit === "emeraldPolo";

  return (
    <svg
      width={height * 0.72}
      height={height}
      viewBox="0 0 380 530"
      style={{ overflow: "visible", opacity: 1 }}
    >
      <defs>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F2C4A7" />
          <stop offset="55%" stopColor="#E0A98A" />
          <stop offset="100%" stopColor="#C68663" />
        </linearGradient>
        <linearGradient id={`${uid}-shirt`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={isEmerald ? "#10B981" : "#64748B"} />
          <stop offset="55%" stopColor={isEmerald ? "#065F46" : "#475569"} />
          <stop offset="100%" stopColor={isEmerald ? "#022C22" : "#1E293B"} />
        </linearGradient>
      </defs>

      <g transform={`translate(0 415) scale(1 ${scaleY}) translate(0 -415)`}>
        {/* Neck */}
        <rect
          x="164"
          y="150"
          width="52"
          height="52"
          rx="16"
          fill={`url(#${uid}-skin)`}
          stroke={INK}
          strokeWidth={STROKE}
        />

        {/* Back Arm (Left) */}
        <g transform={`translate(0 ${shoulderShift + gestureWave * 0.4})`}>
          {gesture === "waveDismiss" || gesture === "openPalm" || gesture === "welcoming" ? (
            <g>
              <path
                d={`M116 218 Q${interpolate(armSpring, [0, 1], [78, 62])} 256 64 210`}
                stroke={INK}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M116 218 Q${interpolate(armSpring, [0, 1], [78, 62])} 256 64 210`}
                stroke={`url(#${uid}-shirt)`}
                strokeWidth="30"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="62" cy="198" r="18" fill={`url(#${uid}-skin)`} stroke={INK} strokeWidth={STROKE} />
            </g>
          ) : (
            <g>
              <path d="M116 218 Q76 282 78 342" stroke={INK} strokeWidth="38" strokeLinecap="round" fill="none" />
              <path
                d="M116 218 Q76 282 78 342"
                stroke={`url(#${uid}-shirt)`}
                strokeWidth="30"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="78" cy="348" r="17" fill={`url(#${uid}-skin)`} stroke={INK} strokeWidth={STROKE} />
            </g>
          )}
        </g>

        {/* Torso */}
        <g transform={`translate(0 ${shoulderShift * 0.6})`}>
          <path
            d="M110 204 Q190 190 270 204 L282 420 L98 420 Z"
            fill={`url(#${uid}-shirt)`}
            stroke={INK}
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          <path d="M268 206 L256 206 L268 418 L280 418 Z" fill={rimColor} opacity="0.32" />
          {/* Crisp Polo Collar */}
          <polygon
            points="154,196 190,234 172,242 144,204"
            fill={isEmerald ? "#047857" : "#334155"}
            stroke={INK}
            strokeWidth="3.2"
          />
          <polygon
            points="226,196 190,234 208,242 236,204"
            fill={isEmerald ? "#047857" : "#334155"}
            stroke={INK}
            strokeWidth="3.2"
          />
          {/* Subtle Placket + Gold Emblem when Pro Coach */}
          <rect x="184" y="228" width="12" height="58" rx="4" fill={INK} opacity="0.35" />
          {isEmerald ? (
            <circle cx="242" cy="264" r="11" fill="#FFD43B" stroke={INK} strokeWidth="2.8" />
          ) : null}
        </g>

        {/* Right Arm */}
        <g transform={`translate(0 ${shoulderShift + gestureWave * 0.4})`}>
          {gesture === "tapHolo" || gesture === "openPalm" || gesture === "welcoming" ? (
            <g>
              <path
                d="M266 218 Q318 258 318 216"
                stroke={INK}
                strokeWidth="38"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M266 218 Q318 258 318 216"
                stroke={`url(#${uid}-shirt)`}
                strokeWidth="30"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="320" cy="204" r="18" fill={`url(#${uid}-skin)`} stroke={INK} strokeWidth={STROKE} />
            </g>
          ) : (
            <g>
              <path d="M266 218 Q304 282 302 342" stroke={INK} strokeWidth="38" strokeLinecap="round" fill="none" />
              <path
                d="M266 218 Q304 282 302 342"
                stroke={`url(#${uid}-shirt)`}
                strokeWidth="30"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="302" cy="348" r="17" fill={`url(#${uid}-skin)`} stroke={INK} strokeWidth={STROKE} />
            </g>
          )}
        </g>

        {/* Head & Beard */}
        <g transform={`translate(190 120) rotate(${headTilt}) translate(-190 -120)`}>
          <ellipse cx="122" cy="112" rx="14" ry="20" fill="#C68663" stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="258" cy="112" rx="14" ry="20" fill="#C68663" stroke={INK} strokeWidth={STROKE} />
          <rect
            x="128"
            y="40"
            width="124"
            height="136"
            rx="58"
            fill={`url(#${uid}-skin)`}
            stroke={INK}
            strokeWidth={STROKE}
          />
          <path
            d="M128 118 Q132 178 190 178 Q248 178 252 118 Q244 136 226 142 Q190 144 154 142 Q136 136 128 118 Z"
            fill="#1E293B"
            stroke={INK}
            strokeWidth="3"
          />
          <path
            d="M126 86 Q122 32 190 30 Q258 32 254 86 Q234 62 190 62 Q146 62 126 86 Z"
            fill="#020617"
            stroke={INK}
            strokeWidth={STROKE}
          />
          <path d="M148 44 Q190 34 228 46" stroke={rimColor} strokeWidth="2.8" strokeLinecap="round" fill="none" opacity="0.5" />

          {/* Eyebrows */}
          <path
            d={expression === "regret" ? "M148 80 Q162 86 176 86" : "M148 84 Q162 76 176 84"}
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={expression === "regret" ? "M204 86 Q218 86 232 80" : "M204 84 Q218 76 232 84"}
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eyes */}
          {blinkClosed ? (
            <g>
              <path d="M150 100 Q162 106 174 100" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />
              <path d="M206 100 Q218 106 230 100" stroke={INK} strokeWidth="3.8" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <g>
              <circle cx="162" cy="100" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
              <circle cx="164" cy="100" r="5.5" fill={INK} />
              <circle cx="166" cy="98" r="2.2" fill="#FFFFFF" />
              <circle cx="218" cy="100" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
              <circle cx="220" cy="100" r="5.5" fill={INK} />
              <circle cx="222" cy="98" r="2.2" fill="#FFFFFF" />
            </g>
          )}

          <path d="M190 100 L185 119 L196 121" stroke={INK} strokeWidth="3.4" strokeLinecap="round" fill="none" />
          <ellipse cx="146" cy="118" rx="9" ry="5" fill="#F43F5E" opacity="0.22" />
          <ellipse cx="234" cy="118" rx="9" ry="5" fill="#F43F5E" opacity="0.22" />

          {renderMouth(190, 146, mouthState, expression, true)}
        </g>
      </g>
    </svg>
  );
};
