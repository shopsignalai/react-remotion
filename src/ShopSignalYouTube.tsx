import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import {
  YOUTUBE_SUBTITLES,
  scaleYouTubeSubtitles,
  scaleYouTubeTimeline,
} from "./youtube/youtubeData";
import {
  YouTubeLowerThirdSubtitles,
  YouTubeTopHeader,
} from "./youtube/YouTubeShell";
import {
  YouTubeScene1ShowroomFloor,
  YouTubeScene2BlindSpot,
  YouTubeScene3ZeroHardware,
  YouTubeScene4Checklist,
} from "./youtube/Scenes1To4";
import {
  YouTubeScene5RoleAlerts,
  YouTubeScene6WhatsAppDigest,
  YouTubeScene7Outro,
} from "./youtube/Scenes5To7";

export type ShopSignalYouTubeProps = {
  readonly audioFile: string;
};

export const ShopSignalYouTube: React.FC<ShopSignalYouTubeProps> = ({
  audioFile = "audio/explainer-voiceover.mp3",
}) => {
  const { durationInFrames } = useVideoConfig();

  const timeline = useMemo(
    () => scaleYouTubeTimeline(durationInFrames),
    [durationInFrames],
  );

  const subtitles = useMemo(
    () => scaleYouTubeSubtitles(YOUTUBE_SUBTITLES, durationInFrames),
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
        <YouTubeScene1ShowroomFloor />
      </Sequence>

      <Sequence
        from={timeline.scene2.from}
        durationInFrames={timeline.scene2.durationInFrames}
      >
        <YouTubeScene2BlindSpot />
      </Sequence>

      <Sequence
        from={timeline.scene3.from}
        durationInFrames={timeline.scene3.durationInFrames}
      >
        <YouTubeScene3ZeroHardware />
      </Sequence>

      <Sequence
        from={timeline.scene4.from}
        durationInFrames={timeline.scene4.durationInFrames}
      >
        <YouTubeScene4Checklist />
      </Sequence>

      <Sequence
        from={timeline.scene5.from}
        durationInFrames={timeline.scene5.durationInFrames}
      >
        <YouTubeScene5RoleAlerts />
      </Sequence>

      <Sequence
        from={timeline.scene6.from}
        durationInFrames={timeline.scene6.durationInFrames}
      >
        <YouTubeScene6WhatsAppDigest />
      </Sequence>

      <Sequence
        from={timeline.scene7.from}
        durationInFrames={timeline.scene7.durationInFrames}
      >
        <YouTubeScene7Outro />
      </Sequence>

      <YouTubeTopHeader timeline={timeline} />
      <YouTubeLowerThirdSubtitles phrases={subtitles} />
    </AbsoluteFill>
  );
};
