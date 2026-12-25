import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { StorySubtitles } from "./story/ShowroomBackdrop";
import {
  SHORT_STORY_SUBTITLES,
  scaleShortStorySubtitles,
  scaleShortStoryTimeline,
} from "./story/storyShortData";
import {
  ShortScene1HookAndLoss,
  ShortScene2Confrontation,
  ShortScene3BlindSpots,
  ShortScene4MirrorPhone,
  ShortScene5Turnaround,
  ShortScene6Outro,
} from "./story/StoryShortScenes";

export type ShopSignalSalesmanStoryShortProps = {
  readonly audioFile: string;
};

export const ShopSignalSalesmanStoryShort: React.FC<
  ShopSignalSalesmanStoryShortProps
> = ({ audioFile = "audio/salesman_story_short.mp3" }) => {
  const { durationInFrames } = useVideoConfig();

  const timeline = useMemo(
    () => scaleShortStoryTimeline(durationInFrames),
    [durationInFrames],
  );

  const subtitles = useMemo(
    () => scaleShortStorySubtitles(SHORT_STORY_SUBTITLES, durationInFrames),
    [durationInFrames],
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0F172A",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(audioFile)} volume={1} />

      <Sequence durationInFrames={timeline.scene1.durationInFrames}>
        <ShortScene1HookAndLoss />
      </Sequence>

      <Sequence
        from={timeline.scene2.from}
        durationInFrames={timeline.scene2.durationInFrames}
      >
        <ShortScene2Confrontation />
      </Sequence>

      <Sequence
        from={timeline.scene3.from}
        durationInFrames={timeline.scene3.durationInFrames}
      >
        <ShortScene3BlindSpots />
      </Sequence>

      <Sequence
        from={timeline.scene4.from}
        durationInFrames={timeline.scene4.durationInFrames}
      >
        <ShortScene4MirrorPhone />
      </Sequence>

      <Sequence
        from={timeline.scene5.from}
        durationInFrames={timeline.scene5.durationInFrames}
      >
        <ShortScene5Turnaround />
      </Sequence>

      <Sequence
        from={timeline.scene6.from}
        durationInFrames={timeline.scene6.durationInFrames}
      >
        <ShortScene6Outro />
      </Sequence>

      <StorySubtitles phrases={subtitles} />
    </AbsoluteFill>
  );
};
