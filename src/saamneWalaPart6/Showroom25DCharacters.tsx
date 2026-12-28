import React from "react";
import { useCurrentFrame } from "remotion";

const INK = "#111827";
const STROKE = 4;

// Clean Solid Hex Cel-Shaded Colors (ZERO <linearGradient> ID collisions across Scenes)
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
  if (!isTalking) {
    return "closed";
  }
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
  expression: "smile" | "worried" | "bargaining" | "surprised",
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

  if (expression === "worried" || expression === "bargaining") {
    return (
      <path
        d={`M${cx - 16} ${cy + 4} Q${cx} ${cy - 3} ${cx + 16} ${cy + 4}`}
        stroke={beardMode ? "#F8FAFC" : INK}
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  if (expression === "surprised") {
    return (
      <ellipse
        cx={cx}
        cy={cy + 3}
        rx="9"
        ry="11"
        fill="#7F1D1D"
        stroke={INK}
        strokeWidth="3.2"
      />
    );
  }
  return (
    <path
      d={`M${cx - 20} ${cy - 2} Q${cx} ${cy + 16} ${cx + 20} ${cy - 2}`}
      stroke={beardMode ? "#FFFFFF" : INK}
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
  );
};

export type Salesman25DPose =
  | "idle"
  | "worried"
  | "oneFinger"
  | "openExplain"
  | "thumbsUp";

type ProSalesman25DProps = {
  height?: number;
  pose?: Salesman25DPose;
  isTalking?: boolean;
  expression?: "smile" | "worried";
};

/**
 * Studio-Grade Waist-Up 2.5D Cel-Shaded Salesman (Indian Male, 30s):
 * Royal Navy Blue Nehru waistcoat (#1E3A8A) over white rolled-sleeve shirt,
 * tapered waist-up human torso proportions cropped behind the foreground marble counter,
 * 100% solid hex cel-shading (zero broken SVG gradient refs).
 */
export const ProSalesman25D: React.FC<ProSalesman25DProps> = ({
  height = 760,
  pose = "openExplain",
  isTalking = false,
  expression = "smile",
}) => {
  const frame = useCurrentFrame();

  const scale = height / 660;
  const width = Math.round(480 * scale);
  const breathe = Math.sin(frame / 12) * 3.5;
  // Open eyes by default on frame 0; brief 3-frame blink every 90 frames
  const isBlinking = frame >= 30 && frame % 90 >= 87;
  const mouthState = getTalkingMouth(frame, isTalking);

  const leftArmGesture =
    pose === "openExplain"
      ? 16 + Math.sin(frame * 0.16) * 5
      : pose === "thumbsUp"
        ? 8
        : 0;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 480 660"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible", opacity: 1 }}
    >
      <g transform={`translate(0 ${breathe})`}>
        {/* ─── LEFT ARM (Viewer Left) ─── */}
        {pose === "oneFinger" ? (
          <g>
            <path
              d="M142 365 C98 400 84 352 98 272"
              stroke={INK}
              strokeWidth={50}
              strokeLinecap="round"
            />
            <path
              d="M142 365 C112 390 92 366 96 322"
              stroke={WHITE_SHIRT}
              strokeWidth={40}
              strokeLinecap="round"
            />
            <path
              d="M96 322 C95 298 97 285 98 272"
              stroke={SKIN_BASE}
              strokeWidth={34}
              strokeLinecap="round"
            />
            <circle cx="98" cy="264" r="23" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
            <rect x="90" y="206" width="16" height="46" rx="8" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : pose === "thumbsUp" ? (
          <g>
            <path
              d="M142 366 C96 410 80 385 88 320"
              stroke={INK}
              strokeWidth={50}
              strokeLinecap="round"
            />
            <path
              d="M142 366 C110 398 90 392 88 358"
              stroke={WHITE_SHIRT}
              strokeWidth={40}
              strokeLinecap="round"
            />
            <path
              d="M88 358 C86 342 87 330 88 320"
              stroke={SKIN_BASE}
              strokeWidth={34}
              strokeLinecap="round"
            />
            <rect x="66" y="302" width="44" height="44" rx="14" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
            <line x1="86" y1="312" x2="108" y2="312" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="86" y1="324" x2="108" y2="324" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="86" y1="336" x2="108" y2="336" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <rect x="68" y="254" width="19" height="50" rx="9.5" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : (
          <g transform={`rotate(${leftArmGesture} 142 362)`}>
            <path
              d="M142 362 C100 422 86 490 104 560"
              stroke={INK}
              strokeWidth={50}
              strokeLinecap="round"
            />
            <path
              d="M142 362 C114 402 98 446 98 486"
              stroke={WHITE_SHIRT}
              strokeWidth={40}
              strokeLinecap="round"
            />
            <rect x="74" y="472" width="48" height="17" rx="8" fill={SHIRT_SHADOW} stroke={INK} strokeWidth="3" />
            <path
              d="M98 488 C98 518 100 540 104 560"
              stroke={SKIN_BASE}
              strokeWidth={34}
              strokeLinecap="round"
            />
            <circle cx="106" cy="570" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        )}

        {/* ─── TAPERED WAIST-UP TORSO: Royal Navy Nehru Waistcoat ─── */}
        <path
          d="M126 334 C126 306 164 294 240 294 C316 294 354 306 354 334 L340 658 H140 L126 334Z"
          fill={NAVY_VEST}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Left Rim Highlight & Right Cel-Shadow Fold */}
        <path
          d="M144 344 C150 440 152 540 148 640"
          stroke={NAVY_RIM}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d="M342 332 L338 656 H298 L314 328 Z"
          fill={NAVY_SHADOW}
          opacity="0.7"
        />
        {/* Center Placket + Metallic Gold Nehru Buttons */}
        <line x1="240" y1="340" x2="240" y2="656" stroke={NAVY_SHADOW} strokeWidth="3.5" />
        {[385, 448, 511, 574].map((by) => (
          <g key={by}>
            <circle cx="240" cy={by} r="7" fill="#FBBF24" stroke={INK} strokeWidth="2.4" />
            <circle cx="238" cy={by - 2} r="2" fill="#FEF3C7" />
          </g>
        ))}

        {/* Pocket Square Accent */}
        <path d="M274 422 H316 L307 400 L286 406 Z" fill="#F59E0B" stroke={INK} strokeWidth="2.8" />
        <rect x="270" y="422" width="52" height="11" rx="4" fill={NAVY_SHADOW} stroke={INK} strokeWidth="2.8" />

        {/* Mandarin Collar & Crisp White Inner Collar Rim */}
        <path
          d="M192 294 Q240 328 288 294 L280 268 Q240 296 200 268 Z"
          fill={NAVY_VEST}
          stroke={INK}
          strokeWidth={STROKE}
        />
        <path d="M204 268 Q240 292 276 268" stroke={WHITE_SHIRT} strokeWidth="6.5" strokeLinecap="round" />

        {/* ─── NECK & HEAD ─── */}
        <rect
          x="208"
          y="222"
          width="64"
          height="74"
          rx="22"
          fill={SKIN_SHADOW}
          stroke={INK}
          strokeWidth={STROKE}
        />
        <ellipse cx="152" cy="170" rx="16" ry="24" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
        <ellipse cx="328" cy="170" rx="16" ry="24" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />

        {/* Head Base */}
        <rect
          x="156"
          y="64"
          width="168"
          height="184"
          rx="82"
          fill={SKIN_BASE}
          stroke={INK}
          strokeWidth={STROKE}
        />
        <path
          d="M180 98 Q240 76 300 98"
          stroke={SKIN_HIGHLIGHT}
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Soft Cheek Blush */}
        <ellipse cx="188" cy="188" rx="17" ry="9" fill="#F43F5E" opacity="0.2" />
        <ellipse cx="292" cy="188" rx="17" ry="9" fill="#F43F5E" opacity="0.2" />

        {/* Hair */}
        <path
          d="M154 146 C150 70 196 34 246 34 C298 34 334 74 328 146 C314 108 280 90 238 94 C198 98 168 114 154 146 Z"
          fill={INK}
          stroke={INK}
          strokeWidth={STROKE}
        />
        <path d="M196 58 Q244 45 288 64" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />

        {/* Detailed Neat Beard */}
        <path
          d="M160 178 C160 234 198 258 240 258 C282 258 320 234 320 178 C306 202 276 214 240 214 C204 214 174 202 160 178 Z"
          fill={INK}
        />
        <path d="M214 196 Q240 188 266 196" stroke={INK} strokeWidth="7" strokeLinecap="round" />

        {/* Dynamic Eyebrows */}
        {expression === "worried" ? (
          <>
            <path d="M182 134 L210 124" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            <path d="M270 124 L298 134" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M182 128 Q198 118 214 128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            <path d="M266 128 Q282 118 298 128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          </>
        )}

        {/* Nose */}
        <path d="M238 148 L232 180 L246 183" stroke="#9A5B36" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

        {/* Blinking Eyes */}
        {isBlinking ? (
          <>
            <path d="M186 154 Q200 161 214 154" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            <path d="M266 154 Q280 161 294 154" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="200" cy="154" rx="11.5" ry="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <circle cx="202" cy="154" r="6" fill={INK} />
            <circle cx="204" cy="151" r="2.2" fill="#FFFFFF" />

            <ellipse cx="280" cy="154" rx="11.5" ry="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <circle cx="282" cy="154" r="6" fill={INK} />
            <circle cx="284" cy="151" r="2.2" fill="#FFFFFF" />
          </>
        )}

        {/* Animated Mouth */}
        {renderAnimatedMouth(240, 210, mouthState, expression === "worried" ? "worried" : "smile", true)}

        {/* ─── RIGHT ARM (Viewer Right) ─── */}
        <g transform={pose === "openExplain" ? `rotate(${-16 + Math.sin(frame * 0.16) * 5} 338 362)` : undefined}>
          <path
            d="M338 362 C380 422 394 490 376 560"
            stroke={INK}
            strokeWidth={50}
            strokeLinecap="round"
          />
          <path
            d="M338 362 C366 402 382 446 382 486"
            stroke={WHITE_SHIRT}
            strokeWidth={40}
            strokeLinecap="round"
          />
          <rect x="358" y="472" width="48" height="17" rx="8" fill={SHIRT_SHADOW} stroke={INK} strokeWidth="3" />
          <path
            d="M382 488 C382 518 380 540 376 560"
            stroke={SKIN_BASE}
            strokeWidth={34}
            strokeLinecap="round"
          />
          <circle cx="374" cy="570" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
        </g>
      </g>
    </svg>
  );
};

export type Customer25DExpression =
  | "bargaining"
  | "smug"
  | "surprised"
  | "smiling";

type SmartCustomer25DProps = {
  height?: number;
  expression?: Customer25DExpression;
  isTalking?: boolean;
  holdingPhone?: boolean;
  rivalAdPhone?: boolean;
  nod?: boolean;
};

/**
 * Studio-Grade Waist-Up 2.5D Cel-Shaded Customer (Indian Male, 30s):
 * Tapered Mustard Yellow (#FACC15) & Teal collar trim (#0F766E) shirt,
 * natural forearm + palm holding sleek proportional smartphone cleanly (zero floating),
 * 100% solid hex cel-shading (zero broken SVG gradient refs).
 */
export const SmartCustomer25D: React.FC<SmartCustomer25DProps> = ({
  height = 740,
  expression = "bargaining",
  isTalking = false,
  holdingPhone = true,
  rivalAdPhone = false,
  nod = false,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 640;
  const width = Math.round(460 * scale);
  const breathe = Math.sin(frame / 12 + 0.9) * 3.5;
  const headNod = nod ? Math.sin(frame * 0.28) * 5.5 : 0;
  // Eyes wide open at start of scene; brief 3-frame blink every 94 frames
  const isBlinking = frame >= 34 && frame % 94 >= 91;
  const mouthState = getTalkingMouth(frame, isTalking);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 460 640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible", opacity: 1 }}
    >
      <g transform={`translate(0 ${breathe})`}>
        {/* ─── LEFT ARM (Viewer Left) ─── */}
        <path
          d="M126 356 C86 416 78 486 98 556"
          stroke={INK}
          strokeWidth={48}
          strokeLinecap="round"
        />
        <path
          d="M126 356 C86 416 78 486 98 556"
          stroke={MUSTARD_BASE}
          strokeWidth={38}
          strokeLinecap="round"
        />
        <circle cx="100" cy="566" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />

        {/* ─── TAPERED WAIST-UP TORSO: Mustard Yellow Shirt w/ Teal Trim ─── */}
        <path
          d="M120 330 C120 302 156 290 230 290 C304 290 340 302 340 330 L326 638 H134 L120 330Z"
          fill={MUSTARD_BASE}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Highlight & Right Cel-Shadow Fold */}
        <path
          d="M138 342 C144 435 148 530 144 620"
          stroke={MUSTARD_RIM}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M328 328 L324 636 H286 L300 324 Z"
          fill={MUSTARD_SHADE}
          opacity="0.35"
        />
        {/* Placket + Shirt Buttons */}
        <rect x="223" y="336" width="14" height="300" fill={MUSTARD_SHADE} opacity="0.35" />
        <line x1="230" y1="340" x2="230" y2="636" stroke={MUSTARD_SHADE} strokeWidth="3" />
        {[392, 456, 520, 584].map((by) => (
          <circle key={by} cx="230" cy={by} r="5.5" fill={TEAL_TRIM} stroke={INK} strokeWidth="2.2" />
        ))}

        {/* Teal Collar & Pocket Trim */}
        <path d="M186 290 L230 338 L204 348 L172 304 Z" fill={TEAL_TRIM} stroke={INK} strokeWidth="3.5" />
        <path d="M274 290 L230 338 L256 348 L288 304 Z" fill={TEAL_TRIM} stroke={INK} strokeWidth="3.5" />
        <rect x="262" y="418" width="48" height="52" rx="9" fill="#EAB308" stroke={INK} strokeWidth="3" />
        <rect x="262" y="418" width="48" height="12" rx="4" fill={TEAL_TRIM} stroke={INK} strokeWidth="3" />

        {/* ─── NECK & HEAD ─── */}
        <g transform={`translate(0 ${headNod})`}>
          <rect
            x="200"
            y="220"
            width="60"
            height="72"
            rx="20"
            fill={SKIN_SHADOW}
            stroke={INK}
            strokeWidth={STROKE}
          />
          <ellipse cx="146" cy="170" rx="15" ry="23" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="314" cy="170" rx="15" ry="23" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />

          <rect
            x="150"
            y="64"
            width="160"
            height="180"
            rx="80"
            fill={SKIN_BASE}
            stroke={INK}
            strokeWidth={STROKE}
          />
          <path
            d="M174 96 Q230 76 286 96"
            stroke={SKIN_HIGHLIGHT}
            strokeWidth="12"
            strokeLinecap="round"
            opacity="0.65"
          />

          <ellipse cx="182" cy="186" rx="16" ry="8.5" fill="#F43F5E" opacity="0.2" />
          <ellipse cx="278" cy="186" rx="16" ry="8.5" fill="#F43F5E" opacity="0.2" />

          {/* Dark Hair */}
          <path
            d="M148 144 C146 72 186 36 234 36 C284 36 316 74 312 142 C296 104 266 88 228 92 C190 96 164 112 148 144 Z"
            fill={INK}
            stroke={INK}
            strokeWidth={STROKE}
          />

          {/* Eyebrows */}
          {expression === "bargaining" || expression === "smug" ? (
            <>
              <path d="M176 130 L204 136" stroke={INK} strokeWidth="6" strokeLinecap="round" />
              <path d="M256 136 L284 130" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            </>
          ) : expression === "surprised" ? (
            <>
              <path d="M174 118 Q190 104 206 118" stroke={INK} strokeWidth="6" strokeLinecap="round" />
              <path d="M254 118 Q270 104 286 118" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M176 128 Q192 118 206 128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
              <path d="M254 128 Q268 118 284 128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            </>
          )}

          {/* Nose */}
          <path d="M228 146 L222 178 L236 181" stroke="#9A5B36" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

          {/* Eyes */}
          {isBlinking ? (
            <>
              <path d="M180 152 Q194 159 208 152" stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <path d="M252 152 Q266 159 280 152" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="194" cy="152" rx="11.5" ry="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
              <circle cx="196" cy="152" r="6" fill={INK} />
              <circle cx="198" cy="149" r="2.2" fill="#FFFFFF" />

              <ellipse cx="266" cy="152" rx="11.5" ry="12.5" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
              <circle cx="268" cy="152" r="6" fill={INK} />
              <circle cx="270" cy="149" r="2.2" fill="#FFFFFF" />
            </>
          )}

          {/* Mouth */}
          {renderAnimatedMouth(
            230,
            208,
            mouthState,
            expression === "bargaining"
              ? "bargaining"
              : expression === "surprised"
                ? "surprised"
                : "smile",
            false,
          )}
        </g>

        {/* ─── RIGHT ARM: Hand Naturally Gripping Smartphone (Zero Floating) ─── */}
        {holdingPhone ? (
          <g>
            {/* Upper Arm -> Elbow -> Bent Forearm Up To Palm */}
            <path
              d="M334 356 C378 418 394 476 356 492"
              stroke={INK}
              strokeWidth={48}
              strokeLinecap="round"
            />
            <path
              d="M334 356 C378 418 394 476 356 492"
              stroke={MUSTARD_BASE}
              strokeWidth={38}
              strokeLinecap="round"
            />
            {/* Sleek Smartphone Cradled Behind Fingers & Palm */}
            <g transform="translate(314 374) rotate(-8 38 64)">
              <rect x="0" y="0" width="76" height="128" rx="16" fill="#0F172A" stroke={INK} strokeWidth="4" />
              <rect x="7" y="9" width="62" height="108" rx="9" fill={rivalAdPhone ? "#FEF2F2" : "#E0F2FE"} />
              {rivalAdPhone ? (
                <>
                  <rect x="12" y="16" width="52" height="36" rx="7" fill="#EF4444" />
                  <text x="38" y="39" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif">
                    ₹500
                  </text>
                  <rect x="12" y="58" width="52" height="22" rx="5" fill="#DC2626" />
                  <text x="38" y="73" textAnchor="middle" fill="#FEF08A" fontSize="11.5" fontWeight="900" fontFamily="sans-serif">
                    SASTA
                  </text>
                  <rect x="16" y="88" width="44" height="8" rx="3" fill="#CBD5E1" />
                </>
              ) : (
                <>
                  <rect x="14" y="20" width="48" height="24" rx="5" fill="#EF4444" />
                  <rect x="14" y="54" width="48" height="12" rx="3" fill="#94A3B8" />
                  <rect x="14" y="74" width="32" height="12" rx="3" fill="#94A3B8" />
                </>
              )}
            </g>
            {/* Hand & Thumb Gripping Lower Bezel Without Covering "SASTA" */}
            <circle cx="352" cy="494" r="21" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
            <rect x="334" y="470" width="15" height="24" rx="7.5" fill={SKIN_BASE} stroke={INK} strokeWidth="3" />
          </g>
        ) : (
          <g>
            <path
              d="M334 356 C374 416 382 486 362 556"
              stroke={INK}
              strokeWidth={48}
              strokeLinecap="round"
            />
            <path
              d="M334 356 C374 416 382 486 362 556"
              stroke={MUSTARD_BASE}
              strokeWidth={38}
              strokeLinecap="round"
            />
            <circle cx="360" cy="566" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        )}
      </g>
    </svg>
  );
};
