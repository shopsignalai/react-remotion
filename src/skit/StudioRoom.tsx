import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { getSkitBeats } from "./skitData";

type StudioRoomProps = {
  readonly totalFrames: number;
  readonly hasVoiceover: boolean;
};

export const StudioRoom: React.FC<StudioRoomProps> = ({
  totalFrames,
  hasVoiceover,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beats = getSkitBeats(totalFrames, hasVoiceover);
  const shockFrame = beats.shockStart;

  // Plant gentle sway
  const plantSway = Math.sin(frame * 0.04) * 2.2;

  // Coffee mug spill animation triggered at shockFrame
  const spillActive = frame >= shockFrame;
  const mugTip = spillActive
    ? spring({
        frame: frame - shockFrame,
        fps,
        config: { damping: 10, stiffness: 260, mass: 0.7 },
      })
    : 0;

  const tableJolt =
    frame >= shockFrame && frame < shockFrame + 14
      ? Math.sin((frame - shockFrame) * 2.5) *
        interpolate(frame, [shockFrame, shockFrame + 14], [8, 0])
      : 0;

  const puddleSpread = spillActive
    ? interpolate(frame, [shockFrame + 3, shockFrame + 24], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const splashArc = spillActive
    ? interpolate(frame, [shockFrame + 1, shockFrame + 18], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;
  const splashFade = spillActive
    ? interpolate(frame, [shockFrame + 12, shockFrame + 26], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const emojiFloat1 = spillActive
    ? spring({
        frame: frame - (shockFrame + 2),
        fps,
        config: { damping: 11, stiffness: 190 },
      })
    : 0;

  const emojiFloat2 = spillActive
    ? spring({
        frame: frame - (shockFrame + 8),
        fps,
        config: { damping: 11, stiffness: 190 },
      })
    : 0;

  const emojiFadeOut = spillActive
    ? interpolate(frame, [shockFrame + 78, shockFrame + 108], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1E1E24", overflow: "hidden" }}>
      {/* Subtle Studio Lounge Wall Texture & Vertical Slats */}
      <div
        className="absolute inset-x-0 top-0"
        style={{
          height: 1215,
          background:
            "radial-gradient(circle at 50% 35%, #292932 0%, #1E1E24 72%, #17171C 100%)",
        }}
      />

      {/* Acoustic Wall Panel Lines */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 opacity-20"
        style={{
          height: 1215,
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent 0px, transparent 58px, rgba(0,0,0,0.38) 58px, rgba(0,0,0,0.38) 62px)",
        }}
      />

      {/* Warm Floor Lamp Glow Cone (Right Side) */}
      <div
        className="pointer-events-none absolute"
        style={{
          right: -40,
          top: 640,
          width: 460,
          height: 700,
          background:
            "radial-gradient(ellipse at 70% 22%, rgba(251, 191, 36, 0.20) 0%, rgba(251, 191, 36, 0.05) 48%, transparent 75%)",
        }}
      />

      {/* Wall Baseboard Trim */}
      <div
        className="absolute inset-x-0"
        style={{
          top: 1196,
          height: 22,
          backgroundColor: "#141418",
          borderTop: "2px solid rgba(255,255,255,0.06)",
        }}
      />

      {/* Wooden Plank Flooring */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          top: 1218,
          background:
            "linear-gradient(180deg, #5C3D28 0%, #462D1D 45%, #301E13 100%)",
          backgroundImage: [
            "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 14%, rgba(0,0,0,0.45) 100%)",
            "repeating-linear-gradient(90deg, transparent 0px, transparent 178px, rgba(25,14,8,0.38) 178px, rgba(25,14,8,0.38) 182px)",
            "repeating-linear-gradient(0deg, transparent 0px, transparent 62px, rgba(25,14,8,0.28) 62px, rgba(25,14,8,0.28) 65px)",
          ].join(", "),
        }}
      />

      {/* Cozy Lounge Rug under Table */}
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-[44px]"
        style={{
          top: 1325,
          width: 820,
          height: 220,
          background: "linear-gradient(180deg, #334155 0%, #1E293B 100%)",
          border: "4px solid rgba(255,255,255,0.08)",
          boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
        }}
      />

      {/* Left Potted Plant (Monstera / Lounge Foliage) */}
      <svg
        width="230"
        height="340"
        viewBox="0 0 230 340"
        className="pointer-events-none absolute"
        style={{ left: -12, top: 920, zIndex: 8 }}
      >
        <g
          style={{
            transform: `rotate(${plantSway}deg)`,
            transformOrigin: "115px 235px",
          }}
        >
          <path
            d="M115 235 C85 180 42 155 34 110 C68 112 104 148 115 235 Z"
            fill="#15803D"
          />
          <path
            d="M115 235 C140 165 185 142 196 95 C155 98 122 140 115 235 Z"
            fill="#16A34A"
          />
          <path
            d="M115 235 C102 150 92 92 118 48 C140 94 134 155 115 235 Z"
            fill="#22C55E"
          />
          <path
            d="M115 235 C72 200 32 195 16 168 C48 164 88 185 115 235 Z"
            fill="#14532D"
          />
          <path
            d="M115 235 C158 198 192 198 208 172 C178 166 140 185 115 235 Z"
            fill="#15803D"
          />
        </g>
        <ellipse cx="115" cy="238" rx="44" ry="10" fill="#334155" />
        <path
          d="M71 238 L83 324 C85 332 145 332 147 324 L159 238 Z"
          fill="#E2E8F0"
        />
        <path d="M71 238 L159 238 L156 254 L74 254 Z" fill="#CBD5E1" />
      </svg>

      {/* Right Studio Floor Lamp */}
      <svg
        width="200"
        height="520"
        viewBox="0 0 200 520"
        className="pointer-events-none absolute"
        style={{ right: -8, top: 755, zIndex: 8 }}
      >
        <ellipse cx="132" cy="496" rx="46" ry="11" fill="#111827" />
        <rect x="128" y="135" width="8" height="362" rx="4" fill="#374151" />
        <path
          d="M132 138 C132 82 94 74 78 96"
          stroke="#4B5563"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <path d="M52 88 L106 88 L120 142 L38 142 Z" fill="#FDE68A" />
        <ellipse cx="79" cy="142" rx="41" ry="8" fill="#F59E0B" opacity="0.55" />
      </svg>

      {/* Center Foreground: Wooden Coffee Table + Animated Spilling Coffee Mug */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          top: 1298,
          width: 340,
          height: 195,
          zIndex: 25,
          transform: `translateX(${tableJolt}px)`,
        }}
      >
        <svg width="340" height="195" viewBox="0 0 340 195" fill="none">
          <ellipse cx="170" cy="176" rx="145" ry="16" fill="rgba(0,0,0,0.45)" />
          <rect x="44" y="88" width="16" height="84" rx="6" fill="#3B2314" />
          <rect x="280" y="88" width="16" height="84" rx="6" fill="#3B2314" />
          <rect x="78" y="92" width="12" height="66" rx="5" fill="#2A180D" />
          <rect x="250" y="92" width="12" height="66" rx="5" fill="#2A180D" />

          {/* Table Top */}
          <rect
            x="22"
            y="62"
            width="296"
            height="34"
            rx="14"
            fill="#8B5A3C"
            stroke="#5C3A24"
            strokeWidth="3"
          />
          <rect x="30" y="64" width="280" height="12" rx="8" fill="#A47150" />

          {/* Spilled Coffee Puddle on Table */}
          {spillActive && (
            <ellipse
              cx="148"
              cy="73"
              rx={56 * puddleSpread}
              ry={10.5 * puddleSpread}
              fill="#451A03"
              opacity={0.92}
            />
          )}

          {/* Animated Coffee Splash Droplets */}
          {spillActive && splashFade > 0 && (
            <g opacity={splashFade}>
              <circle
                cx={102 + splashArc * 34}
                cy={48 - Math.sin(splashArc * Math.PI) * 32}
                r="5.5"
                fill="#78350F"
              />
              <circle
                cx={110 + splashArc * 52}
                cy={52 - Math.sin(splashArc * Math.PI) * 42}
                r="4.5"
                fill="#451A03"
              />
              <circle
                cx={98 + splashArc * 20}
                cy={54 - Math.sin(splashArc * Math.PI) * 24}
                r="4"
                fill="#92400E"
              />
            </g>
          )}

          {/* Coaster */}
          <ellipse cx="240" cy="72" rx="22" ry="6" fill="#1E293B" />

          {/* Rohan's Coffee Mug (Tips over at shockFrame!) */}
          <g
            style={{
              transform: `translate(${mugTip * 22}px, ${mugTip * 10}px) rotate(${mugTip * 84}deg)`,
              transformOrigin: "92px 66px",
            }}
          >
            <path
              d="M70 40 C60 40 60 58 70 58"
              stroke="#E2E8F0"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <rect
              x="70"
              y="32"
              width="34"
              height="36"
              rx="6"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="2"
            />
            <ellipse cx="87" cy="34" rx="14" ry="4" fill="#451A03" />
          </g>
        </svg>

        {/* Floating Reaction Badges (😱 / ⁉️) on Coffee Spill */}
        {spillActive && emojiFadeOut > 0 && (
          <>
            <div
              className="pointer-events-none absolute rounded-full bg-white/95 px-3 py-1 shadow-xl border-2 border-slate-900"
              style={{
                left: 58,
                top: -28 - emojiFloat1 * 64,
                fontSize: 38,
                opacity: emojiFloat1 * emojiFadeOut,
                transform: `scale(${0.6 + emojiFloat1 * 0.45}) rotate(-10deg)`,
              }}
            >
              😱
            </div>
            <div
              className="pointer-events-none absolute rounded-full bg-red-600 px-3 py-1 shadow-xl border-2 border-white"
              style={{
                left: 146,
                top: -46 - emojiFloat2 * 78,
                fontSize: 34,
                opacity: emojiFloat2 * emojiFadeOut,
                transform: `scale(${0.6 + emojiFloat2 * 0.45}) rotate(12deg)`,
              }}
            >
              ⁉️
            </div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};
