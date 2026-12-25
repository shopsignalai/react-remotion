import React from "react";
import { useCurrentFrame } from "remotion";

const OUTLINE = "#1C1917";

type FurnitureBackdropProps = {
  panX?: number;
  panY?: number;
  mood?: "warmLuxury" | "coolMistake" | "goldenEmerald" | "dimmed";
};

/**
 * Luxury Home Furniture & Living Room Showroom (1080x1080) with parallax depth:
 * - Far plane: warm teak wood slatted accent wall (#8B5A2B), framed wall art, draped sheer curtains, soft out-of-focus wooden dining set
 * - Mid plane: light herringbone wooden flooring (#D9B99B), hero Emerald Green L-shaped sofa (#065F46) w/ mustard-gold cushions, marble coffee table w/ ceramic vases, arched brass floor lamp, golden chandeliers
 * - Foreground plane: glass showroom door on right, gently swaying tall fiddle-leaf/monstera leaves at foreground edge
 */
export const FurnitureBackdrop: React.FC<FurnitureBackdropProps> = ({
  panX = 0,
  panY = 0,
  mood = "warmLuxury",
}) => {
  const frame = useCurrentFrame();

  const lampShimmer = 0.85 + 0.15 * Math.sin(frame * 0.09);
  const plantSway = Math.sin(frame * 0.06) * 2.4;

  const isCool = mood === "coolMistake";
  const isGolden = mood === "goldenEmerald";
  const isDimmed = mood === "dimmed";

  const farOffset = panX * 0.45;
  const midOffset = panX * 0.85;
  const fgOffset = panX * 1.25;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
      {/* FAR PLANE: Teak Slatted Wall (#8B5A2B), Sheer Curtains, Framed Art & Out-of-Focus Dining Set */}
      <svg
        width="1260"
        height="1120"
        viewBox="0 0 1260 1120"
        fill="none"
        style={{ position: "absolute", left: -90 + farOffset, top: -20 + panY * 0.5 }}
      >
        <defs>
          <linearGradient id="teakWall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isCool ? "#57534E" : "#8B5A2B"} />
            <stop offset="60%" stopColor={isCool ? "#6B7280" : "#A16B3A"} />
            <stop offset="100%" stopColor={isCool ? "#9CA3AF" : "#C9A682"} />
          </linearGradient>
          <linearGradient id="herringbone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isCool ? "#CBD5E1" : "#D9B99B"} />
            <stop offset="100%" stopColor={isCool ? "#94A3B8" : "#C9A483"} />
          </linearGradient>
          <linearGradient id="chandelierCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity={0.44 * lampShimmer} />
            <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm Teak Accent Wall */}
        <rect x="0" y="0" width="1260" height="780" fill="url(#teakWall)" />

        {/* Vertical Teak Wood Slats */}
        {Array.from({ length: 34 }, (_, idx) => (
          <rect
            key={idx}
            x={idx * 38}
            y="0"
            width="14"
            height="780"
            fill={isCool ? "#44403C" : "#6D421B"}
            opacity="0.38"
          />
        ))}

        {/* Framed Minimalist Wall Art Above Sofa */}
        <g transform="translate(390 155)">
          <rect x="0" y="0" width="160" height="200" rx="8" fill="#FAF5ED" stroke="#78350F" strokeWidth="7" />
          <circle cx="80" cy="84" r="36" fill="#065F46" opacity="0.82" />
          <path d="M24 176C48 124 112 124 136 176H24Z" fill="#F59E0B" opacity="0.85" />
        </g>
        <g transform="translate(578 155)">
          <rect x="0" y="0" width="160" height="200" rx="8" fill="#FAF5ED" stroke="#78350F" strokeWidth="7" />
          <path d="M36 160L80 56L124 160H36Z" fill="#D97706" opacity="0.8" />
          <circle cx="105" cy="70" r="18" fill="#065F46" opacity="0.7" />
        </g>

        {/* Soft Draped Sheer Curtains Flanking Right Sunlit Window */}
        <g transform="translate(880 70)">
          <rect x="20" y="0" width="290" height="690" fill={isCool ? "#CBD5E1" : "#FEF9C3"} opacity="0.55" />
          {/* Left Curtain Drape */}
          <path
            d="M0 0H108C96 220 112 460 94 705H0V0Z"
            fill="#F5F5F4"
            opacity="0.88"
            stroke="#D6D3D1"
            strokeWidth="2"
          />
          <line x1="32" y1="0" x2="26" y2="705" stroke="#E7E5E4" strokeWidth="4" />
          <line x1="68" y1="0" x2="62" y2="705" stroke="#E7E5E4" strokeWidth="4" />
          {/* Right Curtain Drape */}
          <path
            d="M222 0H330V705H234C218 460 232 220 222 0Z"
            fill="#F5F5F4"
            opacity="0.88"
            stroke="#D6D3D1"
            strokeWidth="2"
          />
        </g>

        {/* Out-of-Focus Wooden Dining Set on Far Left for Depth */}
        <g transform="translate(75 560)" opacity="0.55">
          <rect x="0" y="54" width="180" height="16" rx="5" fill="#78350F" />
          <rect x="22" y="70" width="12" height="145" fill="#5C2D0C" />
          <rect x="146" y="70" width="12" height="145" fill="#5C2D0C" />
          {/* Dining Chairs */}
          <path d="M16 14H44V135H16V14Z" fill="#92400E" />
          <path d="M136 14H164V135H136V14Z" fill="#92400E" />
        </g>

        {/* Light Herringbone Wooden Flooring (#D9B99B) w/ Reflections */}
        <rect x="0" y="776" width="1260" height="344" fill="url(#herringbone)" />
        <line x1="0" y1="776" x2="1260" y2="776" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Herringbone Subtle Chevron Pattern Lines */}
        {[830, 900, 975, 1050].map((fy, row) => (
          <g key={fy} opacity="0.32" stroke="#A16B3A" strokeWidth="2.5">
            <line x1="0" y1={fy} x2="1260" y2={fy} />
            {Array.from({ length: 16 }, (_, ci) => {
              const x = ci * 86 + (row % 2) * 43;
              return <line key={ci} x1={x} y1={fy} x2={x + 42} y2={fy + 70} />;
            })}
          </g>
        ))}
        {/* Glossy Floor Reflections */}
        <ellipse cx="520" cy="915" rx="230" ry="42" fill="#FFFFFF" opacity="0.24" />
        <ellipse cx="910" cy="900" rx="180" ry="34" fill="#FEF3C7" opacity="0.26" />
      </svg>

      {/* MID PLANE: Hero Emerald Green L-Shaped Sofa, Coffee Table, Arched Brass Lamp, Chandeliers */}
      <svg
        width="1260"
        height="1120"
        viewBox="0 0 1260 1120"
        fill="none"
        style={{ position: "absolute", left: -90 + midOffset, top: -20 + panY }}
      >
        {/* Warm Golden Pendant Chandeliers Casting Soft Radial Light Cones */}
        {[460, 720].map((cx) => (
          <g key={cx}>
            <line x1={cx} y1="0" x2={cx} y2="78" stroke={OUTLINE} strokeWidth="3" />
            <ellipse
              cx={cx}
              cy="92"
              rx="42"
              ry="18"
              fill="#FBBF24"
              stroke={OUTLINE}
              strokeWidth="2.8"
            />
            {!isCool && (
              <polygon
                points={`${cx - 38},102 ${cx + 38},102 ${cx + 210},650 ${cx - 210},650`}
                fill="url(#chandelierCone)"
              />
            )}
          </g>
        ))}

        {/* Stylish Arched Brass Floor Lamp (Behind Left Arm of Sofa) */}
        <g transform="translate(275 305)">
          <ellipse cx="48" cy="472" rx="34" ry="8" fill="#B45309" stroke={OUTLINE} strokeWidth="2.5" />
          <path
            d="M48 470V210C48 110 115 48 188 78"
            stroke="#D97706"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M156 96C164 68 206 68 214 96H156Z"
            fill="#FBBF24"
            stroke={OUTLINE}
            strokeWidth="2.8"
          />
          {!isCool && (
            <ellipse cx="185" cy="150" rx="95" ry="70" fill="#FDE68A" opacity={0.3 * lampShimmer} />
          )}
        </g>

        {/* HERO CENTERPIECE: Plush Modern Emerald Green L-Shaped Sofa (#065F46) */}
        <g transform="translate(330 500)">
          {/* Subtle Warm-Amber Rim Highlight Behind Sofa */}
          <rect
            x="-6"
            y="-6"
            width="522"
            height="196"
            rx="28"
            fill="#FBBF24"
            opacity={isGolden ? 0.36 : 0.18}
          />
          {/* Sofa Backrest Cushions */}
          <rect x="28" y="0" width="460" height="118" rx="22" fill="#047857" stroke={OUTLINE} strokeWidth="3" />
          <line x1="180" y1="6" x2="180" y2="112" stroke="#064E3B" strokeWidth="3" />
          <line x1="335" y1="6" x2="335" y2="112" stroke="#064E3B" strokeWidth="3" />

          {/* Mustard-Gold Throw Cushions */}
          <rect
            x="54"
            y="38"
            width="58"
            height="58"
            rx="12"
            fill="#F59E0B"
            stroke={OUTLINE}
            strokeWidth="2.6"
            transform="rotate(-8 83 67)"
          />
          <rect
            x="390"
            y="38"
            width="58"
            height="58"
            rx="12"
            fill="#FBBF24"
            stroke={OUTLINE}
            strokeWidth="2.6"
            transform="rotate(9 419 67)"
          />

          {/* Main Sofa Seat Base */}
          <rect x="20" y="96" width="474" height="86" rx="18" fill="#065F46" stroke={OUTLINE} strokeWidth="3" />
          {/* L-Shape Chaise Extension on Right */}
          <rect x="364" y="132" width="130" height="118" rx="18" fill="#065F46" stroke={OUTLINE} strokeWidth="3" />
          <rect x="372" y="136" width="114" height="90" rx="14" fill="#047857" stroke={OUTLINE} strokeWidth="2.5" />

          {/* Left & Right Armrests */}
          <rect x="0" y="64" width="42" height="134" rx="14" fill="#065F46" stroke={OUTLINE} strokeWidth="3" />
          <rect x="472" y="64" width="42" height="134" rx="14" fill="#065F46" stroke={OUTLINE} strokeWidth="3" />

          {/* Wooden Sofa Legs */}
          <rect x="18" y="198" width="14" height="24" rx="4" fill="#78350F" stroke={OUTLINE} strokeWidth="2" />
          <rect x="482" y="250" width="14" height="24" rx="4" fill="#78350F" stroke={OUTLINE} strokeWidth="2" />
          <rect x="368" y="250" width="14" height="24" rx="4" fill="#78350F" stroke={OUTLINE} strokeWidth="2" />
        </g>

        {/* Sleek Marble-Top Coffee Table w/ Ceramic Vases */}
        <g transform="translate(425 712)">
          <ellipse cx="145" cy="96" rx="130" ry="16" fill="#1C1917" opacity="0.16" />
          <rect x="34" y="34" width="12" height="58" rx="4" fill="#D97706" stroke={OUTLINE} strokeWidth="2.4" />
          <rect x="244" y="34" width="12" height="58" rx="4" fill="#D97706" stroke={OUTLINE} strokeWidth="2.4" />
          <rect x="0" y="14" width="290" height="24" rx="12" fill="#FAF5ED" stroke={OUTLINE} strokeWidth="2.8" />
          {/* Ceramic Vases */}
          <path d="M98 14C94 -10 102 -26 112 -26C122 -26 130 -10 126 14H98Z" fill="#0D9488" stroke={OUTLINE} strokeWidth="2.4" />
          <path d="M142 14C140 -2 146 -12 154 -12C162 -12 168 -2 166 14H142Z" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.4" />
        </g>
      </svg>

      {/* FOREGROUND PLANE: Glass Exit Door on Right + Swaying Potted Plant */}
      <svg
        width="1260"
        height="1120"
        viewBox="0 0 1260 1120"
        fill="none"
        style={{ position: "absolute", left: -90 + fgOffset, top: -20 }}
      >
        {/* Tall Potted Monstera Plant on Left Edge */}
        <g transform="translate(96 595)">
          <g transform={`rotate(${plantSway} 48 110)`}>
            <path d="M36 114C8 84 12 40 38 22C54 44 54 84 44 114Z" fill="#15803D" stroke={OUTLINE} strokeWidth="2.8" />
            <path d="M48 114C42 62 58 18 84 8C88 44 76 84 56 114Z" fill="#166534" stroke={OUTLINE} strokeWidth="2.8" />
            <path d="M58 114C78 78 104 64 116 74C108 98 86 114 64 116Z" fill="#15803D" stroke={OUTLINE} strokeWidth="2.8" />
          </g>
          <path d="M24 114H86L76 190H34L24 114Z" fill="#FAF5ED" stroke={OUTLINE} strokeWidth="2.8" />
        </g>

        {/* Glass Showroom Exit Door (Right Edge) */}
        <g transform="translate(980 215)">
          <rect
            x="0"
            y="0"
            width="210"
            height="580"
            rx="12"
            fill="#E0F2FE"
            fillOpacity={isCool ? "0.42" : "0.52"}
            stroke={OUTLINE}
            strokeWidth="4"
          />
          <polygon points="16,20 88,20 16,240" fill="#FFFFFF" opacity="0.45" />
          <rect x="22" y="280" width="12" height="78" rx="6" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
        </g>
      </svg>

      {/* Mood Atmosphere Overlays */}
      {isCool && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, rgba(28, 25, 23, 0.42) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
      {isGolden && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 42%, rgba(254, 240, 138, 0.36) 0%, rgba(16, 185, 129, 0.14) 70%)",
            pointerEvents: "none",
          }}
        />
      )}
      {isDimmed && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backdropFilter: "blur(7px)",
            backgroundColor: "rgba(28, 25, 23, 0.56)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
