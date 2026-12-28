import React, { useId } from "react";
import { useCurrentFrame } from "remotion";

/**
 * Scene 1 Location: Storefront Window Close-Up Looking Out at Glowing Rival Shop Signboard
 */
export const RivalStreetWindowBackdrop: React.FC<{ panX?: number }> = ({
  panX = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const signPulse = 0.78 + Math.sin(frame * 0.25) * 0.2;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#E2E8F0", overflow: "hidden", zIndex: 0 }}>
      <svg width="1220" height="1920" viewBox="0 0 1220 1920" style={{ position: "absolute", left: -70 + panX }}>
        <defs>
          <linearGradient id={`${uid}-streetSky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="55%" stopColor="#FEF9C3" />
            <stop offset="100%" stopColor="#E2E8F0" />
          </linearGradient>
          <linearGradient id={`${uid}-woodTrim`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9A6334" />
            <stop offset="50%" stopColor="#C8915E" />
            <stop offset="100%" stopColor="#7C4D25" />
          </linearGradient>
        </defs>

        {/* Sunlit Exterior Street Across the Road */}
        <rect x="0" y="0" width="1220" height="1920" fill={`url(#${uid}-streetSky)`} />

        {/* Blurred Opposite Shopfront Silhouettes */}
        <rect x="40" y="290" width="1140" height="1220" rx="20" fill="#CBD5E1" opacity="0.55" />
        <rect x="80" y="340" width="480" height="1140" rx="14" fill="#94A3B8" opacity="0.35" />
        <rect x="610" y="340" width="540" height="1140" rx="14" fill="#94A3B8" opacity="0.4" />

        {/* Glowing Rival Shop Signboard Visible Through Glass Door */}
        <g transform="translate(640 430)" opacity={signPulse}>
          <rect x="-18" y="-18" width="480" height="176" rx="28" fill="#EF4444" opacity="0.28" />
          <rect x="0" y="0" width="444" height="140" rx="22" fill="#DC2626" stroke="#FFFFFF" strokeWidth="6" />
          <text
            x="222"
            y="62"
            textAnchor="middle"
            fill="#FEF08A"
            fontSize="42"
            fontWeight="900"
            letterSpacing="3"
            fontFamily="sans-serif"
          >
            SALE
          </text>
          <text
            x="222"
            y="108"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="30"
            fontWeight="900"
            letterSpacing="2"
            fontFamily="sans-serif"
          >
            DISCOUNT
          </text>
        </g>

        {/* Glass Storefront Mullions & Glare */}
        <rect x="0" y="0" width="1220" height="140" fill="#1E293B" />
        <rect x="30" y="140" width="24" height="1780" fill="#475569" />
        <rect x="595" y="140" width="22" height="1780" fill="#475569" />
        <rect x="1150" y="140" width="28" height="1780" fill={`url(#${uid}-woodTrim)`} />
        <polygon points="100,140 310,140 40,1920 -120,1920" fill="#FFFFFF" opacity="0.24" />
      </svg>
    </div>
  );
};

/**
 * Scene 2 Location: Bright Editorial Slate-Coral Split-Screen Motion Graphic Canvas (NO Characters)
 */
export const EditorialMistakesBackdrop: React.FC = () => {
  const uid = useId().replace(/:/g, "");

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", zIndex: 0 }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`${uid}-editorialBg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF1F2" />
            <stop offset="50%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#FEE2E2" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1920" fill={`url(#${uid}-editorialBg)`} />
        {/* Clean Editorial Diagonal Divider & Subtle Grid */}
        <polygon points="0,0 1080,0 1080,820 0,960" fill="#F1F5F9" opacity="0.7" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 160} x2="1080" y2={i * 160} stroke="#E2E8F0" strokeWidth="2" />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`v-${i}`} x1={i * 180} y1="0" x2={i * 180} y2="1920" stroke="#E2E8F0" strokeWidth="2" />
        ))}
      </svg>
    </div>
  );
};

/**
 * Scene 3 Location: Angled Side-Perspective Display Counter + Golden Spotlight Cone
 */
export const SideAngleCounterBackdrop: React.FC = () => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const shimmer = 0.85 + Math.sin(frame * 0.12) * 0.15;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1E293B", overflow: "hidden", zIndex: 0 }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`${uid}-sideWall`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id={`${uid}-goldCone`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1920" fill={`url(#${uid}-sideWall)`} />

        {/* Perspective Acoustic Wood Slats Along Right Angled Wall */}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect
            key={i}
            x={360 + i * 54}
            y="180"
            width="24"
            height="1350"
            rx="4"
            fill="#9A6334"
            opacity="0.32"
          />
        ))}

        {/* Angled Illuminated Product Display Case */}
        <polygon points="480,450 1080,380 1080,980 480,910" fill="#1E293B" stroke="#38BDF8" strokeWidth="4" opacity="0.72" />
        <line x1="510" y1="680" x2="1060" y2="660" stroke="#7DD3FC" strokeWidth="5" opacity="0.55" />

        {/* Warm Golden Spotlight Cone Centered on Salesman Hero */}
        <polygon points="450,80 730,80 990,1750 190,1750" fill={`url(#${uid}-goldCone)`} opacity={shimmer} />
      </svg>
    </div>
  );
};

/**
 * Scene 5 Location: Bright Emerald-Gold Showroom Checkout / Happy Handshake Zone
 * (Distinct section: potted fiddle-leaf plant, glass display wall, warm bokeh lights)
 */
export const CheckoutZoneBackdrop: React.FC<{ panX?: number }> = ({
  panX = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const bokehDrift = Math.sin(frame * 0.08) * 12;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#ECFDF5", overflow: "hidden", zIndex: 0 }}>
      <svg width="1220" height="1920" viewBox="0 0 1220 1920" style={{ position: "absolute", left: -70 + panX }}>
        <defs>
          <linearGradient id={`${uid}-checkoutBg`} x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="48%" stopColor="#ECFDF5" />
            <stop offset="100%" stopColor="#D1FAE5" />
          </linearGradient>
          <linearGradient id={`${uid}-glassGlow`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1220" height="1920" fill={`url(#${uid}-checkoutBg)`} />

        {/* Architectural Checkout Wall & Emerald Glass Display */}
        <rect x="110" y="260" width="980" height="1180" rx="28" fill="#FFFFFF" opacity="0.6" stroke="#A7F3D0" strokeWidth="5" />
        <rect x="740" y="340" width="310" height="720" rx="18" fill={`url(#${uid}-glassGlow)`} stroke="#10B981" strokeWidth="4" />

        {/* Checkout Trophy / Brand Trust Emblem */}
        <rect x="780" y="420" width="230" height="140" rx="16" fill="#065F46" />
        <text x="895" y="485" textAnchor="middle" fill="#FDE047" fontSize="26" fontWeight="900" fontFamily="sans-serif">
          100% GENUINE
        </text>
        <text x="895" y="524" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="800" fontFamily="sans-serif">
          INSTANT CARE
        </text>

        {/* Potted Fiddle-Leaf Plant Grounded Behind Marble Counter Top */}
        <g transform="translate(88 1245)">
          <ellipse cx="64" cy="40" rx="46" ry="70" fill="#15803D" stroke="#111827" strokeWidth="4" />
          <ellipse cx="18" cy="90" rx="40" ry="58" transform="rotate(-24 18 90)" fill="#16A34A" stroke="#111827" strokeWidth="4" />
          <ellipse cx="110" cy="95" rx="40" ry="58" transform="rotate(24 110 95)" fill="#22C55E" stroke="#111827" strokeWidth="4" />
          <rect x="28" y="135" width="72" height="110" rx="10" fill="#B45309" stroke="#111827" strokeWidth="4" />
        </g>

        {/* Warm Golden Bokeh Orbs */}
        <circle cx={260 + bokehDrift} cy="420" r="90" fill="#FDE68A" opacity="0.45" />
        <circle cx={640 - bokehDrift} cy="340" r="65" fill="#FBBF24" opacity="0.32" />
        <circle cx={980 + bokehDrift * 0.5} cy="780" r="78" fill="#6EE7B7" opacity="0.38" />
      </svg>
    </div>
  );
};

/**
 * Scene 6 Location: Clean Bright Modern Studio End-Card (NO Cluttered Shop Shelves)
 */
export const StudioSunburstEndBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const angle = (frame * 0.5) % 360;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(160deg, #FFFBEB 0%, #ECFDF5 55%, #FEF9C3 100%)",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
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
            "repeating-conic-gradient(from 0deg, rgba(250, 204, 21, 0.24) 0deg 10deg, rgba(16, 185, 129, 0.08) 10deg 20deg)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      {/* Clean Studio Ground Horizon Band */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 410,
          background: "linear-gradient(180deg, #F8FAFC 0%, #E2E8F0 100%)",
          borderTop: "5px solid #111827",
        }}
      />
    </div>
  );
};
