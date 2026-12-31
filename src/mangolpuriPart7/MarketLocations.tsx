import React, { useId } from "react";
import { useCurrentFrame } from "remotion";

/**
 * Scene 1 Location: Wide Dusk-Lit Multi-Store Indian Bazaar Street
 * Edge-to-edge shops: MOBILE & TECH | FOOTWEAR | MEN'S APPAREL / GARMENTS | JEWELLERY | FURNITURE
 * Warm string lights, silhouettes of shoppers, brick/stone bazaar street.
 */
export const BazaarStreetBackdrop: React.FC = () => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const twinkle = 0.72 + Math.sin(frame * 0.22) * 0.25;
  const shopperShift = (frame * 1.4) % 90;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#141B29", overflow: "hidden", zIndex: 0 }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`${uid}-duskSky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="35%" stopColor="#1E3A4C" />
            <stop offset="65%" stopColor="#3B3347" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
          <linearGradient id={`${uid}-garmentGlow`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id={`${uid}-cobbleRoad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        {/* Warm Dusk Bazaar Sky */}
        <rect x="0" y="0" width="1080" height="1920" fill={`url(#${uid}-duskSky)`} />

        {/* Subtle Market Silhouettes & Rooflines */}
        <rect x="0" y="470" width="1080" height="1010" fill="#1E293B" />

        {/* Row of 5 Multi-Category Bazaar Shopfronts */}
        {/* 1. Far-Left: MOBILE & TECH */}
        <g transform="translate(8 530)">
          <rect x="0" y="0" width="196" height="920" rx="8" fill="#1E3A4C" stroke="#0F172A" strokeWidth="4" />
          <rect x="8" y="16" width="180" height="72" rx="8" fill="#0284C7" stroke="#7DD3FC" strokeWidth="3" />
          <text x="98" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily="sans-serif">
            MOBILE &
          </text>
          <text x="98" y="70" textAnchor="middle" fill="#BAE6FD" fontSize="18" fontWeight="900" fontFamily="sans-serif">
            TECH
          </text>
          <rect x="20" y="120" width="156" height="420" rx="8" fill="#0F4C5C" stroke="#38BDF8" strokeWidth="3" />
          <rect x="42" y="210" width="44" height="76" rx="6" fill="#38BDF8" opacity="0.6" />
          <rect x="106" y="210" width="44" height="76" rx="6" fill="#FBBF24" opacity="0.6" />
        </g>

        {/* 2. Mid-Left: FOOTWEAR */}
        <g transform="translate(208 510)">
          <rect x="0" y="0" width="196" height="940" rx="8" fill="#3B2414" stroke="#0F172A" strokeWidth="4" />
          <rect x="8" y="16" width="180" height="72" rx="8" fill="#EA580C" stroke="#FDE68A" strokeWidth="3" />
          <text x="98" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="900" fontFamily="sans-serif">
            FOOTWEAR
          </text>
          <rect x="20" y="120" width="156" height="440" rx="8" fill="#5C3A21" stroke="#F59E0B" strokeWidth="3" />
          {[190, 310, 430].map((sy, idx) => (
            <line key={idx} x1="30" y1={sy} x2="166" y2={sy} stroke="#FDE68A" strokeWidth="4" opacity="0.65" />
          ))}
        </g>

        {/* 4. Mid-Right: JEWELLERY */}
        <g transform="translate(676 510)">
          <rect x="0" y="0" width="196" height="940" rx="8" fill="#4C1D24" stroke="#0F172A" strokeWidth="4" />
          <rect x="8" y="16" width="180" height="72" rx="8" fill="#B45309" stroke="#FDE68A" strokeWidth="3" />
          <text x="98" y="60" textAnchor="middle" fill="#FEF08A" fontSize="20" fontWeight="900" fontFamily="sans-serif">
            JEWELLERY
          </text>
          <rect x="20" y="120" width="156" height="440" rx="8" fill="#7F1D1D" stroke="#FBBF24" strokeWidth="3" />
          <circle cx="98" cy="300" r="38" fill="#FDE68A" opacity="0.32" />
        </g>

        {/* 5. Far-Right: FURNITURE */}
        <g transform="translate(876 530)">
          <rect x="0" y="0" width="196" height="920" rx="8" fill="#14332C" stroke="#0F172A" strokeWidth="4" />
          <rect x="8" y="16" width="180" height="72" rx="8" fill="#0F766E" stroke="#A7F3D0" strokeWidth="3" />
          <text x="98" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900" fontFamily="sans-serif">
            FURNITURE
          </text>
          <rect x="20" y="120" width="156" height="420" rx="8" fill="#064E3B" stroke="#6EE7B7" strokeWidth="3" />
          <rect x="44" y="340" width="108" height="60" rx="10" fill="#D97706" opacity="0.65" />
        </g>

        {/* 3. CENTER HERO HIGHLIGHTED SHOP: MEN'S APPAREL / GARMENTS */}
        <g transform="translate(402 470)">
          {/* Warm Golden Aura */}
          <rect x="-12" y="-12" width="300" height="995" rx="16" fill="#F59E0B" opacity="0.24" />
          <rect x="0" y="0" width="276" height="980" rx="12" fill="#2A180D" stroke="#FDE68A" strokeWidth="5" />
          {/* Glowing Signboard */}
          <rect x="10" y="18" width="256" height="94" rx="12" fill="#1E3A8A" stroke="#FFD43B" strokeWidth="4" />
          <text x="138" y="57" textAnchor="middle" fill="#FFD43B" fontSize="23" fontWeight="900" fontFamily="sans-serif">
            MEN&apos;S APPAREL
          </text>
          <text x="138" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="25" fontWeight="900" letterSpacing="2" fontFamily="sans-serif">
            GARMENTS
          </text>

          {/* Bright Lit Glass Storefront & Pant Racks Visible Inside */}
          <rect x="22" y="136" width="232" height="610" rx="10" fill={`url(#${uid}-garmentGlow)`} stroke="#FDE68A" strokeWidth="4" />
          <rect x="34" y="150" width="208" height="585" rx="6" fill="#5C3A21" opacity="0.72" />
          {/* Glowing Entrance Glass Doorway */}
          <rect x="74" y="340" width="128" height="395" rx="8" fill="#E6D5C3" opacity="0.88" stroke="#111827" strokeWidth="4" />
          <rect x="44" y="210" width="188" height="10" fill="#FDE68A" />
          {[56, 86, 116, 146, 176, 206].map((px, idx) => (
            <rect key={idx} x={px} y="220" width="20" height="72" rx="3" fill={idx % 2 === 0 ? "#1E3A8A" : "#334155"} stroke="#111827" strokeWidth="2" />
          ))}
        </g>

        {/* Bazaar Paved Street Floor */}
        <rect x="0" y="1410" width="1080" height="510" fill={`url(#${uid}-cobbleRoad)`} stroke="#0F172A" strokeWidth="5" />
        {/* Warm Light Pool Spilling Out of Garment Shop Onto Street */}
        <ellipse cx="540" cy="1475" rx="220" ry="52" fill="#FDE68A" opacity="0.32" />

        {/* Silhouettes of Walking Bazaar Shoppers */}
        <g opacity="0.45" fill="#0F172A">
          <g transform={`translate(${90 + shopperShift} 1260)`}>
            <circle cx="30" cy="24" r="18" />
            <rect x="12" y="46" width="36" height="86" rx="12" />
          </g>
          <g transform={`translate(${890 - shopperShift * 0.8} 1275)`}>
            <circle cx="30" cy="24" r="18" />
            <rect x="12" y="46" width="36" height="82" rx="12" />
          </g>
        </g>

        {/* Warm Overhead Bazaar Fairy String Lights */}
        <path d="M-20 430 Q270 500 540 435 Q810 500 1100 430" stroke="#0F172A" strokeWidth="4" fill="none" />
        {Array.from({ length: 15 }).map((_, i) => {
          const lx = 35 + i * 72;
          const ly = 446 + Math.sin((i / 14) * Math.PI * 2) * 28;
          return (
            <g key={i} opacity={i % 2 === 0 ? twinkle : 1.5 - twinkle * 0.5}>
              <circle cx={lx} cy={ly} r="14" fill="#FDE68A" opacity="0.35" />
              <circle cx={lx} cy={ly} r="6.5" fill="#FFD43B" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Scenes 2 & 3 Location: Rich Wood-and-Glass Men's Apparel Showroom
 * Acoustic wood slats (#5C3A21/#8B5A2B), deep teal walls (#1E3A4C), hung trouser racks,
 * glowing market glass exit door on left, warm golden spotlights (#FDE68A).
 */
export const GarmentShowroomBackdrop: React.FC<{
  panX?: number;
  tensionTint?: boolean;
}> = ({ panX = 0, tensionTint = false }) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const spotPulse = 0.3 + Math.sin(frame * 0.08) * 0.04;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1E3A4C", overflow: "hidden", zIndex: 0 }}>
      <svg
        width="1260"
        height="1920"
        viewBox="0 0 1260 1920"
        style={{ position: "absolute", left: -90 + panX, top: 0 }}
      >
        <defs>
          <linearGradient id={`${uid}-tealWall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="55%" stopColor="#0F4C5C" />
            <stop offset="100%" stopColor="#162A38" />
          </linearGradient>
          <linearGradient id={`${uid}-woodSlats`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5C3A21" />
            <stop offset="50%" stopColor="#8B5A2B" />
            <stop offset="100%" stopColor="#4A2E1A" />
          </linearGradient>
          <linearGradient id={`${uid}-spotCone`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1260" height="1560" fill={`url(#${uid}-tealWall)`} />
        <rect x="0" y="0" width="1260" height="145" fill="#0F172A" />
        <rect x="0" y="144" width="1260" height="7" fill="#FDE68A" opacity="0.8" />

        {/* Left Glowing Market Glass Entrance Door (Customer Walkout Target) */}
        <g transform="translate(48 220)">
          <rect x="0" y="0" width="290" height="1280" rx="10" fill="#E6D5C3" opacity="0.78" stroke="#3B2414" strokeWidth="10" />
          <circle cx="95" cy="480" r="70" fill="#FDE68A" opacity="0.45" />
          <circle cx="215" cy="610" r="90" fill="#F59E0B" opacity="0.24" />
          <line x1="145" y1="0" x2="145" y2="1280" stroke="#3B2414" strokeWidth="6" />
          <rect x="120" y="750" width="9" height="170" rx="4" fill="#D97706" />
          <rect x="160" y="750" width="9" height="170" rx="4" fill="#D97706" />
        </g>

        {/* Warm Acoustic Wood Slats Wall */}
        <rect x="375" y="190" width="840" height="1320" rx="14" fill="#2A180D" />
        {Array.from({ length: 26 }).map((_, i) => (
          <rect key={i} x={392 + i * 31} y="204" width="18" height="1290" rx="3" fill={`url(#${uid}-woodSlats)`} />
        ))}

        {/* Illuminated Apparel Wall Display Header */}
        <rect x="440" y="255" width="710" height="82" rx="12" fill="#0F172A" stroke="#FDE68A" strokeWidth="3.5" />
        <text x="795" y="308" textAnchor="middle" fill="#FDE68A" fontSize="34" fontWeight="900" letterSpacing="5" fontFamily="sans-serif">
          FORMAL & CHINO TROUSERS
        </text>

        {/* Rack 1: Neatly Hung Trousers / Pants Behind Showroom */}
        <g transform="translate(440 410)">
          <rect x="0" y="0" width="710" height="360" rx="14" fill="#162A38" opacity="0.86" stroke="#8B5A2B" strokeWidth="5" />
          <rect x="18" y="24" width="674" height="10" rx="5" fill="#FDE68A" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((p) => {
            const colors = ["#1E3A8A", "#334155", "#78350F", "#0F766E", "#1E293B", "#A16207", "#1E3A8A", "#475569"];
            const px = 42 + p * 82;
            return (
              <g key={p} transform={`translate(${px} 34)`}>
                <rect x="18" y="0" width="22" height="14" rx="3" fill="#D97706" />
                <rect x="2" y="14" width="54" height="275" rx="6" fill={colors[p % colors.length]} stroke="#111827" strokeWidth="3" />
                <line x1="29" y1="95" x2="29" y2="285" stroke="#0F172A" strokeWidth="3" />
              </g>
            );
          })}
        </g>

        {/* Rack 2: Folded Trouser Stacks & Amber LED Strip */}
        <g transform="translate(440 835)">
          <rect x="0" y="0" width="710" height="230" rx="12" fill="#2A180D" stroke="#8B5A2B" strokeWidth="4" />
          <rect x="14" y="12" width="682" height="6" rx="3" fill="#FDE68A" />
          {[0, 1, 2, 3].map((s) => (
            <g key={s} transform={`translate(${38 + s * 168} 48)`}>
              <rect x="0" y="96" width="128" height="32" rx="6" fill="#1E3A8A" stroke="#111827" strokeWidth="3" />
              <rect x="4" y="64" width="120" height="32" rx="6" fill="#8B5A2B" stroke="#111827" strokeWidth="3" />
              <rect x="8" y="32" width="112" height="32" rx="6" fill="#334155" stroke="#111827" strokeWidth="3" />
              <rect x="12" y="0" width="104" height="32" rx="6" fill="#E6D5C3" stroke="#111827" strokeWidth="3" />
            </g>
          ))}
        </g>

        {/* Warm Recessed Spotlights */}
        {[260, 630, 960].map((lx, i) => (
          <g key={i}>
            <rect x={lx - 24} y="146" width="48" height="26" rx="8" fill="#0F172A" />
            <ellipse cx={lx} cy="172" rx="16" ry="5" fill="#FDE68A" />
            <polygon points={`${lx - 18},172 ${lx + 18},172 ${lx + 240},1520 ${lx - 240},1520`} fill={`url(#${uid}-spotCone)`} opacity={spotPulse} />
          </g>
        ))}
      </svg>

      {/* Ambient Edge Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 48%, transparent 45%, rgba(15, 23, 42, 0.42) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Scene 3 Tension Vignette Applied Strictly on Background */}
      {tensionTint && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at 50% 48%, rgba(220, 38, 38, 0.14) 24%, rgba(15, 23, 42, 0.54) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

/**
 * Scene 4 Location: Angled Apparel Counter Spotlight View
 */
export const GarmentSpotlightBackdrop: React.FC = () => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const shimmer = 0.88 + Math.sin(frame * 0.12) * 0.12;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#162A38", overflow: "hidden", zIndex: 0 }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`${uid}-angWall`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id={`${uid}-goldSpotlight`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1920" fill={`url(#${uid}-angWall)`} />

        {/* Acoustic Wood Slats Along Right Angled Garment Wall */}
        <rect x="300" y="160" width="780" height="1360" fill="#2A180D" />
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={318 + i * 48} y="180" width="24" height="1320" rx="4" fill="#5C3A21" opacity="0.82" />
        ))}

        {/* Angled Illuminated Garment Rack Display */}
        <polygon points="440,380 1080,310 1080,960 440,890" fill="#0F172A" stroke="#FDE68A" strokeWidth="4" opacity="0.86" />
        <line x1="470" y1="540" x2="1050" y2="510" stroke="#FDE68A" strokeWidth="6" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={530 + i * 100} y={530 - i * 4} width="56" height="240" rx="6" fill={i % 2 === 0 ? "#1E3A8A" : "#8B5A2B"} stroke="#111827" strokeWidth="3" />
        ))}

        <rect x="0" y="0" width="1080" height="1920" fill="#0F172A" opacity="0.45" />
        <polygon points="440,80 720,80 990,1750 180,1750" fill={`url(#${uid}-goldSpotlight)`} opacity={shimmer} />
      </svg>
    </div>
  );
};

/**
 * Scene 5 Lower-Right Split Panel: Teal Garment Shelves
 */
export const GarmentSplitPanelBackdrop: React.FC = () => {
  const uid = useId().replace(/:/g, "");
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#0F4C5C", overflow: "hidden", zIndex: 0 }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id={`${uid}-splitTeal`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="100%" stopColor="#162A38" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="1080" height="1920" fill={`url(#${uid}-splitTeal)`} />
        <rect x="420" y="790" width="660" height="750" fill="#2A180D" />
        {Array.from({ length: 14 }).map((_, i) => (
          <rect key={i} x={436 + i * 46} y="810" width="20" height="720" rx="3" fill="#5C3A21" />
        ))}
        <rect x="48" y="1020" width="420" height="16" rx="4" fill="#8B5A2B" stroke="#111827" strokeWidth="3" />
        <rect x="48" y="1036" width="420" height="5" fill="#FDE68A" opacity="0.85" />
        <rect x="78" y="968" width="118" height="50" rx="6" fill="#1E3A8A" stroke="#111827" strokeWidth="3" />
        <rect x="86" y="924" width="104" height="44" rx="6" fill="#E6D5C3" stroke="#111827" strokeWidth="3" />
        <rect x="230" y="968" width="118" height="50" rx="6" fill="#334155" stroke="#111827" strokeWidth="3" />
      </svg>
    </div>
  );
};

/**
 * Scene 6 Location: Cozy Showroom Billing Corner w/ Warm Amber Pendant Lights & Folded Trouser Stacks
 */
export const BillingCornerBackdrop: React.FC<{ panX?: number }> = ({
  panX = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#1E3A4C", overflow: "hidden", zIndex: 0 }}>
      <svg width="1220" height="1920" viewBox="0 0 1220 1920" style={{ position: "absolute", left: -70 + panX }}>
        <defs>
          <linearGradient id={`${uid}-billWall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="50%" stopColor="#0F4C5C" />
            <stop offset="100%" stopColor="#162A38" />
          </linearGradient>
          <linearGradient id={`${uid}-pendGlow`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1220" height="1920" fill={`url(#${uid}-billWall)`} />
        <rect x="85" y="250" width="1050" height="1280" rx="22" fill="#E6D5C3" opacity="0.14" stroke="#8B5A2B" strokeWidth="6" />
        <rect x="115" y="275" width="440" height="1240" rx="12" fill="#2A180D" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={130 + i * 35} y="290" width="18" height="1210" rx="3" fill="#8B5A2B" />
        ))}

        {/* Folded Trouser Stacks Cabinet on Right */}
        <rect x="750" y="510" width="330" height="760" rx="18" fill="#064E3B" opacity="0.55" stroke="#FDE68A" strokeWidth="4" />
        {[690, 910, 1130].map((sy, idx) => (
          <g key={idx}>
            <rect x="764" y={sy} width="302" height="12" fill="#5C3A21" />
            <rect x="788" y={sy - 36} width="110" height="34" rx="5" fill="#1E3A8A" stroke="#111827" strokeWidth="3" />
            <rect x="794" y={sy - 70} width="98" height="34" rx="5" fill="#E6D5C3" stroke="#111827" strokeWidth="3" />
            <rect x="926" y={sy - 38} width="116" height="36" rx="5" fill="#8B5A2B" stroke="#111827" strokeWidth="3" />
          </g>
        ))}

        {/* Warm Amber Pendant Lights */}
        {[340, 810].map((px, i) => (
          <g key={i}>
            <line x1={px} y1="0" x2={px} y2="230" stroke="#111827" strokeWidth="5" />
            <path d={`M${px - 42} 230 H${px + 42} L${px + 26} 196 H${px - 26} Z`} fill="#D97706" stroke="#111827" strokeWidth="3.5" />
            <ellipse cx={px} cy="232" rx="34" ry="8" fill="#FDE68A" />
            <polygon points={`${px - 34},232 ${px + 34},232 ${px + 220},1520 ${px - 220},1520`} fill={`url(#${uid}-pendGlow)`} />
          </g>
        ))}
      </svg>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 48%, transparent 45%, rgba(15, 23, 42, 0.44) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Scene 7 Location: Deep Emerald & Warm Gold Radial Backdrop Layered Over Blurred Glowing Bazaar Bokeh
 */
export const MarketEndCardBackdrop: React.FC = () => {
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
      {/* Soft Blurred Glowing Market-Street Bokeh */}
      <div
        style={{
          position: "absolute",
          inset: -24,
          filter: "blur(14px)",
          opacity: 0.34,
        }}
      >
        <BazaarStreetBackdrop />
      </div>

      {/* Emerald & Warm Gold Radial Rays */}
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

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(circle at 50% 45%, transparent 36%, rgba(15, 23, 42, 0.58) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
