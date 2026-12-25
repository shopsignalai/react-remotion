import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  getStaticFiles,
  staticFile,
  useVideoConfig,
} from "remotion";
import { TopHudBar } from "./components/TopHudBar";
import { WordSubtitles } from "./components/WordSubtitles";
import {
  DEFAULT_SUBTITLE_PHRASES,
  VOICEOVER_SUBTITLE_PHRASES,
  type SubtitlePhrase,
} from "./data/subtitles";
import {
  DEFAULT_TIMELINE,
  VOICEOVER_TIMELINE,
  scaleTimeline,
} from "./data/timeline";
import { Scene1Storefront } from "./scenes/Scene1Storefront";
import { Scene2Coupons } from "./scenes/Scene2Coupons";
import { Scene3System } from "./scenes/Scene3System";
import { Scene4CounterPhone } from "./scenes/Scene4CounterPhone";
import { Scene5Coaching } from "./scenes/Scene5Coaching";
import { Scene6WhatsApp } from "./scenes/Scene6WhatsApp";
import { Scene7Finale } from "./scenes/Scene7Finale";

type AudioErrorBoundaryState = {
  readonly hasError: boolean;
};

class AudioErrorBoundary extends React.Component<
  { readonly children: React.ReactNode },
  AudioErrorBoundaryState
> {
  override state: AudioErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AudioErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(): void {
    // Gracefully suppress missing/corrupt voiceover audio errors so render continues
  }

  override render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const SafeVoiceoverAudio: React.FC<{ readonly audioFile: string }> = ({
  audioFile,
}) => {
  const fileExists =
    Boolean(audioFile) &&
    getStaticFiles().some((file) => file.name === audioFile);

  if (!fileExists) {
    return null;
  }

  return (
    <AudioErrorBoundary>
      <Audio src={staticFile(audioFile)} />
    </AudioErrorBoundary>
  );
};

function scaleSubtitlePhrases(
  phrases: readonly SubtitlePhrase[],
  baseTotal: number,
  targetTotal: number,
): readonly SubtitlePhrase[] {
  if (baseTotal === targetTotal || baseTotal <= 0) {
    return phrases;
  }
  const ratio = targetTotal / baseTotal;
  return phrases.map((phrase) => ({
    ...phrase,
    startFrame: Math.round(phrase.startFrame * ratio),
    endFrame: Math.round(phrase.endFrame * ratio),
    words: phrase.words.map((w) => ({
      ...w,
      startFrame: Math.round(w.startFrame * ratio),
      endFrame: Math.max(
        Math.round(w.startFrame * ratio) + 1,
        Math.round(w.endFrame * ratio),
      ),
    })),
  }));
}

export type ShopSignalReelProps = {
  readonly audioFile: string;
};

export const ShopSignalReel: React.FC<ShopSignalReelProps> = ({
  audioFile = "voiceover.mp3",
}) => {
  const { durationInFrames } = useVideoConfig();
  const hasVoiceover =
    Boolean(audioFile) &&
    getStaticFiles().some((file) => file.name === audioFile);

  const activeTimeline = hasVoiceover
    ? scaleTimeline(VOICEOVER_TIMELINE, durationInFrames)
    : scaleTimeline(DEFAULT_TIMELINE, durationInFrames);

  const activeSubtitles = hasVoiceover
    ? scaleSubtitlePhrases(
        VOICEOVER_SUBTITLE_PHRASES,
        VOICEOVER_TIMELINE.totalFrames,
        durationInFrames,
      )
    : scaleSubtitlePhrases(
        DEFAULT_SUBTITLE_PHRASES,
        DEFAULT_TIMELINE.totalFrames,
        durationInFrames,
      );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0F172A" }}>
      <SafeVoiceoverAudio audioFile={audioFile} />

      {/* 7 Animated Scenes synchronized to audio length */}
      <Sequence
        name="Scene 1 - Showroom Storefront"
        durationInFrames={activeTimeline.scene1.durationInFrames}
      >
        <Scene1Storefront />
      </Sequence>

      <Sequence
        name="Scene 2 - Not Flat Discounts"
        from={activeTimeline.scene2.from}
        durationInFrames={activeTimeline.scene2.durationInFrames}
      >
        <Scene2Coupons />
      </Sequence>

      <Sequence
        name="Scene 3 - 3-Step System"
        from={activeTimeline.scene3.from}
        durationInFrames={activeTimeline.scene3.durationInFrames}
      >
        <Scene3System />
      </Sequence>

      <Sequence
        name="Scene 4 - Counter Phone"
        from={activeTimeline.scene4.from}
        durationInFrames={activeTimeline.scene4.durationInFrames}
      >
        <Scene4CounterPhone />
      </Sequence>

      <Sequence
        name="Scene 5 - Post-Talk Coaching"
        from={activeTimeline.scene5.from}
        durationInFrames={activeTimeline.scene5.durationInFrames}
      >
        <Scene5Coaching />
      </Sequence>

      <Sequence
        name="Scene 6 - 9 PM Owner Digest"
        from={activeTimeline.scene6.from}
        durationInFrames={activeTimeline.scene6.durationInFrames}
      >
        <Scene6WhatsApp />
      </Sequence>

      <Sequence
        name="Scene 7 - Finale & CTA"
        from={activeTimeline.scene7.from}
        durationInFrames={activeTimeline.scene7.durationInFrames}
      >
        <Scene7Finale
          partBStart={activeTimeline.scene7.partBStart}
          partCStart={activeTimeline.scene7.partCStart}
        />
      </Sequence>

      {/* Persistent Top HUD Bar across all 7 scenes */}
      <TopHudBar timeline={activeTimeline} />

      {/* Word-by-word Hinglish Subtitles in bottom safe zone */}
      <WordSubtitles phrases={activeSubtitles} />
    </AbsoluteFill>
  );
};
