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
import {
  DEKH_KE_CAPTIONS,
  DEKH_KE_DURATION,
  DEKH_KE_SCENES,
} from "./dekhKeBatata/dekhKeData";
import { sansFont } from "./fonts";
import { SyncedCaptions } from "./liveConcept/SyncedCaptions";
import {
  BoutiqueScene1Hook,
  BoutiqueScene2Mistake,
  BoutiqueScene3WinningTip,
  BoutiqueScene4WinWin,
} from "./boutiqueReel/BoutiqueScenes";

export type DekhKeBatataHoonBoutiqueReelProps = {
  audioFile: string;
};

export const DekhKeBatataHoonBoutiqueReel: React.FC<
  DekhKeBatataHoonBoutiqueReelProps
> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/dekh-ke-batata-hoon.mp3"]) ??
    staticFile("audio/dekh-ke-batata-hoon.mp3");

  const progressPct = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const scale = durationInFrames / DEKH_KE_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const s1From = fAt(DEKH_KE_SCENES.scene1.from);
  const s2From = fAt(DEKH_KE_SCENES.scene2.from);
  const s3From = fAt(DEKH_KE_SCENES.scene3.from);
  const s4From = fAt(DEKH_KE_SCENES.scene4.from);

  const s1Dur = Math.max(1, s2From - s1From);
  const s2Dur = Math.max(1, s3From - s2From);
  const s3Dur = Math.max(1, s4From - s3From);
  const s4Dur = Math.max(1, durationInFrames - s4From);

  const activeCaption = DEKH_KE_CAPTIONS.find((seg) => {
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

      {/* Top Deep Navy Frame Bar (#0F172A, Fixed, Horizontal Padding >= 60px) */}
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
            backgroundColor: "rgba(45, 212, 191, 0.14)",
            border: "1.5px solid rgba(45, 212, 191, 0.45)",
            borderRadius: 999,
            padding: "8px 26px",
            fontSize: 22,
            fontWeight: 800,
            color: "#2DD4BF",
            letterSpacing: "0.2em",
            marginBottom: 20,
          }}
        >
          RETAIL PLAYBOOK
        </div>

        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
          }}
        >
          “Dekh Ke Batata Hoon!”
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
          borderTop: "2px solid rgba(45, 212, 191, 0.25)",
          borderBottom: "2px solid rgba(45, 212, 191, 0.25)",
          zIndex: 10,
        }}
      >
        <Sequence durationInFrames={s1Dur}>
          <BoutiqueScene1Hook durationInFrames={s1Dur} />
        </Sequence>

        <Sequence from={s2From} durationInFrames={s2Dur}>
          <BoutiqueScene2Mistake durationInFrames={s2Dur} />
        </Sequence>

        <Sequence from={s3From} durationInFrames={s3Dur}>
          <BoutiqueScene3WinningTip durationInFrames={s3Dur} />
        </Sequence>

        <Sequence from={s4From} durationInFrames={s4Dur}>
          <BoutiqueScene4WinWin durationInFrames={s4Dur} />
        </Sequence>
      </div>

      {/* Bottom Deep Navy Bar: Coral/Amber (#FB923C) Active-Word Captions */}
      {activeCaption ? (
        <SyncedCaptions
          words={activeCaption.words}
          startFrame={fAt(activeCaption.startFrame)}
          endFrame={fAt(activeCaption.endFrame)}
          activeColor="#FB923C"
          italic={false}
          activeScale={1.08}
        />
      ) : null}

      {/* Bottom Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 1080,
          height: 10,
          backgroundColor: "rgba(255, 255, 255, 0.14)",
          zIndex: 50,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: "#FB923C",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
