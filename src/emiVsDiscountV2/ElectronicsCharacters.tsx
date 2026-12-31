import React from "react";
import { useCurrentFrame } from "remotion";

const INK = "#111827";
const STROKE = 4;

// 100% Solid Hex Cel-Shaded Colors (ZERO <linearGradient> ID collisions across Scenes)
const SKIN_BASE = "#E0A98A";
const SKIN_SHADOW = "#C68663";
const SKIN_HIGHLIGHT = "#F2C4A7";
const NAVY_VEST = "#1E3A8A";
const NAVY_SHADOW = "#172554";
const NAVY_RIM = "#3B82F6";
const WHITE_SHIRT = "#FFFFFF";
const SHIRT_SHADOW = "#E2E8F0";
const MUSTARD_BASE = "#FACC15";
const MUSTARD_SHADE = "#D97706";
const MUSTARD_RIM = "#FEF08A";
const TEAL_TRIM = "#0F766E";

type MouthState = "closed" | "half" | "wide";

const getTalkingMouth = (frame: number, isTalking: boolean): MouthState => {
  if (!isTalking) return "closed";
  const cycle = Math.floor(frame / 3) % 4;
  if (cycle === 1) return "half";
  if (cycle === 2) return "wide";
  if (cycle === 3) return "half";
  return "closed";
};

const renderAnimatedMouth = (
  cx: number,
  cy: number,
  mouthState: MouthState,
  expression: "smile" | "flat" | "shocked",
  beardMode = false,
) => {
  if (mouthState === "wide") {
    return (
      <g>
        <path
          d={`M${cx - 20} ${cy - 4} Q${cx} ${cy - 2} ${cx + 20} ${cy - 4} Q${cx + 18} ${cy + 20} ${cx} ${cy + 20} Q${cx - 18} ${cy + 20} ${cx - 20} ${cy - 4}Z`}
          fill="#7F1D1D"
          stroke={INK}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d={`M${cx - 15} ${cy - 2} Q${cx} ${cy + 1} ${cx + 15} ${cy - 2} L${cx + 12} ${cy + 5} L${cx - 12} ${cy + 5} Z`}
          fill="#FFFFFF"
        />
        <ellipse cx={cx} cy={cy + 13} rx="10" ry="4.5" fill="#F43F5E" />
      </g>
    );
  }
  if (mouthState === "half") {
    return (
      <g>
        <path
          d={`M${cx - 16} ${cy - 2} Q${cx} ${cy} ${cx + 16} ${cy - 2} Q${cx + 13} ${cy + 11} ${cx} ${cy + 11} Q${cx - 13} ${cy + 11} ${cx - 16} ${cy - 2}Z`}
          fill="#7F1D1D"
          stroke={INK}
          strokeWidth="3"
        />
        <rect x={cx - 10} y={cy - 1} width="20" height="4" rx="2" fill="#FFFFFF" />
      </g>
    );
  }

  if (expression === "shocked") {
    return (
      <ellipse
        cx={cx}
        cy={cy + 4}
        rx="11"
        ry="13"
        fill="#7F1D1D"
        stroke={INK}
        strokeWidth="3.4"
      />
    );
  }
  if (expression === "flat") {
    return (
      <line
        x1={cx - 16}
        y1={cy + 2}
        x2={cx + 16}
        y2={cy + 2}
        stroke={beardMode ? "#F8FAFC" : INK}
        strokeWidth="4"
        strokeLinecap="round"
      />
    );
  }
  return (
    <path
      d={`M${cx - 18} ${cy - 1} Q${cx} ${cy + 15} ${cx + 18} ${cy - 1}`}
      stroke={beardMode ? "#F8FAFC" : INK}
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Mobile Salesman (2.5D Cel-Shaded, Navy Waistcoat + White Shirt)
// ─────────────────────────────────────────────────────────────────────────────
export type MobileSalesmanPose = "flatReply" | "oneFinger" | "presentEmi" | "thumbsUp";

export const MobileSalesman25D: React.FC<{
  height?: number;
  pose?: MobileSalesmanPose;
  expression?: "smile" | "flat" | "worried";
  isTalking?: boolean;
}> = ({
  height = 800,
  pose = "presentEmi",
  expression = "smile",
  isTalking = false,
}) => {
  const frame = useCurrentFrame();
  const breathY = Math.sin(frame / 12) * 4;
  const blinkClosed = frame % 92 >= 87;
  const gestureWave = Math.sin(frame / 9) * 5;
  const mouthState = getTalkingMouth(frame, isTalking);

  return (
    <svg
      width={height * 0.72}
      height={height}
      viewBox="0 0 380 530"
      style={{ overflow: "visible", opacity: 1 }}
    >
      <g transform={`translate(0 ${breathY})`}>
        {/* Neck */}
        <rect
          x="164"
          y="150"
          width="52"
          height="52"
          rx="16"
          fill={SKIN_BASE}
          stroke={INK}
          strokeWidth={STROKE}
        />
        <path d="M167 166 Q190 180 213 166 L213 156 L167 156 Z" fill={SKIN_SHADOW} />

        {/* Back Arm (Left side) */}
        {pose === "oneFinger" || pose === "thumbsUp" ? (
          <g transform={`translate(0 ${gestureWave * 0.6})`}>
            <path
              d="M116 218 Q72 252 68 202"
              stroke={INK}
              strokeWidth="40"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M116 218 Q72 252 68 202"
              stroke={WHITE_SHIRT}
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
            />
            <rect
              x="50"
              y="154"
              width="34"
              height="40"
              rx="14"
              fill={SKIN_BASE}
              stroke={INK}
              strokeWidth={STROKE}
            />
            {pose === "oneFinger" ? (
              <rect
                x="56"
                y="124"
                width="14"
                height="36"
                rx="7"
                fill={SKIN_BASE}
                stroke={INK}
                strokeWidth="3.5"
              />
            ) : (
              <rect
                x="62"
                y="128"
                width="16"
                height="32"
                rx="8"
                fill={SKIN_BASE}
                stroke={INK}
                strokeWidth="3.5"
              />
            )}
          </g>
        ) : (
          <g>
            <path
              d="M116 218 Q78 278 78 340"
              stroke={INK}
              strokeWidth="40"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M116 218 Q78 278 78 340"
              stroke={WHITE_SHIRT}
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="78" cy="348" r="18" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        )}

        {/* Right Arm */}
        {pose === "presentEmi" ? (
          <g transform={`translate(0 ${gestureWave * 0.5})`}>
            <path
              d="M266 218 Q318 260 320 218"
              stroke={INK}
              strokeWidth="40"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M266 218 Q318 260 320 218"
              stroke={WHITE_SHIRT}
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="322" cy="206" r="19" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : (
          <g>
            <path
              d="M266 218 Q304 278 304 340"
              stroke={INK}
              strokeWidth="40"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M266 218 Q304 278 304 340"
              stroke={WHITE_SHIRT}
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="304" cy="348" r="18" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        )}

        {/* Navy Waistcoat Torso */}
        <path
          d="M112 204 Q190 190 268 204 L280 415 L100 415 Z"
          fill={NAVY_VEST}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M112 204 L144 204 L134 415 L100 415 Z" fill={NAVY_SHADOW} />
        <path d="M268 204 L256 204 L268 415 L280 415 Z" fill={NAVY_RIM} opacity="0.55" />

        {/* Crisp Collar */}
        <polygon points="154,196 190,226 174,234 146,204" fill={WHITE_SHIRT} stroke={INK} strokeWidth="3.5" />
        <polygon points="226,196 190,226 206,234 234,204" fill={SHIRT_SHADOW} stroke={INK} strokeWidth="3.5" />
        <polygon points="222,262 252,256 256,272 220,272" fill={MUSTARD_BASE} stroke={INK} strokeWidth="2.8" />
        {[246, 294, 342].map((by, idx) => (
          <circle key={`btn-${idx}`} cx="190" cy={by} r="5.5" fill={MUSTARD_BASE} stroke={INK} strokeWidth="2.5" />
        ))}

        {/* Head & Beard */}
        <g>
          <ellipse cx="122" cy="112" rx="14" ry="20" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="258" cy="112" rx="14" ry="20" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <rect
            x="128"
            y="40"
            width="124"
            height="136"
            rx="58"
            fill={SKIN_BASE}
            stroke={INK}
            strokeWidth={STROKE}
          />
          <path d="M138 66 Q165 44 218 52 Q178 58 144 82 Z" fill={SKIN_HIGHLIGHT} opacity="0.7" />
          <path
            d="M128 118 Q132 178 190 178 Q248 178 252 118 Q244 136 226 142 Q190 144 154 142 Q136 136 128 118 Z"
            fill="#1E293B"
            stroke={INK}
            strokeWidth="3.2"
          />
          <path
            d="M126 86 Q122 32 190 30 Q258 32 254 86 Q234 62 190 62 Q146 62 126 86 Z"
            fill="#0F172A"
            stroke={INK}
            strokeWidth={STROKE}
          />
          <path d="M148 48 Q190 38 228 48" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45" />

          {/* Eyebrows */}
          <path
            d={
              expression === "worried"
                ? "M148 80 Q162 86 176 86"
                : expression === "flat"
                  ? "M148 86 L176 86"
                  : "M148 84 Q162 76 176 84"
            }
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={
              expression === "worried"
                ? "M204 86 Q218 86 232 80"
                : expression === "flat"
                  ? "M204 86 L232 86"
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
              <path d="M150 100 Q162 106 174 100" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M206 100 Q218 106 230 100" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <g>
              <circle cx="162" cy="100" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
              <circle cx="164" cy="100" r="5.5" fill={INK} />
              <circle cx="166" cy="98" r="2.2" fill="#FFFFFF" />
              <circle cx="218" cy="100" r="11" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
              <circle cx="220" cy="100" r="5.5" fill={INK} />
              <circle cx="222" cy="98" r="2.2" fill="#FFFFFF" />
            </g>
          )}

          {/* Nose & Blush */}
          <path d="M190 100 L185 119 L196 121" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <ellipse cx="146" cy="118" rx="9" ry="5" fill="#F43F5E" opacity="0.25" />
          <ellipse cx="234" cy="118" rx="9" ry="5" fill="#F43F5E" opacity="0.25" />

          {/* Mouth */}
          {renderAnimatedMouth(
            190,
            146,
            mouthState,
            expression === "worried" ? "shocked" : expression,
            true,
          )}
        </g>
      </g>
    </svg>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Mobile Customer (2.5D Cel-Shaded, Mustard Overshirt + Teal Collar)
// ─────────────────────────────────────────────────────────────────────────────
export type MobileCustomerPose = "holdingPhoneBox" | "sweatingWalk" | "holdingCard" | "idle";

export const MobileCustomer25D: React.FC<{
  height?: number;
  pose?: MobileCustomerPose;
  expression?: "smile" | "flat" | "shocked";
  isTalking?: boolean;
}> = ({
  height = 800,
  pose = "idle",
  expression = "shocked",
  isTalking = false,
}) => {
  const frame = useCurrentFrame();
  const breathY = Math.sin((frame + 20) / 11) * 4;
  const blinkClosed = expression !== "shocked" && frame % 96 >= 91;
  const sweatSlide = (frame % 26) / 26;
  const mouthState = getTalkingMouth(frame, isTalking);

  return (
    <svg
      width={height * 0.72}
      height={height}
      viewBox="0 0 380 530"
      style={{ overflow: "visible", opacity: 1 }}
    >
      <g transform={`translate(0 ${breathY})`}>
        {/* Neck */}
        <rect
          x="164"
          y="150"
          width="52"
          height="52"
          rx="16"
          fill={SKIN_BASE}
          stroke={INK}
          strokeWidth={STROKE}
        />

        {/* Back Arm (Left) */}
        <g>
          <path
            d="M116 218 Q74 282 76 342"
            stroke={INK}
            strokeWidth="40"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M116 218 Q74 282 76 342"
            stroke={MUSTARD_BASE}
            strokeWidth="32"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="76" cy="348" r="18" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
        </g>

        {/* Mustard Shirt Torso */}
        <path
          d="M112 204 Q190 190 268 204 L280 415 L100 415 Z"
          fill={MUSTARD_BASE}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M112 204 L144 204 L132 415 L100 415 Z" fill={MUSTARD_SHADE} opacity="0.7" />
        <path d="M266 204 L254 204 L268 415 L280 415 Z" fill={MUSTARD_RIM} opacity="0.65" />
        <polygon points="154,196 190,228 170,236 144,204" fill={TEAL_TRIM} stroke={INK} strokeWidth="3.5" />
        <polygon points="226,196 190,228 210,236 236,204" fill={TEAL_TRIM} stroke={INK} strokeWidth="3.5" />
        <rect x="214" y="256" width="38" height="44" rx="8" fill={MUSTARD_SHADE} stroke={INK} strokeWidth="3" />
        <rect x="214" y="256" width="38" height="10" rx="4" fill={TEAL_TRIM} stroke={INK} strokeWidth="2.5" />
        {[246, 294, 342].map((by, idx) => (
          <circle key={`cbtn-${idx}`} cx="190" cy={by} r="5" fill={TEAL_TRIM} stroke={INK} strokeWidth="2.5" />
        ))}

        {/* Right Arm + Hero Props (Phone Box OR Card) */}
        {pose === "holdingPhoneBox" ? (
          <g>
            <path
              d="M264 220 Q320 262 296 310"
              stroke={INK}
              strokeWidth="40"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M264 220 Q320 262 296 310"
              stroke={MUSTARD_BASE}
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
            />
            {/* Glowing Smartphone Box */}
            <g transform="translate(238 228)">
              <rect
                x="0"
                y="0"
                width="104"
                height="136"
                rx="16"
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth="4"
              />
              <rect x="12" y="14" width="80" height="92" rx="10" fill="#1D4ED8" />
              <circle cx="34" cy="36" r="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
              <circle cx="34" cy="60" r="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
              <text
                x="52"
                y="125"
                textAnchor="middle"
                fill="#FDE68A"
                fontSize="16"
                fontWeight="900"
                fontFamily="sans-serif"
              >
                5G PRO BOX
              </text>
            </g>
            <circle cx="292" cy="316" r="19" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : pose === "holdingCard" ? (
          <g>
            <path
              d="M264 220 Q318 260 308 226"
              stroke={INK}
              strokeWidth="40"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M264 220 Q318 260 308 226"
              stroke={MUSTARD_BASE}
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
            />
            {/* Emerald/Gold Payment Card */}
            <g transform="translate(274 166) rotate(-10)">
              <rect x="0" y="0" width="110" height="68" rx="12" fill="#16A34A" stroke={INK} strokeWidth="3.5" />
              <rect x="12" y="16" width="24" height="16" rx="4" fill="#FACC15" />
              <rect x="12" y="44" width="66" height="8" rx="4" fill="#DCFCE7" />
            </g>
            <circle cx="308" cy="222" r="18" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : (
          <g>
            <path
              d="M264 218 Q304 282 302 342"
              stroke={INK}
              strokeWidth="40"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M264 218 Q304 282 302 342"
              stroke={MUSTARD_BASE}
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="302" cy="348" r="18" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        )}

        {/* Head */}
        <g>
          <ellipse cx="122" cy="112" rx="14" ry="20" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="258" cy="112" rx="14" ry="20" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <rect
            x="128"
            y="40"
            width="124"
            height="136"
            rx="58"
            fill={SKIN_BASE}
            stroke={INK}
            strokeWidth={STROKE}
          />
          <path d="M138 66 Q165 44 218 52 Q178 58 144 82 Z" fill={SKIN_HIGHLIGHT} opacity="0.7" />
          <path
            d="M126 86 Q126 26 192 28 Q254 28 254 86 Q230 60 190 62 Q150 60 126 86 Z"
            fill="#0F172A"
            stroke={INK}
            strokeWidth={STROKE}
          />

          {/* Animated Sweat Drops when nervous */}
          {pose === "sweatingWalk" ? (
            <g transform={`translate(0 ${sweatSlide * 26})`} opacity={1 - sweatSlide * 0.75}>
              <path
                d="M244 76 Q253 92 244 98 Q235 92 244 76 Z"
                fill="#38BDF8"
                stroke={INK}
                strokeWidth="2.5"
              />
            </g>
          ) : null}

          {/* Eyebrows */}
          <path
            d={expression === "shocked" ? "M146 78 Q162 66 176 76" : "M148 84 Q162 76 176 84"}
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={expression === "shocked" ? "M204 76 Q218 66 234 78" : "M204 84 Q218 76 232 84"}
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eyes (Widened when shocked!) */}
          {blinkClosed ? (
            <g>
              <path d="M150 100 Q162 106 174 100" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M206 100 Q218 106 230 100" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <g>
              <circle
                cx="162"
                cy="100"
                r={expression === "shocked" ? 14 : 11}
                fill="#FFFFFF"
                stroke={INK}
                strokeWidth="3.2"
              />
              <circle cx="163" cy="100" r={expression === "shocked" ? 4.5 : 5.5} fill={INK} />
              <circle cx="165" cy="98" r="2" fill="#FFFFFF" />
              <circle
                cx="218"
                cy="100"
                r={expression === "shocked" ? 14 : 11}
                fill="#FFFFFF"
                stroke={INK}
                strokeWidth="3.2"
              />
              <circle cx="219" cy="100" r={expression === "shocked" ? 4.5 : 5.5} fill={INK} />
              <circle cx="221" cy="98" r="2" fill="#FFFFFF" />
            </g>
          )}

          {/* Nose & Blush */}
          <path d="M190 100 L185 119 L196 121" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <ellipse cx="146" cy="118" rx="9" ry="5" fill="#F43F5E" opacity="0.25" />
          <ellipse cx="234" cy="118" rx="9" ry="5" fill="#F43F5E" opacity="0.25" />

          {/* Mouth */}
          {renderAnimatedMouth(190, 146, mouthState, expression, false)}
        </g>
      </g>
    </svg>
  );
};
