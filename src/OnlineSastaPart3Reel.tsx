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
  ONLINE_PART3_CAPTIONS,
  ONLINE_PART3_DURATION,
  ONLINE_PART3_SCENES,
} from "./onlinePart3Reel/onlinePart3Data";
import {
  OnlineScene1Hook,
  OnlineScene2Mistakes,
  OnlineScene3Solution,
  OnlineScene4Cliffhanger,
} from "./onlinePart3Reel/OnlineScenes";

export type OnlineSastaPart3ReelProps = {
  audioFile: string;
};

export const OnlineSastaPart3Reel: React.FC<OnlineSastaPart3ReelProps> = ({
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/online-sasta-part3.mp3"]) ??
    staticFile("audio/online-sasta-part3.mp3");

  const progressPct = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const scale = durationInFrames / ONLINE_PART3_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const s1From = fAt(ONLINE_PART3_SCENES.scene1.from);
  const s2From = fAt(ONLINE_PART3_SCENES.scene2.from);
  const s3From = fAt(ONLINE_PART3_SCENES.scene3.from);
  const s4From = fAt(ONLINE_PART3_SCENES.scene4.from);

  const s1Dur = Math.max(1, s2From - s1From);
  const s2Dur = Math.max(1, s3From - s2From);
  const s3Dur = Math.max(1, s4From - s3From);
  const s4Dur = Math.max(1, durationInFrames - s4From);

  const activeCaption = ONLINE_PART3_CAPTIONS.find((seg) => {
    const start = fAt(seg.startFrame);
    const displayEnd = fAt(seg.displayEndFrame);
    return frame >= start && frame <= displayEnd;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B1120",
        overflow: "hidden",
      }}
    >
      {/* Audio Track */}
      <Audio src={resolvedAudio} volume={1} />

      {/* Top Deep Slate Frame Bar (#0B1120, Fixed, Padding >= 60px) */}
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
            backgroundColor: "rgba(56, 189, 248, 0.12)",
            border: "1.5px solid rgba(56, 189, 248, 0.42)",
            borderRadius: 999,
            padding: "8px 26px",
            fontSize: 20,
            fontWeight: 800,
            color: "#38BDF8",
            letterSpacing: "0.13em",
            marginBottom: 20,
          }}
        >
          RETAIL PLAYBOOK • PART 3 • @shopsignalai
        </div>

        <div
          style={{
            fontSize: 66,
            fontWeight: 900,
            color: "#FFFFFF",
            letterSpacing: "-0.03em",
            lineHeight: 1.06,
          }}
        >
          “Online Sasta Mil Raha Hai!”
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
          borderTop: "2px solid rgba(56, 189, 248, 0.3)",
          borderBottom: "2px solid rgba(56, 189, 248, 0.3)",
          zIndex: 10,
        }}
      >
        <Sequence durationInFrames={s1Dur}>
          <OnlineScene1Hook durationInFrames={s1Dur} />
        </Sequence>

        <Sequence from={s2From} durationInFrames={s2Dur}>
          <OnlineScene2Mistakes durationInFrames={s2Dur} />
        </Sequence>

        <Sequence from={s3From} durationInFrames={s3Dur}>
          <OnlineScene3Solution durationInFrames={s3Dur} />
        </Sequence>

        <Sequence from={s4From} durationInFrames={s4Dur}>
          <OnlineScene4Cliffhanger durationInFrames={s4Dur} />
        </Sequence>
      </div>

      {/* Bottom Deep Slate Bar (#0B1120): Amber/Gold (#F59E0B) Highlighted Captions */}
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

      {/* Bottom Amber Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 1080,
          height: 10,
          backgroundColor: "rgba(255, 255, 255, 0.12)",
          zIndex: 50,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: "#F59E0B",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
