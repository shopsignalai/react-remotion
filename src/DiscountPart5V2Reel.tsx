import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { resolveStaticFile } from "./data/assets";
import { sansFont } from "./fonts";
import { SyncedCaptions } from "./liveConcept/SyncedCaptions";
import {
  DISCOUNT_PART5_V2_CAPTIONS,
  DISCOUNT_PART5_V2_DURATION,
  DISCOUNT_PART5_V2_SCENES,
} from "./discountPart5Reel/discountPart5V2Data";
import {
  LugV2Scene1Hook,
  LugV2Scene2Mistake,
  LugV2Scene3Rehook,
  LugV2Scene4Solution,
  LugV2Scene5Cliffhanger,
} from "./discountPart5Reel/LuggageV2Scenes";

export type DiscountPart5V2ReelProps = {
  audioFile: string;
};

export const DiscountPart5V2Reel: React.FC<DiscountPart5V2ReelProps> = ({
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/discount-part5-v2.mp3"]) ??
    staticFile("audio/discount-part5-v2.mp3");

  const progressPct = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const scale = durationInFrames / DISCOUNT_PART5_V2_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const s1From = fAt(DISCOUNT_PART5_V2_SCENES.scene1.from);
  const s2From = fAt(DISCOUNT_PART5_V2_SCENES.scene2.from);
  const s3From = fAt(DISCOUNT_PART5_V2_SCENES.scene3.from);
  const s4From = fAt(DISCOUNT_PART5_V2_SCENES.scene4.from);
  const s5From = fAt(DISCOUNT_PART5_V2_SCENES.scene5.from);

  const s1Dur = Math.max(1, s2From - s1From);
  const s2Dur = Math.max(1, s3From - s2From);
  const s3Dur = Math.max(1, s4From - s3From);
  const s4Dur = Math.max(1, s5From - s4From);
  const s5Dur = Math.max(1, durationInFrames - s5From);

  const activeCaption = DISCOUNT_PART5_V2_CAPTIONS.find((seg) => {
    const start = fAt(seg.startFrame);
    const displayEnd = fAt(seg.displayEndFrame);
    return frame >= start && frame <= displayEnd;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#181C22",
        overflow: "hidden",
      }}
    >
      {/* Audio Track */}
      <Audio src={resolvedAudio} volume={1} />

      {/* Top Deep Charcoal Frame Bar (#181C22, Fixed, Horizontal Padding >= 60px) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 60,
          right: 60,
          height: 340,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 46,
          fontFamily: sansFont,
          textAlign: "center",
          zIndex: 20,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(245, 158, 11, 0.14)",
            border: "1.5px solid rgba(245, 158, 11, 0.45)",
            borderRadius: 999,
            padding: "8px 26px",
            fontSize: 20,
            fontWeight: 800,
            color: "#F59E0B",
            letterSpacing: "0.13em",
            marginBottom: 20,
          }}
        >
          RETAIL PLAYBOOK • PART 5 • @shopsignalai
        </div>

        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        >
          “Thoda Aur Discount De Do!”
        </div>
      </div>

      {/* Middle Animated Stage (1080x1080 Square, y: 340–1420px) */}
      <div
        style={{
          position: "absolute",
          top: 340,
          left: 0,
          width: 1080,
          height: 1080,
          overflow: "hidden",
          borderTop: "2px solid rgba(245, 158, 11, 0.3)",
          borderBottom: "2px solid rgba(245, 158, 11, 0.3)",
          zIndex: 10,
        }}
      >
        <Sequence durationInFrames={s1Dur}>
          <LugV2Scene1Hook durationInFrames={s1Dur} />
        </Sequence>

        <Sequence from={s2From} durationInFrames={s2Dur}>
          <LugV2Scene2Mistake durationInFrames={s2Dur} />
        </Sequence>

        <Sequence from={s3From} durationInFrames={s3Dur}>
          <LugV2Scene3Rehook durationInFrames={s3Dur} />
        </Sequence>

        <Sequence from={s4From} durationInFrames={s4Dur}>
          <LugV2Scene4Solution durationInFrames={s4Dur} />
        </Sequence>

        <Sequence from={s5From} durationInFrames={s5Dur}>
          <LugV2Scene5Cliffhanger durationInFrames={s5Dur} />
        </Sequence>
      </div>

      {/* Bottom Deep Charcoal Frame Bar (#181C22, Word-by-Word Kinetic Subtitles) */}
      {activeCaption ? (
        <SyncedCaptions
          words={activeCaption.words}
          startFrame={fAt(activeCaption.startFrame)}
          endFrame={fAt(activeCaption.endFrame)}
          activeColor="#F59E0B"
          italic={false}
          activeScale={1.1}
        />
      ) : null}

      {/* Thin Amber Progress Bar Along Bottom Edge */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          zIndex: 30,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            backgroundColor: "#F59E0B",
            boxShadow: "0 0 18px rgba(245, 158, 11, 0.75)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
