import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sansFont } from "../fonts";
import { getSkitBeats } from "./skitData";

type CharacterProps = {
  readonly totalFrames: number;
  readonly hasVoiceover: boolean;
  readonly isSpeaking: boolean;
  readonly isSpotlight: boolean;
};

// Rhythmic 3-state mouth renderer (closed / half-open / wide-open)
const AnimatedMouth: React.FC<{
  readonly cx: number;
  readonly cy: number;
  readonly frame: number;
  readonly isSpeaking: boolean;
  readonly mood: "worried" | "shocked" | "excited" | "smirk" | "confident";
  readonly fillLip?: string;
}> = ({ cx, cy, frame, isSpeaking, mood, fillLip = "#7F1D1D" }) => {
  if (mood === "shocked" && !isSpeaking) {
    return <ellipse cx={cx} cy={cy} rx="12" ry="14" fill={fillLip} />;
  }

  if (isSpeaking) {
    const wave = Math.abs(Math.sin(frame * 0.55));
    if (wave < 0.26) {
      // Closed frame between syllables
      return (
        <path
          d={`M${cx - 12} ${cy} Q${cx} ${mood === "worried" ? cy - 3 : cy + 5} ${cx + 12} ${cy}`}
          stroke={fillLip}
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    if (wave < 0.64) {
      // Half-open oval
      return (
        <g>
          <ellipse cx={cx} cy={cy} rx="11" ry="6" fill={fillLip} />
          <ellipse cx={cx} cy={cy + 3} rx="6" ry="2.2" fill="#EF4444" opacity="0.65" />
        </g>
      );
    }
    // Wide-open talking mouth with teeth hint
    return (
      <g>
        <ellipse cx={cx} cy={cy + 1} rx="12.5" ry="10.5" fill={fillLip} />
        <path
          d={`M${cx - 9} ${cy - 6} Q${cx} ${cy - 3} ${cx + 9} ${cy - 6} L${cx + 8} ${cy - 2} Q${cx} ${cy} ${cx - 8} ${cy - 2} Z`}
          fill="#FFFFFF"
        />
        <ellipse cx={cx} cy={cy + 6.5} rx="7" ry="3" fill="#EF4444" opacity="0.7" />
      </g>
    );
  }

  // Listener / idle reactive mouths
  if (mood === "worried") {
    return (
      <path
        d={`M${cx - 14} ${cy + 4} Q${cx} ${cy - 6} ${cx + 14} ${cy + 4}`}
        stroke={fillLip}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  if (mood === "excited") {
    return (
      <path
        d={`M${cx - 18} ${cy - 4} Q${cx} ${cy + 16} ${cx + 18} ${cy - 4} Z`}
        fill="#FFFFFF"
        stroke={fillLip}
        strokeWidth="2.5"
      />
    );
  }
  if (mood === "confident") {
    return (
      <path
        d={`M${cx - 15} ${cy - 3} Q${cx} ${cy + 11} ${cx + 15} ${cy - 3}`}
        stroke="#FFFFFF"
        strokeWidth="3.8"
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  // Calm smirk
  return (
    <path
      d={`M${cx - 12} ${cy} Q${cx + 3} ${cy + 8} ${cx + 14} ${cy - 3}`}
      stroke="#FFFFFF"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />
  );
};

export const RohanOnSofa: React.FC<CharacterProps> = ({
  totalFrames,
  hasVoiceover,
  isSpeaking,
  isSpotlight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beats = getSkitBeats(totalFrames, hasVoiceover);
  const fRootCause = beats.rootCauseStart;
  const fShock = beats.shockStart;
  const fSolution = beats.solutionStart;
  const fConversion = beats.conversionStart;
  const fDigest = beats.digestStart;
  const fCta = beats.ctaStart;

  const isPanicked = frame < fRootCause;
  const isListeningTense = frame >= fRootCause && frame < fShock;
  const isShocked = frame >= fShock && frame < fSolution;
  const isAmazed = frame >= fSolution && frame < fConversion;
  const isExcited = frame >= fConversion && frame < fCta;
  const isHappyEnd = frame >= fCta;

  const mood: "worried" | "shocked" | "excited" = isShocked
    ? "shocked"
    : isPanicked || isListeningTense
      ? "worried"
      : "excited";

  // Natural eye blink every ~90 frames (suppressed during shock)
  const isBlinking = !isShocked && frame % 90 < 4;

  // Spotlight brightness & breathing/head-bobbing
  const charOpacity = isSpotlight ? 1 : 0.85;
  const headBob = isSpotlight ? Math.sin(frame * 0.12) * 3 : Math.sin(frame * 0.06) * 1.5;

  // Shock jump spring bounce (-18px peak + settle)
  const shockSpring = isShocked
    ? spring({
        frame: frame - fShock,
        fps,
        config: { damping: 8, stiffness: 280, mass: 0.65 },
      })
    : 0;
  const shockBounceY = isShocked
    ? -18 * shockSpring - Math.sin(Math.min(1, (frame - fShock) / 18) * Math.PI) * 26
    : 0;

  // Excited lean forward during 810–930f / digest
  const excitedPop =
    frame >= fDigest
      ? spring({
          frame: frame - fDigest,
          fps,
          config: { damping: 12, stiffness: 200 },
        })
      : 0;
  const leanX = isExcited || isHappyEnd ? excitedPop * 10 : 0;

  // Sweat drops sliding down forehead during panicked / tense phases
  const sweatCycle = (frame % 28) / 28;
  const sweatSlideY = sweatCycle * 26;
  const sweatOpacity =
    isPanicked || isListeningTense
      ? interpolate(sweatCycle, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
      : 0;

  // Stress badge pop (0–150f) & Lightbulb pop (810–930f)
  const stressBadgePop = isPanicked
    ? spring({
        frame: Math.max(0, frame - 8),
        fps,
        config: { damping: 11, stiffness: 240 },
      })
    : 0;
  const stressPulse = 1 + 0.06 * Math.sin(frame * 0.26);

  const lightbulbPop =
    frame >= fDigest && frame < fCta
      ? spring({
          frame: frame - fDigest,
          fps,
          config: { damping: 10, stiffness: 260 },
        })
      : 0;

  // Arm animations per scene
  // Left arm: scratching head rapidly in panicked state, thrown up in shock, resting otherwise
  const leftArmScratch = isPanicked ? Math.sin(frame * 0.36) * 9 : 0;
  // Right arm: gesturing rapidly at red loss screen in panicked state, thrown up in shock, pointing eagerly later
  const rightArmAngle = isPanicked
    ? -30 + Math.sin(frame * 0.32) * 14
    : isShocked
      ? -72 + shockSpring * 8
      : isAmazed || isExcited
        ? -20 + Math.sin(frame * 0.14) * 5
        : -6;

  return (
    <div
      className="pointer-events-none absolute"
      style={{
        left: 18,
        top: 980,
        width: 430,
        height: 490,
        zIndex: 20,
        opacity: charOpacity,
      }}
    >
      {/* 0–150f: Red Stress / Exclamation Badge Above Head */}
      {isPanicked && (
        <div
          className="absolute left-36 -top-16 z-30 flex items-center gap-2 rounded-full bg-red-600 px-4 py-1.5 shadow-xl border-2 border-white"
          style={{
            opacity: stressBadgePop,
            transform: `scale(${stressBadgePop * stressPulse}) rotate(-8deg)`,
          }}
        >
          <span style={{ fontSize: 24 }}>💢</span>
          <span
            className="font-black text-white uppercase"
            style={{ fontFamily: sansFont, fontSize: 20 }}
          >
            LOSS!
          </span>
        </div>
      )}

      {/* 330–450f: "Kya?!" Shock Speech Bubble */}
      {isShocked && (
        <div
          className="absolute left-40 -top-24 z-30 rounded-3xl bg-white px-6 py-3 shadow-2xl"
          style={{
            border: "3.5px solid #0F172A",
            opacity: shockSpring,
            transform: `scale(${0.6 + shockSpring * 0.45}) rotate(-6deg)`,
          }}
        >
          <span
            className="font-black text-red-600"
            style={{ fontFamily: sansFont, fontSize: 38 }}
          >
            Kya?! 😱
          </span>
        </div>
      )}

      {/* 810–930f: Green Lightbulb 💡 Popping Above Head */}
      {frame >= fDigest && frame < fCta && (
        <div
          className="absolute left-40 -top-20 z-30 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 shadow-2xl border-2 border-emerald-200"
          style={{
            opacity: lightbulbPop,
            transform: `scale(${0.5 + lightbulbPop * 0.55}) translateY(${(1 - lightbulbPop) * 18}px)`,
            boxShadow: "0 10px 28px rgba(22, 163, 74, 0.55)",
          }}
        >
          <span style={{ fontSize: 28 }}>💡</span>
          <span
            className="font-extrabold text-white"
            style={{ fontFamily: sansFont, fontSize: 20 }}
          >
            NICE!
          </span>
        </div>
      )}

      <svg width="430" height="490" viewBox="0 0 430 490" fill="none">
        {/* Mustard-Yellow Sofa (#D9A72A) */}
        <g>
          <rect x="46" y="420" width="18" height="44" rx="6" fill="#452719" />
          <rect x="348" y="420" width="18" height="44" rx="6" fill="#452719" />

          <rect
            x="24"
            y="188"
            width="364"
            height="170"
            rx="34"
            fill="#C7941D"
            stroke="#8C640B"
            strokeWidth="3"
          />
          <line
            x1="206"
            y1="205"
            x2="206"
            y2="328"
            stroke="#9C7010"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Rohan Animated Body + Head */}
          <g
            style={{
              transform: `translate(${leanX}px, ${shockBounceY + headBob}px)`,
            }}
          >
            {/* Upper Legs */}
            <path d="M150 320 L134 380 L170 380 L186 335 Z" fill="#1E3A8A" />
            <path d="M214 320 L236 380 L272 380 L248 330 Z" fill="#1D4ED8" />

            {/* Grey Sweatshirt Torso */}
            <path
              d="M136 202 C136 184 156 174 202 174 C248 174 268 184 268 202 L276 322 C276 334 128 334 128 322 Z"
              fill="#6B7280"
              stroke="#374151"
              strokeWidth="3"
            />
            <path
              d="M174 176 Q202 196 230 176"
              stroke="#4B5563"
              strokeWidth="5"
              fill="none"
            />
            <rect x="164" y="266" width="76" height="38" rx="12" fill="#5B6370" />

            {/* Left Arm: Head-scratch in panic, thrown up in shock, resting otherwise */}
            {isPanicked ? (
              <g
                style={{
                  transform: `rotate(${leftArmScratch}deg)`,
                  transformOrigin: "140px 202px",
                }}
              >
                <path
                  d="M140 202 C104 178 118 110 156 84"
                  stroke="#6B7280"
                  strokeWidth="25"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="158" cy="82" r="14" fill="#E8B89A" />
              </g>
            ) : isShocked ? (
              <g>
                <path
                  d="M140 202 C102 184 96 134 104 108"
                  stroke="#6B7280"
                  strokeWidth="25"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="105" cy="102" r="14" fill="#E8B89A" />
              </g>
            ) : (
              <g>
                <path
                  d="M138 204 C112 222 108 264 118 286"
                  stroke="#6B7280"
                  strokeWidth="26"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="120" cy="292" r="14" fill="#E8B89A" />
              </g>
            )}

            {/* Right Animated Arm (gesturing to screen / thrown up in shock) */}
            <g
              style={{
                transform: `rotate(${rightArmAngle}deg)`,
                transformOrigin: "260px 206px",
              }}
            >
              <path
                d="M258 206 C288 212 316 208 336 196"
                stroke="#6B7280"
                strokeWidth="26"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="342" cy="192" r="14" fill="#E8B89A" />
              {!isShocked && (
                <line
                  x1="348"
                  y1="188"
                  x2="366"
                  y2="176"
                  stroke="#E8B89A"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Neck */}
            <rect x="188" y="148" width="28" height="32" rx="10" fill="#DBA686" />

            {/* Head Group (subtle nod when excited/speaking) */}
            <g
              style={{
                transform: `rotate(${isSpeaking ? Math.sin(frame * 0.16) * 2.5 : 0}deg)`,
                transformOrigin: "202px 148px",
              }}
            >
              <ellipse
                cx="202"
                cy="118"
                rx="50"
                ry="56"
                fill="#F1C2A5"
                stroke="#C99270"
                strokeWidth="2.5"
              />
              <circle cx="151" cy="122" r="11" fill="#E8B292" />
              <circle cx="253" cy="122" r="11" fill="#E8B292" />

              {/* Spiky Hair */}
              <path
                d="M148 106 C146 62 174 42 204 44 C236 44 256 64 254 106 C244 82 228 74 210 78 L202 58 L188 78 L174 62 L166 84 Z"
                fill="#18181B"
              />

              {/* Eyebrows: 14deg furrowed in panic, lifted in shock/excited */}
              <g
                style={{
                  transform:
                    isPanicked || isListeningTense
                      ? "rotate(14deg)"
                      : isShocked || isExcited || isHappyEnd
                        ? "translateY(-4px)"
                        : "none",
                  transformOrigin: "180px 94px",
                }}
              >
                <path
                  d="M167 94 Q180 89 193 94"
                  stroke="#18181B"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
              <g
                style={{
                  transform:
                    isPanicked || isListeningTense
                      ? "rotate(-14deg)"
                      : isShocked || isExcited || isHappyEnd
                        ? "translateY(-4px)"
                        : "none",
                  transformOrigin: "224px 94px",
                }}
              >
                <path
                  d="M211 94 Q224 89 237 94"
                  stroke="#18181B"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              {/* Eyes with Natural Periodic Blinking & Shock Enlarged Pupils */}
              {isBlinking ? (
                <>
                  <path
                    d="M173 112 Q182 117 191 112"
                    stroke="#111827"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M213 112 Q222 117 231 112"
                    stroke="#111827"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              ) : (
                <>
                  <circle
                    cx="182"
                    cy="112"
                    r={isShocked ? 9.5 : isPanicked ? 7.5 : 6}
                    fill="#FFFFFF"
                  />
                  <circle
                    cx="222"
                    cy="112"
                    r={isShocked ? 9.5 : isPanicked ? 7.5 : 6}
                    fill="#FFFFFF"
                  />
                  <circle
                    cx="183"
                    cy="112"
                    r={isShocked ? 5.5 : 4}
                    fill="#111827"
                  />
                  <circle
                    cx="223"
                    cy="112"
                    r={isShocked ? 5.5 : 4}
                    fill="#111827"
                  />
                </>
              )}

              {/* Glasses */}
              <rect
                x="164"
                y="99"
                width="34"
                height="26"
                rx="8"
                stroke="#1E293B"
                strokeWidth="3.5"
                fill="rgba(255,255,255,0.12)"
              />
              <rect
                x="206"
                y="99"
                width="34"
                height="26"
                rx="8"
                stroke="#1E293B"
                strokeWidth="3.5"
                fill="rgba(255,255,255,0.12)"
              />
              <line
                x1="198"
                y1="110"
                x2="206"
                y2="110"
                stroke="#1E293B"
                strokeWidth="3.5"
              />

              {/* Nose */}
              <path
                d="M202 115 L198 129 L206 131"
                stroke="#C99270"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />

              {/* Lip-Synced Animated Mouth */}
              <AnimatedMouth
                cx={202}
                cy={148}
                frame={frame}
                isSpeaking={isSpeaking}
                mood={mood}
              />

              {/* Animated Blue Sweat Drops Sliding Down Forehead */}
              {sweatOpacity > 0 && (
                <g
                  opacity={sweatOpacity}
                  style={{ transform: `translateY(${sweatSlideY}px)` }}
                >
                  <path
                    d="M244 76 C244 76 252 88 252 94 C252 98 248 101 244 101 C240 101 236 98 236 94 C236 88 244 76 244 76 Z"
                    fill="#3B82F6"
                  />
                  <path
                    d="M158 84 C158 84 164 94 164 98 C164 102 161 104 158 104 C155 104 152 102 152 98 C152 94 158 84 158 84 Z"
                    fill="#60A5FA"
                  />
                </g>
              )}
            </g>
          </g>

          {/* Sofa Seat, Armrests & Grounded Lower Legs/Sneakers */}
          <rect
            x="40"
            y="328"
            width="332"
            height="58"
            rx="18"
            fill="#E5B63A"
            stroke="#A17410"
            strokeWidth="3"
          />
          <rect
            x="22"
            y="364"
            width="368"
            height="62"
            rx="18"
            fill="#D9A72A"
            stroke="#8C640B"
            strokeWidth="3"
          />
          <rect
            x="14"
            y="272"
            width="58"
            height="148"
            rx="24"
            fill="#E5B63A"
            stroke="#9C7010"
            strokeWidth="3"
          />
          <rect
            x="338"
            y="272"
            width="58"
            height="148"
            rx="24"
            fill="#E5B63A"
            stroke="#9C7010"
            strokeWidth="3"
          />
          <rect x="136" y="370" width="34" height="62" rx="10" fill="#1E3A8A" />
          <rect x="238" y="370" width="34" height="62" rx="10" fill="#1D4ED8" />
          <rect
            x="124"
            y="424"
            width="54"
            height="24"
            rx="11"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <rect
            x="234"
            y="424"
            width="54"
            height="24"
            rx="11"
            fill="#F8FAFC"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
};

export const VikramOnArmchair: React.FC<CharacterProps> = ({
  totalFrames,
  hasVoiceover,
  isSpeaking,
  isSpotlight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beats = getSkitBeats(totalFrames, hasVoiceover);
  const fRootCause = beats.rootCauseStart;
  const fShock = beats.shockStart;
  const fSolution = beats.solutionStart;
  const fConversion = beats.conversionStart;
  const fDigest = beats.digestStart;
  const fCta = beats.ctaStart;

  const isRelaxedIdle = frame < fRootCause;
  const isExplaining =
    (frame >= fRootCause && frame < fShock) ||
    (frame >= fSolution && frame < fDigest);
  const isOutroPunchline = frame >= fCta;

  // Natural eye blink offset so Vikram and Rohan blink independently
  const isBlinking = (frame + 42) % 90 < 4;

  // Spotlight brightness & subtle head-bobbing
  const charOpacity = isSpotlight ? 1 : 0.85;
  const headBob = isSpotlight ? Math.sin(frame * 0.12) * 3 : Math.sin(frame * 0.06 + 1) * 1.5;

  // 0–150f: Slowly lifts cold coffee cup to take a chill sip while Rohan panics
  const sipCycle = isRelaxedIdle
    ? Math.sin(Math.min(1, Math.max(0, (frame - 28) / 72)) * Math.PI)
    : 0;

  // Expressive pointing gesture toward projector screen whenever a new card appears
  const pointTriggers = [
    fRootCause + 8,
    fSolution + 8,
    fSolution + Math.round((fConversion - fSolution) * 0.48),
    fConversion + 8,
  ];
  const activeTrigger = [...pointTriggers]
    .reverse()
    .find((t) => frame >= t);

  const pointWave = isExplaining && activeTrigger !== undefined
    ? spring({
        frame: frame - activeTrigger,
        fps,
        config: { damping: 12, stiffness: 190 },
      })
    : 0;

  // 930–1050f (Outro Punchline): Crisp Thumbs-Up gesture
  const thumbsUpSpring = isOutroPunchline
    ? spring({
        frame: frame - fCta,
        fps,
        config: { damping: 11, stiffness: 230 },
      })
    : 0;

  const mood: "smirk" | "confident" =
    isExplaining || isOutroPunchline ? "confident" : "smirk";

  return (
    <div
      className="pointer-events-none absolute"
      style={{
        right: 18,
        top: 980,
        width: 430,
        height: 490,
        zIndex: 20,
        opacity: charOpacity,
      }}
    >
      {/* Crisp Thumbs-Up Badge in Outro Punchline */}
      {isOutroPunchline && (
        <div
          className="absolute left-6 -top-12 z-30 flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 shadow-2xl border-2 border-emerald-200"
          style={{
            opacity: thumbsUpSpring,
            transform: `scale(${0.5 + thumbsUpSpring * 0.55}) rotate(-6deg)`,
            boxShadow: "0 12px 30px rgba(22, 163, 74, 0.55)",
          }}
        >
          <span style={{ fontSize: 28 }}>👍</span>
          <span
            className="font-extrabold text-white"
            style={{ fontFamily: sansFont, fontSize: 19 }}
          >
            PILOT!
          </span>
        </div>
      )}

      <svg width="430" height="490" viewBox="0 0 430 490" fill="none">
        {/* Teal Armchair (#1F6E68) */}
        <g>
          <rect x="86" y="420" width="18" height="44" rx="6" fill="#452719" />
          <rect x="334" y="420" width="18" height="44" rx="6" fill="#452719" />

          <rect
            x="64"
            y="184"
            width="310"
            height="176"
            rx="38"
            fill="#1B5E59"
            stroke="#11403C"
            strokeWidth="3"
          />

          {/* Vikram Animated Body + Head */}
          <g style={{ transform: `translateY(${headBob}px)` }}>
            {/* Upper Legs */}
            <path d="M170 322 L144 380 L180 380 L204 335 Z" fill="#1E293B" />
            <path d="M228 322 L248 380 L284 380 L264 328 Z" fill="#0F172A" />

            {/* Dark T-Shirt Torso */}
            <path
              d="M156 200 C156 182 178 172 222 172 C266 172 288 182 288 200 L296 322 C296 334 148 334 148 322 Z"
              fill="#0F172A"
              stroke="#334155"
              strokeWidth="3"
            />
            <rect x="192" y="218" width="60" height="7" rx="3.5" fill="#2563EB" />

            {/* Screen-Side Pointing Arm (smoothly raises & points toward projector screen, or crisp Thumbs-Up in outro) */}
            {isOutroPunchline ? (
              <g
                style={{
                  transform: `translateY(${-thumbsUpSpring * 14}px) rotate(${thumbsUpSpring * 14}deg)`,
                  transformOrigin: "162px 206px",
                }}
              >
                <path
                  d="M162 206 C130 218 112 192 104 166"
                  stroke="#0F172A"
                  strokeWidth="25"
                  strokeLinecap="round"
                  fill="none"
                />
                {/* Vector Thumbs-Up Fist */}
                <g transform="translate(88, 140)">
                  <rect x="4" y="16" width="24" height="22" rx="7" fill="#D49E7C" />
                  <path
                    d="M14 16 L14 4 C14 0 21 0 21 4 L21 16 Z"
                    fill="#E2AE8C"
                  />
                </g>
              </g>
            ) : (
              <g
                style={{
                  transform: `rotate(${pointWave * 42 + (isExplaining ? Math.sin(frame * 0.14) * 5 : 0)}deg)`,
                  transformOrigin: "162px 206px",
                }}
              >
                <path
                  d="M162 206 C132 222 110 212 92 192"
                  stroke="#0F172A"
                  strokeWidth="25"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="88" cy="188" r="13" fill="#D49E7C" />
                {isExplaining && (
                  <line
                    x1="84"
                    y1="184"
                    x2="66"
                    y2="164"
                    stroke="#D49E7C"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                )}
              </g>
            )}

            {/* Right Arm Holding Cold Coffee Glass with Green Straw (takes chill sip in 0–150f) */}
            <g
              style={{
                transform: `translate(${-sipCycle * 36}px, ${-sipCycle * 52}px) rotate(${-sipCycle * 15}deg)`,
                transformOrigin: "282px 236px",
              }}
            >
              <path
                d="M284 206 C312 224 316 254 294 268"
                stroke="#0F172A"
                strokeWidth="25"
                strokeLinecap="round"
                fill="none"
              />
              <g transform="translate(268, 212)">
                <path
                  d="M20 12 L24 -18 L34 -24"
                  stroke="#22C55E"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M6 12 L34 12 L30 58 L10 58 Z"
                  fill="#6F4E37"
                  stroke="#E2E8F0"
                  strokeWidth="2.5"
                />
                <rect x="8" y="13" width="24" height="10" rx="2" fill="#E7D3BE" />
                <rect x="13" y="24" width="8" height="8" rx="1.5" fill="rgba(255,255,255,0.45)" />
                <rect x="22" y="30" width="7" height="7" rx="1.5" fill="rgba(255,255,255,0.4)" />
              </g>
              <circle cx="294" cy="264" r="13" fill="#D49E7C" />
            </g>

            {/* Neck */}
            <rect x="208" y="148" width="28" height="30" rx="10" fill="#C48B6A" />

            {/* Head Group with Subtle Confident Nod */}
            <g
              style={{
                transform: `rotate(${isSpeaking ? Math.sin(frame * 0.14) * 2.2 : 0}deg)`,
                transformOrigin: "222px 148px",
              }}
            >
              <ellipse
                cx="222"
                cy="118"
                rx="48"
                ry="54"
                fill="#DFA987"
                stroke="#B88160"
                strokeWidth="2.5"
              />
              <circle cx="173" cy="122" r="10" fill="#D49B78" />
              <circle cx="271" cy="122" r="10" fill="#D49B78" />

              {/* Hair */}
              <path
                d="M172 104 C170 62 194 46 224 46 C254 46 274 64 272 106 C260 80 242 74 222 76 C198 76 184 84 172 104 Z"
                fill="#111827"
              />

              {/* Beard & Mustache */}
              <path
                d="M176 128 C178 158 198 172 222 172 C246 172 266 158 268 128 C258 142 242 142 222 142 C202 142 186 142 176 128 Z"
                fill="#1F2937"
              />

              {/* Calm Eyebrows */}
              <path
                d="M190 96 Q202 92 212 96"
                stroke="#111827"
                strokeWidth="4.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M232 96 Q244 92 254 96"
                stroke="#111827"
                strokeWidth="4.2"
                strokeLinecap="round"
                fill="none"
              />

              {/* Eyes: Half-lidded relaxed in 0–150f, periodic blinks every ~90f */}
              {isBlinking ? (
                <>
                  <path
                    d="M194 112 Q202 117 210 112"
                    stroke="#111827"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path
                    d="M234 112 Q242 117 250 112"
                    stroke="#111827"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </>
              ) : (
                <>
                  <circle cx="202" cy="112" r="5" fill="#111827" />
                  <circle cx="242" cy="112" r="5" fill="#111827" />
                  {isRelaxedIdle && (
                    <>
                      <path
                        d="M195 109 L209 109"
                        stroke="#DFA987"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M235 109 L249 109"
                        stroke="#DFA987"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </>
                  )}
                </>
              )}

              {/* Nose */}
              <path
                d="M222 114 L218 128 L225 130"
                stroke="#B88160"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />

              {/* Lip-Synced Animated Mouth */}
              <AnimatedMouth
                cx={222}
                cy={148}
                frame={frame}
                isSpeaking={isSpeaking}
                mood={mood}
                fillLip="#450A0A"
              />
            </g>
          </g>

          {/* Chair Seat, Armrests & Grounded Lower Legs/Shoes */}
          <rect
            x="80"
            y="328"
            width="280"
            height="58"
            rx="18"
            fill="#248079"
            stroke="#134E4A"
            strokeWidth="3"
          />
          <rect
            x="62"
            y="364"
            width="314"
            height="62"
            rx="18"
            fill="#1F6E68"
            stroke="#11403C"
            strokeWidth="3"
          />
          <rect
            x="52"
            y="272"
            width="56"
            height="148"
            rx="24"
            fill="#248079"
            stroke="#134E4A"
            strokeWidth="3"
          />
          <rect
            x="330"
            y="272"
            width="56"
            height="148"
            rx="24"
            fill="#248079"
            stroke="#134E4A"
            strokeWidth="3"
          />
          <rect x="148" y="370" width="34" height="62" rx="10" fill="#1E293B" />
          <rect x="248" y="370" width="34" height="62" rx="10" fill="#0F172A" />
          <rect
            x="136"
            y="424"
            width="54"
            height="24"
            rx="11"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="2"
          />
          <rect
            x="244"
            y="424"
            width="54"
            height="24"
            rx="11"
            fill="#1E293B"
            stroke="#475569"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
};
