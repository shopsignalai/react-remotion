import React from "react";
import { interpolate } from "remotion";

const SKIN_FILL = "#E0A87A";
const SKIN_SHADOW = "#C88B5D";

const EyePair: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly gap: number;
  readonly frame: number;
  readonly lookX?: number;
  readonly closed?: boolean;
}> = ({ cx, cy, gap, frame, lookX = 0, closed = false }) => {
  const isBlinking = closed || frame % 96 < 4;
  const lx = cx - gap / 2;
  const rx = cx + gap / 2;

  if (isBlinking) {
    return (
      <g stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none">
        <path d={`M ${lx - 9} ${cy} Q ${lx} ${cy + 4} ${lx + 9} ${cy}`} />
        <path d={`M ${rx - 9} ${cy} Q ${rx} ${cy + 4} ${rx + 9} ${cy}`} />
      </g>
    );
  }

  return (
    <g>
      <ellipse cx={lx} cy={cy} rx="8.5" ry="7" fill="#FFFFFF" />
      <ellipse cx={rx} cy={cy} rx="8.5" ry="7" fill="#FFFFFF" />
      <circle cx={lx + lookX} cy={cy} r="4.4" fill="#0F172A" />
      <circle cx={rx + lookX} cy={cy} r="4.4" fill="#0F172A" />
      <circle cx={lx + lookX + 1.5} cy={cy - 1.5} r="1.6" fill="#FFFFFF" />
      <circle cx={rx + lookX + 1.5} cy={cy - 1.5} r="1.6" fill="#FFFFFF" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* Shared SalesmanCharacter Reused Across Scenes 1, 2, 3, and 6               */
/* Same face (#E0A87A), hair, navy polo (#1D4ED8), and trousers (#0F172A)     */
/* -------------------------------------------------------------------------- */
export type SalesmanExpression = "happy" | "stressed" | "confused";
export type SalesmanArmPose = "explaining" | "holdingHead" | "idle";

export const SalesmanCharacter: React.FC<{
  readonly frame: number;
  readonly expression: SalesmanExpression;
  readonly armPose: SalesmanArmPose;
  readonly isTalking?: boolean;
  readonly showLegs?: boolean;
}> = ({
  frame,
  expression,
  armPose,
  isTalking = false,
  showLegs = true,
}) => {
  const breathe = Math.sin(frame * 0.09) * 2.5;
  const talkWave = isTalking ? Math.abs(Math.sin(frame * 0.48)) : 0;
  const gestureY =
    armPose === "explaining" ? Math.sin(frame * 0.22) * 14 : 0;
  const headTiltY =
    expression === "happy"
      ? Math.sin(frame * 0.14) * 2.5
      : armPose === "holdingHead"
        ? 4 + Math.sin(frame * 0.08) * 2
        : 0;

  return (
    <svg viewBox="0 0 320 560" className="h-full w-full overflow-visible">
      {/* Both Dark Trousers (#0F172A) & Shoes (Hidden only in chest-up close-up) */}
      {showLegs ? (
        <g>
          {/* Left Leg & Shoe */}
          <rect
            x="110"
            y="344"
            width="42"
            height="182"
            rx="14"
            fill="#0F172A"
            stroke="#334155"
            strokeWidth="2"
          />
          <rect
            x="104"
            y="518"
            width="52"
            height="20"
            rx="9"
            fill="#020617"
            stroke="#475569"
            strokeWidth="2"
          />

          {/* Right Leg & Shoe */}
          <rect
            x="168"
            y="344"
            width="42"
            height="182"
            rx="14"
            fill="#0F172A"
            stroke="#334155"
            strokeWidth="2"
          />
          <rect
            x="164"
            y="518"
            width="52"
            height="20"
            rx="9"
            fill="#020617"
            stroke="#475569"
            strokeWidth="2"
          />
        </g>
      ) : null}

      <g transform={`translate(0, ${breathe})`}>
        {/* Identical Navy Blue Polo Shirt (#1D4ED8) */}
        <path
          d="M 82 198 C 92 170, 128 164, 160 164 C 192 164, 228 170, 238 198 L 222 356 L 98 356 Z"
          fill="#1D4ED8"
          stroke="#1E40AF"
          strokeWidth="2"
        />
        {/* Crisp Polo Collar & Button Placket */}
        <path
          d="M 132 164 L 160 206 L 188 164"
          fill="#2563EB"
          stroke="#93C5FD"
          strokeWidth="2"
        />
        <rect x="155" y="196" width="10" height="44" rx="4" fill="#1E3A8A" />
        <circle cx="160" cy="212" r="2.2" fill="#E2E8F0" />
        <circle cx="160" cy="228" r="2.2" fill="#E2E8F0" />

        {/* Both Arms + Both Hands Rendered Explicitly */}
        {/* Left Arm */}
        <path
          d={
            armPose === "explaining"
              ? `M 92 198 L 48 ${232 - gestureY * 0.7} L 34 ${195 - gestureY}`
              : armPose === "holdingHead"
                ? "M 92 198 L 62 175 L 114 96"
                : "M 92 198 L 70 278 L 88 336"
          }
          stroke="#1D4ED8"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle
          cx={
            armPose === "explaining"
              ? 32
              : armPose === "holdingHead"
                ? 116
                : 88
          }
          cy={
            armPose === "explaining"
              ? 192 - gestureY
              : armPose === "holdingHead"
                ? 92
                : 340
          }
          r="15"
          fill={SKIN_FILL}
        />

        {/* Right Arm */}
        <path
          d={
            armPose === "explaining"
              ? `M 228 198 L 272 ${242 + gestureY * 0.5} L 288 ${205 + gestureY * 0.8}`
              : armPose === "holdingHead"
                ? "M 228 198 L 258 175 L 206 96"
                : "M 228 198 L 250 278 L 232 336"
          }
          stroke="#1D4ED8"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle
          cx={
            armPose === "explaining"
              ? 290
              : armPose === "holdingHead"
                ? 204
                : 232
          }
          cy={
            armPose === "explaining"
              ? 200 + gestureY * 0.8
              : armPose === "holdingHead"
                ? 92
                : 340
          }
          r="15"
          fill={SKIN_FILL}
        />

        {/* Watch on Left Wrist */}
        {armPose === "holdingHead" ? (
          <rect
            x="80"
            y="130"
            width="24"
            height="10"
            rx="4"
            transform="rotate(34 92 135)"
            fill="#0F172A"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
        ) : null}

        {/* Identical Neck, Ears, Face (#E0A87A), and Hair */}
        <g transform={`translate(0, ${headTiltY})`}>
          <rect x="142" y="132" width="36" height="38" rx="12" fill={SKIN_SHADOW} />
          <ellipse cx="114" cy="98" rx="7" ry="13" fill={SKIN_SHADOW} />
          <ellipse cx="206" cy="98" rx="7" ry="13" fill={SKIN_SHADOW} />
          <ellipse cx="160" cy="96" rx="46" ry="54" fill={SKIN_FILL} />

          {/* Subtle Nose */}
          <path
            d="M 159 98 L 157 113 Q 161 115 164 113"
            stroke="#B4764B"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Same Hair */}
          <path
            d="M 114 82 C 110 42, 146 28, 174 32 C 204 35, 212 62, 206 86 C 186 64, 140 62, 114 82 Z"
            fill="#0F172A"
          />
          <path
            d="M 134 46 Q 164 38 192 50"
            stroke="#334155"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          {/* Eyebrows by Expression */}
          <path
            d={
              expression === "stressed"
                ? "M 128 84 L 152 77 M 192 84 L 168 77"
                : expression === "confused"
                  ? "M 128 78 L 150 84 M 192 75 Q 180 70 168 79"
                  : "M 130 76 Q 140 71 150 76 M 170 76 Q 180 71 190 76"
            }
            stroke="#0F172A"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Eyes */}
          <EyePair
            cx={160}
            cy={94}
            gap={36}
            frame={frame}
            lookX={expression === "confused" ? -2.5 : 1.5}
            closed={expression === "stressed"}
          />

          {/* Mouth by Expression */}
          {isTalking && talkWave > 0.25 ? (
            <ellipse
              cx="160"
              cy="126"
              rx="10"
              ry={4 + talkWave * 6}
              fill="#7F1D1D"
            />
          ) : expression === "happy" ? (
            <path
              d="M 143 122 Q 160 138 177 122"
              stroke="#7C2D12"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          ) : expression === "stressed" ? (
            <path
              d="M 145 131 Q 160 120 175 131"
              stroke="#7C2D12"
              strokeWidth="3.8"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M 147 128 Q 160 124 173 127"
              stroke="#7C2D12"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>
      </g>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* Showroom Shopper Figure                                                    */
/* -------------------------------------------------------------------------- */
export const ShopperFigure: React.FC<{
  readonly frame: number;
  readonly mood: "walkingOut" | "happy";
  readonly walkProgress?: number;
}> = ({ frame, mood, walkProgress = 0 }) => {
  const stepSwing =
    mood === "walkingOut" && walkProgress > 0.05
      ? Math.sin(frame * 0.35) * 14
      : 0;
  const breathe = Math.sin(frame * 0.1 + 1.4) * 2.5;
  const legOffset = interpolate(stepSwing, [-14, 14], [-10, 10]);

  return (
    <svg viewBox="0 0 300 560" className="h-full w-full overflow-visible">
      <rect
        x={104 + legOffset}
        y="344"
        width="38"
        height="182"
        rx="14"
        fill="#1E293B"
        stroke="#475569"
        strokeWidth="2"
      />
      <rect
        x={158 - legOffset}
        y="344"
        width="38"
        height="182"
        rx="14"
        fill="#1E293B"
        stroke="#475569"
        strokeWidth="2"
      />
      <rect
        x={98 + legOffset}
        y="518"
        width="48"
        height="20"
        rx="9"
        fill="#020617"
        stroke="#64748B"
        strokeWidth="2"
      />
      <rect
        x={154 - legOffset}
        y="518"
        width="48"
        height="20"
        rx="9"
        fill="#020617"
        stroke="#64748B"
        strokeWidth="2"
      />

      <g transform={`translate(0, ${breathe})`}>
        <path
          d="M 76 200 C 86 172, 120 164, 150 164 C 180 164, 214 172, 224 200 L 210 356 L 90 356 Z"
          fill={mood === "happy" ? "#0D9488" : "#475569"}
        />
        <rect x="132" y="166" width="36" height="190" fill="#F8FAFC" />

        <path
          d="M 86 202 L 66 286 L 86 336"
          stroke={mood === "happy" ? "#0F766E" : "#334155"}
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="88" cy="340" r="14" fill={SKIN_FILL} />

        <path
          d={
            mood === "happy"
              ? "M 214 202 L 244 268 L 210 290"
              : "M 214 202 L 236 286 L 218 334"
          }
          stroke={mood === "happy" ? "#0F766E" : "#334155"}
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle
          cx={mood === "happy" ? 208 : 216}
          cy={mood === "happy" ? 292 : 336}
          r="14"
          fill={SKIN_FILL}
        />

        {mood === "happy" ? (
          <g transform="translate(46, 338)">
            <path
              d="M 16 0 C 16 -14, 40 -14, 40 0"
              stroke="#16A34A"
              strokeWidth="4"
              fill="none"
            />
            <rect x="4" y="0" width="48" height="58" rx="8" fill="#16A34A" />
            <text
              x="28"
              y="35"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="18"
              fontWeight="800"
            >
              ✓
            </text>
          </g>
        ) : null}

        <rect x="134" y="132" width="32" height="36" rx="10" fill={SKIN_SHADOW} />
        <ellipse cx="106" cy="98" rx="6.5" ry="12" fill={SKIN_SHADOW} />
        <ellipse cx="194" cy="98" rx="6.5" ry="12" fill={SKIN_SHADOW} />
        <ellipse cx="150" cy="96" rx="44" ry="52" fill={SKIN_FILL} />
        <path
          d="M 106 84 C 102 44, 134 30, 166 34 C 194 38, 198 66, 194 86 C 174 64, 128 62, 106 84 Z"
          fill="#0F172A"
        />
        <EyePair
          cx={150}
          cy={94}
          gap={34}
          frame={frame}
          lookX={mood === "walkingOut" ? 3 : -2}
        />
        {mood === "happy" ? (
          <path
            d="M 135 123 Q 150 137 165 123"
            stroke="#7C2D12"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d="M 138 128 L 162 126"
            stroke="#7C2D12"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* Store Manager Figure (Well-Lit Suit, Both Legs/Shoes/Arms/Hands Visible)   */
/* -------------------------------------------------------------------------- */
export const ManagerFigure: React.FC<{
  readonly frame: number;
  readonly isTalking?: boolean;
}> = ({ frame, isTalking = true }) => {
  const breathe = Math.sin(frame * 0.1 + 0.7) * 2.5;
  const talkWave = isTalking ? Math.abs(Math.sin(frame * 0.52)) : 0;

  return (
    <svg viewBox="0 0 320 560" className="h-full w-full overflow-visible">
      {/* Both Legs & Shoes Clearly Visible */}
      <g>
        <rect
          x="110"
          y="344"
          width="42"
          height="182"
          rx="14"
          fill="#1E293B"
          stroke="#64748B"
          strokeWidth="2.2"
        />
        <rect
          x="168"
          y="344"
          width="42"
          height="182"
          rx="14"
          fill="#1E293B"
          stroke="#64748B"
          strokeWidth="2.2"
        />
        <rect
          x="104"
          y="518"
          width="52"
          height="20"
          rx="9"
          fill="#020617"
          stroke="#64748B"
          strokeWidth="2"
        />
        <rect
          x="164"
          y="518"
          width="52"
          height="20"
          rx="9"
          fill="#020617"
          stroke="#64748B"
          strokeWidth="2"
        />
      </g>

      <g transform={`translate(0, ${breathe})`}>
        {/* Well-lit Charcoal Blazer Suit */}
        <path
          d="M 76 202 C 88 172, 126 164, 160 164 C 194 164, 232 172, 244 202 L 228 358 L 92 358 Z"
          fill="#334155"
          stroke="#64748B"
          strokeWidth="2"
        />
        <polygon points="134,166 160,256 186,166" fill="#F8FAFC" />
        <polygon points="154,186 166,186 164,254 156,254" fill="#DC2626" />

        {/* Left Arm holding Clipboard / Tablet */}
        <path
          d="M 88 204 L 68 282 L 122 296"
          stroke="#334155"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect
          x="108"
          y="250"
          width="88"
          height="64"
          rx="10"
          fill="#0F172A"
          stroke="#CBD5E1"
          strokeWidth="3"
        />
        <rect x="118" y="263" width="66" height="9" rx="4.5" fill="#EF4444" />
        <rect x="118" y="280" width="46" height="6" rx="3" fill="#94A3B8" />
        <circle cx="122" cy="296" r="14" fill={SKIN_FILL} />

        {/* Right Arm Gesturing */}
        <path
          d={`M 232 204 L 268 ${246 - talkWave * 12} L 282 ${208 - talkWave * 18}`}
          stroke="#334155"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle
          cx="284"
          cy={204 - talkWave * 18}
          r="14"
          fill={SKIN_FILL}
        />

        {/* Head & Glasses */}
        <rect x="142" y="132" width="36" height="36" rx="12" fill={SKIN_SHADOW} />
        <ellipse cx="114" cy="98" rx="6.5" ry="12" fill={SKIN_SHADOW} />
        <ellipse cx="206" cy="98" rx="6.5" ry="12" fill={SKIN_SHADOW} />
        <ellipse cx="160" cy="96" rx="46" ry="54" fill={SKIN_FILL} />
        <path
          d="M 114 82 C 110 42, 144 28, 178 32 C 204 35, 210 62, 206 84 C 184 62, 138 60, 114 82 Z"
          fill="#334155"
        />
        <path
          d="M 128 74 L 152 83 M 192 74 L 168 83"
          stroke="#0F172A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <EyePair cx={160} cy={94} gap={36} frame={frame} lookX={3} />
        <rect
          x="128"
          y="83"
          width="28"
          height="20"
          rx="4"
          fill="rgba(255,255,255,0.16)"
          stroke="#0F172A"
          strokeWidth="3"
        />
        <rect
          x="164"
          y="83"
          width="28"
          height="20"
          rx="4"
          fill="rgba(255,255,255,0.16)"
          stroke="#0F172A"
          strokeWidth="3"
        />
        <line
          x1="156"
          y1="92"
          x2="164"
          y2="92"
          stroke="#0F172A"
          strokeWidth="3"
        />

        {isTalking && talkWave > 0.2 ? (
          <ellipse
            cx="160"
            cy="128"
            rx="11"
            ry={4 + talkWave * 6}
            fill="#7F1D1D"
          />
        ) : (
          <path
            d="M 145 129 L 175 129"
            stroke="#7C2D12"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  );
};
