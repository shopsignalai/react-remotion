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
  PART7_CAPTIONS,
  PART7_DURATION,
  PART7_SCENES,
} from "./mangolpuriPart7/part7Data";
import {
  Part7Scene1Market,
  Part7Scene2Objection,
  Part7Scene3Walkout,
  Part7Scene4Spotlight,
  Part7Scene5Question1,
  Part7Scene6Question2,
  Part7Scene7Outro,
} from "./mangolpuriPart7/Part7Scenes";
import { ChunkyReelCaptions } from "./saamneWalaPart6/ChunkyReelCaptions";

export type MangolpuriStockPart7SyncedReelProps = {
  audioFile: string;
};

export const MangolpuriStockPart7SyncedReel: React.FC<
  MangolpuriStockPart7SyncedReelProps
> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/mangolpuri-stock-part7-viral.mp3"]) ??
    staticFile("audio/mangolpuri-stock-part7-viral.mp3");

  const scale = durationInFrames / PART7_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const s1From = fAt(PART7_SCENES.scene1.from);
  const s2From = fAt(PART7_SCENES.scene2.from);
  const s3From = fAt(PART7_SCENES.scene3.from);
  const s4From = fAt(PART7_SCENES.scene4.from);
  const s5From = fAt(PART7_SCENES.scene5.from);
  const s6From = fAt(PART7_SCENES.scene6.from);
  const s7From = fAt(PART7_SCENES.scene7.from);

  const s1Dur = Math.max(1, s2From - s1From);
  const s2Dur = Math.max(1, s3From - s2From);
  const s3Dur = Math.max(1, s4From - s3From);
  const s4Dur = Math.max(1, s5From - s4From);
  const s5Dur = Math.max(1, s6From - s5From);
  const s6Dur = Math.max(1, s7From - s6From);
  const s7Dur = Math.max(1, durationInFrames - s7From);

  const activeCaption = PART7_CAPTIONS.find((seg) => {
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

      {/* 7 Audio-Synced Multi-Scene Garment Market Story */}
      <Sequence durationInFrames={s1Dur}>
        <Part7Scene1Market durationInFrames={s1Dur} />
      </Sequence>

      <Sequence from={s2From} durationInFrames={s2Dur}>
        <Part7Scene2Objection durationInFrames={s2Dur} />
      </Sequence>

      <Sequence from={s3From} durationInFrames={s3Dur}>
        <Part7Scene3Walkout durationInFrames={s3Dur} />
      </Sequence>

      <Sequence from={s4From} durationInFrames={s4Dur}>
        <Part7Scene4Spotlight durationInFrames={s4Dur} />
      </Sequence>

      <Sequence from={s5From} durationInFrames={s5Dur}>
        <Part7Scene5Question1 durationInFrames={s5Dur} />
      </Sequence>

      <Sequence from={s6From} durationInFrames={s6Dur}>
        <Part7Scene6Question2 durationInFrames={s6Dur} />
      </Sequence>

      <Sequence from={s7From} durationInFrames={s7Dur}>
        <Part7Scene7Outro durationInFrames={s7Dur} />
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
