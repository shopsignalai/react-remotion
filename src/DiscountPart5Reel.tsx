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
  DISCOUNT_PART5_CAPTIONS,
  DISCOUNT_PART5_DURATION,
  DISCOUNT_PART5_SCENES,
} from "./discountPart5Reel/discountPart5Data";
import {
  LugScene1Hook,
  LugScene2Mistake,
  LugScene3Solution,
  LugScene4Cliffhanger,
} from "./discountPart5Reel/LuggageScenes";

export type DiscountPart5ReelProps = {
  audioFile: string;
};

export const DiscountPart5Reel: React.FC<DiscountPart5ReelProps> = ({
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/discount-part5.mp3"]) ??
    staticFile("audio/discount-part5.mp3");

  const progressPct = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const scale = durationInFrames / DISCOUNT_PART5_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const s1From = fAt(DISCOUNT_PART5_SCENES.scene1.from);
  const s2From = fAt(DISCOUNT_PART5_SCENES.scene2.from);
  const s3From = fAt(DISCOUNT_PART5_SCENES.scene3.from);
  const s4From = fAt(DISCOUNT_PART5_SCENES.scene4.from);

  const s1Dur = Math.max(1, s2From - s1From);
  const s2Dur = Math.max(1, s3From - s2From);
  const s3Dur = Math.max(1, s4From - s3From);
  const s4Dur = Math.max(1, durationInFrames - s4From);

  const activeCaption = DISCOUNT_PART5_CAPTIONS.find((seg) => {
    const start = fAt(seg.startFrame);
    const displayEnd = fAt(seg.displayEndFrame);
    return frame >= start && frame <= displayEnd;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1E242B",
        overflow: "hidden",
      }}
    >
      {/* Audio Track */}
      <Audio src={resolvedAudio} volume={1} />

      {/* Top Deep Charcoal Frame Bar (#1E242B, Fixed, Horizontal Padding >= 60px) */}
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
            backgroundColor: "rgba(245, 158, 11, 0.13)",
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
          <LugScene1Hook durationInFrames={s1Dur} />
        </Sequence>

        <Sequence from={s2From} durationInFrames={s2Dur}>
          <LugScene2Mistake durationInFrames={s2Dur} />
        </Sequence>

        <Sequence from={s3From} durationInFrames={s3Dur}>
          <LugScene3Solution durationInFrames={s3Dur} />
        </Sequence>

        <Sequence from={s4From} durationInFrames={s4Dur}>
          <LugScene4Cliffhanger durationInFrames={s4Dur} />
        </Sequence>
      </div>

      {/* Bottom Deep Charcoal Frame Bar (#1E242B, Word-by-Word Hinglish Subtitles) */}
      {activeCaption ? (
        <SyncedCaptions
          words={activeCaption.words}
          startFrame={fAt(activeCaption.startFrame)}
          endFrame={fAt(activeCaption.endFrame)}
          activeColor="#F59E0B"
          italic={false}
          activeScale={1.08}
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
