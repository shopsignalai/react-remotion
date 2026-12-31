import React, { useId } from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * Rich, Full-Bleed Scene 1 Mobile Showroom Interior With Illuminated Glass Display
 * Wall, Acoustic Wood Slats (#5C3A21), Deep Teal Panels (#1E3A4C), & Warm Spotlights
 * Zero whiteout / zero plain white space; every SVG ID is useId()-scoped.
 */
export const MobileShowroomHookBackdrop: React.FC<{ panX?: number }> = ({
  panX = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const frame = useCurrentFrame();
  const glareX = interpolate((frame % 100) / 100, [0, 1], [-180, 1260]);
  const spotPulse = 0.32 + Math.sin(frame * 0.1) * 0.05;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#1E3A4C",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      <svg
        width="1240"
        height="1920"
        viewBox="0 0 1240 1920"
        style={{ position: "absolute", left: -80 + panX * 0.6, top: 0 }}
      >
        <defs>
          <linearGradient id={`${uid}-tealBg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="55%" stopColor="#0F4C5C" />
            <stop offset="100%" stopColor="#132533" />
          </linearGradient>
          <linearGradient id={`${uid}-woodSlat`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5C3A21" />
            <stop offset="50%" stopColor="#8B5A2B" />
            <stop offset="100%" stopColor="#4A2E1A" />
          </linearGradient>
          <linearGradient id={`${uid}-spotCone`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-tvScreen`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0B132B" />
            <stop offset="50%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0F766E" />
          </linearGradient>
        </defs>

        {/* Deep Teal Wall */}
        <rect x="0" y="0" width="1240" height="1920" fill={`url(#${uid}-tealBg)`} />

        {/* Architectural Dark Ceiling + Warm Amber Cove Trim */}
        <rect x="0" y="0" width="1240" height="145" fill="#0F172A" />
        <rect x="0" y="145" width="1240" height="8" fill="#FDE68A" opacity="0.8" />

        {/* Left & Right Acoustic Wood Slat Feature Walls */}
        <g>
          <rect x="30" y="160" width="260" height="1420" fill="#2A170D" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={`lw-${i}`}
              x={40 + i * 25}
              y={165}
              width="14"
              height="1410"
              rx="3"
              fill={`url(#${uid}-woodSlat)`}
            />
          ))}
        </g>

        <g>
          <rect x="950" y="160" width="260" height="1420" fill="#2A170D" />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={`rw-${i}`}
              x={960 + i * 25}
              y={165}
              width="14"
              height="1410"
              rx="3"
              fill={`url(#${uid}-woodSlat)`}
            />
          ))}
        </g>

        {/* Center Illuminated Smartphone & Tech Display Niche */}
        <g transform="translate(320 260)">
          <rect
            x="0"
            y="0"
            width="600"
            height="980"
            rx="24"
            fill="#111827"
            stroke="#8B5A2B"
            strokeWidth="8"
          />
          {/* LED Cove Strip Header */}
          <rect x="28" y="24" width="544" height="8" rx="4" fill="#38BDF8" opacity="0.85" />
          <rect x="34" y="48" width="532" height="170" rx="16" fill={`url(#${uid}-tvScreen)`} stroke="#38BDF8" strokeWidth="3" />
          <text
            x="300"
            y="124"
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="42"
            fontWeight="900"
            fontFamily="sans-serif"
            letterSpacing="2"
          >
            SMARTPHONES 5G
          </text>
          <text
            x="300"
            y="174"
            textAnchor="middle"
            fill="#E0F2FE"
            fontSize="24"
            fontWeight="700"
            fontFamily="sans-serif"
            letterSpacing="3"
          >
            ZERO DOWN PAYMENT · INSTANT DEMO
          </text>

          {/* 3 Illuminated Smartphone Display Shelves */}
          {[280, 500, 720].map((sy, sIdx) => (
            <g key={`shelf-${sIdx}`}>
              <rect x="30" y={sy + 125} width="540" height="14" rx="5" fill="#8B5A2B" />
              <rect x="36" y={sy + 120} width="528" height="4" rx="2" fill="#FDE68A" opacity="0.8" />
              {/* Smartphone Boxes & Demo Phones */}
              {[0, 1, 2, 3].map((pIdx) => {
                const px = 64 + pIdx * 124;
                const colors = ["#2563EB", "#0D9488", "#D97706", "#334155"];
                return (
                  <g key={`phone-${sIdx}-${pIdx}`} transform={`translate(${px} ${sy + 18})`}>
                    <rect
                      x="0"
                      y="0"
                      width="78"
                      height="102"
                      rx="10"
                      fill={colors[(pIdx + sIdx) % colors.length]}
                      stroke="#111827"
                      strokeWidth="3.5"
                    />
                    <rect x="10" y="12" width="58" height="72" rx="6" fill="#0F172A" />
                    <circle cx="24" cy="24" r="6" fill="#38BDF8" />
                    <circle cx="24" cy="40" r="6" fill="#60A5FA" />
                    <rect x="18" y="88" width="42" height="5" rx="2.5" fill="#E2E8F0" opacity="0.7" />
                  </g>
                );
              })}
            </g>
          ))}
        </g>

        {/* Glass Storefront Door Silhouette on Far Left Edge */}
        <rect x="18" y="290" width="210" height="1200" rx="12" fill="#C8B6A2" opacity="0.16" stroke="#FDE68A" strokeWidth="3" />

        {/* Sweeping Glass Reflection */}
        <polygon
          points={`${glareX},0 ${glareX + 110},0 ${glareX - 240},1550 ${glareX - 350},1550`}
          fill="#FFFFFF"
          opacity="0.045"
        />

        {/* Warm Recessed Ceiling Spotlights */}
        {[240, 620, 1000].map((cx, i) => (
          <g key={`spot-${i}`}>
            <ellipse cx={cx} cy="138" rx="34" ry="12" fill="#0F172A" stroke="#FDE68A" strokeWidth="2.5" />
            <ellipse cx={cx} cy="141" rx="22" ry="7" fill="#FDE68A" />
            <polygon
              points={`${cx - 24},145 ${cx + 24},145 ${cx + 220},1380 ${cx - 220},1380`}
              fill={`url(#${uid}-spotCone)`}
              opacity={spotPulse}
            />
          </g>
        ))}
      </svg>

      {/* Soft Architectural Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, rgba(0,0,0,0) 44%, rgba(15, 23, 42, 0.44) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Illuminated Glass Smartphone Display Counter (Foreground, bottom 422px)
 * Shows sleek glass top with cyan LED edge, dark walnut trim, and smartphones inside the glass case!
 */
export const IlluminatedGlassPhoneCounter: React.FC<{ panX?: number }> = ({
  panX = 0,
}) => {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      style={{
        position: "absolute",
        left: -60 + panX * 1.15,
        right: -60 - panX * 1.15,
        bottom: 0,
        height: 424,
        zIndex: 18,
        pointerEvents: "none",
      }}
    >
      <svg
        width="1200"
        height="424"
        viewBox="0 0 1200 424"
        preserveAspectRatio="none"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <defs>
          <linearGradient id={`${uid}-glassTop`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id={`${uid}-glassCase`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A4C" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id={`${uid}-walnutBase`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B2314" />
            <stop offset="100%" stopColor="#17100B" />
          </linearGradient>
        </defs>

        {/* Glass Counter Top Surface */}
        <polygon points="0,36 1200,36 1200,0 0,0" fill={`url(#${uid}-glassTop)`} />
        {/* Crisp Cyan LED Edge + Warm Brass Bevel */}
        <rect x="0" y="34" width="1200" height="8" fill="#38BDF8" opacity="0.9" />
        <rect x="0" y="42" width="1200" height="6" fill="#0F172A" />

        {/* Illuminated Glass Showcase Band (y: 48..205) */}
        <rect x="0" y="48" width="1200" height="158" fill={`url(#${uid}-glassCase)`} />
        <rect x="44" y="58" width="1112" height="4" rx="2" fill="#FDE68A" opacity="0.7" />

        {/* Smartphones Displayed Inside Glass Counter */}
        {[120, 310, 500, 690, 880, 1050].map((px, i) => (
          <g key={`disp-phone-${i}`} transform={`translate(${px} 88)`}>
            <rect x="-26" y="68" width="74" height="16" rx="4" fill="#334155" />
            <rect
              x="-14"
              y="0"
              width="50"
              height="74"
              rx="8"
              fill={i % 2 === 0 ? "#0F172A" : "#1E293B"}
              stroke="#38BDF8"
              strokeWidth="2.5"
            />
            <rect x="-8" y="8" width="38" height="54" rx="4" fill={i % 2 === 0 ? "#1D4ED8" : "#0D9488"} opacity="0.8" />
          </g>
        ))}

        {/* Diagonal Glass Glare Streaks */}
        <polygon points="180,48 310,48 210,206 80,206" fill="#FFFFFF" opacity="0.08" />
        <polygon points="780,48 870,48 770,206 680,206" fill="#FFFFFF" opacity="0.07" />

        {/* Dark Walnut Lower Counter Cabinet (y: 206..424) */}
        <rect x="0" y="206" width="1200" height="218" fill={`url(#${uid}-walnutBase)`} />
        <rect x="0" y="206" width="1200" height="6" fill="#8B5A2B" />
      </svg>
    </div>
  );
};
