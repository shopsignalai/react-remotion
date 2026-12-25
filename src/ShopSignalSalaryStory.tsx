import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import { SalarySubtitles } from "./salary/SalaryBackdrop";
import {
  SALARY_SUBTITLES,
  scaleSalarySubtitles,
  scaleSalaryTimeline,
} from "./salary/salaryData";
import {
  SalaryScene1HookMath,
  SalaryScene2SwapMontage,
  SalaryScene3InsightBoard,
  SalaryScene4CoachPhone,
  SalaryScene5TurnaroundCTA,
} from "./salary/SalaryScenes";

export type ShopSignalSalaryStoryProps = {
  readonly audioFile: string;
};

export const ShopSignalSalaryStory: React.FC<ShopSignalSalaryStoryProps> = ({
  audioFile = "audio/salary_story.mp3",
}) => {
  const { durationInFrames } = useVideoConfig();

  const timeline = useMemo(
    () => scaleSalaryTimeline(durationInFrames),
    [durationInFrames],
  );

  const subtitles = useMemo(
    () => scaleSalarySubtitles(SALARY_SUBTITLES, durationInFrames),
    [durationInFrames],
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FFFBEB",
        overflow: "hidden",
      }}
    >
      <Audio src={staticFile(audioFile)} volume={1} />

      <Sequence durationInFrames={timeline.scene1.durationInFrames}>
        <SalaryScene1HookMath />
      </Sequence>

      <Sequence
        from={timeline.scene2.from}
        durationInFrames={timeline.scene2.durationInFrames}
      >
        <SalaryScene2SwapMontage />
      </Sequence>

      <Sequence
        from={timeline.scene3.from}
        durationInFrames={timeline.scene3.durationInFrames}
      >
        <SalaryScene3InsightBoard />
      </Sequence>

      <Sequence
        from={timeline.scene4.from}
        durationInFrames={timeline.scene4.durationInFrames}
      >
        <SalaryScene4CoachPhone />
      </Sequence>

      <Sequence
        from={timeline.scene5.from}
        durationInFrames={timeline.scene5.durationInFrames}
      >
        <SalaryScene5TurnaroundCTA />
      </Sequence>

      <SalarySubtitles phrases={subtitles} />
    </AbsoluteFill>
  );
};
