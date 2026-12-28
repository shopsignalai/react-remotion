import React, { useId } from "react";
import { useCurrentFrame } from "remotion";
import { Showroom25DBackdrop } from "./Showroom25DBackdrop";

/**
 * Scene 1 Location: Storefront Entrance With Warm Wooden Shelving + Glass Doors
 * Looking Out at Glowing Rival "SALE / DISCOUNT" Shop Signboard
 */
export const RivalStreetWindowBackdrop: React.FC<{ panX?: number }> = ({
  panX = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const signPulse = 0.8 + Math.sin(frame * 0.25) * 0.18;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1E3A4C", overflow: "hidden", zIndex: 0 }}>
      <svg width="1220" height="1920" viewBox="0 0 1220 1920" style={{ position: "absolute", left: -70 + panX }}>
        <defs>
          <linearGradient id={`${uid}-streetWarm`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="36%" stopColor="#3B4F5E" />
            <stop offset="68%" stopColor="#D6BFA9" />
            <stop offset="100%" stopColor="#8E7B68" />
          </linearGradient>
          <linearGradient id={`${uid}-woodShelf`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5C3A21" />
            <stop offset="50%" stopColor="#8B5A2B" />
            <stop offset="100%" stopColor="#4A2E1A" />
          </linearGradient>
          <linearGradient id={`${uid}-spotWarm`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Warm Sunlit Street & Opposite Shopfront Silhouettes Seen Through Glass */}
        <rect x="0" y="0" width="1220" height="1920" fill={`url(#${uid}-streetWarm)`} />
        <rect x="190" y="290" width="840" height="1220" rx="18" fill="#2A3A47" opacity="0.48" />

        {/* Glowing Rival Shop Signboard Across Street */}
        <g transform="translate(595 430)" opacity={signPulse}>
          <rect x="-18" y="-18" width="460" height="176" rx="28" fill="#EF4444" opacity="0.34" />
          <rect x="0" y="0" width="424" height="140" rx="22" fill="#B91C1C" stroke="#FDE68A" strokeWidth="5" />
          <text
            x="212"
            y="62"
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="42"
            fontWeight="900"
            letterSpacing="3"
            fontFamily="sans-serif"
          >
            SALE
          </text>
          <text
            x="212"
            y="108"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="29"
            fontWeight="900"
            letterSpacing="2"
            fontFamily="sans-serif"
          >
            DISCOUNT
          </text>
        </g>

        {/* Left & Right Interior Warm Wood Shelving Flanking the Entrance */}
        <rect x="0" y="140" width="165" height="1420" fill="#2A180D" />
        {[340, 620, 900].map((sy, idx) => (
          <g key={`ls-${idx}`}>
            <rect x="16" y={sy} width="134" height="16" rx="4" fill={`url(#${uid}-woodShelf)`} />
            <rect x="28" y={sy - 64} width="46" height="64" rx="6" fill="#0F4C5C" stroke="#111827" strokeWidth="3" />
            <rect x="86" y={sy - 52} width="46" height="52" rx="6" fill="#D97706" stroke="#111827" strokeWidth="3" />
          </g>
        ))}

        <rect x="1030" y="140" width="190" height="1420" fill="#2A180D" />
        {[340, 620, 900].map((sy, idx) => (
          <g key={`rs-${idx}`}>
            <rect x="1044" y={sy} width="144" height="16" rx="4" fill={`url(#${uid}-woodShelf)`} />
            <rect x="1056" y={sy - 68} width="52" height="68" rx="6" fill="#1E3A4C" stroke="#111827" strokeWidth="3" />
            <rect x="1120" y={sy - 54} width="46" height="54" rx="6" fill="#E6D5C3" stroke="#111827" strokeWidth="3" />
          </g>
        ))}

        {/* Architectural Header + Bronze Mullions + Warm Ceiling Glow */}
        <rect x="0" y="0" width="1220" height="148" fill="#0F172A" />
        <rect x="165" y="148" width="20" height="1420" fill="#3B2414" />
        <rect x="595" y="148" width="18" height="1420" fill="#3B2414" />
        <rect x="1012" y="148" width="20" height="1420" fill="#3B2414" />
        <polygon points="210,148 390,148 150,1520 0,1520" fill="#FDE68A" opacity="0.14" />
        <polygon points="480,148 720,148 880,1520 320,1520" fill={`url(#${uid}-spotWarm)`} />
      </svg>

      {/* Edge Vignette for Depth */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 48% 48%, transparent 45%, rgba(15, 23, 42, 0.45) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Scene 2 Location: Softly Blurred Deep-Teal / Warm-Wood Showroom Behind Dark Translucent Scrim
 * (Zero plain white void — crisp red ❌ cards float over rich blurred retail depth)
 */
export const EditorialMistakesBackdrop: React.FC = () => {
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#0F172A", overflow: "hidden", zIndex: 0 }}>
      <div
        style={{
          position: "absolute",
          inset: -24,
          filter: "blur(9px)",
          transform: "scale(1.06)",
        }}
      >
        <Showroom25DBackdrop panX={-18} mood="tension" />
      </div>

      {/* Dark Translucent Scrim (rgba(15, 23, 42, 0.55)) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(15, 23, 42, 0.55)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Scene 3 Location: Wood-and-Glass TV Display Wall w/ Golden Spotlight Cone
 */
export const SideAngleCounterBackdrop: React.FC = () => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const shimmer = 0.88 + Math.sin(frame * 0.12) * 0.12;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#162A38", overflow: "hidden", zIndex: 0 }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`${uid}-sideTealWall`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="55%" stopColor="#0F4C5C" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id={`${uid}-goldCone`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={`${uid}-sideTvScreen`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill={`url(#${uid}-sideTealWall)`} />

        {/* Rich Acoustic Wood Slats (#5C3A21 / #8B5A2B) Behind Glass TV Wall */}
        <rect x="280" y="160" width="800" height="1360" fill="#2A180D" />
        {Array.from({ length: 16 }).map((_, i) => (
          <rect
            key={i}
            x={300 + i * 48}
            y="180"
            width="24"
            height="1320"
            rx="4"
            fill={i % 2 === 0 ? "#8B5A2B" : "#5C3A21"}
            opacity="0.72"
          />
        ))}

        {/* Angled Wood-and-Glass TV & Phone Display Case */}
        <polygon points="440,360 1080,290 1080,980 440,910" fill="#0F172A" stroke="#FDE68A" strokeWidth="4" opacity="0.88" />
        <polygon points="470,395 1050,330 1050,650 470,635" fill={`url(#${uid}-sideTvScreen)`} opacity="0.78" />
        <line x1="470" y1="775" x2="1050" y2="795" stroke="#FDE68A" strokeWidth="5" opacity="0.7" />
        <rect x="540" y="690" width="46" height="78" rx="8" fill="#38BDF8" stroke="#111827" strokeWidth="3" />
        <rect x="640" y="688" width="46" height="78" rx="8" fill="#F59E0B" stroke="#111827" strokeWidth="3" />
        <rect x="740" y="686" width="54" height="80" rx="8" fill="#E6D5C3" stroke="#111827" strokeWidth="3" />

        {/* Ambient Dark Scrim Keeping Focus on Salesman */}
        <rect x="0" y="0" width="1080" height="1920" fill="#0F172A" opacity="0.42" />

        {/* Warm Golden Recessed Spotlight Cone Centered on Salesman */}
        <polygon points="470,80 750,80 1010,1750 210,1750" fill={`url(#${uid}-goldCone)`} opacity={shimmer} />
      </svg>
    </div>
  );
};

/**
 * Scene 4 Lower-Right Split Panel: Side-Angle Deep-Teal Showroom Counter & Glowing Shelves
 */
export const SplitPanelCounterBackdrop: React.FC = () => {
  const uid = useId().replace(/:/g, "");

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#0F4C5C", overflow: "hidden", zIndex: 0 }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`${uid}-splitTeal`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="55%" stopColor="#0F4C5C" />
            <stop offset="100%" stopColor="#162A38" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill={`url(#${uid}-splitTeal)`} />

        {/* Warm Wood Slats + Illuminated Smartphone Shelves in Lower-Right Panel */}
        <rect x="420" y="800" width="660" height="750" fill="#2A180D" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={436 + i * 46} y="820" width="20" height="720" rx="3" fill="#5C3A21" />
        ))}

        {/* Illuminated Display Shelf w/ Smartphones & LED Strip */}
        <rect x="40" y="1010" width="430" height="16" rx="4" fill="#8B5A2B" stroke="#111827" strokeWidth="3" />
        <rect x="40" y="1026" width="430" height="5" fill="#FDE68A" opacity="0.85" />
        <rect x="75" y="918" width="48" height="84" rx="9" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
        <rect x="155" y="924" width="48" height="78" rx="9" fill="#0F172A" stroke="#FBBF24" strokeWidth="3" />
        <rect x="240" y="930" width="76" height="72" rx="8" fill="#E6D5C3" stroke="#111827" strokeWidth="3" />
      </svg>
    </div>
  );
};

/**
 * Scene 5 Location: Cozy Showroom Checkout / Lounge Corner
 * (Warm beige-wood walls, deep teal glass cabinets, amber pendant lights, indoor plants)
 */
export const CheckoutZoneBackdrop: React.FC<{ panX?: number }> = ({
  panX = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const bokehDrift = Math.sin(frame * 0.08) * 10;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1E3A4C", overflow: "hidden", zIndex: 0 }}>
      <svg width="1220" height="1920" viewBox="0 0 1220 1920" style={{ position: "absolute", left: -70 + panX }}>
        <defs>
          <linearGradient id={`${uid}-loungeWall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="45%" stopColor="#0F4C5C" />
            <stop offset="100%" stopColor="#162A38" />
          </linearGradient>
          <linearGradient id={`${uid}-pendantBeam`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-cabinetGlow`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#064E3B" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1220" height="1920" fill={`url(#${uid}-loungeWall)`} />

        {/* Warm Cream-Beige & Wood Architectural Feature Panel */}
        <rect x="90" y="250" width="1040" height="1280" rx="22" fill="#E6D5C3" opacity="0.16" stroke="#8B5A2B" strokeWidth="6" />
        <rect x="115" y="275" width="440" height="1240" rx="12" fill="#2A180D" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={130 + i * 35} y="290" width="18" height="1210" rx="3" fill="#8B5A2B" />
        ))}

        {/* Sleek Glass Display Cabinet on Right */}
        <rect x="750" y="510" width="330" height="720" rx="18" fill={`url(#${uid}-cabinetGlow)`} stroke="#FDE68A" strokeWidth="4" />
        {[770, 960, 1140].map((sy, idx) => (
          <g key={`cab-${idx}`}>
            <rect x="764" y={sy} width="302" height="10" fill="#5C3A21" />
            <rect x="790" y={sy - 54} width="64" height="54" rx="8" fill="#E6D5C3" stroke="#111827" strokeWidth="3" />
            <rect x="885" y={sy - 68} width="52" height="68" rx="8" fill="#0F172A" stroke="#FDE68A" strokeWidth="3" />
          </g>
        ))}

        {/* Checkout Brand Trust Plaque (Clearly Below Question 02 Card) */}
        <rect x="790" y="555" width="250" height="114" rx="16" fill="#064E3B" stroke="#FDE68A" strokeWidth="3" />
        <text x="915" y="606" textAnchor="middle" fill="#FDE68A" fontSize="25" fontWeight="900" fontFamily="sans-serif">
          100% GENUINE
        </text>
        <text x="915" y="644" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800" fontFamily="sans-serif">
          SERVICE & TRUST
        </text>

        {/* Warm Amber Pendant Lights Hanging From Ceiling */}
        {[350, 780].map((px, i) => (
          <g key={`pend-${i}`}>
            <line x1={px} y1="0" x2={px} y2="230" stroke="#111827" strokeWidth="5" />
            <path d={`M${px - 42} 230 H${px + 42} L${px + 26} 196 H${px - 26} Z`} fill="#D97706" stroke="#111827" strokeWidth="3.5" />
            <ellipse cx={px} cy="232" rx="34" ry="8" fill="#FDE68A" />
            <polygon points={`${px - 34},232 ${px + 34},232 ${px + 210},1520 ${px - 210},1520`} fill={`url(#${uid}-pendantBeam)`} />
          </g>
        ))}

        {/* Grounded Potted Fiddle-Leaf Plant Behind Counter Lip */}
        <g transform="translate(88 1245)">
          <ellipse cx="64" cy="40" rx="46" ry="70" fill="#15803D" stroke="#111827" strokeWidth="4" />
          <ellipse cx="18" cy="90" rx="40" ry="58" transform="rotate(-24 18 90)" fill="#16A34A" stroke="#111827" strokeWidth="4" />
          <ellipse cx="110" cy="95" rx="40" ry="58" transform="rotate(24 110 95)" fill="#22C55E" stroke="#111827" strokeWidth="4" />
          <rect x="28" y="135" width="72" height="110" rx="10" fill="#8B5A2B" stroke="#111827" strokeWidth="4" />
        </g>

        {/* Warm Amber Ambient Bokeh */}
        <circle cx={260 + bokehDrift} cy="420" r="85" fill="#FDE68A" opacity="0.24" />
        <circle cx={630 - bokehDrift} cy="360" r="65" fill="#FBBF24" opacity="0.2" />
      </svg>

      {/* Subtle Ambient Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 48%, transparent 44%, rgba(15, 23, 42, 0.45) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Scene 6 Location: Rich Deep Emerald & Warm Gold Radial Studio Backdrop
 * Layered Over Subtle Blurred Showroom Bokeh (Zero Glare, High Contrast)
 */
export const StudioSunburstEndBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const angle = (frame * 0.5) % 360;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(160deg, #064E3B 0%, #0F4C5C 52%, #0F172A 100%)",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {/* Subtle Blurred Showroom Bokeh Behind Studio Rays */}
      <div
        style={{
          position: "absolute",
          inset: -20,
          filter: "blur(12px)",
          opacity: 0.28,
        }}
      >
        <Showroom25DBackdrop panX={0} mood="emeraldGold" />
      </div>

      {/* Rich Emerald & Warm Gold Radial Rays */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "44%",
          width: 2400,
          height: 2400,
          marginLeft: -1200,
          marginTop: -1200,
          transform: `rotate(${angle}deg)`,
          background:
            "repeating-conic-gradient(from 0deg, rgba(251, 191, 36, 0.16) 0deg 10deg, rgba(16, 185, 129, 0.06) 10deg 20deg)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      {/* Ambient Edge Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, transparent 38%, rgba(15, 23, 42, 0.56) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
