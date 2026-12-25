import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

const OUTLINE = "#1E242B";
const STROKE = 2.8;

export type ExecPose = "welcome" | "openPalm" | "presentCombo";

type LuggageSalesExecProps = {
  height?: number;
  expression?: "confident" | "concerned" | "warm";
  pose?: ExecPose;
  shadowScale?: number;
};

/**
 * Sales Executive (Indian Male, early 30s):
 * Sharp Deep Burgundy/Maroon fitted waistcoat (#7F1D1D) over crisp white
 * rolled-sleeve shirt, tailored charcoal trousers, neat beard, confident posture.
 */
export const LuggageSalesExec: React.FC<LuggageSalesExecProps> = ({
  height = 455,
  expression = "confident",
  pose = "openPalm",
  shadowScale = 1,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 455;
  const width = Math.round(250 * scale);
  const idleBob = Math.sin(frame * 0.13) * 2.8;
  const isBlinking = frame % 92 < 4;

  const leftArmRot =
    pose === "openPalm"
      ? 24 + Math.sin(frame * 0.16) * 5
      : pose === "presentCombo"
        ? 44 + Math.sin(frame * 0.18) * 6
        : 10;

  const rightArmRot =
    pose === "presentCombo"
      ? -18 + Math.sin(frame * 0.16) * 5
      : pose === "openPalm"
        ? -14 + Math.sin(frame * 0.15) * 4
        : -6;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 250 455"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Marble Floor Grounded Shadow */}
      <ellipse
        cx="125"
        cy="442"
        rx={62 * shadowScale}
        ry={10 * shadowScale}
        fill="#1E242B"
        opacity="0.22"
      />

      {/* Tailored Charcoal Trousers & Dark Leather Loafers */}
      <rect
        x="85"
        y="278"
        width="32"
        height="138"
        rx="14"
        fill="#334155"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <path
        d="M70 426C70 415 80 410 91 410H117V436H76C72 436 70 433 70 426Z"
        fill="#1E242B"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />

      <rect
        x="131"
        y="278"
        width="32"
        height="138"
        rx="14"
        fill="#334155"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <path
        d="M131 410H157C168 410 178 415 178 426C178 433 176 436 172 436H131V410Z"
        fill="#1E242B"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />

      <g transform={`translate(0 ${idleBob})`}>
        {/* Left Arm (Crisp White Rolled Sleeve + Forearm) */}
        <g transform={`rotate(${leftArmRot} 80 168)`}>
          <path
            d="M80 168C58 186 46 210 38 232"
            stroke={OUTLINE}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <path
            d="M80 168C64 182 54 198 48 212"
            stroke="#FFFFFF"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M48 212C43 220 40 227 38 232"
            stroke="#DDA176"
            strokeWidth={20}
            strokeLinecap="round"
          />
          <circle cx="36" cy="236" r="12" fill="#DDA176" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>

        {/* Crisp White Shirt Base */}
        <rect
          x="74"
          y="148"
          width="102"
          height="142"
          rx="25"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />

        {/* Deep Burgundy/Maroon Fitted Waistcoat (#7F1D1D) */}
        <path
          d="M78 150C75 150 74 156 74 166V282C74 288 80 292 88 292H162C170 292 176 288 176 282V166C176 156 175 150 172 150H146L125 204L104 150H78Z"
          fill="#7F1D1D"
          stroke={OUTLINE}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        {/* Waistcoat Buttons & Gold Lapel Pocket Detail */}
        <circle cx="125" cy="222" r="3.8" fill="#FDE68A" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="125" cy="246" r="3.8" fill="#FDE68A" stroke={OUTLINE} strokeWidth="1.5" />
        <circle cx="125" cy="270" r="3.8" fill="#FDE68A" stroke={OUTLINE} strokeWidth="1.5" />
        <path d="M142 192H160L156 184H144Z" fill="#F59E0B" stroke={OUTLINE} strokeWidth="1.6" />

        {/* Collar */}
        <path d="M104 148L125 170L110 176L96 154Z" fill="#F8FAFC" stroke={OUTLINE} strokeWidth="2" />
        <path d="M146 148L125 170L140 176L154 154Z" fill="#F8FAFC" stroke={OUTLINE} strokeWidth="2" />

        {/* Neck */}
        <rect
          x="112"
          y="124"
          width="26"
          height="30"
          rx="10"
          fill="#C78A5F"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />

        {/* Head & Neat Beard */}
        <g>
          <circle cx="80" cy="92" r="8.5" fill="#C78A5F" stroke={OUTLINE} strokeWidth={STROKE} />
          <circle cx="170" cy="92" r="8.5" fill="#C78A5F" stroke={OUTLINE} strokeWidth={STROKE} />
          <circle cx="125" cy="88" r="44" fill="#DDA176" stroke={OUTLINE} strokeWidth={STROKE} />

          {/* Neat Beard */}
          <path
            d="M84 96C84 122 104 134 125 134C146 134 166 122 166 96C160 110 144 118 125 118C106 118 90 110 84 96Z"
            fill="#1E242B"
            opacity="0.92"
          />

          {/* Styled Hair */}
          <path
            d="M80 82C78 46 102 28 128 28C154 28 172 48 169 82C159 61 142 53 120 55C99 57 88 66 80 82Z"
            fill="#1E242B"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />

          {/* Brows & Eyes */}
          {expression === "concerned" ? (
            <>
              <path d="M95 72L110 68" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M140 68L155 72" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M96 68C102 64 108 64 112 68" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <path d="M138 68C142 64 148 64 154 68" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            </>
          )}

          {isBlinking ? (
            <>
              <line x1="98" y1="83" x2="110" y2="83" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <line x1="140" y1="83" x2="152" y2="83" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="104" cy="83" r="4.2" fill={OUTLINE} />
              <circle cx="146" cy="83" r="4.2" fill={OUTLINE} />
            </>
          )}

          {expression === "concerned" ? (
            <line x1="115" y1="108" x2="135" y2="108" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          ) : expression === "warm" ? (
            <path
              d="M110 103C117 115 133 115 140 103Z"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          ) : (
            <path d="M112 105C119 112 131 112 138 105" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
          )}
        </g>

        {/* Right Arm (White Rolled Sleeve + Forearm) */}
        <g transform={`rotate(${rightArmRot} 170 168)`}>
          <path
            d="M170 168C192 186 206 208 214 230"
            stroke={OUTLINE}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <path
            d="M170 168C186 182 196 198 202 212"
            stroke="#FFFFFF"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M202 212C207 220 211 226 214 230"
            stroke="#DDA176"
            strokeWidth={20}
            strokeLinecap="round"
          />
          <circle cx="216" cy="234" r="12" fill="#DDA176" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>
      </g>
    </svg>
  );
};

export type LuggageCustExpression =
  | "bargaining"
  | "suspicious"
  | "convinced"
  | "smiling";

type LuggageCustomerProps = {
  height?: number;
  expression?: LuggageCustExpression;
  facing?: "left" | "right";
  bargainGesture?: boolean;
  handOnSuitcase?: boolean;
  nod?: boolean;
  shadowScale?: number;
};

/**
 * Customer (Indian Male, 30s):
 * Smart travel-casual Sky-Blue/Denim shirt (#0284C7) over white crew tee,
 * tan chinos, expressive eyebrows shifting bargaining -> suspicious -> convinced & smiling.
 */
export const LuggageCustomer: React.FC<LuggageCustomerProps> = ({
  height = 445,
  expression = "bargaining",
  facing = "right",
  bargainGesture = false,
  handOnSuitcase = false,
  nod = false,
  shadowScale = 1,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 445;
  const width = Math.round(230 * scale);
  const bob = Math.sin(frame * 0.13 + 0.8) * 2.5;
  const isBlinking = frame % 96 < 4;

  const frontArmRot = bargainGesture
    ? -118 + Math.sin(frame * 0.25) * 8
    : handOnSuitcase
      ? -28 + Math.sin(frame * 0.12) * 3
      : 10;

  const headTilt =
    expression === "bargaining"
      ? Math.sin(frame * 0.12) * 4 - 4
      : 0;
  const headNodY = nod ? Math.sin(frame * 0.28) * 4.5 : 0;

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
        fill="#1E242B"
        opacity="0.22"
      />

      {/* Tan Chinos & White Travel Sneakers */}
      <rect
        x="82"
        y="276"
        width="30"
        height="132"
        rx="14"
        fill="#D6B88C"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <rect
        x="74"
        y="400"
        width="44"
        height="19"
        rx="9"
        fill="#F8FAFC"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />

      <rect
        x="116"
        y="276"
        width="30"
        height="132"
        rx="14"
        fill="#C9A87B"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />
      <rect
        x="116"
        y="400"
        width="44"
        height="19"
        rx="9"
        fill="#F8FAFC"
        stroke={OUTLINE}
        strokeWidth={STROKE}
      />

      <g transform={`translate(0 ${bob})`}>
        {/* Back Arm */}
        <g transform={`rotate(${frontArmRot} 148 160)`}>
          <path
            d="M148 160C166 184 170 212 166 238"
            stroke={OUTLINE}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <path
            d="M148 160C166 184 170 212 166 238"
            stroke="#0284C7"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <circle cx="166" cy="242" r="12" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>

        {/* Sky-Blue/Denim Casual Overshirt (#0284C7) Over White Crew Tee */}
        <rect
          x="72"
          y="140"
          width="88"
          height="152"
          rx="25"
          fill="#0284C7"
          stroke={OUTLINE}
          strokeWidth={STROKE}
        />
        <path
          d="M102 140H130L126 292H106L102 140Z"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth="2.2"
        />

        {/* Relaxed Front Arm */}
        <g transform="rotate(6 78 160)">
          <path
            d="M78 160C62 186 58 216 64 244"
            stroke={OUTLINE}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <path
            d="M78 160C62 186 58 216 64 244"
            stroke="#0284C7"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <circle cx="64" cy="248" r="12" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
        </g>

        {/* Neck & Head */}
        <g transform={`translate(0 ${headNodY}) rotate(${headTilt} 116 95)`}>
          <rect
            x="104"
            y="116"
            width="24"
            height="28"
            rx="9"
            fill="#CC8F64"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />
          <circle cx="116" cy="82" r="41" fill="#E2A478" stroke={OUTLINE} strokeWidth={STROKE} />
          <path
            d="M75 78C76 44 98 28 120 28C144 28 160 47 156 77C145 59 131 53 115 54C99 55 86 63 75 78Z"
            fill="#1E242B"
            stroke={OUTLINE}
            strokeWidth={STROKE}
          />

          {/* Brows & Eyes & Mouth */}
          {expression === "suspicious" ? (
            <>
              <path d="M93 66L110 73" stroke={OUTLINE} strokeWidth="3.4" strokeLinecap="round" />
              <path d="M124 73L141 66" stroke={OUTLINE} strokeWidth="3.4" strokeLinecap="round" />
              {/* Narrowed eyes */}
              <rect x="96" y="79" width="12" height="5" rx="2.5" fill={OUTLINE} />
              <rect x="126" y="79" width="12" height="5" rx="2.5" fill={OUTLINE} />
              <path d="M107 104C114 100 121 100 127 104" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : expression === "bargaining" ? (
            <>
              <path d="M94 69C100 65 106 66 110 70" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <path d="M125 65L140 69" stroke={OUTLINE} strokeWidth="3" strokeLinecap="round" />
              <circle cx="102" cy="81" r="4.4" fill={OUTLINE} />
              <circle cx="132" cy="81" r="4.4" fill={OUTLINE} />
              <path d="M109 103C114 100 121 101 125 104" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : (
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
              <path d="M104 100C112 110 124 110 131 100" stroke={OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
            </>
          )}
        </g>
      </g>
    </svg>
  );
};

type SpinnerSuitcaseProps = {
  height?: number;
  variant?: "matteNavy" | "champagneGold";
};

/**
 * Glossy Hardshell Spinner Trolley Suitcase with Telescopic Handle,
 * Spinner Wheels, and Continuous Subtle Sheen Glint.
 */
export const SpinnerSuitcase: React.FC<SpinnerSuitcaseProps> = ({
  height = 240,
  variant = "matteNavy",
}) => {
  const frame = useCurrentFrame();
  const scale = height / 240;
  const width = Math.round(145 * scale);

  const shell = variant === "matteNavy" ? "#1E3A8A" : "#D4AF37";
  const rib = variant === "matteNavy" ? "#172554" : "#A16207";
  const glintCycle = (frame % 75) / 75;
  const glintX = interpolate(glintCycle, [0, 1], [-80, 175]);

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 145 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      <defs>
        <clipPath id={`caseClip-${variant}`}>
          <rect x="16" y="64" width="113" height="154" rx="18" />
        </clipPath>
      </defs>

      {/* Shadow */}
      <ellipse cx="72" cy="232" rx="48" ry="7" fill="#1E242B" opacity="0.22" />

      {/* Telescopic Handle */}
      <path
        d="M52 64V14C52 10 56 8 62 8H83C89 8 93 10 93 14V64"
        stroke="#94A3B8"
        strokeWidth="6"
      />
      <rect x="48" y="4" width="49" height="11" rx="5" fill="#1E242B" />

      {/* Hardshell Body */}
      <rect
        x="16"
        y="64"
        width="113"
        height="154"
        rx="18"
        fill={shell}
        stroke={OUTLINE}
        strokeWidth="3"
      />
      <line x1="46" y1="80" x2="46" y2="202" stroke={rib} strokeWidth="4" strokeLinecap="round" />
      <line x1="72" y1="76" x2="72" y2="206" stroke={rib} strokeWidth="4" strokeLinecap="round" />
      <line x1="98" y1="80" x2="98" y2="202" stroke={rib} strokeWidth="4" strokeLinecap="round" />

      {/* Diagonal Gloss Sheen Glint */}
      <g clipPath={`url(#caseClip-${variant})`}>
        <polygon
          points={`${glintX},64 ${glintX + 26},64 ${glintX - 24},218 ${glintX - 50},218`}
          fill="#FFFFFF"
          opacity="0.22"
        />
      </g>

      {/* Side Carry Handle */}
      <rect x="129" y="114" width="7" height="36" rx="3" fill="#1E242B" />

      {/* Spinner Caster Wheels */}
      <rect x="28" y="218" width="14" height="12" rx="4" fill="#1E242B" />
      <rect x="103" y="218" width="14" height="12" rx="4" fill="#1E242B" />
    </svg>
  );
};
