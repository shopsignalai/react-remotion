import React from "react";
import { useCurrentFrame } from "remotion";

const OUTLINE = "#0F172A";
const STROKE = 2.8;

export type ElecExecPose = "welcome" | "wagFinger" | "lookDownAwkward" | "openPalm";

type ElectronicsSalesExecProps = {
  height?: number;
  expression?: "smile" | "defensive" | "awkward" | "warm";
  pose?: ElecExecPose;
  shadowScale?: number;
};

/**
 * Young Indian Male Sales Executive:
 * Crisp Royal Blue collared polo (#2563EB), dark tailored trousers, ID lanyard,
 * expressive face, blinking/breathing, natural gestures.
 */
export const ElectronicsSalesExec: React.FC<ElectronicsSalesExecProps> = ({
  height = 455,
  expression = "smile",
  pose = "welcome",
  shadowScale = 1,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 455;
  const width = Math.round(250 * scale);
  const idleBob = Math.sin(frame * 0.13) * 3;
  const isBlinking = frame % 92 < 4;

  const wagAngle = pose === "wagFinger" ? -96 + Math.sin(frame * 0.45) * 14 : 0;
  const rightArmRot =
    pose === "wagFinger"
      ? wagAngle
      : pose === "openPalm"
        ? -34 + Math.sin(frame * 0.16) * 6
        : pose === "lookDownAwkward"
          ? 12
          : -24 + Math.sin(frame * 0.14) * 5;

  const headTilt = pose === "lookDownAwkward" ? 14 : pose === "wagFinger" ? -4 : 0;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 250 455"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Grounded Floor Shadow */}
      <ellipse
        cx="125"
        cy="442"
        rx={62 * shadowScale}
        ry={10 * shadowScale}
        fill="#0F172A"
        opacity="0.22"
      />

      {/* Tailored Trousers & Shoes */}
      <rect
        x="85"
        y="278"
        width="32"
        height="138"
        rx="14"
        fill="#0F172A"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <path
        d="M70 426C70 415 80 410 91 410H117V436H76C72 436 70 433 70 426Z"
        fill="#1E293B"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />

      <rect
        x="131"
        y="278"
        width="32"
        height="138"
        rx="14"
        fill="#0F172A"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <path
        d="M131 410H157C168 410 178 415 178 426C178 433 176 436 172 436H131V410Z"
        fill="#1E293B"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />

      <g transform={`translate(0 ${idleBob})`}>
        {/* Left Arm */}
        <g transform={`rotate(${pose === "lookDownAwkward" ? -12 : 8} 80 170)`}>
          <path
            d="M80 170C62 196 58 228 64 256"
            stroke={OUTLINE}
            strokeWidth={30}
            strokeLinecap="round"
          />
          <path
            d="M80 170C62 196 58 228 64 256"
            stroke="#1D4ED8"
            strokeWidth={24}
            strokeLinecap="round"
          />
          <circle cx="65" cy="260" r="13" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>

        {/* Crisp Royal Blue Collared Polo (#2563EB) */}
        <rect
          x="74"
          y="148"
          width="102"
          height="142"
          rx="28"
          fill="#2563EB"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        <path
          d="M74 176C74 160.5 86.5 148 102 148H116V290H92C82 290 74 282 74 272V176Z"
          fill="#1D4ED8"
          opacity="0.45"
        />
        {/* Crisp Collar */}
        <path
          d="M102 148L125 178L148 148H102Z"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Staff ID Lanyard */}
        <path d="M105 148L125 220L145 148" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
        <rect
          x="113"
          y="214"
          width="24"
          height="32"
          rx="5"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <rect x="117" y="220" width="16" height="7" rx="2" fill="#38BDF8" />

        {/* Neck */}
        <rect
          x="112"
          y="124"
          width="26"
          height="30"
          rx="10"
          fill="#D9986A"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />

        {/* Head */}
        <g transform={`rotate(${headTilt} 125 90)`}>
          <circle cx="80" cy="92" r="8.5" fill="#D9986A" stroke={OUTLINE} strokeWidth={STROKE} />
          <circle cx="170" cy="92" r="8.5" fill="#D9986A" stroke={OUTLINE} strokeWidth={STROKE} />
          <circle cx="125" cy="88" r="45" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
          <ellipse cx="99" cy="100" rx="7" ry="4" fill="#FB923C" opacity="0.28" />
          <ellipse cx="151" cy="100" rx="7" ry="4" fill="#FB923C" opacity="0.28" />

          <path
            d="M79 84C77 48 101 30 128 30C155 30 173 49 170 84C162 63 142 54 118 56C99 57 87 67 79 84Z"
            fill="#0F172A"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />

          {expression === "defensive" ? (
            <>
              <path d="M95 70L112 76" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
              <path d="M138 76L155 70" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="105" cy="85" r="4.5" fill={OUTLINE} />
              <circle cx="145" cy="85" r="4.5" fill={OUTLINE} />
              <ellipse cx="125" cy="108" rx="8" ry="5.5" fill={OUTLINE} />
            </>
          ) : expression === "awkward" ? (
            <>
              <path d="M97 76L111 74" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M139 74L153 76" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="105" cy="88" r="4.4" fill={OUTLINE} />
              <circle cx="145" cy="88" r="4.4" fill={OUTLINE} />
              <path d="M114 111C120 107 130 107 136 111" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M97 72C102 68 109 68 113 72" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M137 72C141 68 148 68 153 72" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              {isBlinking ? (
                <>
                  <line x1="99" y1="85" x2="111" y2="85" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="139" y1="85" x2="151" y2="85" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="105" cy="85" r="4.6" fill={OUTLINE} />
                  <circle cx="145" cy="85" r="4.6" fill={OUTLINE} />
                  <circle cx="106.5" cy="83.5" r="1.6" fill="#FFFFFF" />
                  <circle cx="146.5" cy="83.5" r="1.6" fill="#FFFFFF" />
                </>
              )}
              {expression === "warm" ? (
                <path
                  d="M110 105C117 117 133 117 140 105Z"
                  fill="#FFFFFF"
                  stroke={OUTLINE}
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
              ) : (
                <path d="M111 106C118 114 132 114 139 106" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
              )}
            </>
          )}
        </g>

        {/* Right Arm (Wag Finger / Open Palm / Default) */}
        <g transform={`rotate(${rightArmRot} 170 170)`}>
          <path
            d="M170 170C194 182 214 194 224 210"
            stroke={OUTLINE}
            strokeWidth={30}
            strokeLinecap="round"
          />
          <path
            d="M170 170C194 182 214 194 224 210"
            stroke="#2563EB"
            strokeWidth={24}
            strokeLinecap="round"
          />
          <circle cx="227" cy="214" r="13" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
          {pose === "wagFinger" && (
            <line
              x1="234"
              y1="205"
              x2="248"
              y2="192"
              stroke="#E2A478"
              strokeWidth="7"
              strokeLinecap="round"
            />
          )}
        </g>
      </g>
    </svg>
  );
};

export type MobileCustomerExpression =
  | "skeptical"
  | "annoyed"
  | "bored"
  | "surprised"
  | "smile";

type MobileShopperProps = {
  height?: number;
  expression?: MobileCustomerExpression;
  facing?: "left" | "right";
  holdingPhoneUp?: boolean;
  walking?: boolean;
  headShake?: boolean;
  shadowScale?: number;
};

/**
 * Indian Male Customer in Olive/Cream smart-casual shirt, holding glowing phone
 * showing price comparison, shifting expressions + anger steam icon on annoyed.
 */
export const MobileShopper: React.FC<MobileShopperProps> = ({
  height = 440,
  expression = "skeptical",
  facing = "right",
  holdingPhoneUp = false,
  walking = false,
  headShake = false,
  shadowScale = 1,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 440;
  const width = Math.round(230 * scale);
  const stride = walking ? Math.sin(frame * 0.36) * 14 : 0;
  const bob = walking
    ? Math.abs(Math.sin(frame * 0.36)) * -6
    : Math.sin(frame * 0.13) * 2.5;
  const isBlinking = frame % 98 < 4;

  const armRot = holdingPhoneUp ? -105 + Math.sin(frame * 0.15) * 4 : 8 - stride * 0.85;
  const shakeX = headShake ? Math.sin(frame * 0.55) * 4.5 : 0;
  const screenPulse = 0.78 + 0.22 * Math.sin(frame * 0.2);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 230 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        overflow: "visible",
        transform: facing === "left" ? "scaleX(-1)" : undefined,
      }}
    >
      <ellipse
        cx="115"
        cy="428"
        rx={56 * shadowScale}
        ry={9 * shadowScale}
        fill="#0F172A"
        opacity="0.22"
      />

      {/* Dark Denim Trousers */}
      <g transform={`rotate(${-stride} 100 272)`}>
        <rect
          x="82"
          y="272"
          width="30"
          height="132"
          rx="14"
          fill="#334155"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        <rect
          x="74"
          y="396"
          width="44"
          height="19"
          rx="9"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
      </g>

      <g transform={`rotate(${stride} 126 272)`}>
        <rect
          x="116"
          y="272"
          width="30"
          height="132"
          rx="14"
          fill="#1E293B"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        <rect
          x="116"
          y="396"
          width="44"
          height="19"
          rx="9"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
      </g>

      <g transform={`translate(0 ${bob})`}>
        {/* Back Arm (Holds Glowing Price-Comparison Smartphone) */}
        <g transform={`rotate(${armRot} 148 160)`}>
          <path
            d="M148 160C164 184 168 212 162 240"
            stroke={OUTLINE}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <path
            d="M148 160C164 184 168 212 162 240"
            stroke="#65A30D"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <circle cx="162" cy="244" r="12" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />

          {holdingPhoneUp && (
            <g transform="translate(162 244) rotate(105) translate(-22 -70)">
              <ellipse cx="22" cy="36" rx="34" ry="44" fill="#38BDF8" opacity={0.3 * screenPulse} />
              <rect
                x="0"
                y="0"
                width="44"
                height="72"
                rx="10"
                fill="#0B1120"
                stroke={OUTLINE}
                strokeWidth="2.8"
              />
              <rect x="4" y="6" width="36" height="58" rx="6" fill="#FFFFFF" />
              <rect x="8" y="14" width="28" height="14" rx="3" fill="#FEF2F2" />
              <rect x="8" y="34" width="28" height="8" rx="3" fill="#DC2626" />
              <rect x="8" y="46" width="20" height="8" rx="3" fill="#E2E8F0" />
            </g>
          )}
        </g>

        {/* Smart Casual Olive/Cream Overshirt */}
        <rect
          x="72"
          y="140"
          width="88"
          height="140"
          rx="25"
          fill="#65A30D"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        <rect
          x="96"
          y="140"
          width="40"
          height="140"
          fill="#FEF3C7"
          stroke={OUTLINE}
          strokeWidth="2.2"
        />

        {/* Front Arm */}
        <g transform={`rotate(${stride * 0.85} 78 160)`}>
          <path
            d="M78 160C62 186 58 216 64 244"
            stroke={OUTLINE}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <path
            d="M78 160C62 186 58 216 64 244"
            stroke="#65A30D"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <circle cx="64" cy="248" r="12" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>

        {/* Neck & Head */}
        <g transform={`translate(${shakeX} 0)`}>
          <rect
            x="104"
            y="116"
            width="24"
            height="28"
            rx="9"
            fill="#D9986A"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />
          <circle cx="116" cy="82" r="41" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
          <path
            d="M75 78C75 46 96 29 119 29C143 29 159 47 156 77C145 60 132 55 116 55C100 55 85 62 75 78Z"
            fill="#0F172A"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />

          {/* Anger Steam Cartoon Puff on Annoyed */}
          {expression === "annoyed" && (
            <g transform={`translate(142 ${18 + Math.sin(frame * 0.35) * 4})`}>
              <circle cx="12" cy="12" r="10" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.5" />
              <path
                d="M7 12H17M12 7V17"
                stroke="#FACC15"
                strokeWidth="3"
                strokeLinecap="round"
                transform="rotate(45 12 12)"
              />
            </g>
          )}

          {expression === "annoyed" ? (
            <>
              <path d="M92 67L108 74" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
              <path d="M126 74L142 67" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="102" cy="82" r="4.4" fill={OUTLINE} />
              <circle cx="132" cy="82" r="4.4" fill={OUTLINE} />
              <path d="M106 105C113 98 123 98 129 105" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : expression === "surprised" ? (
            <>
              <path d="M94 64C100 60 106 60 110 64" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <path d="M124 64C128 60 134 60 140 64" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <circle cx="102" cy="80" r="5.5" fill={OUTLINE} />
              <circle cx="132" cy="80" r="5.5" fill={OUTLINE} />
              <ellipse cx="117" cy="103" rx="6" ry="7" fill={OUTLINE} />
            </>
          ) : expression === "smile" ? (
            <>
              <path d="M95 69C99 65 106 65 110 69" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <path d="M124 69C128 65 135 65 139 69" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              {isBlinking ? (
                <>
                  <line x1="97" y1="82" x2="107" y2="82" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="127" y1="82" x2="137" y2="82" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="102" cy="82" r="4.4" fill={OUTLINE} />
                  <circle cx="132" cy="82" r="4.4" fill={OUTLINE} />
                </>
              )}
              <path d="M104 99C112 109 124 109 132 99" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : expression === "bored" ? (
            <>
              <line x1="94" y1="74" x2="108" y2="74" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <line x1="126" y1="74" x2="140" y2="74" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <circle cx="102" cy="82" r="4.2" fill={OUTLINE} />
              <circle cx="132" cy="82" r="4.2" fill={OUTLINE} />
              <line x1="108" y1="103" x2="126" y2="103" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M94 72L108 69" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M126 69L140 72" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="102" cy="82" r="4.4" fill={OUTLINE} />
              <circle cx="132" cy="82" r="4.4" fill={OUTLINE} />
              <line x1="108" y1="102" x2="126" y2="101" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </>
          )}
        </g>
      </g>
    </svg>
  );
};
