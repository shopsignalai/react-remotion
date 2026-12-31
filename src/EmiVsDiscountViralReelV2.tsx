import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { resolveStaticFile } from "./data/assets";
import { sansFont } from "./fonts";
import {
  EMI_V2_CAPTIONS,
  EMI_V2_DURATION,
  EMI_V2_SCENES,
} from "./emiVsDiscountV2/emiV2Data";
import {
  EmiV2Scene1Hook,
  EmiV2Scene2Mistake,
  EmiV2Scene3SmartShift,
  EmiV2Scene4Conversion,
  EmiV2Scene5Outro,
} from "./emiVsDiscountV2/EmiV2Scenes";
import { ChunkyReelCaptions } from "./saamneWalaPart6/ChunkyReelCaptions";

export type EmiVsDiscountViralReelV2Props = {
  audioFile: string;
};

export const EmiVsDiscountViralReelV2: React.FC<
  EmiVsDiscountViralReelV2Props
> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/emi-vs-discount-viral-v2.mp3"]) ??
    staticFile("audio/emi-vs-discount-viral-v2.mp3");

  const scale = durationInFrames / EMI_V2_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const s1From = fAt(EMI_V2_SCENES.scene1.from);
  const s2From = fAt(EMI_V2_SCENES.scene2.from);
  const s3From = fAt(EMI_V2_SCENES.scene3.from);
  const s4From = fAt(EMI_V2_SCENES.scene4.from);
  const s5From = fAt(EMI_V2_SCENES.scene5.from);

  const s1Dur = Math.max(1, s2From - s1From);
  const s2Dur = Math.max(1, s3From - s2From);
  const s3Dur = Math.max(1, s4From - s3From);
  const s4Dur = Math.max(1, s5From - s4From);
  const s5Dur = Math.max(1, durationInFrames - s5From);

  const activeCaption = EMI_V2_CAPTIONS.find((seg) => {
    const start = fAt(seg.startFrame);
    const displayEnd = fAt(seg.displayEndFrame);
    return frame >= start && frame <= displayEnd;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0F172A",
        overflow: "hidden",
      }}
    >
      {/* Audio Track */}
      <Audio src={resolvedAudio} volume={1} />

      {/* 5 Dynamic Multi-Scene Electronics Showroom Beats */}
      <Sequence durationInFrames={s1Dur}>
        <EmiV2Scene1Hook durationInFrames={s1Dur} />
      </Sequence>

      <Sequence from={s2From} durationInFrames={s2Dur}>
        <EmiV2Scene2Mistake durationInFrames={s2Dur} />
      </Sequence>

      <Sequence from={s3From} durationInFrames={s3Dur}>
        <EmiV2Scene3SmartShift durationInFrames={s3Dur} />
      </Sequence>

      <Sequence from={s4From} durationInFrames={s4Dur}>
        <EmiV2Scene4Conversion durationInFrames={s4Dur} />
      </Sequence>

      <Sequence from={s5From} durationInFrames={s5Dur}>
        <EmiV2Scene5Outro durationInFrames={s5Dur} />
      </Sequence>

      {/* Subtle Semi-Transparent @shopsignalai Pill Watermark (top: 250px, left: 60px) */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 60,
          backgroundColor: "rgba(15, 23, 42, 0.56)",
          backdropFilter: "blur(8px)",
          border: "1.5px solid rgba(255, 255, 255, 0.25)",
          borderRadius: 999,
          padding: "8px 20px",
          fontFamily: sansFont,
          fontSize: 21,
          fontWeight: 800,
          color: "#FFFFFF",
          letterSpacing: "0.02em",
          zIndex: 50,
          pointerEvents: "none",
        }}
      >
        @shopsignalai
      </div>

      {/* Chunky Word-by-Word Outlined Captions at bottom: 375px */}
      {activeCaption ? (
        <ChunkyReelCaptions
          words={activeCaption.words}
          startFrame={fAt(activeCaption.startFrame)}
          endFrame={fAt(activeCaption.endFrame)}
        />
      ) : null}
    </AbsoluteFill>
  );
};
