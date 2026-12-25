import React from "react";
import { useCurrentFrame } from "remotion";

const OUTLINE = "#1C1917";
const STROKE = 2.8;

export type ConsultantPose = "welcome" | "passiveWave" | "tapPhone" | "smileOpen";

type InteriorConsultantProps = {
  height?: number;
  expression?: "smile" | "passive" | "warm";
  pose?: ConsultantPose;
  shadowScale?: number;
};

/**
 * Interior Consultant / Sales Exec (Indian Male, late 20s):
 * Warm Charcoal smart-casual blazer (#374151) over white crew-neck tee,
 * dark chinos, subtle watch, friendly spectacles, blinking & breathing.
 */
export const InteriorConsultant: React.FC<InteriorConsultantProps> = ({
  height = 455,
  expression = "smile",
  pose = "welcome",
  shadowScale = 1,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 455;
  const width = Math.round(250 * scale);
  const idleBob = Math.sin(frame * 0.13) * 3;
  const isBlinking = frame % 94 < 4;

  const rightArmRot =
    pose === "passiveWave"
      ? -95 + Math.sin(frame * 0.25) * 10
      : pose === "welcome" || pose === "smileOpen"
        ? -14 + Math.sin(frame * 0.15) * 5
        : 8;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 250 455"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Grounded Herringbone Floor Shadow */}
      <ellipse
        cx="125"
        cy="442"
        rx={62 * shadowScale}
        ry={10 * shadowScale}
        fill="#1C1917"
        opacity="0.2"
      />

      {/* Dark Chinos & Brown Loafers */}
      <rect
        x="85"
        y="278"
        width="32"
        height="138"
        rx="14"
        fill="#1E293B"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <path
        d="M70 426C70 415 80 410 91 410H117V436H76C72 436 70 433 70 426Z"
        fill="#78350F"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />

      <rect
        x="131"
        y="278"
        width="32"
        height="138"
        rx="14"
        fill="#1E293B"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <path
        d="M131 410H157C168 410 178 415 178 426C178 433 176 436 172 436H131V410Z"
        fill="#78350F"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />

      <g transform={`translate(0 ${idleBob})`}>
        {/* Left Arm w/ Subtle Wristwatch */}
        <g transform="rotate(8 80 170)">
          <path
            d="M80 170C62 196 58 228 64 256"
            stroke={OUTLINE}
            strokeWidth={30}
            strokeLinecap="round"
          />
          <path
            d="M80 170C62 196 58 228 64 256"
            stroke="#374151"
            strokeWidth={24}
            strokeLinecap="round"
          />
          {/* Subtle Gold Wristwatch Band */}
          <rect x="53" y="232" width="20" height="7" rx="3" fill="#FBBF24" stroke={OUTLINE} strokeWidth="2" />
          <circle cx="65" cy="260" r="13" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>

        {/* Warm Charcoal Blazer (#374151) Over Crisp White Crew-Neck Tee */}
        <rect
          x="74"
          y="148"
          width="102"
          height="142"
          rx="26"
          fill="#374151"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        {/* White Tee Center Panel */}
        <path
          d="M106 148H144L138 290H112L106 148Z"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth="2.2"
        />
        {/* Blazer Lapels */}
        <path d="M98 148L114 218L104 222L88 156Z" fill="#1F2937" stroke={OUTLINE} strokeWidth="2.2" />
        <path d="M152 148L136 218L146 222L162 156Z" fill="#1F2937" stroke={OUTLINE} strokeWidth="2.2" />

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

        {/* Head & Friendly Spectacles */}
        <g transform={`rotate(${pose === "tapPhone" ? 8 : 0} 125 90)`}>
          <circle cx="80" cy="92" r="8.5" fill="#D9986A" stroke={OUTLINE} strokeWidth={STROKE} />
          <circle cx="170" cy="92" r="8.5" fill="#D9986A" stroke={OUTLINE} strokeWidth={STROKE} />
          <circle cx="125" cy="88" r="45" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />

          {/* Clean Stylish Hair */}
          <path
            d="M79 84C77 48 101 30 128 30C155 30 173 49 170 84C162 63 142 54 118 56C99 57 87 67 79 84Z"
            fill="#1C1917"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />

          {/* Friendly Spectacles */}
          <rect
            x="89"
            y="74"
            width="30"
            height="21"
            rx="7"
            fill="#FFFFFF"
            fillOpacity="0.28"
            stroke={OUTLINE}
            strokeWidth="3.2"
          />
          <rect
            x="131"
            y="74"
            width="30"
            height="21"
            rx="7"
            fill="#FFFFFF"
            fillOpacity="0.28"
            stroke={OUTLINE}
            strokeWidth="3.2"
          />
          <line x1="119" y1="84" x2="131" y2="84" stroke={OUTLINE} strokeWidth="3.2" />

          {isBlinking ? (
            <>
              <line x1="98" y1="85" x2="110" y2="85" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <line x1="140" y1="85" x2="152" y2="85" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="104" cy="85" r="4.2" fill={OUTLINE} />
              <circle cx="146" cy="85" r="4.2" fill={OUTLINE} />
            </>
          )}

          {expression === "passive" ? (
            <line x1="114" y1="109" x2="136" y2="109" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
          ) : expression === "warm" ? (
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
        </g>

        {/* Right Arm or WhatsApp Tapping Smartphone */}
        {pose === "tapPhone" ? (
          <g>
            <path
              d="M168 170C188 192 204 206 206 226"
              stroke={OUTLINE}
              strokeWidth={30}
              strokeLinecap="round"
            />
            <path
              d="M168 170C188 192 204 206 206 226"
              stroke="#374151"
              strokeWidth={24}
              strokeLinecap="round"
            />
            <circle cx="206" cy="230" r="13" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
            {/* Smartphone Held Out Beside Consultant w/ Green WhatsApp Glow */}
            <g transform="translate(184 156) rotate(-8 22 36)">
              <ellipse cx="22" cy="36" rx="34" ry="44" fill="#22C55E" opacity="0.28" />
              <rect x="0" y="0" width="44" height="72" rx="10" fill="#1C1917" stroke={OUTLINE} strokeWidth="2.8" />
              <rect x="4" y="6" width="36" height="58" rx="6" fill="#DCFCE7" />
              <rect x="9" y="14" width="26" height="16" rx="4" fill="#16A34A" />
              <rect x="9" y="36" width="26" height="16" rx="4" fill="#86EFAC" />
            </g>
          </g>
        ) : (
          <g transform={`rotate(${rightArmRot} 170 170)`}>
            <path
              d="M170 170C194 186 208 206 218 228"
              stroke={OUTLINE}
              strokeWidth={30}
              strokeLinecap="round"
            />
            <path
              d="M170 170C194 186 208 206 218 228"
              stroke="#374151"
              strokeWidth={24}
              strokeLinecap="round"
            />
            <circle cx="220" cy="232" r="13" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
          </g>
        )}
      </g>
    </svg>
  );
};

export type FurnCustomerExpression = "impressed" | "hesitant" | "neutral" | "relieved" | "smiling";

type FurnitureCustomerProps = {
  height?: number;
  expression?: FurnCustomerExpression;
  facing?: "left" | "right";
  walking?: boolean;
  raisedHand?: boolean;
  patSofa?: boolean;
  nod?: boolean;
  ghostMode?: boolean;
  shadowScale?: number;
};

/**
 * Customer (Indian Male, 30s) in smart-casual Mustard/Beige linen kurta/shirt,
 * expressive eyebrows shifting impressed -> hesitant -> relieved & smiling,
 * plus dashed ghost silhouette mode for "phir kabhi wapas nahi aata".
 */
export const FurnitureCustomer: React.FC<FurnitureCustomerProps> = ({
  height = 445,
  expression = "impressed",
  facing = "right",
  walking = false,
  raisedHand = false,
  patSofa = false,
  nod = false,
  ghostMode = false,
  shadowScale = 1,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 445;
  const width = Math.round(230 * scale);
  const stride = walking ? Math.sin(frame * 0.36) * 14 : 0;
  const bob = walking
    ? Math.abs(Math.sin(frame * 0.36)) * -6
    : Math.sin(frame * 0.13) * 2.5;
  const isBlinking = frame % 98 < 4;

  const armAngle = raisedHand
    ? -136 + Math.sin(frame * 0.24) * 6
    : patSofa
      ? -68 + Math.sin(frame * 0.28) * 9
      : 8 - stride * 0.85;
  const headNodY = nod ? Math.sin(frame * 0.28) * 4.5 : 0;

  if (ghostMode) {
    return (
      <svg
        width={width}
        height={height}
        viewBox="0 0 230 445"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          overflow: "visible",
          transform: facing === "left" ? "scaleX(-1)" : undefined,
        }}
      >
        <g opacity="0.52" stroke="#E2E8F0" strokeWidth="4" strokeDasharray="8 6">
          <circle cx="116" cy="82" r="41" fill="rgba(255,255,255,0.08)" />
          <rect x="72" y="140" width="88" height="146" rx="25" fill="rgba(255,255,255,0.08)" />
          <rect x="82" y="280" width="30" height="130" rx="14" fill="rgba(255,255,255,0.08)" />
          <rect x="116" y="280" width="30" height="130" rx="14" fill="rgba(255,255,255,0.08)" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 230 445"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        overflow: "visible",
        transform: facing === "left" ? "scaleX(-1)" : undefined,
      }}
    >
      <ellipse
        cx="115"
        cy="432"
        rx={56 * shadowScale}
        ry={9 * shadowScale}
        fill="#1C1917"
        opacity="0.2"
      />

      {/* Cream/Beige Linen Trousers */}
      <g transform={`rotate(${-stride} 100 276)`}>
        <rect
          x="82"
          y="276"
          width="30"
          height="132"
          rx="14"
          fill="#F5F5F4"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        <rect
          x="74"
          y="400"
          width="44"
          height="19"
          rx="9"
          fill="#78350F"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
      </g>

      <g transform={`rotate(${stride} 126 276)`}>
        <rect
          x="116"
          y="276"
          width="30"
          height="132"
          rx="14"
          fill="#E7E5E4"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        <rect
          x="116"
          y="400"
          width="44"
          height="19"
          rx="9"
          fill="#78350F"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
      </g>

      <g transform={`translate(0 ${bob})`}>
        {/* Back Arm */}
        <g transform={`rotate(${armAngle} 148 160)`}>
          <path
            d="M148 160C164 184 168 212 162 240"
            stroke={OUTLINE}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <path
            d="M148 160C164 184 168 212 162 240"
            stroke="#D97706"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <circle cx="162" cy="244" r="12" fill="#DDA176" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>

        {/* Smart Casual Mustard/Beige Linen Kurta / Shirt */}
        <rect
          x="72"
          y="140"
          width="88"
          height="152"
          rx="25"
          fill="#D97706"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        {/* Kurta Placket + Beige Band */}
        <rect
          x="108"
          y="140"
          width="16"
          height="68"
          rx="6"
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
            stroke="#D97706"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <circle cx="64" cy="248" r="12" fill="#DDA176" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>

        {/* Neck & Head */}
        <g transform={`translate(0 ${headNodY})`}>
          <rect
            x="104"
            y="116"
            width="24"
            height="28"
            rx="9"
            fill="#C78A5F"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />
          <circle cx="116" cy="82" r="41" fill="#DDA176" stroke={OUTLINE} strokeWidth={STROKE} />
          <path
            d="M75 78C75 46 96 29 119 29C143 29 159 47 156 77C145 60 132 55 116 55C100 55 85 62 75 78Z"
            fill="#1C1917"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />

          {/* Moustache + Brows + Mouth */}
          <path d="M104 94C111 91 122 91 129 94" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />

          {expression === "hesitant" ? (
            <>
              <path d="M93 67L108 72" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M126 72L141 67" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="102" cy="81" r="4.4" fill={OUTLINE} />
              <circle cx="132" cy="81" r="4.4" fill={OUTLINE} />
              <path d="M108 104C114 100 120 100 126 104" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : expression === "impressed" || expression === "relieved" || expression === "smiling" ? (
            <>
              <path d="M95 68C100 64 106 64 110 68" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <path d="M124 68C128 64 134 64 140 68" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              {isBlinking ? (
                <>
                  <line x1="97" y1="81" x2="107" y2="81" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
                  <line x1="127" y1="81" x2="137" y2="81" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="102" cy="81" r="4.4" fill={OUTLINE} />
                  <circle cx="132" cy="81" r="4.4" fill={OUTLINE} />
                </>
              )}
              <path d="M105 101C112 110 123 110 130 101" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="102" cy="81" r="4.2" fill={OUTLINE} />
              <circle cx="132" cy="81" r="4.2" fill={OUTLINE} />
              <line x1="108" y1="103" x2="125" y2="103" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </>
          )}
        </g>
      </g>
    </svg>
  );
};
