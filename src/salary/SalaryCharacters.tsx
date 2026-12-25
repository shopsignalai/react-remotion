import React from "react";
import { interpolate } from "remotion";

const SKIN = "#E0A87A";
const SKIN_SHADE = "#C78A5B";
const INK = "#0F172A";

const FlatEyes: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly gap: number;
  readonly frame: number;
  readonly lookX?: number;
  readonly wide?: boolean;
}> = ({ cx, cy, gap, frame, lookX = 0, wide = false }) => {
  const isBlinking = frame % 92 < 4;
  const lx = cx - gap / 2;
  const rx = cx + gap / 2;

  if (isBlinking) {
    return (
      <g stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path d={`M ${lx - 9} ${cy} Q ${lx} ${cy + 4} ${lx + 9} ${cy}`} />
        <path d={`M ${rx - 9} ${cy} Q ${rx} ${cy + 4} ${rx + 9} ${cy}`} />
      </g>
    );
  }

  const rWhite = wide ? 10 : 8;
  return (
    <g>
      <circle cx={lx} cy={cy} r={rWhite} fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx={rx} cy={cy} r={rWhite} fill="#FFFFFF" stroke={INK} strokeWidth="2" />
      <circle cx={lx + lookX} cy={cy} r={4.2} fill={INK} />
      <circle cx={rx + lookX} cy={cy} r={4.2} fill={INK} />
      <circle cx={lx + lookX + 1.5} cy={cy - 1.5} r="1.5" fill="#FFFFFF" />
      <circle cx={rx + lookX + 1.5} cy={cy - 1.5} r="1.5" fill="#FFFFFF" />
    </g>
  );
};

/* -------------------------------------------------------------------------- */
/* 1. OwnerCharacter (Moustache, Blue Shirt #1D4ED8, Full Legs & Shoes)       */
/* -------------------------------------------------------------------------- */
export const OwnerCharacter: React.FC<{
  readonly frame: number;
  readonly expression: "smug" | "shocked" | "proud";
  readonly armPose: "pointing" | "holdingCalculator" | "thumbsUp";
}> = ({ frame, expression, armPose }) => {
  const breathe = Math.sin(frame * 0.1) * 2.8;
  const headBob = Math.sin(frame * 0.1 + 0.5) * 2.2;
  const pointBob = armPose === "pointing" ? Math.sin(frame * 0.22) * 8 : 0;
  const thumbBob = armPose === "thumbsUp" ? Math.sin(frame * 0.24) * 6 : 0;

  return (
    <svg viewBox="0 0 320 560" className="h-full w-full overflow-visible">
      {/* Both Dark Trousers & Shoes */}
      <g>
        <rect
          x="108"
          y="344"
          width="44"
          height="180"
          rx="14"
          fill={INK}
          stroke="#334155"
          strokeWidth="2.5"
        />
        <rect
          x="168"
          y="344"
          width="44"
          height="180"
          rx="14"
          fill={INK}
          stroke="#334155"
          strokeWidth="2.5"
        />
        <rect x="98" y="516" width="56" height="22" rx="10" fill="#1E293B" stroke={INK} strokeWidth="2.5" />
        <rect x="166" y="516" width="56" height="22" rx="10" fill="#1E293B" stroke={INK} strokeWidth="2.5" />
      </g>

      <g transform={`translate(0, ${breathe})`}>
        {/* Blue Shirt (#1D4ED8) */}
        <path
          d="M 78 202 C 88 172, 126 164, 160 164 C 194 164, 232 172, 242 202 L 226 356 L 94 356 Z"
          fill="#1D4ED8"
          stroke={INK}
          strokeWidth="3"
        />
        {/* Crisp Collar & Placket */}
        <polygon points="134,164 160,204 186,164" fill="#EFF6FF" stroke={INK} strokeWidth="2" />
        <line x1="160" y1="204" x2="160" y2="352" stroke="#1E40AF" strokeWidth="3" />
        {/* Belt */}
        <rect x="96" y="338" width="128" height="16" rx="4" fill="#0F172A" />
        <rect x="148" y="340" width="24" height="12" rx="3" fill="#F59E0B" />

        {/* Left Arm */}
        <path
          d="M 88 204 L 62 280 L 84 328"
          stroke="#1D4ED8"
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="86" cy="332" r="15" fill={SKIN} stroke={INK} strokeWidth="2.5" />

        {/* Right Arm by Pose */}
        {armPose === "holdingCalculator" ? (
          <g>
            <path
              d="M 232 204 L 260 274 L 218 286"
              stroke="#1D4ED8"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Calculator */}
            <rect
              x="184"
              y="246"
              width="52"
              height="68"
              rx="8"
              fill="#334155"
              stroke={INK}
              strokeWidth="2.5"
            />
            <rect x="192" y="254" width="36" height="16" rx="3" fill="#FCA5A5" />
            <circle cx="218" cy="288" r="14" fill={SKIN} stroke={INK} strokeWidth="2.5" />
          </g>
        ) : armPose === "pointing" ? (
          <g>
            <path
              d={`M 232 204 L 278 ${218 - pointBob} L 314 ${188 - pointBob}`}
              stroke="#1D4ED8"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="316" cy={186 - pointBob} r="15" fill={SKIN} stroke={INK} strokeWidth="2.5" />
          </g>
        ) : (
          <g>
            <path
              d={`M 232 204 L 266 ${244 - thumbBob} L 284 ${196 - thumbBob}`}
              stroke="#1D4ED8"
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="286" cy={196 - thumbBob} r="15" fill={SKIN} stroke={INK} strokeWidth="2.5" />
            {/* Thumb Up */}
            <rect
              x="280"
              y={166 - thumbBob}
              width="12"
              height="24"
              rx="6"
              fill={SKIN}
              stroke={INK}
              strokeWidth="2.5"
            />
          </g>
        )}

        {/* Head + Neat Moustache */}
        <g transform={`translate(0, ${headBob})`}>
          <rect x="142" y="132" width="36" height="36" rx="12" fill={SKIN_SHADE} />
          <ellipse cx="112" cy="98" rx="8" ry="13" fill={SKIN_SHADE} stroke={INK} strokeWidth="2" />
          <ellipse cx="208" cy="98" rx="8" ry="13" fill={SKIN_SHADE} stroke={INK} strokeWidth="2" />
          <ellipse cx="160" cy="96" rx="48" ry="54" fill={SKIN} stroke={INK} strokeWidth="3" />

          {/* Neat Middle-Aged Hair with subtle temple grey */}
          <path
            d="M 112 84 C 110 42, 144 30, 178 34 C 204 36, 210 64, 208 86 C 184 62, 136 60, 112 84 Z"
            fill="#1E293B"
          />
          <rect x="112" y="76" width="8" height="14" rx="3" fill="#94A3B8" />
          <rect x="200" y="76" width="8" height="14" rx="3" fill="#94A3B8" />

          {/* Eyebrows */}
          <path
            d={
              expression === "shocked"
                ? "M 128 70 Q 140 62 152 72 M 168 72 Q 180 62 192 70"
                : expression === "proud"
                  ? "M 128 76 Q 140 68 152 76 M 168 76 Q 180 68 192 76"
                  : "M 128 78 L 152 80 M 168 76 Q 180 70 192 76"
            }
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          <FlatEyes
            cx={160}
            cy={94}
            gap={36}
            frame={frame}
            wide={expression === "shocked"}
          />

          {/* Moustache */}
          <path
            d="M 136 119 Q 148 110 160 116 Q 172 110 184 119 Q 172 122 160 119 Q 148 122 136 119 Z"
            fill={INK}
          />

          {/* Mouth */}
          {expression === "shocked" ? (
            <ellipse cx="160" cy="132" rx="12" ry="11" fill="#7F1D1D" stroke={INK} strokeWidth="2.5" />
          ) : expression === "proud" ? (
            <path
              d="M 142 126 Q 160 142 178 126"
              stroke={INK}
              strokeWidth="4"
              strokeLinecap="round"
              fill="#FFFFFF"
            />
          ) : (
            <path d="M 148 128 Q 162 133 174 125" stroke={INK} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          )}
        </g>
      </g>
    </svg>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. StaffCharacter (experienced = Teal #0D9488 | newbie = Yellow #F59E0B)   */
/* -------------------------------------------------------------------------- */
export const StaffCharacter: React.FC<{
  readonly frame: number;
  readonly variant: "experienced" | "newbie";
  readonly expression: "confident" | "confused" | "happy";
  readonly armPose: "explaining" | "scratchingHead" | "holdingPhone";
}> = ({ frame, variant, expression, armPose }) => {
  const breathe = Math.sin(frame * 0.1 + 0.9) * 2.5;
  const headBob = Math.sin(frame * 0.13 + 0.3) * 2;
  const gesture = armPose === "explaining" ? Math.sin(frame * 0.25) * 12 : 0;
  const shirtColor = variant === "experienced" ? "#0D9488" : "#F59E0B";

  return (
    <svg viewBox="0 0 320 560" className="h-full w-full overflow-visible">
      {/* Both Dark Trousers & Shoes */}
      <g>
        <rect
          x="110"
          y="344"
          width="42"
          height="180"
          rx="14"
          fill={INK}
          stroke="#334155"
          strokeWidth="2.5"
        />
        <rect
          x="168"
          y="344"
          width="42"
          height="180"
          rx="14"
          fill={INK}
          stroke="#334155"
          strokeWidth="2.5"
        />
        <rect x="100" y="516" width="54" height="22" rx="10" fill="#1E293B" stroke={INK} strokeWidth="2.5" />
        <rect x="166" y="516" width="54" height="22" rx="10" fill="#1E293B" stroke={INK} strokeWidth="2.5" />
      </g>

      <g transform={`translate(0, ${breathe})`}>
        {/* Polo / Shirt */}
        <path
          d="M 82 198 C 92 170, 128 164, 160 164 C 192 164, 228 170, 238 198 L 222 356 L 98 356 Z"
          fill={shirtColor}
          stroke={INK}
          strokeWidth="3"
        />
        <polygon points="134,164 160,204 186,164" fill="#FFFBEB" stroke={INK} strokeWidth="2" />
        <line x1="160" y1="204" x2="160" y2="245" stroke={INK} strokeWidth="2.5" />

        {/* Left Arm */}
        <path
          d={
            armPose === "explaining"
              ? `M 92 200 L 50 ${236 - gesture} L 34 ${196 - gesture}`
              : "M 92 200 L 70 280 L 88 332"
          }
          stroke={shirtColor}
          strokeWidth="28"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle
          cx={armPose === "explaining" ? 32 : 88}
          cy={armPose === "explaining" ? 192 - gesture : 336}
          r="15"
          fill={SKIN}
          stroke={INK}
          strokeWidth="2.5"
        />

        {/* Right Arm */}
        {armPose === "scratchingHead" ? (
          <g>
            <path
              d="M 228 200 L 266 156 L 208 82"
              stroke={shirtColor}
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="206" cy="78" r="15" fill={SKIN} stroke={INK} strokeWidth="2.5" />
          </g>
        ) : armPose === "holdingPhone" ? (
          <g>
            <path
              d="M 228 200 L 270 242 L 292 192"
              stroke={shirtColor}
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Flat Phone in Hand */}
            <rect
              x="278"
              y="142"
              width="38"
              height="66"
              rx="8"
              fill={INK}
              stroke="#334155"
              strokeWidth="2"
            />
            <rect x="283" y="148" width="28" height="52" rx="4" fill="#ECFDF5" />
            <circle cx="297" cy="174" r="7" fill="#16A34A" />
            <circle cx="292" cy="196" r="14" fill={SKIN} stroke={INK} strokeWidth="2.5" />
          </g>
        ) : (
          <g>
            <path
              d={`M 228 200 L 270 ${240 + gesture * 0.7} L 288 ${202 + gesture}`}
              stroke={shirtColor}
              strokeWidth="28"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle
              cx="290"
              cy={198 + gesture}
              r="15"
              fill={SKIN}
              stroke={INK}
              strokeWidth="2.5"
            />
          </g>
        )}

        {/* Head */}
        <g transform={`translate(0, ${headBob})`}>
          <rect x="142" y="132" width="36" height="36" rx="12" fill={SKIN_SHADE} />
          <ellipse cx="114" cy="98" rx="7" ry="12" fill={SKIN_SHADE} stroke={INK} strokeWidth="2" />
          <ellipse cx="206" cy="98" rx="7" ry="12" fill={SKIN_SHADE} stroke={INK} strokeWidth="2" />
          <ellipse cx="160" cy="96" rx="45" ry="52" fill={SKIN} stroke={INK} strokeWidth="3" />

          {/* Hair */}
          <path
            d={
              variant === "newbie"
                ? "M 114 82 C 110 38, 148 24, 182 32 C 206 38, 210 62, 206 84 C 180 62, 136 60, 114 82 Z"
                : "M 115 84 C 112 44, 146 32, 178 36 C 202 38, 208 64, 205 84 C 182 64, 138 64, 115 84 Z"
            }
            fill={INK}
          />

          {/* Eyebrows */}
          <path
            d={
              expression === "confused"
                ? "M 128 76 L 150 83 M 192 73 Q 180 68 168 77"
                : "M 128 76 Q 140 70 152 76 M 168 76 Q 180 70 192 76"
            }
            stroke={INK}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          <FlatEyes
            cx={160}
            cy={94}
            gap={36}
            frame={frame}
            lookX={expression === "confused" ? -2 : 1.5}
          />

          {/* Mouth */}
          {expression === "happy" || expression === "confident" ? (
            <path
              d="M 143 122 Q 160 137 177 122"
              stroke={INK}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M 146 128 Q 155 123 164 128 Q 170 132 176 126"
              stroke={INK}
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
/* 3. CustomerCharacter (curious | walkingAway | smiling)                     */
/* -------------------------------------------------------------------------- */
export const CustomerCharacter: React.FC<{
  readonly frame: number;
  readonly expression: "curious" | "walkingAway" | "smiling";
}> = ({ frame, expression }) => {
  const breathe = Math.sin(frame * 0.1 + 1.8) * 2.4;
  const isWalking = expression === "walkingAway";
  const legStride = isWalking ? Math.sin(frame * 0.35) * 14 : 0;
  const legOffset = interpolate(legStride, [-14, 14], [-10, 10]);

  return (
    <svg viewBox="0 0 300 560" className="h-full w-full overflow-visible">
      <g>
        <rect
          x={104 + legOffset}
          y="344"
          width="38"
          height="180"
          rx="14"
          fill="#334155"
          stroke={INK}
          strokeWidth="2.5"
        />
        <rect
          x={158 - legOffset}
          y="344"
          width="38"
          height="180"
          rx="14"
          fill="#334155"
          stroke={INK}
          strokeWidth="2.5"
        />
        <rect x={96 + legOffset} y="516" width="50" height="22" rx="9" fill="#1E293B" stroke={INK} strokeWidth="2.5" />
        <rect x={154 - legOffset} y="516" width="50" height="22" rx="9" fill="#1E293B" stroke={INK} strokeWidth="2.5" />
      </g>

      <g transform={`translate(0, ${breathe})`}>
        {/* Casual Indigo / Olive Overshirt */}
        <path
          d="M 76 200 C 86 172, 120 164, 150 164 C 180 164, 214 172, 224 200 L 210 354 L 90 354 Z"
          fill={expression === "smiling" ? "#2563EB" : "#64748B"}
          stroke={INK}
          strokeWidth="3"
        />
        <rect x="132" y="166" width="36" height="186" fill="#FFFFFF" />

        {/* Arms */}
        <path d="M 86 202 L 66 286 L 86 334" stroke={expression === "smiling" ? "#2563EB" : "#64748B"} strokeWidth="26" strokeLinecap="round" fill="none" />
        <circle cx="88" cy="338" r="14" fill={SKIN} stroke={INK} strokeWidth="2.5" />
        <path d="M 214 202 L 236 286 L 216 334" stroke={expression === "smiling" ? "#2563EB" : "#64748B"} strokeWidth="26" strokeLinecap="round" fill="none" />
        <circle cx="216" cy="338" r="14" fill={SKIN} stroke={INK} strokeWidth="2.5" />

        {/* Emerald Shopping Bag when smiling */}
        {expression === "smiling" ? (
          <g transform="translate(46, 338)">
            <path d="M 16 0 C 16 -14, 40 -14, 40 0" stroke={INK} strokeWidth="4" fill="none" />
            <rect x="4" y="0" width="48" height="58" rx="8" fill="#16A34A" stroke={INK} strokeWidth="2.5" />
            <text x="28" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">
              ✓
            </text>
          </g>
        ) : null}

        {/* Head */}
        <rect x="134" y="132" width="32" height="36" rx="10" fill={SKIN_SHADE} />
        <ellipse cx="106" cy="98" rx="6.5" ry="12" fill={SKIN_SHADE} stroke={INK} strokeWidth="2" />
        <ellipse cx="194" cy="98" rx="6.5" ry="12" fill={SKIN_SHADE} stroke={INK} strokeWidth="2" />
        <ellipse cx="150" cy="96" rx="44" ry="52" fill={SKIN} stroke={INK} strokeWidth="3" />
        <path
          d="M 106 84 C 102 44, 134 30, 166 34 C 194 38, 198 66, 194 86 C 174 64, 128 62, 106 84 Z"
          fill={INK}
        />
        <FlatEyes cx={150} cy={94} gap={34} frame={frame} lookX={isWalking ? 3 : -2} />
        {expression === "smiling" ? (
          <path d="M 134 122 Q 150 137 166 122" stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none" />
        ) : expression === "curious" ? (
          <circle cx="150" cy="126" r="6" fill={INK} />
        ) : (
          <path d="M 138 128 L 162 126" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};
