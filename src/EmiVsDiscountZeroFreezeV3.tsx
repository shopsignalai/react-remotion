import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { resolveStaticFile } from "./data/assets";
import {
  EMI_V3_BEATS,
  EMI_V3_CAPTIONS,
  EMI_V3_DURATION,
} from "./emiVsDiscountV3/emiV3Data";
import {
  ZeroFreezeBeat10SplitConversion,
  ZeroFreezeBeat11ShareTrigger,
  ZeroFreezeBeat12PollFollow,
  ZeroFreezeBeat1WalkoutStats,
  ZeroFreezeBeat2MistakeAlert,
  ZeroFreezeBeat3Question,
  ZeroFreezeBeat4PriceSlam,
  ZeroFreezeBeat5WalkoutExit,
  ZeroFreezeBeat6ProShift,
  ZeroFreezeBeat7MacroEighty,
  ZeroFreezeBeat8MonthlyEmi,
  ZeroFreezeBeat9ScreenGuard,
} from "./emiVsDiscountV3/ZeroFreezeScenes";
import { sansFont } from "./fonts";
import { ChunkyReelCaptions } from "./saamneWalaPart6/ChunkyReelCaptions";

export type EmiVsDiscountZeroFreezeV3Props = {
  audioFile: string;
};

export const EmiVsDiscountZeroFreezeV3: React.FC<
  EmiVsDiscountZeroFreezeV3Props
> = ({ audioFile }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/emi-vs-discount-viral-v2.mp3"]) ??
    staticFile("audio/emi-vs-discount-viral-v2.mp3");

  const scale = durationInFrames / EMI_V3_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const starts = [
    fAt(EMI_V3_BEATS.beat1.from),
    fAt(EMI_V3_BEATS.beat2.from),
    fAt(EMI_V3_BEATS.beat3.from),
    fAt(EMI_V3_BEATS.beat4.from),
    fAt(EMI_V3_BEATS.beat5.from),
    fAt(EMI_V3_BEATS.beat6.from),
    fAt(EMI_V3_BEATS.beat7.from),
    fAt(EMI_V3_BEATS.beat8.from),
    fAt(EMI_V3_BEATS.beat9.from),
    fAt(EMI_V3_BEATS.beat10.from),
    fAt(EMI_V3_BEATS.beat11.from),
    fAt(EMI_V3_BEATS.beat12.from),
  ];

  const dur = (idx: number) => {
    const next = idx < starts.length - 1 ? starts[idx + 1] : durationInFrames;
    return Math.max(1, next - starts[idx]);
  };

  const activeCaption = EMI_V3_CAPTIONS.find((seg) => {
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

      {/* 12 Rapid Zero-Freeze Micro-Scenes */}
      <Sequence durationInFrames={dur(0)}>
        <ZeroFreezeBeat1WalkoutStats durationInFrames={dur(0)} />
      </Sequence>
      <Sequence from={starts[1]} durationInFrames={dur(1)}>
        <ZeroFreezeBeat2MistakeAlert durationInFrames={dur(1)} />
      </Sequence>
      <Sequence from={starts[2]} durationInFrames={dur(2)}>
        <ZeroFreezeBeat3Question durationInFrames={dur(2)} />
      </Sequence>
      <Sequence from={starts[3]} durationInFrames={dur(3)}>
        <ZeroFreezeBeat4PriceSlam durationInFrames={dur(3)} />
      </Sequence>
      <Sequence from={starts[4]} durationInFrames={dur(4)}>
        <ZeroFreezeBeat5WalkoutExit durationInFrames={dur(4)} />
      </Sequence>
      <Sequence from={starts[5]} durationInFrames={dur(5)}>
        <ZeroFreezeBeat6ProShift durationInFrames={dur(5)} />
      </Sequence>
      <Sequence from={starts[6]} durationInFrames={dur(6)}>
        <ZeroFreezeBeat7MacroEighty durationInFrames={dur(6)} />
      </Sequence>
      <Sequence from={starts[7]} durationInFrames={dur(7)}>
        <ZeroFreezeBeat8MonthlyEmi durationInFrames={dur(7)} />
      </Sequence>
      <Sequence from={starts[8]} durationInFrames={dur(8)}>
        <ZeroFreezeBeat9ScreenGuard durationInFrames={dur(8)} />
      </Sequence>
      <Sequence from={starts[9]} durationInFrames={dur(9)}>
        <ZeroFreezeBeat10SplitConversion durationInFrames={dur(9)} />
      </Sequence>
      <Sequence from={starts[10]} durationInFrames={dur(10)}>
        <ZeroFreezeBeat11ShareTrigger durationInFrames={dur(10)} />
      </Sequence>
      <Sequence from={starts[11]} durationInFrames={dur(11)}>
        <ZeroFreezeBeat12PollFollow durationInFrames={dur(11)} />
      </Sequence>

      {/* Subtle Semi-Transparent @shopsignalai Pill Watermark (top: 250px, left: 60px) */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 60,
          backgroundColor: "rgba(15, 23, 42, 0.56)",
          backdropFilter: "blur(8px)",
          border: "1.5px solid rgba(255, 255, 255, 0.25)",
          borderRadius: 999,
          padding: "8px 20px",
          fontFamily: sansFont,
          fontSize: 21,
          fontWeight: 800,
          color: "#FFFFFF",
          letterSpacing: "0.02em",
          zIndex: 50,
          pointerEvents: "none",
        }}
      >
        @shopsignalai
      </div>

      {/* Chunky Word-by-Word Outlined Captions (bottom: 375px, 1.15x active pop) */}
      {activeCaption ? (
        <ChunkyReelCaptions
          words={activeCaption.words}
          startFrame={fAt(activeCaption.startFrame)}
          endFrame={fAt(activeCaption.endFrame)}
          activeScale={1.15}
        />
      ) : null}
    </AbsoluteFill>
  );
};
