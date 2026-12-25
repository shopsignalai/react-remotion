import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  AUDIO_SKIT_DURATION,
  AUDIO_SKIT_SUBTITLE_PHRASES,
  getSkitBeats,
  scaleSkitPhrases,
} from "./skit/skitData";
import { StudioRoom } from "./skit/StudioRoom";
import { ProjectorScreen } from "./skit/ProjectorScreen";
import { RohanOnSofa, VikramOnArmchair } from "./skit/SkitCharacters";
import { SkitTopBanner } from "./skit/SkitTopBanner";
import { SkitSubtitles } from "./skit/SkitSubtitles";

export type ShopSignalSkitReelProps = {
  readonly audioFile: string;
};

export const ShopSignalSkitReel: React.FC<ShopSignalSkitReelProps> = ({
  audioFile = "audio/reel-02-skit.mp3",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const totalFrames = durationInFrames || AUDIO_SKIT_DURATION;

  const activeSubtitles = scaleSkitPhrases(
    AUDIO_SKIT_SUBTITLE_PHRASES,
    AUDIO_SKIT_DURATION,
    totalFrames,
  );

  const beats = getSkitBeats(totalFrames, true);

  // Speaker spotlight windows:
  // Rohan: 0–rootCauseStart, shockStart–solutionStart, digestStart–ctaStart
  // Vikram: rootCauseStart–shockStart, solutionStart–digestStart, ctaStart–totalFrames
  const rohanSpotlight =
    frame < beats.rootCauseStart ||
    (frame >= beats.shockStart && frame < beats.solutionStart) ||
    (frame >= beats.digestStart && frame < beats.ctaStart);

  // Smooth cinematic camera pan & zoom between Rohan (+45px, left) and Vikram (-45px, right)
  const T = 14; // transition frames between speakers
  const cameraX = interpolate(
    frame,
    [
      0,
      Math.max(1, beats.rootCauseStart - 4),
      beats.rootCauseStart + T,
      Math.max(beats.rootCauseStart + T + 1, beats.shockStart - 4),
      beats.shockStart + T,
      Math.max(beats.shockStart + T + 1, beats.solutionStart - 4),
      beats.solutionStart + T,
      Math.max(beats.solutionStart + T + 1, beats.digestStart - 4),
      beats.digestStart + T,
      Math.max(beats.digestStart + T + 1, beats.ctaStart - 4),
      beats.ctaStart + T,
      totalFrames,
    ],
    [45, 45, -45, -45, 45, 45, -45, -45, 45, 45, -45, -45],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    },
  );

  const cameraScale = interpolate(
    frame,
    [0, 18, totalFrames - 18, totalFrames],
    [1.04, 1.085, 1.085, 1.06],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.25, 1, 0.5, 1),
    },
  );

  // Lip-sync driven directly by active spoken subtitle phrase (only open mouth while talking)
  const activePhrase = activeSubtitles.find(
    (phrase) => frame >= phrase.startFrame && frame < phrase.endFrame,
  );
  const rohanSpeaking = activePhrase?.speaker === "Rohan";
  const vikramSpeaking = activePhrase?.speaker === "Vikram";

  return (
    <AbsoluteFill style={{ backgroundColor: "#1E1E24", overflow: "hidden" }}>
      <Audio src={staticFile(audioFile)} volume={1} />

      {/* Camera Rig: Smooth Pan & Zoom Across Lounge, Projector & Characters */}
      <div
        className="absolute inset-0"
        style={{
          transformOrigin: "50% 62%",
          transform: `translate3d(${cameraX}px, 0px, 0px) scale(${cameraScale})`,
        }}
      >
        {/* Studio Lounge Room, Wooden Floor, Plant, Lamp, Coffee Table & Spill */}
        <StudioRoom totalFrames={totalFrames} hasVoiceover />

        {/* 16:9 Glowing Projector Screen Mounted on Lounge Wall */}
        <ProjectorScreen totalFrames={totalFrames} hasVoiceover />

        {/* Two Expressive 2D Illustrated Characters with Lip-Sync, Blinks & Gestures */}
        <RohanOnSofa
          totalFrames={totalFrames}
          hasVoiceover
          isSpeaking={rohanSpeaking}
          isSpotlight={rohanSpotlight}
        />
        <VikramOnArmchair
          totalFrames={totalFrames}
          hasVoiceover
          isSpeaking={vikramSpeaking}
          isSpotlight={!rohanSpotlight}
        />
      </div>

      {/* Persistent Top Logo + @shopsignal.in & Bold Top Headline Banner */}
      <SkitTopBanner totalFrames={totalFrames} hasVoiceover />

      {/* Bold Yellow/White Word-by-Word Hinglish Subtitles */}
      <SkitSubtitles phrases={activeSubtitles} />
    </AbsoluteFill>
  );
};
