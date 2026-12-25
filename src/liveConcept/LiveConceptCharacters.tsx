import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

export type CartoonExpression =
  | "smile"
  | "worried"
  | "confused"
  | "shocked"
  | "confident";

export type CartoonSalesmanPose =
  | "welcome"
  | "talking"
  | "confused"
  | "shrug"
  | "shocked"
  | "lookingAtPhone"
  | "holdingPhoneHigh";

type CartoonSalesmanProps = {
  height?: number;
  expression?: CartoonExpression;
  pose?: CartoonSalesmanPose;
  phoneGlow?: "none" | "blue" | "green";
};

const OUTLINE = "#0F172A";
const STROKE_W = 4;

/**
 * Bold black-outlined flat 2D SVG cartoon Salesman (380px–500px tall inside 1080x1080 stage).
 */
export const CartoonSalesman: React.FC<CartoonSalesmanProps> = ({
  height = 460,
  expression = "smile",
  pose = "welcome",
  phoneGlow = "none",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = height / 460;
  const width = Math.round(250 * scale);

  const idleBob = Math.sin(frame * 0.14) * 3.5;
  const talkWave = Math.sin(frame * 0.36);
  const pulse = 0.78 + 0.22 * Math.sin((frame / fps) * Math.PI * 3.4);
  const isBlinking = frame % 90 < 4;

  const headTilt =
    pose === "confused"
      ? -5 + Math.sin(frame * 0.15) * 2
      : pose === "shocked"
        ? -4
        : pose === "lookingAtPhone"
          ? 7
          : 0;

  const rightArmRot =
    pose === "welcome"
      ? -34 + Math.sin(frame * 0.16) * 8
      : pose === "talking"
        ? -26 + talkWave * 15
        : pose === "shrug"
          ? -32 + Math.sin(frame * 0.18) * 5
          : pose === "confused"
            ? -112 + Math.sin(frame * 0.14) * 5
            : pose === "shocked"
              ? -126 + Math.sin(frame * 0.45) * 6
              : pose === "holdingPhoneHigh"
                ? -120 + Math.sin(frame * 0.14) * 4
                : 10;

  const leftArmRot =
    pose === "shocked"
      ? 118 - Math.sin(frame * 0.45) * 6
      : pose === "shrug"
        ? 36 - Math.sin(frame * 0.18) * 5
        : pose === "welcome"
          ? 10
          : 6;

  // Sweat drops cycle for shocked/worried expression
  const sweatY = (frame * 1.9) % 28;
  const sweatOp = expression === "shocked" || expression === "worried" ? 1 - sweatY / 28 : 0;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 250 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      {/* Ground oval shadow */}
      <ellipse cx="125" cy="446" rx="60" ry="10" fill="#0F172A" opacity="0.18" />

      {/* Left & Right Legs + Sneakers */}
      <rect
        x="84"
        y="282"
        width="32"
        height="140"
        rx="15"
        fill="#1E293B"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
      />
      <path
        d="M68 430C68 418 78 412 90 412H116V440H74C70 440 68 436 68 430Z"
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
        strokeLinejoin="round"
      />

      <rect
        x="132"
        y="282"
        width="32"
        height="140"
        rx="15"
        fill="#1E293B"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
      />
      <path
        d="M132 412H158C170 412 180 418 180 430C180 436 178 440 174 440H132V412Z"
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
        strokeLinejoin="round"
      />

      {/* Upper Body Group */}
      <g transform={`translate(0 ${idleBob})`}>
        {/* Left Arm */}
        {pose === "lookingAtPhone" ? (
          <g>
            <path
              d="M82 172C66 202 72 232 108 240"
              stroke={OUTLINE}
              strokeWidth={34}
              strokeLinecap="round"
            />
            <path
              d="M82 172C66 202 72 232 108 240"
              stroke="#1D4ED8"
              strokeWidth={26}
              strokeLinecap="round"
            />
            <circle
              cx="112"
              cy="240"
              r="14"
              fill="#F2B88B"
              stroke={OUTLINE}
              strokeWidth={STROKE_W}
            />
          </g>
        ) : (
          <g transform={`rotate(${leftArmRot} 80 172)`}>
            <path
              d="M80 172C60 198 56 230 62 260"
              stroke={OUTLINE}
              strokeWidth={34}
              strokeLinecap="round"
            />
            <path
              d="M80 172C60 198 56 230 62 260"
              stroke="#2563EB"
              strokeWidth={26}
              strokeLinecap="round"
            />
            <circle
              cx="63"
              cy="264"
              r="14"
              fill="#F2B88B"
              stroke={OUTLINE}
              strokeWidth={STROKE_W}
            />
          </g>
        )}

        {/* Rounded-Rect Torso — Blue Shirt */}
        <rect
          x="74"
          y="150"
          width="102"
          height="144"
          rx="28"
          fill="#2563EB"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        {/* Crisp White Collar */}
        <path
          d="M100 150L125 178L150 150H100Z"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
          strokeLinejoin="round"
        />
        <line
          x1="125"
          y1="178"
          x2="125"
          y2="244"
          stroke={OUTLINE}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Pocket badge accent */}
        <rect
          x="138"
          y="194"
          width="24"
          height="24"
          rx="6"
          fill="#60A5FA"
          stroke={OUTLINE}
          strokeWidth="3"
        />

        {/* Neck */}
        <rect
          x="112"
          y="126"
          width="26"
          height="30"
          rx="10"
          fill="#E5A274"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />

        {/* Head Group */}
        <g transform={`rotate(${headTilt} 125 90)`}>
          <circle
            cx="79"
            cy="92"
            r="9"
            fill="#E5A274"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />
          <circle
            cx="171"
            cy="92"
            r="9"
            fill="#E5A274"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />

          {/* Round Head */}
          <circle
            cx="125"
            cy="90"
            r="46"
            fill="#F2B88B"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />

          {/* Cartoon Hair */}
          <path
            d="M79 84C78 48 101 32 127 32C155 32 174 50 171 84C161 66 144 59 124 59C104 59 88 67 79 84Z"
            fill="#0F172A"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
            strokeLinejoin="round"
          />

          {/* Eyes + Brows + Mouth by Expression */}
          {expression === "shocked" ? (
            <>
              <path d="M95 69L112 74" stroke={OUTLINE} strokeWidth="4.5" strokeLinecap="round" />
              <path d="M138 74L155 69" stroke={OUTLINE} strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="105" cy="86" r="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.5" />
              <circle cx="145" cy="86" r="8" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.5" />
              <circle cx="105" cy="86" r="3.5" fill={OUTLINE} />
              <circle cx="145" cy="86" r="3.5" fill={OUTLINE} />
              <ellipse cx="125" cy="113" rx="10" ry="11" fill="#0F172A" />
            </>
          ) : expression === "worried" || expression === "confused" ? (
            <>
              <path d="M96 71L112 76" stroke={OUTLINE} strokeWidth="4.2" strokeLinecap="round" />
              <path d="M138 76L154 71" stroke={OUTLINE} strokeWidth="4.2" strokeLinecap="round" />
              {isBlinking ? (
                <>
                  <line x1="99" y1="86" x2="111" y2="86" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
                  <line x1="139" y1="86" x2="151" y2="86" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="105" cy="86" r="5" fill={OUTLINE} />
                  <circle cx="145" cy="86" r="5" fill={OUTLINE} />
                  <circle cx="106.5" cy="84" r="1.8" fill="#FFFFFF" />
                  <circle cx="146.5" cy="84" r="1.8" fill="#FFFFFF" />
                </>
              )}
              <path
                d="M113 114C120 107 130 107 137 114"
                stroke={OUTLINE}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </>
          ) : expression === "confident" ? (
            <>
              <path d="M96 72C102 66 110 66 114 72" stroke={OUTLINE} strokeWidth="4.2" strokeLinecap="round" />
              <path d="M136 72C140 66 148 66 154 72" stroke={OUTLINE} strokeWidth="4.2" strokeLinecap="round" />
              {isBlinking ? (
                <>
                  <line x1="99" y1="86" x2="111" y2="86" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
                  <line x1="139" y1="86" x2="151" y2="86" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="105" cy="86" r="5.2" fill={OUTLINE} />
                  <circle cx="145" cy="86" r="5.2" fill={OUTLINE} />
                  <circle cx="106.5" cy="84" r="1.8" fill="#FFFFFF" />
                  <circle cx="146.5" cy="84" r="1.8" fill="#FFFFFF" />
                </>
              )}
              <path
                d="M108 107C115 122 135 122 142 107Z"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth="4"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <>
              <path d="M97 73C102 69 109 69 113 73" stroke={OUTLINE} strokeWidth="3.8" strokeLinecap="round" />
              <path d="M137 73C141 69 148 69 153 73" stroke={OUTLINE} strokeWidth="3.8" strokeLinecap="round" />
              {isBlinking ? (
                <>
                  <line x1="99" y1="86" x2="111" y2="86" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
                  <line x1="139" y1="86" x2="151" y2="86" stroke={OUTLINE} strokeWidth="4" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="105" cy="86" r="5" fill={OUTLINE} />
                  <circle cx="145" cy="86" r="5" fill={OUTLINE} />
                  <circle cx="106.5" cy="84" r="1.8" fill="#FFFFFF" />
                  <circle cx="146.5" cy="84" r="1.8" fill="#FFFFFF" />
                </>
              )}
              <path
                d="M109 108C117 118 133 118 141 108"
                stroke={OUTLINE}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </>
          )}

          {/* Animated Sweat Drops on Shocked/Worried */}
          {sweatOp > 0 && (
            <g transform={`translate(166 ${58 + sweatY})`} opacity={sweatOp}>
              <path
                d="M8 0C13 8 15 13 15 17C15 21 12 24 8 24C4 24 1 21 1 17C1 13 3 8 8 0Z"
                fill="#38BDF8"
                stroke={OUTLINE}
                strokeWidth="2.8"
              />
            </g>
          )}
        </g>

        {/* Right Arm & Smartphone Interaction */}
        {pose === "lookingAtPhone" ? (
          <g>
            <path
              d="M170 172C186 202 180 232 144 240"
              stroke={OUTLINE}
              strokeWidth={34}
              strokeLinecap="round"
            />
            <path
              d="M170 172C186 202 180 232 144 240"
              stroke="#2563EB"
              strokeWidth={26}
              strokeLinecap="round"
            />
            <circle
              cx="140"
              cy="240"
              r="14"
              fill="#F2B88B"
              stroke={OUTLINE}
              strokeWidth={STROKE_W}
            />

            {/* Cartoon Bold-Outlined Smartphone */}
            <g transform="translate(100 192)">
              {phoneGlow !== "none" && (
                <ellipse
                  cx="26"
                  cy="44"
                  rx={42 * pulse}
                  ry={54 * pulse}
                  fill={phoneGlow === "green" ? "#16A34A" : "#2563EB"}
                  opacity="0.22"
                />
              )}
              <rect
                x="0"
                y="0"
                width="52"
                height="86"
                rx="12"
                fill="#1E293B"
                stroke={OUTLINE}
                strokeWidth={STROKE_W}
              />
              <rect
                x="6"
                y="8"
                width="40"
                height="68"
                rx="7"
                fill={phoneGlow === "green" ? "#DCFCE7" : "#DBEAFE"}
                stroke={OUTLINE}
                strokeWidth="2.5"
              />
              <path
                d="M11 42H17L21 28L27 54L32 36L36 42H41"
                stroke="#2563EB"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        ) : (
          <g transform={`rotate(${rightArmRot} 170 172)`}>
            <path
              d="M170 172C194 184 214 196 224 212"
              stroke={OUTLINE}
              strokeWidth={34}
              strokeLinecap="round"
            />
            <path
              d="M170 172C194 184 214 196 224 212"
              stroke="#2563EB"
              strokeWidth={26}
              strokeLinecap="round"
            />
            <circle
              cx="227"
              cy="216"
              r="14"
              fill="#F2B88B"
              stroke={OUTLINE}
              strokeWidth={STROKE_W}
            />

            {pose === "holdingPhoneHigh" && (
              <g transform="translate(227 216) rotate(120) translate(-24 -76)">
                <ellipse
                  cx="24"
                  cy="40"
                  rx={46 * pulse}
                  ry={58 * pulse}
                  fill="#16A34A"
                  opacity="0.25"
                />
                <rect
                  x="0"
                  y="0"
                  width="48"
                  height="82"
                  rx="12"
                  fill="#1E293B"
                  stroke={OUTLINE}
                  strokeWidth={STROKE_W}
                />
                <rect
                  x="6"
                  y="8"
                  width="36"
                  height="64"
                  rx="7"
                  fill="#DCFCE7"
                  stroke={OUTLINE}
                  strokeWidth="2.5"
                />
                <path
                  d="M14 40L21 47L35 32"
                  stroke="#16A34A"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}
          </g>
        )}
      </g>
    </svg>
  );
};

type CartoonCustomerProps = {
  height?: number;
  shirtColor?: string;
  pantsColor?: string;
  hairColor?: string;
  expression?: "neutral" | "talking" | "worried" | "smile";
  facing?: "right" | "left";
  walking?: boolean;
  waving?: boolean;
  nod?: boolean;
  walkPhaseOffset?: number;
};

/**
 * Bold black-outlined 2D vector Cartoon Customer (380px-460px tall).
 */
export const CartoonCustomer: React.FC<CartoonCustomerProps> = ({
  height = 440,
  shirtColor = "#F97316",
  pantsColor = "#334155",
  hairColor = "#0F172A",
  expression = "neutral",
  facing = "right",
  walking = false,
  waving = false,
  nod = false,
  walkPhaseOffset = 0,
}) => {
  const frame = useCurrentFrame();

  const scale = height / 440;
  const width = Math.round(220 * scale);
  const stride = walking ? Math.sin(frame * 0.38 + walkPhaseOffset) * 14 : 0;
  const bob = walking
    ? Math.abs(Math.sin(frame * 0.38 + walkPhaseOffset)) * -7
    : Math.sin(frame * 0.14) * 3;
  const waveAngle = waving ? -118 + Math.sin(frame * 0.48) * 18 : 10 - stride * 0.9;
  const headNodY = nod ? Math.sin(frame * 0.28) * 4.5 : 0;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 220 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        overflow: "visible",
        transform: facing === "left" ? "scaleX(-1)" : undefined,
      }}
    >
      <ellipse cx="110" cy="428" rx="54" ry="9" fill="#0F172A" opacity="0.18" />

      {/* Back Leg */}
      <g transform={`rotate(${-stride} 96 274)`}>
        <rect
          x="78"
          y="274"
          width="30"
          height="132"
          rx="14"
          fill={pantsColor}
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        <rect
          x="70"
          y="398"
          width="44"
          height="19"
          rx="9"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
      </g>

      {/* Front Leg */}
      <g transform={`rotate(${stride} 122 274)`}>
        <rect
          x="112"
          y="274"
          width="30"
          height="132"
          rx="14"
          fill={pantsColor}
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        <rect
          x="112"
          y="398"
          width="44"
          height="19"
          rx="9"
          fill="#FFFFFF"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
      </g>

      <g transform={`translate(0 ${bob})`}>
        {/* Back Arm */}
        <g transform={`rotate(${waveAngle} 142 160)`}>
          <path
            d="M142 160C158 184 164 214 158 242"
            stroke={OUTLINE}
            strokeWidth={30}
            strokeLinecap="round"
          />
          <path
            d="M142 160C158 184 164 214 158 242"
            stroke={shirtColor}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <circle
            cx="158"
            cy="246"
            r="12"
            fill="#E5A274"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />
        </g>

        {/* Rounded-Rect Torso */}
        <rect
          x="68"
          y="142"
          width="86"
          height="140"
          rx="26"
          fill={shirtColor}
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />

        {/* Sling Bag Strap */}
        <line
          x1="78"
          y1="146"
          x2="148"
          y2="270"
          stroke={OUTLINE}
          strokeWidth="6"
          opacity="0.35"
        />

        {/* Front Arm */}
        <g transform={`rotate(${stride * 0.9} 74 160)`}>
          <path
            d="M74 160C58 186 54 218 60 246"
            stroke={OUTLINE}
            strokeWidth={30}
            strokeLinecap="round"
          />
          <path
            d="M74 160C58 186 54 218 60 246"
            stroke={shirtColor}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy="250"
            r="12"
            fill="#E5A274"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />
        </g>

        {/* Neck & Head */}
        <g transform={`translate(0 ${headNodY})`}>
          <rect
            x="98"
            y="118"
            width="24"
            height="28"
            rx="9"
            fill="#E5A274"
            stroke={OUTLINE}
            strokeWidth={STROKE_W}
          />
          <circle
            cx="110"
            cy="84"
            r="42"
          fill="#E5A274"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        <path
          d="M68 80C68 47 89 30 113 30C138 30 154 48 151 79C140 62 126 57 110 57C93 57 78 64 68 80Z"
          fill={hairColor}
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
          strokeLinejoin="round"
        />

        {/* Eyes + Mouth */}
        <circle cx="96" cy="82" r="4.5" fill={OUTLINE} />
        <circle cx="128" cy="82" r="4.5" fill={OUTLINE} />
        {expression === "talking" ? (
          <ellipse cx="115" cy="103" rx="8" ry="6.5" fill={OUTLINE} />
        ) : expression === "worried" ? (
          <path
            d="M102 106C109 99 119 99 125 106"
            stroke={OUTLINE}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        ) : expression === "smile" ? (
          <path
            d="M100 101C107 110 119 110 126 101"
            stroke={OUTLINE}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        ) : (
          <line
            x1="102"
            y1="104"
            x2="124"
            y2="104"
            stroke={OUTLINE}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        )}
        </g>
      </g>
    </svg>
  );
};

/**
 * Big Bold-Outlined Cartoon Manager Bust (Beat 3C) nodding with tablet.
 */
export const CartoonManagerBust: React.FC<{ height?: number }> = ({ height = 390 }) => {
  const frame = useCurrentFrame();
  const scale = height / 390;
  const width = Math.round(300 * scale);
  const nod = Math.sin(frame * 0.16) * 4;

  return (
    <svg width={width} height={height} viewBox="0 0 300 390" fill="none">
      <path
        d="M44 384C50 274 90 238 150 238C210 238 250 274 256 384H44Z"
        fill="#334155"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
        strokeLinejoin="round"
      />
      <path
        d="M112 238L150 300L188 238H112Z"
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
        strokeLinejoin="round"
      />
      <path
        d="M142 254L150 242L158 254L153 296H147L142 254Z"
        fill="#2563EB"
        stroke={OUTLINE}
        strokeWidth="3"
      />

      <g transform={`translate(0 ${nod})`}>
        <rect
          x="132"
          y="200"
          width="36"
          height="44"
          rx="14"
          fill="#F2B88B"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        <circle cx="94" cy="150" r="11" fill="#E5A274" stroke={OUTLINE} strokeWidth={STROKE_W} />
        <circle cx="206" cy="150" r="11" fill="#E5A274" stroke={OUTLINE} strokeWidth={STROKE_W} />
        <circle cx="150" cy="148" r="58" fill="#F2B88B" stroke={OUTLINE} strokeWidth={STROKE_W} />
        <path
          d="M92 138C92 94 118 74 152 74C186 74 210 96 208 138C194 116 174 108 150 108C125 108 105 117 92 138Z"
          fill="#0F172A"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
          strokeLinejoin="round"
        />

        <rect
          x="108"
          y="132"
          width="34"
          height="24"
          rx="7"
          fill="#FFFFFF"
          fillOpacity="0.45"
          stroke={OUTLINE}
          strokeWidth="4"
        />
        <rect
          x="158"
          y="132"
          width="34"
          height="24"
          rx="7"
          fill="#FFFFFF"
          fillOpacity="0.45"
          stroke={OUTLINE}
          strokeWidth="4"
        />
        <line x1="142" y1="144" x2="158" y2="144" stroke={OUTLINE} strokeWidth="4" />
        <circle cx="125" cy="144" r="4.8" fill={OUTLINE} />
        <circle cx="175" cy="144" r="4.8" fill={OUTLINE} />
        <path
          d="M132 174C142 183 158 183 168 174"
          stroke={OUTLINE}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Bold-Outlined Tablet */}
      <g transform="translate(74 292)">
        <rect
          x="0"
          y="0"
          width="152"
          height="88"
          rx="14"
          fill="#1E293B"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        <rect
          x="9"
          y="9"
          width="134"
          height="70"
          rx="8"
          fill="#DBEAFE"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <circle cx="26" cy="26" r="6" fill="#2563EB" />
        <rect x="40" y="21" width="82" height="10" rx="5" fill="#2563EB" opacity="0.6" />
        <rect x="20" y="44" width="110" height="10" rx="5" fill="#93C5FD" />
      </g>
    </svg>
  );
};

/**
 * Big Bold-Outlined Cartoon Owner Bust (Beat 3C) smiling warmly with thumbs-up.
 */
export const CartoonOwnerBust: React.FC<{ height?: number }> = ({ height = 390 }) => {
  const frame = useCurrentFrame();
  const scale = height / 390;
  const width = Math.round(300 * scale);
  const bob = Math.sin(frame * 0.14 + 1.4) * 3.5;
  const thumbBob = Math.sin(frame * 0.25) * 4;

  return (
    <svg width={width} height={height} viewBox="0 0 300 390" fill="none">
      <path
        d="M44 384C50 274 90 238 150 238C210 238 250 274 256 384H44Z"
        fill="#16A34A"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
        strokeLinejoin="round"
      />
      <path
        d="M116 238L150 292L184 238H116Z"
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth={STROKE_W}
        strokeLinejoin="round"
      />

      <g transform={`translate(0 ${bob})`}>
        <rect
          x="132"
          y="200"
          width="36"
          height="44"
          rx="14"
          fill="#E5A274"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        <circle cx="94" cy="150" r="11" fill="#D48D5E" stroke={OUTLINE} strokeWidth={STROKE_W} />
        <circle cx="206" cy="150" r="11" fill="#D48D5E" stroke={OUTLINE} strokeWidth={STROKE_W} />
        <circle cx="150" cy="148" r="58" fill="#E5A274" stroke={OUTLINE} strokeWidth={STROKE_W} />
        <path
          d="M92 138C92 94 118 74 152 74C186 74 210 96 208 138C194 116 174 108 150 108C125 108 105 117 92 138Z"
          fill="#0F172A"
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
          strokeLinejoin="round"
        />

        <circle cx="127" cy="142" r="5" fill={OUTLINE} />
        <circle cx="173" cy="142" r="5" fill={OUTLINE} />
        <path
          d="M128 162C140 156 160 156 172 162"
          stroke={OUTLINE}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M133 176C143 185 157 185 167 176"
          stroke={OUTLINE}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Bold Cartoon Thumbs-Up Circle */}
      <g transform={`translate(194 ${244 + thumbBob})`}>
        <circle cx="40" cy="40" r="35" fill="#FACC15" stroke={OUTLINE} strokeWidth={STROKE_W} />
        <path
          d="M27 38H34V54H27C25.3 54 24 52.7 24 51V41C24 39.3 25.3 38 27 38Z"
          fill={OUTLINE}
        />
        <path
          d="M36 38L41.5 24.5C42.3 22.6 44.5 21.8 46.2 22.8C47.7 23.7 48.2 25.6 47.6 27.3L45.5 34H54.5C56.8 34 58.4 36.1 57.8 38.3L54.8 50.8C54.3 52.7 52.6 54 50.6 54H36V38Z"
          fill={OUTLINE}
        />
      </g>
    </svg>
  );
};

/**
 * Happy Bold-Outlined Circular Cartoon Avatar (Beats 5A/5B).
 */
export const CartoonAvatar: React.FC<{
  role: "salesman" | "manager" | "owner";
  size?: number;
}> = ({ role, size = 160 }) => {
  const frame = useCurrentFrame();
  const phase = role === "salesman" ? 0 : role === "manager" ? 1.2 : 2.4;
  const bob = Math.sin(frame * 0.14 + phase) * 3;

  const bg = role === "owner" ? "#DCFCE7" : role === "manager" ? "#FEF9C3" : "#DBEAFE";
  const shirt = role === "salesman" ? "#2563EB" : role === "manager" ? "#334155" : "#16A34A";
  const skin = role === "owner" ? "#E5A274" : "#F2B88B";

  return (
    <svg width={size} height={size} viewBox="0 0 140 140" fill="none">
      <circle cx="70" cy="70" r="65" fill={bg} stroke="#FFFFFF" strokeWidth="5" />
      <g transform={`translate(0 ${bob})`}>
        <path
          d="M26 122C31 92 50 82 70 82C90 82 109 92 114 122"
          fill={shirt}
          stroke={OUTLINE}
          strokeWidth={STROKE_W}
        />
        <path d="M56 82L70 102L84 82H56Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="70" cy="54" r="24" fill={skin} stroke={OUTLINE} strokeWidth={STROKE_W} />
        <path
          d="M46 49C47 31 57 24 70 24C84 24 94 32 94 49C86 40 78 37 70 37C60 37 52 40 46 49Z"
          fill="#0F172A"
          stroke={OUTLINE}
          strokeWidth="3"
        />
        {role === "manager" ? (
          <>
            <rect x="52" y="47" width="14" height="10" rx="3" stroke={OUTLINE} strokeWidth="3" fill="#FFFFFF" />
            <rect x="74" y="47" width="14" height="10" rx="3" stroke={OUTLINE} strokeWidth="3" fill="#FFFFFF" />
            <line x1="66" y1="52" x2="74" y2="52" stroke={OUTLINE} strokeWidth="3" />
          </>
        ) : (
          <>
            <circle cx="61" cy="52" r="3.4" fill={OUTLINE} />
            <circle cx="79" cy="52" r="3.4" fill={OUTLINE} />
          </>
        )}
        {role === "owner" && (
          <path d="M61 61C66 58 74 58 79 61" stroke={OUTLINE} strokeWidth="3.2" strokeLinecap="round" />
        )}
        <path d="M62 67C67 74 74 74 79 67" stroke={OUTLINE} strokeWidth="3.4" strokeLinecap="round" />
      </g>
    </svg>
  );
};
