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
import { WidescreenSubtitles } from "./storyYoutube/WidescreenShowroom";
import {
  WidescreenScene1Hook,
  WidescreenScene2LostCommission,
  WidescreenScene3Confrontation,
  WidescreenScene4BlindSpots,
} from "./storyYoutube/WidescreenScenes1To4";
import {
  WidescreenScene5MirrorPhone,
  WidescreenScene6Turnaround,
  WidescreenScene7Outro,
} from "./storyYoutube/WidescreenScenes5To7";

export type ShopSignalSalesmanStoryYouTubeProps = {
  readonly audioFile: string;
};

export const ShopSignalSalesmanStoryYouTube: React.FC<
  ShopSignalSalesmanStoryYouTubeProps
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
        <WidescreenScene1Hook />
      </Sequence>

      <Sequence
        from={timeline.scene2.from}
        durationInFrames={timeline.scene2.durationInFrames}
      >
        <WidescreenScene2LostCommission />
      </Sequence>

      <Sequence
        from={timeline.scene3.from}
        durationInFrames={timeline.scene3.durationInFrames}
      >
        <WidescreenScene3Confrontation />
      </Sequence>

      <Sequence
        from={timeline.scene4.from}
        durationInFrames={timeline.scene4.durationInFrames}
      >
        <WidescreenScene4BlindSpots />
      </Sequence>

      <Sequence
        from={timeline.scene5.from}
        durationInFrames={timeline.scene5.durationInFrames}
      >
        <WidescreenScene5MirrorPhone />
      </Sequence>

      <Sequence
        from={timeline.scene6.from}
        durationInFrames={timeline.scene6.durationInFrames}
      >
        <WidescreenScene6Turnaround />
      </Sequence>

      <Sequence
        from={timeline.scene7.from}
        durationInFrames={timeline.scene7.durationInFrames}
      >
        <WidescreenScene7Outro />
      </Sequence>

      <WidescreenSubtitles phrases={subtitles} />
    </AbsoluteFill>
  );
};
