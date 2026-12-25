import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import {
  STORY_SUBTITLES,
  scaleStorySubtitles,
  scaleStoryTimeline,
} from "./story/storyData";
import { StorySubtitles } from "./story/ShowroomBackdrop";
import {
  StoryScene1Hook,
  StoryScene2LostCommission,
  StoryScene3Confrontation,
  StoryScene4BlindSpots,
} from "./story/StoryScenes1To4";
import {
  StoryScene5MirrorPhone,
  StoryScene6Turnaround,
  StoryScene7Outro,
} from "./story/StoryScenes5To7";

export type ShopSignalSalesmanStoryProps = {
  readonly audioFile: string;
};

export const ShopSignalSalesmanStory: React.FC<
  ShopSignalSalesmanStoryProps
> = ({ audioFile = "audio/salesman_story.mp3" }) => {
  const { durationInFrames } = useVideoConfig();

  const timeline = useMemo(
    () => scaleStoryTimeline(durationInFrames),
    [durationInFrames],
  );

  const subtitles = useMemo(
    () => scaleStorySubtitles(STORY_SUBTITLES, durationInFrames),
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
        <StoryScene1Hook />
      </Sequence>

      <Sequence
        from={timeline.scene2.from}
        durationInFrames={timeline.scene2.durationInFrames}
      >
        <StoryScene2LostCommission />
      </Sequence>

      <Sequence
        from={timeline.scene3.from}
        durationInFrames={timeline.scene3.durationInFrames}
      >
        <StoryScene3Confrontation />
      </Sequence>

      <Sequence
        from={timeline.scene4.from}
        durationInFrames={timeline.scene4.durationInFrames}
      >
        <StoryScene4BlindSpots />
      </Sequence>

      <Sequence
        from={timeline.scene5.from}
        durationInFrames={timeline.scene5.durationInFrames}
      >
        <StoryScene5MirrorPhone />
      </Sequence>

      <Sequence
        from={timeline.scene6.from}
        durationInFrames={timeline.scene6.durationInFrames}
      >
        <StoryScene6Turnaround />
      </Sequence>

      <Sequence
        from={timeline.scene7.from}
        durationInFrames={timeline.scene7.durationInFrames}
      >
        <StoryScene7Outro />
      </Sequence>

      <StorySubtitles phrases={subtitles} />
    </AbsoluteFill>
  );
};
