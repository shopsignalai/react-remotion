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
import {
  LIVE_CONCEPT_CAPTIONS,
  LIVE_CONCEPT_DURATION,
  LIVE_CONCEPT_SCENES,
} from "./liveConcept/liveConceptData";
import {
  Scene1RetailMath,
  Scene2CCTVPunchline,
  Scene3LiveSync,
  Scene4ZeroHardware,
  Scene5BrandedCTA,
} from "./liveConcept/LiveConceptScenes";
import { SyncedCaptions } from "./liveConcept/SyncedCaptions";
import { resolveStaticFile } from "./data/assets";
import { sansFont } from "./fonts";

export type ShopSignalLiveConceptProps = {
  audioFile: string;
};

export const ShopSignalLiveConcept: React.FC<ShopSignalLiveConceptProps> = ({
  audioFile,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const resolvedAudio =
    resolveStaticFile([audioFile, "audio/build_shopsignal.mp3"]) ??
    staticFile("audio/build_shopsignal.mp3");

  // Optional background music & SFX hooks inside /public/audio/sfx/
  const bgLoopSrc = resolveStaticFile(["audio/sfx/bg-loop.mp3"]);
  const whooshSrc = resolveStaticFile(["audio/sfx/whoosh.mp3"]);
  const popSrc = resolveStaticFile(["audio/sfx/pop.mp3"]);
  const stampSrc = resolveStaticFile(["audio/sfx/stamp.mp3"]);
  const chimeSrc = resolveStaticFile(["audio/sfx/chime.mp3"]);

  const progressPct = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 100],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const scale = durationInFrames / LIVE_CONCEPT_DURATION;
  const fAt = (f: number) => Math.round(f * scale);

  const s1From = fAt(LIVE_CONCEPT_SCENES.scene1.from);
  const s2From = fAt(LIVE_CONCEPT_SCENES.scene2.from);
  const s3From = fAt(LIVE_CONCEPT_SCENES.scene3.from);
  const s4From = fAt(LIVE_CONCEPT_SCENES.scene4.from);
  const s5From = fAt(LIVE_CONCEPT_SCENES.scene5.from);

  const s1Dur = Math.max(1, s2From - s1From);
  const s2Dur = Math.max(1, s3From - s2From);
  const s3Dur = Math.max(1, s4From - s3From);
  const s4Dur = Math.max(1, s5From - s4From);
  const s5Dur = Math.max(1, durationInFrames - s5From);

  const activeCaption = LIVE_CONCEPT_CAPTIONS.find((seg) => {
    const start = fAt(seg.startFrame);
    const displayEnd = fAt(seg.displayEndFrame);
    return frame >= start && frame <= displayEnd;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        overflow: "hidden",
      }}
    >
      {/* Primary Voiceover Track */}
      <Audio src={resolvedAudio} volume={1} />

      {/* Optional Background Music & SFX */}
      {bgLoopSrc ? <Audio src={bgLoopSrc} volume={0.12} loop /> : null}
      {whooshSrc
        ? [fAt(60), fAt(134), s2From, s3From, fAt(779), s4From, s5From].map(
            (at, idx) => (
              <Sequence key={`whoosh-${idx}`} from={Math.max(1, at)} durationInFrames={36}>
                <Audio src={whooshSrc} volume={0.35} />
              </Sequence>
            ),
          )
        : null}
      {popSrc
        ? [fAt(202), fAt(246), fAt(672), fAt(724), fAt(882), fAt(932), fAt(960)].map(
            (at, idx) => (
              <Sequence key={`pop-${idx}`} from={Math.max(1, at)} durationInFrames={24}>
                <Audio src={popSrc} volume={0.35} />
              </Sequence>
            ),
          )
        : null}
      {stampSrc ? (
        <Sequence from={fAt(421)} durationInFrames={36}>
          <Audio src={stampSrc} volume={0.35} />
        </Sequence>
      ) : null}
      {chimeSrc
        ? [fAt(568), fAt(992), fAt(1153)].map((at, idx) => (
            <Sequence key={`chime-${idx}`} from={Math.max(1, at)} durationInFrames={45}>
              <Audio src={chimeSrc} volume={0.35} />
            </Sequence>
          ))
        : null}

      {/* Top Black Letterbox Bar (y: 0–340px) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 340,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 46,
          fontFamily: sansFont,
          zIndex: 20,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            border: "1.5px solid rgba(255, 255, 255, 0.22)",
            borderRadius: 999,
            padding: "8px 24px",
            fontSize: 22,
            fontWeight: 800,
            color: "#FACC15",
            letterSpacing: "0.18em",
            marginBottom: 18,
          }}
        >
          SHOPSIGNAL
        </div>

        <div
          style={{
            fontSize: 74,
            fontWeight: 900,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            textAlign: "center",
          }}
        >
          <span style={{ color: "#FFFFFF" }}>Showroom </span>
          <span style={{ color: "#FACC15" }}>Blind Spot</span>
        </div>
      </div>

      {/* Middle Animated 1080x1080 Square Stage (y: 340–1420px, Clipped) */}
      <div
        style={{
          position: "absolute",
          top: 340,
          left: 0,
          width: 1080,
          height: 1080,
          overflow: "hidden",
          borderTop: "2px solid rgba(255, 255, 255, 0.12)",
          borderBottom: "2px solid rgba(255, 255, 255, 0.12)",
          zIndex: 10,
        }}
      >
        <Sequence durationInFrames={s1Dur}>
          <Scene1RetailMath durationInFrames={s1Dur} />
        </Sequence>

        <Sequence from={s2From} durationInFrames={s2Dur}>
          <Scene2CCTVPunchline durationInFrames={s2Dur} />
        </Sequence>

        <Sequence from={s3From} durationInFrames={s3Dur}>
          <Scene3LiveSync durationInFrames={s3Dur} />
        </Sequence>

        <Sequence from={s4From} durationInFrames={s4Dur}>
          <Scene4ZeroHardware durationInFrames={s4Dur} />
        </Sequence>

        <Sequence from={s5From} durationInFrames={s5Dur}>
          <Scene5BrandedCTA durationInFrames={s5Dur} />
        </Sequence>
      </div>

      {/* Bottom Black Letterbox Bar (y: 1420–1920px): Italic Yellow-Highlighted Captions + Progress Bar */}
      {activeCaption ? (
        <SyncedCaptions
          words={activeCaption.words}
          startFrame={fAt(activeCaption.startFrame)}
          endFrame={fAt(activeCaption.endFrame)}
          activeColor="#FACC15"
        />
      ) : null}

      {/* Bottom-Edge Thin Yellow Progress Bar (0% -> 100%) */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: 1080,
          height: 12,
          backgroundColor: "rgba(255, 255, 255, 0.14)",
          zIndex: 50,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: "#FACC15",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
