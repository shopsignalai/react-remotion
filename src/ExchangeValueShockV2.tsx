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
  EXCHANGE_V2_BEATS,
  EXCHANGE_V2_CAPTIONS,
  EXCHANGE_V2_DURATION,
} from "./exchangeValueShockV2/exchangeV2Data";
import {
  ExchangeBeat10Outro,
  ExchangeBeat1Arrival,
  ExchangeBeat2PriceShock,
  ExchangeBeat3EgoHurt,
  ExchangeBeat4MistakeGlass,
  ExchangeBeat5EmeraldShift,
  ExchangeBeat6BaseRate,
  ExchangeBeat7BonusDrop,
  ExchangeBeat8SixThousandTotal,
  ExchangeBeat9ShopSignalCoach,
} from "./exchangeValueShockV2/ExchangeV2Beats";
import { sansFont } from "./fonts";
import { ChunkyReelCaptions } from "./saamneWalaPart6/ChunkyReelCaptions";

export type ExchangeValueShockV2Props = {
  audioFile: string;
};

export const ExchangeValueShockV2: React.FC<ExchangeValueShockV2Props> = ({
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/exchange-value-shock.mp3"]) ??
    staticFile("audio/exchange-value-shock.mp3");

  const scale = durationInFrames / EXCHANGE_V2_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const starts = [
    fAt(EXCHANGE_V2_BEATS.beat1.from),
    fAt(EXCHANGE_V2_BEATS.beat2.from),
    fAt(EXCHANGE_V2_BEATS.beat3.from),
    fAt(EXCHANGE_V2_BEATS.beat4.from),
    fAt(EXCHANGE_V2_BEATS.beat5.from),
    fAt(EXCHANGE_V2_BEATS.beat6.from),
    fAt(EXCHANGE_V2_BEATS.beat7.from),
    fAt(EXCHANGE_V2_BEATS.beat8.from),
    fAt(EXCHANGE_V2_BEATS.beat9.from),
    fAt(EXCHANGE_V2_BEATS.beat10.from),
  ];

  const dur = (idx: number) => {
    const next = idx < starts.length - 1 ? starts[idx + 1] : durationInFrames;
    return Math.max(1, next - starts[idx]);
  };

  const activeCaption = EXCHANGE_V2_CAPTIONS.find((seg) => {
    const start = fAt(seg.startFrame);
    const displayEnd = fAt(seg.displayEndFrame);
    return frame >= start && frame <= displayEnd;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#070B14",
        overflow: "hidden",
      }}
    >
      {/* Audio Track */}
      <Audio src={resolvedAudio} volume={1} />

      {/* 10 Ultra-Smooth 60fps Word-Synced Dark-Tech Showroom Beats */}
      <Sequence durationInFrames={dur(0)}>
        <ExchangeBeat1Arrival durationInFrames={dur(0)} />
      </Sequence>
      <Sequence from={starts[1]} durationInFrames={dur(1)}>
        <ExchangeBeat2PriceShock durationInFrames={dur(1)} />
      </Sequence>
      <Sequence from={starts[2]} durationInFrames={dur(2)}>
        <ExchangeBeat3EgoHurt durationInFrames={dur(2)} />
      </Sequence>
      <Sequence from={starts[3]} durationInFrames={dur(3)}>
        <ExchangeBeat4MistakeGlass durationInFrames={dur(3)} />
      </Sequence>
      <Sequence from={starts[4]} durationInFrames={dur(4)}>
        <ExchangeBeat5EmeraldShift durationInFrames={dur(4)} />
      </Sequence>
      <Sequence from={starts[5]} durationInFrames={dur(5)}>
        <ExchangeBeat6BaseRate durationInFrames={dur(5)} />
      </Sequence>
      <Sequence from={starts[6]} durationInFrames={dur(6)}>
        <ExchangeBeat7BonusDrop durationInFrames={dur(6)} />
      </Sequence>
      <Sequence from={starts[7]} durationInFrames={dur(7)}>
        <ExchangeBeat8SixThousandTotal durationInFrames={dur(7)} />
      </Sequence>
      <Sequence from={starts[8]} durationInFrames={dur(8)}>
        <ExchangeBeat9ShopSignalCoach durationInFrames={dur(8)} />
      </Sequence>
      <Sequence from={starts[9]} durationInFrames={dur(9)}>
        <ExchangeBeat10Outro durationInFrames={dur(9)} />
      </Sequence>

      {/* Subtle Glass Pill @shopsignalai Watermark (top: 250px, left: 60px) */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 60,
          backgroundColor: "rgba(7, 11, 20, 0.58)",
          backdropFilter: "blur(10px)",
          border: "1.5px solid rgba(255, 255, 255, 0.22)",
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

      {/* Exact Audio-Synced Word-by-Word Captions at bottom: 375px */}
      {activeCaption ? (
        <ChunkyReelCaptions
          words={activeCaption.words}
          startFrame={fAt(activeCaption.startFrame)}
          endFrame={fAt(activeCaption.endFrame)}
          activeScale={1.12}
          strokeColor="#020617"
        />
      ) : null}
    </AbsoluteFill>
  );
};
