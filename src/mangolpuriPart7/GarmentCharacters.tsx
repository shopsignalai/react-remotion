import React from "react";
import { useCurrentFrame } from "remotion";

const INK = "#111827";
const STROKE = 4;

// Solid Hex Cel-Shading Colors (Zero <linearGradient> ID collisions)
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
  expression: "smile" | "worried" | "shrug" | "frustrated",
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
        <path d={`M${cx - 15} ${cy - 2} Q${cx} ${cy + 1} ${cx + 15} ${cy - 2} L${cx + 12} ${cy + 5} L${cx - 12} ${cy + 5} Z`} fill="#FFFFFF" />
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

  if (expression === "worried" || expression === "shrug" || expression === "frustrated") {
    return (
      <path
        d={`M${cx - 16} ${cy + 4} Q${cx} ${cy - 4} ${cx + 16} ${cy + 4}`}
        stroke={beardMode ? "#F8FAFC" : INK}
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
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

export type GarmentSalesmanPose =
  | "idle"
  | "sorry"
  | "headInHands"
  | "oneFinger"
  | "openExplain"
  | "holdingTablet"
  | "thumbsUp";

type GarmentSalesmanProps = {
  height?: number;
  pose?: GarmentSalesmanPose;
  isTalking?: boolean;
  expression?: "smile" | "worried" | "frustrated";
};

/**
 * Apparel Showroom Salesman (Indian Male, 30s):
 * Royal Navy Nehru waistcoat over white rolled-sleeve shirt,
 * supports `headInHands` (both hands on head), `holdingTablet`, `oneFinger`, `thumbsUp`.
 */
export const GarmentSalesman: React.FC<GarmentSalesmanProps> = ({
  height = 760,
  pose = "openExplain",
  isTalking = false,
  expression = "smile",
}) => {
  const frame = useCurrentFrame();

  const scale = height / 660;
  const width = Math.round(480 * scale);
  const breathe = pose === "headInHands" ? Math.sin(frame / 8) * 2.5 : Math.sin(frame / 12) * 3.5;
  const isBlinking = frame >= 30 && frame % 90 >= 87;
  const mouthState = getTalkingMouth(frame, isTalking);

  const leftArmGesture =
    pose === "openExplain"
      ? 16 + Math.sin(frame * 0.16) * 5
      : pose === "sorry"
        ? 22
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
            <path d="M142 365 C98 400 84 352 98 272" stroke={INK} strokeWidth={50} strokeLinecap="round" />
            <path d="M142 365 C112 390 92 366 96 322" stroke={WHITE_SHIRT} strokeWidth={40} strokeLinecap="round" />
            <path d="M96 322 C95 298 97 285 98 272" stroke={SKIN_BASE} strokeWidth={34} strokeLinecap="round" />
            <circle cx="98" cy="264" r="23" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
            <rect x="90" y="206" width="16" height="46" rx="8" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : pose === "thumbsUp" ? (
          <g>
            <path d="M142 366 C96 410 80 385 88 320" stroke={INK} strokeWidth={50} strokeLinecap="round" />
            <path d="M142 366 C110 398 90 392 88 358" stroke={WHITE_SHIRT} strokeWidth={40} strokeLinecap="round" />
            <path d="M88 358 C86 342 87 330 88 320" stroke={SKIN_BASE} strokeWidth={34} strokeLinecap="round" />
            <rect x="66" y="302" width="44" height="44" rx="14" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
            <line x1="86" y1="312" x2="108" y2="312" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="86" y1="324" x2="108" y2="324" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="86" y1="336" x2="108" y2="336" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <rect x="68" y="254" width="19" height="50" rx="9.5" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : pose === "headInHands" ? null : (
          <g transform={`rotate(${leftArmGesture} 142 362)`}>
            <path d="M142 362 C100 422 86 490 104 560" stroke={INK} strokeWidth={50} strokeLinecap="round" />
            <path d="M142 362 C114 402 98 446 98 486" stroke={WHITE_SHIRT} strokeWidth={40} strokeLinecap="round" />
            <rect x="74" y="472" width="48" height="17" rx="8" fill={SHIRT_SHADOW} stroke={INK} strokeWidth="3" />
            <path d="M98 488 C98 518 100 540 104 560" stroke={SKIN_BASE} strokeWidth={34} strokeLinecap="round" />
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
        <path d="M144 344 C150 440 152 540 148 640" stroke={NAVY_RIM} strokeWidth="6" strokeLinecap="round" opacity="0.4" />
        <path d="M342 332 L338 656 H298 L314 328 Z" fill={NAVY_SHADOW} opacity="0.7" />
        <line x1="240" y1="340" x2="240" y2="656" stroke={NAVY_SHADOW} strokeWidth="3.5" />
        {[385, 448, 511, 574].map((by) => (
          <g key={by}>
            <circle cx="240" cy={by} r="7" fill="#FBBF24" stroke={INK} strokeWidth="2.4" />
            <circle cx="238" cy={by - 2} r="2" fill="#FEF3C7" />
          </g>
        ))}

        <path d="M274 422 H316 L307 400 L286 406 Z" fill="#F59E0B" stroke={INK} strokeWidth="2.8" />
        <rect x="270" y="422" width="52" height="11" rx="4" fill={NAVY_SHADOW} stroke={INK} strokeWidth="2.8" />

        <path d="M192 294 Q240 328 288 294 L280 268 Q240 296 200 268 Z" fill={NAVY_VEST} stroke={INK} strokeWidth={STROKE} />
        <path d="M204 268 Q240 292 276 268" stroke={WHITE_SHIRT} strokeWidth="6.5" strokeLinecap="round" />

        {/* ─── NECK & HEAD ─── */}
        <g transform={pose === "headInHands" ? "translate(0 10)" : undefined}>
          <rect x="208" y="222" width="64" height="74" rx="22" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="152" cy="170" rx="16" ry="24" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="328" cy="170" rx="16" ry="24" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />

          <rect x="156" y="64" width="168" height="184" rx="82" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          <path d="M180 98 Q240 76 300 98" stroke={SKIN_HIGHLIGHT} strokeWidth="12" strokeLinecap="round" opacity="0.65" />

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

          {/* Beard */}
          <path
            d="M160 178 C160 234 198 258 240 258 C282 258 320 234 320 178 C306 202 276 214 240 214 C204 214 174 202 160 178 Z"
            fill={INK}
          />
          <path d="M214 196 Q240 188 266 196" stroke={INK} strokeWidth="7" strokeLinecap="round" />

          {/* Eyebrows */}
          {expression === "worried" || expression === "frustrated" ? (
            <>
              <path d="M180 134 L212 122" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
              <path d="M268 122 L300 134" stroke={INK} strokeWidth="6.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M182 128 Q198 118 214 128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
              <path d="M266 128 Q282 118 298 128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            </>
          )}

          <path d="M238 148 L232 180 L246 183" stroke="#9A5B36" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

          {/* Eyes */}
          {expression === "frustrated" || isBlinking ? (
            <>
              <path d="M184 152 L212 160 L186 168" stroke={INK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M296 152 L268 160 L294 168" stroke={INK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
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

          {renderAnimatedMouth(240, 210, mouthState, expression, true)}
        </g>

        {/* ─── BOTH HANDS ON HEAD (HEAD-IN-HANDS FRUSTRATED POSE) ─── */}
        {pose === "headInHands" && (
          <g>
            {/* Left Raised Arm Reaching Temple/Crown */}
            <path d="M138 355 C62 290 66 155 154 114" stroke={INK} strokeWidth={48} strokeLinecap="round" />
            <path d="M138 355 C74 300 66 218 86 166" stroke={WHITE_SHIRT} strokeWidth={38} strokeLinecap="round" />
            <path d="M86 166 C98 138 122 124 154 114" stroke={SKIN_BASE} strokeWidth={32} strokeLinecap="round" />
            <circle cx="158" cy="112" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />

            {/* Right Raised Arm Reaching Temple/Crown */}
            <path d="M342 355 C418 290 414 155 326 114" stroke={INK} strokeWidth={48} strokeLinecap="round" />
            <path d="M342 355 C406 300 414 218 394 166" stroke={WHITE_SHIRT} strokeWidth={38} strokeLinecap="round" />
            <path d="M394 166 C382 138 358 124 326 114" stroke={SKIN_BASE} strokeWidth={32} strokeLinecap="round" />
            <circle cx="322" cy="112" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        )}

        {/* ─── RIGHT ARM (Viewer Right) OR HOLDING BOOKING TABLET ─── */}
        {pose === "holdingTablet" ? (
          <g>
            <path d="M338 362 C384 422 396 472 352 486" stroke={INK} strokeWidth={48} strokeLinecap="round" />
            <path d="M338 362 C366 400 384 438 378 466" stroke={WHITE_SHIRT} strokeWidth={38} strokeLinecap="round" />
            <path d="M378 466 C374 476 364 484 352 486" stroke={SKIN_BASE} strokeWidth={32} strokeLinecap="round" />
            {/* Booking Tablet / Digital Order Slip */}
            <g transform="translate(278 398) rotate(-8 56 68)">
              <rect x="0" y="0" width="112" height="136" rx="14" fill="#0F172A" stroke={INK} strokeWidth="4" />
              <rect x="8" y="10" width="96" height="114" rx="8" fill="#ECFDF5" />
              <rect x="16" y="20" width="80" height="24" rx="5" fill="#16A34A" />
              <text x="56" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="sans-serif">
                BOOK ₹500
              </text>
              <rect x="16" y="54" width="80" height="10" rx="3" fill="#94A3B8" />
              <rect x="16" y="72" width="60" height="10" rx="3" fill="#94A3B8" />
              <rect x="16" y="92" width="46" height="18" rx="5" fill="#FACC15" />
            </g>
            <circle cx="386" cy="472" r="20" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : pose === "headInHands" ? null : (
          <g transform={pose === "openExplain" ? `rotate(${-16 + Math.sin(frame * 0.16) * 5} 338 362)` : undefined}>
            <path d="M338 362 C380 422 394 490 376 560" stroke={INK} strokeWidth={50} strokeLinecap="round" />
            <path d="M338 362 C366 402 382 446 382 486" stroke={WHITE_SHIRT} strokeWidth={40} strokeLinecap="round" />
            <rect x="358" y="472" width="48" height="17" rx="8" fill={SHIRT_SHADOW} stroke={INK} strokeWidth="3" />
            <path d="M382 488 C382 518 380 540 376 560" stroke={SKIN_BASE} strokeWidth={34} strokeLinecap="round" />
            <circle cx="374" cy="570" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        )}
      </g>
    </svg>
  );
};

export type GarmentCustomerExpression = "curious" | "shrug" | "neutral" | "smiling";

type GarmentCustomerProps = {
  height?: number;
  expression?: GarmentCustomerExpression;
  isTalking?: boolean;
  holdingPant?: boolean;
  walkingOut?: boolean;
  nod?: boolean;
};

/**
 * Apparel Customer (Indian Male, 30s):
 * Mustard-Yellow & Teal collar shirt, holds up a trouser/pant on a hanger when checking size/color,
 * supports walkout animation and happy smiling nod.
 */
export const GarmentCustomer: React.FC<GarmentCustomerProps> = ({
  height = 740,
  expression = "curious",
  isTalking = false,
  holdingPant = false,
  walkingOut = false,
  nod = false,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 640;
  const width = Math.round(460 * scale);
  const breathe = walkingOut ? Math.abs(Math.sin(frame * 0.35)) * -6 : Math.sin(frame / 12 + 0.9) * 3.5;
  const headNod = nod ? Math.sin(frame * 0.28) * 5.5 : 0;
  const isBlinking = frame >= 34 && frame % 94 >= 91;
  const mouthState = getTalkingMouth(frame, isTalking);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 460 640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        overflow: "visible",
        opacity: 1,
        transform: walkingOut ? "scaleX(-1)" : undefined,
      }}
    >
      <g transform={`translate(0 ${breathe})`}>
        {/* ─── LEFT ARM (Viewer Left) ─── */}
        <path
          d={expression === "shrug" ? "M126 356 C78 398 72 440 94 470" : "M126 356 C86 416 78 486 98 556"}
          stroke={INK}
          strokeWidth={48}
          strokeLinecap="round"
        />
        <path
          d={expression === "shrug" ? "M126 356 C78 398 72 440 94 470" : "M126 356 C86 416 78 486 98 556"}
          stroke={MUSTARD_BASE}
          strokeWidth={38}
          strokeLinecap="round"
        />
        <circle cx={expression === "shrug" ? 94 : 100} cy={expression === "shrug" ? 470 : 566} r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />

        {/* ─── TAPERED WAIST-UP TORSO: Mustard Yellow Shirt w/ Teal Trim ─── */}
        <path
          d="M120 330 C120 302 156 290 230 290 C304 290 340 302 340 330 L326 638 H134 L120 330Z"
          fill={MUSTARD_BASE}
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <path d="M138 342 C144 435 148 530 144 620" stroke={MUSTARD_RIM} strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        <path d="M328 328 L324 636 H286 L300 324 Z" fill={MUSTARD_SHADE} opacity="0.35" />
        <rect x="223" y="336" width="14" height="300" fill={MUSTARD_SHADE} opacity="0.35" />
        <line x1="230" y1="340" x2="230" y2="636" stroke={MUSTARD_SHADE} strokeWidth="3" />
        {[392, 456, 520, 584].map((by) => (
          <circle key={by} cx="230" cy={by} r="5.5" fill={TEAL_TRIM} stroke={INK} strokeWidth="2.2" />
        ))}

        <path d="M186 290 L230 338 L204 348 L172 304 Z" fill={TEAL_TRIM} stroke={INK} strokeWidth="3.5" />
        <path d="M274 290 L230 338 L256 348 L288 304 Z" fill={TEAL_TRIM} stroke={INK} strokeWidth="3.5" />
        <rect x="262" y="418" width="48" height="52" rx="9" fill="#EAB308" stroke={INK} strokeWidth="3" />
        <rect x="262" y="418" width="48" height="12" rx="4" fill={TEAL_TRIM} stroke={INK} strokeWidth="3" />

        {/* ─── NECK & HEAD ─── */}
        <g transform={`translate(0 ${headNod})`}>
          <rect x="200" y="220" width="60" height="72" rx="20" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="146" cy="170" rx="15" ry="23" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />
          <ellipse cx="314" cy="170" rx="15" ry="23" fill={SKIN_SHADOW} stroke={INK} strokeWidth={STROKE} />

          <rect x="150" y="64" width="160" height="180" rx="80" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          <path d="M174 96 Q230 76 286 96" stroke={SKIN_HIGHLIGHT} strokeWidth="12" strokeLinecap="round" opacity="0.65" />

          <ellipse cx="182" cy="186" rx="16" ry="8.5" fill="#F43F5E" opacity="0.2" />
          <ellipse cx="278" cy="186" rx="16" ry="8.5" fill="#F43F5E" opacity="0.2" />

          <path
            d="M148 144 C146 72 186 36 234 36 C284 36 316 74 312 142 C296 104 266 88 228 92 C190 96 164 112 148 144 Z"
            fill={INK}
            stroke={INK}
            strokeWidth={STROKE}
          />

          {/* Eyebrows */}
          {expression === "shrug" ? (
            <>
              <path d="M176 130 L204 136" stroke={INK} strokeWidth="6" strokeLinecap="round" />
              <path d="M256 136 L284 130" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M176 128 Q192 118 206 128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
              <path d="M254 128 Q268 118 284 128" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            </>
          )}

          <path d="M228 146 L222 178 L236 181" stroke="#9A5B36" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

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

          {renderAnimatedMouth(230, 208, mouthState, expression === "shrug" ? "shrug" : "smile", false)}
        </g>

        {/* ─── RIGHT ARM: Holding Up a Pant/Trouser On Hanger OR Relaxed ─── */}
        {holdingPant ? (
          <g>
            <path d="M334 356 C388 398 408 424 388 440" stroke={INK} strokeWidth={48} strokeLinecap="round" />
            <path d="M334 356 C388 398 408 424 388 440" stroke={MUSTARD_BASE} strokeWidth={38} strokeLinecap="round" />
            {/* Trouser / Pant Hanging From His Hand */}
            <g transform="translate(342 418)">
              {/* Hanger Hook & Bar */}
              <path d="M40 0 C40 -12 52 -12 52 0" stroke="#94A3B8" strokeWidth="4.5" fill="none" />
              <rect x="6" y="4" width="80" height="10" rx="4" fill="#8B5A2B" stroke={INK} strokeWidth="2.8" />
              {/* Tailored Navy Pant Legs */}
              <path
                d="M12 14 H80 L84 195 H52 L46 82 L40 195 H8 Z"
                fill="#1E3A8A"
                stroke={INK}
                strokeWidth="3.8"
                strokeLinejoin="round"
              />
              {/* Crisp Center Creases & Belt Band */}
              <rect x="12" y="14" width="68" height="14" fill="#0F172A" />
              <line x1="26" y1="54" x2="24" y2="188" stroke="#3B82F6" strokeWidth="3" opacity="0.55" />
              <line x1="66" y1="54" x2="68" y2="188" stroke="#3B82F6" strokeWidth="3" opacity="0.55" />
            </g>
            <circle cx="388" cy="422" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        ) : (
          <g>
            <path d="M334 356 C374 416 382 486 362 556" stroke={INK} strokeWidth={48} strokeLinecap="round" />
            <path d="M334 356 C374 416 382 486 362 556" stroke={MUSTARD_BASE} strokeWidth={38} strokeLinecap="round" />
            <circle cx="360" cy="566" r="22" fill={SKIN_BASE} stroke={INK} strokeWidth={STROKE} />
          </g>
        )}
      </g>
    </svg>
  );
};
