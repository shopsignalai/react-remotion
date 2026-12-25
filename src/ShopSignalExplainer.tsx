import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import {
  EXPLAINER_SUBTITLES,
  scaleExplainerSubtitles,
  scaleExplainerTimeline,
} from "./explainer/explainerData";
import {
  ExplainerSubtitles,
  ExplainerTopHeader,
} from "./explainer/ExplainerShell";
import {
  ExplainerScene1Hook,
  ExplainerScene2BlindSpot,
  ExplainerScene3Reveal,
  ExplainerScene4Checklist,
} from "./explainer/Scenes1To4";
import {
  ExplainerScene5Roles,
  ExplainerScene6WhatsApp,
  ExplainerScene7Outro,
} from "./explainer/Scenes5To7";

export type ShopSignalExplainerProps = {
  readonly audioFile: string;
};

export const ShopSignalExplainer: React.FC<ShopSignalExplainerProps> = ({
  audioFile = "audio/explainer-voiceover.mp3",
}) => {
  const { durationInFrames } = useVideoConfig();

  const timeline = useMemo(
    () => scaleExplainerTimeline(durationInFrames),
    [durationInFrames],
  );

  const subtitles = useMemo(
    () => scaleExplainerSubtitles(EXPLAINER_SUBTITLES, durationInFrames),
    [durationInFrames],
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F8FAFC",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(audioFile)} volume={1} />

      <Sequence durationInFrames={timeline.scene1.durationInFrames}>
        <ExplainerScene1Hook />
      </Sequence>

      <Sequence
        from={timeline.scene2.from}
        durationInFrames={timeline.scene2.durationInFrames}
      >
        <ExplainerScene2BlindSpot />
      </Sequence>

      <Sequence
        from={timeline.scene3.from}
        durationInFrames={timeline.scene3.durationInFrames}
      >
        <ExplainerScene3Reveal />
      </Sequence>

      <Sequence
        from={timeline.scene4.from}
        durationInFrames={timeline.scene4.durationInFrames}
      >
        <ExplainerScene4Checklist />
      </Sequence>

      <Sequence
        from={timeline.scene5.from}
        durationInFrames={timeline.scene5.durationInFrames}
      >
        <ExplainerScene5Roles />
      </Sequence>

      <Sequence
        from={timeline.scene6.from}
        durationInFrames={timeline.scene6.durationInFrames}
      >
        <ExplainerScene6WhatsApp />
      </Sequence>

      <Sequence
        from={timeline.scene7.from}
        durationInFrames={timeline.scene7.durationInFrames}
      >
        <ExplainerScene7Outro />
      </Sequence>

      <ExplainerTopHeader timeline={timeline} />
      <ExplainerSubtitles phrases={subtitles} />
    </AbsoluteFill>
  );
};
