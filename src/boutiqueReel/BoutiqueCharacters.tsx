import React from "react";
import { useCurrentFrame } from "remotion";

const NAVY_OUTLINE = "#1E293B";
const STROKE_W = 3;

export type ExecExpression = "smile" | "worried" | "confident";
export type ExecPose = "welcome" | "shrug";

type BoutiqueSalesExecProps = {
  height?: number;
  expression?: ExecExpression;
  pose?: ExecPose;
};

/**
 * Young Indian Sales Executive in crisp Teal polo (#0D9488), ID lanyard,
 * neat beard & modern hairstyle, with clean 3px dark-navy outlines.
 */
export const BoutiqueSalesExec: React.FC<BoutiqueSalesExecProps> = ({
  height = 460,
  expression = "smile",
  pose = "welcome",
}) => {
  const frame = useCurrentFrame();

  const scale = height / 460;
  const width = Math.round(250 * scale);
  const idleBob = Math.sin(frame * 0.13) * 3;
  const isBlinking = frame % 94 < 4;

  const rightArmRot =
    pose === "welcome"
      ? -34 + Math.sin(frame * 0.16) * 7
      : -28 + Math.sin(frame * 0.18) * 4;
  const leftArmRot = pose === "shrug" ? 32 - Math.sin(frame * 0.18) * 4 : 8;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 250 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Ground shadow */}
      <ellipse cx="125" cy="446" rx="58" ry="9" fill="#0F172A" opacity="0.14" />

      {/* Tailored Charcoal-Navy Chinos + Loafers */}
      <rect
        x="85"
        y="282"
        width="32"
        height="140"
        rx="14"
        fill="#334155"
        stroke={NAVY_OUTLINE}
        strokeWidth={STROKE_W}
      />
      <path
        d="M70 432C70 420 80 414 91 414H117V440H76C72 440 70 437 70 432Z"
        fill="#78350F"
        stroke={NAVY_OUTLINE}
        strokeWidth={STROKE_W}
      />

      <rect
        x="131"
        y="282"
        width="32"
        height="140"
        rx="14"
        fill="#334155"
        stroke={NAVY_OUTLINE}
        strokeWidth={STROKE_W}
      />
      <path
        d="M131 414H157C168 414 178 420 178 432C178 437 176 440 172 440H131V414Z"
        fill="#78350F"
        stroke={NAVY_OUTLINE}
        strokeWidth={STROKE_W}
      />

      <g transform={`translate(0 ${idleBob})`}>
        {/* Left Arm */}
        <g transform={`rotate(${leftArmRot} 80 172)`}>
          <path
            d="M80 172C62 198 58 230 64 258"
            stroke={NAVY_OUTLINE}
            strokeWidth={32}
            strokeLinecap="round"
          />
          <path
            d="M80 172C62 198 58 230 64 258"
            stroke="#0F766E"
            strokeWidth={26}
            strokeLinecap="round"
          />
          <circle
            cx="65"
            cy="262"
            r="13"
            fill="#E2A478"
            stroke={NAVY_OUTLINE}
            strokeWidth={STROKE_W}
          />
        </g>

        {/* Teal Polo / Shirt Torso (#0D9488) */}
        <rect
          x="74"
          y="150"
          width="102"
          height="144"
          rx="28"
          fill="#0D9488"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />
        {/* Crisp Darker Teal Collar */}
        <path
          d="M102 150L125 180L148 150H102Z"
          fill="#115E59"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
          strokeLinejoin="round"
        />
        <line
          x1="125"
          y1="180"
          x2="125"
          y2="212"
          stroke="#99F6E4"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Lanyard Strap + Staff ID Card */}
        <path
          d="M104 150L125 224L146 150"
          stroke="#0F172A"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="112"
          y="218"
          width="26"
          height="34"
          rx="5"
          fill="#FFFFFF"
          stroke={NAVY_OUTLINE}
          strokeWidth="2.5"
        />
        <rect x="117" y="224" width="16" height="8" rx="2" fill="#2DD4BF" />
        <line x1="117" y1="239" x2="133" y2="239" stroke="#64748B" strokeWidth="2.5" />

        {/* Neck */}
        <rect
          x="112"
          y="126"
          width="26"
          height="30"
          rx="10"
          fill="#D9986A"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />

        {/* Head */}
        <circle
          cx="80"
          cy="94"
          r="8.5"
          fill="#D9986A"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />
        <circle
          cx="170"
          cy="94"
          r="8.5"
          fill="#D9986A"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />
        <circle
          cx="125"
          cy="90"
          r="46"
          fill="#E2A478"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />

        {/* Neat Short Beard Contour along Jawline */}
        <path
          d="M84 98C87 123 105 136 125 136C145 136 163 123 166 98C160 112 145 119 125 119C105 119 90 112 84 98Z"
          fill="#1E293B"
          opacity="0.88"
        />

        {/* Modern Tapered Side-Part Hairstyle */}
        <path
          d="M78 86C76 48 100 30 128 30C156 30 175 49 172 86C164 65 144 55 118 57C98 58 86 68 78 86Z"
          fill="#0F172A"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
          strokeLinejoin="round"
        />

        {/* Facial Expression */}
        {expression === "worried" ? (
          <>
            <path d="M97 72L113 77" stroke={NAVY_OUTLINE} strokeWidth="3.8" strokeLinecap="round" />
            <path d="M137 77L153 72" stroke={NAVY_OUTLINE} strokeWidth="3.8" strokeLinecap="round" />
            {isBlinking ? (
              <>
                <line x1="99" y1="86" x2="111" y2="86" stroke={NAVY_OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
                <line x1="139" y1="86" x2="151" y2="86" stroke={NAVY_OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="105" cy="86" r="4.8" fill={NAVY_OUTLINE} />
                <circle cx="145" cy="86" r="4.8" fill={NAVY_OUTLINE} />
              </>
            )}
            <path
              d="M113 114C120 108 130 108 137 114"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <path d="M97 73C102 68 109 68 113 73" stroke={NAVY_OUTLINE} strokeWidth="3.6" strokeLinecap="round" />
            <path d="M137 73C141 68 148 68 153 73" stroke={NAVY_OUTLINE} strokeWidth="3.6" strokeLinecap="round" />
            {isBlinking ? (
              <>
                <line x1="99" y1="86" x2="111" y2="86" stroke={NAVY_OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
                <line x1="139" y1="86" x2="151" y2="86" stroke={NAVY_OUTLINE} strokeWidth="3.5" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="105" cy="86" r="4.8" fill={NAVY_OUTLINE} />
                <circle cx="145" cy="86" r="4.8" fill={NAVY_OUTLINE} />
                <circle cx="106.5" cy="84.5" r="1.6" fill="#FFFFFF" />
                <circle cx="146.5" cy="84.5" r="1.6" fill="#FFFFFF" />
              </>
            )}
            {expression === "confident" ? (
              <path
                d="M110 108C117 120 133 120 140 108Z"
                fill="#FFFFFF"
                stroke={NAVY_OUTLINE}
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M111 110C118 118 132 118 139 110"
                stroke="#FFFFFF"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            )}
          </>
        )}

        {/* Right Arm (Open Palm Welcome or Shrug) */}
        <g transform={`rotate(${rightArmRot} 170 172)`}>
          <path
            d="M170 172C194 184 214 196 224 212"
            stroke={NAVY_OUTLINE}
            strokeWidth={32}
            strokeLinecap="round"
          />
          <path
            d="M170 172C194 184 214 196 224 212"
            stroke="#0D9488"
            strokeWidth={26}
            strokeLinecap="round"
          />
          <circle
            cx="227"
            cy="216"
            r="13.5"
            fill="#E2A478"
            stroke={NAVY_OUTLINE}
            strokeWidth={STROKE_W}
          />
        </g>
      </g>
    </svg>
  );
};

type BoutiqueShopperProps = {
  height?: number;
  expression?: "neutral" | "smile";
  facing?: "left" | "right";
  walking?: boolean;
  waving?: boolean;
  nod?: boolean;
};

/**
 * Indian Shopper in smart-casual Cream/Mustard shirt, blue denim trousers,
 * sunglasses on collar, carrying a small beige boutique tote.
 */
export const BoutiqueShopper: React.FC<BoutiqueShopperProps> = ({
  height = 445,
  expression = "neutral",
  facing = "right",
  walking = false,
  waving = false,
  nod = false,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 445;
  const width = Math.round(230 * scale);
  const stride = walking ? Math.sin(frame * 0.36) * 14 : 0;
  const bob = walking
    ? Math.abs(Math.sin(frame * 0.36)) * -6
    : Math.sin(frame * 0.13) * 3;
  const waveAngle = waving ? -116 + Math.sin(frame * 0.44) * 16 : 8 - stride * 0.85;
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
      <ellipse cx="115" cy="432" rx="54" ry="9" fill="#0F172A" opacity="0.14" />

      {/* Blue Denim Trousers */}
      <g transform={`rotate(${-stride} 100 274)`}>
        <rect
          x="82"
          y="274"
          width="30"
          height="134"
          rx="14"
          fill="#1D4ED8"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />
        <rect
          x="74"
          y="400"
          width="44"
          height="19"
          rx="9"
          fill="#FFFFFF"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />
      </g>

      <g transform={`rotate(${stride} 126 274)`}>
        <rect
          x="116"
          y="274"
          width="30"
          height="134"
          rx="14"
          fill="#2563EB"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />
        <rect
          x="116"
          y="400"
          width="44"
          height="19"
          rx="9"
          fill="#FFFFFF"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />
      </g>

      <g transform={`translate(0 ${bob})`}>
        {/* Back Arm (Waves politely when waving=true) */}
        <g transform={`rotate(${waveAngle} 148 162)`}>
          <path
            d="M148 162C164 186 168 214 162 242"
            stroke={NAVY_OUTLINE}
            strokeWidth={29}
            strokeLinecap="round"
          />
          <path
            d="M148 162C164 186 168 214 162 242"
            stroke="#FDE68A"
            strokeWidth={23}
            strokeLinecap="round"
          />
          <circle
            cx="162"
            cy="246"
            r="12"
            fill="#E2A478"
            stroke={NAVY_OUTLINE}
            strokeWidth={STROKE_W}
          />
        </g>

        {/* Cream/Mustard Smart-Casual Shirt */}
        <rect
          x="72"
          y="142"
          width="88"
          height="142"
          rx="26"
          fill="#FDE68A"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
        />
        {/* Mustard Sleeve & Pocket Band */}
        <path
          d="M94 142L116 170L138 142H94Z"
          fill="#F59E0B"
          stroke={NAVY_OUTLINE}
          strokeWidth={STROKE_W}
          strokeLinejoin="round"
        />
        {/* Sunglasses tucked on collar */}
        <g transform="translate(101 168)">
          <rect
            x="0"
            y="0"
            width="13"
            height="9"
            rx="3"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <rect
            x="17"
            y="0"
            width="13"
            height="9"
            rx="3"
            fill="#0F172A"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <line x1="13" y1="3" x2="17" y2="3" stroke={NAVY_OUTLINE} strokeWidth="2.5" />
        </g>

        {/* Front Arm Carrying Small Beige Shopping Tote */}
        <g transform={`rotate(${stride * 0.85} 78 162)`}>
          <path
            d="M78 162C62 188 58 218 64 246"
            stroke={NAVY_OUTLINE}
            strokeWidth={29}
            strokeLinecap="round"
          />
          <path
            d="M78 162C62 188 58 218 64 246"
            stroke="#FDE68A"
            strokeWidth={23}
            strokeLinecap="round"
          />
          <circle
            cx="64"
            cy="250"
            r="12"
            fill="#E2A478"
            stroke={NAVY_OUTLINE}
            strokeWidth={STROKE_W}
          />
          {/* Small Boutique Tote Bag */}
          <g transform="translate(36 252)">
            <path
              d="M16 10C16 -2 34 -2 34 10"
              stroke={NAVY_OUTLINE}
              strokeWidth="3.5"
              fill="none"
            />
            <rect
              x="4"
              y="10"
              width="42"
              height="48"
              rx="8"
              fill="#F5D0A9"
              stroke={NAVY_OUTLINE}
              strokeWidth={STROKE_W}
            />
            <rect x="14" y="24" width="22" height="10" rx="4" fill="#FB923C" />
          </g>
        </g>

        {/* Neck & Head */}
        <g transform={`translate(0 ${headNodY})`}>
          <rect
            x="104"
            y="118"
            width="24"
            height="28"
            rx="9"
            fill="#D9986A"
            stroke={NAVY_OUTLINE}
            strokeWidth={STROKE_W}
          />
          <circle
            cx="116"
            cy="84"
            r="42"
            fill="#E2A478"
            stroke={NAVY_OUTLINE}
            strokeWidth={STROKE_W}
          />
          <path
            d="M74 80C74 47 95 30 119 30C144 30 160 48 157 79C146 62 132 57 116 57C99 57 84 64 74 80Z"
            fill="#1E293B"
            stroke={NAVY_OUTLINE}
            strokeWidth={STROKE_W}
            strokeLinejoin="round"
          />
          <circle cx="102" cy="82" r="4.4" fill={NAVY_OUTLINE} />
          <circle cx="134" cy="82" r="4.4" fill={NAVY_OUTLINE} />
          {expression === "smile" ? (
            <path
              d="M106 102C113 111 125 111 132 102"
              stroke={NAVY_OUTLINE}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          ) : (
            <line
              x1="108"
              y1="104"
              x2="128"
              y2="104"
              stroke={NAVY_OUTLINE}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          )}
        </g>
      </g>
    </svg>
  );
};

/**
 * Clean Stylized Boutique Storefront Icon for Scene 4 "Sale ↑" card.
 */
export const BoutiqueStoreIcon: React.FC<{ size?: number }> = ({ size = 290 }) => {
  const frame = useCurrentFrame();
  const floatY = Math.sin(frame * 0.12 + 1) * 3.5;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform={`translate(0 ${floatY})`}>
        {/* Store Building */}
        <rect
          x="42"
          y="78"
          width="196"
          height="164"
          rx="16"
          fill="#FEFBF6"
          stroke={NAVY_OUTLINE}
          strokeWidth="4"
        />
        {/* Teal/Coral Striped Boutique Awning */}
        <path
          d="M32 78L46 42H234L248 78H32Z"
          fill="#0D9488"
          stroke={NAVY_OUTLINE}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        {[66, 118, 170].map((ax) => (
          <rect
            key={ax}
            x={ax}
            y="44"
            width="28"
            height="32"
            fill="#FB923C"
            opacity="0.9"
          />
        ))}
        {/* Glass Display Window w/ Hanging Kurti Silhouette */}
        <rect
          x="62"
          y="102"
          width="96"
          height="92"
          rx="10"
          fill="#CCFBF1"
          stroke={NAVY_OUTLINE}
          strokeWidth="3.5"
        />
        {/* Mini Dress/Kurti Hanger in Window */}
        <path d="M92 124L110 114L128 124L122 174H98L92 124Z" fill="#FB923C" stroke={NAVY_OUTLINE} strokeWidth="3" />
        {/* Boutique Door */}
        <rect
          x="174"
          y="102"
          width="46"
          height="140"
          rx="6"
          fill="#FDE68A"
          stroke={NAVY_OUTLINE}
          strokeWidth="3.5"
        />
        <circle cx="184" cy="172" r="4" fill={NAVY_OUTLINE} />
      </g>
    </svg>
  );
};
