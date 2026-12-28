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
import { ChunkyReelCaptions } from "./saamneWalaPart6/ChunkyReelCaptions";
import {
  PART6_CAPTIONS,
  PART6_DURATION,
  PART6_SCENES,
} from "./saamneWalaPart6/part6Data";
import {
  Part6Scene1Hook,
  Part6Scene2Mistakes,
  Part6Scene3Rehook,
  Part6Scene4Question1,
  Part6Scene5Question2,
  Part6Scene6Outro,
} from "./saamneWalaPart6/Part6Scenes";

export type SaamneWalaPart6PureRemotionProps = {
  audioFile: string;
};

export const SaamneWalaPart6PureRemotion: React.FC<
  SaamneWalaPart6PureRemotionProps
> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/saamne-wala-part6-viral.mp3"]) ??
    staticFile("audio/saamne-wala-part6-viral.mp3");

  const scale = durationInFrames / PART6_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const s1From = fAt(PART6_SCENES.scene1.from);
  const s2From = fAt(PART6_SCENES.scene2.from);
  const s3From = fAt(PART6_SCENES.scene3.from);
  const s4From = fAt(PART6_SCENES.scene4.from);
  const s5From = fAt(PART6_SCENES.scene5.from);
  const s6From = fAt(PART6_SCENES.scene6.from);

  const s1Dur = Math.max(1, s2From - s1From);
  const s2Dur = Math.max(1, s3From - s2From);
  const s3Dur = Math.max(1, s4From - s3From);
  const s4Dur = Math.max(1, s5From - s4From);
  const s5Dur = Math.max(1, s6From - s5From);
  const s6Dur = Math.max(1, durationInFrames - s6From);

  const activeCaption = PART6_CAPTIONS.find((seg) => {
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

      {/* 6 Dynamic Multi-Angle, Multi-Location Scenes */}
      <Sequence durationInFrames={s1Dur}>
        <Part6Scene1Hook durationInFrames={s1Dur} />
      </Sequence>

      <Sequence from={s2From} durationInFrames={s2Dur}>
        <Part6Scene2Mistakes durationInFrames={s2Dur} />
      </Sequence>

      <Sequence from={s3From} durationInFrames={s3Dur}>
        <Part6Scene3Rehook durationInFrames={s3Dur} />
      </Sequence>

      <Sequence from={s4From} durationInFrames={s4Dur}>
        <Part6Scene4Question1 durationInFrames={s4Dur} />
      </Sequence>

      <Sequence from={s5From} durationInFrames={s5Dur}>
        <Part6Scene5Question2 durationInFrames={s5Dur} />
      </Sequence>

      <Sequence from={s6From} durationInFrames={s6Dur}>
        <Part6Scene6Outro durationInFrames={s6Dur} />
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
