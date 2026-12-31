import { ALL_FORMATS, Input, UrlSource } from "mediabunny";
import {
  type CalculateMetadataFunction,
  Composition,
  getStaticFiles,
  staticFile,
} from "remotion";
import {
  ShopSignalReel,
  type ShopSignalReelProps,
} from "./ShopSignalReel";
import {
  ShopSignalSkitReel,
  type ShopSignalSkitReelProps,
} from "./ShopSignalSkitReel";
import {
  ShopSignalExplainer,
  type ShopSignalExplainerProps,
} from "./ShopSignalExplainer";
import {
  ShopSignalYouTube,
  type ShopSignalYouTubeProps,
} from "./ShopSignalYouTube";
import {
  ShopSignalSalesmanStory,
  type ShopSignalSalesmanStoryProps,
} from "./ShopSignalSalesmanStory";
import {
  ShopSignalSalesmanStoryShort,
  type ShopSignalSalesmanStoryShortProps,
} from "./ShopSignalSalesmanStoryShort";
import {
  ShopSignalSalesmanStoryYouTube,
  type ShopSignalSalesmanStoryYouTubeProps,
} from "./ShopSignalSalesmanStoryYouTube";
import {
  ShopSignalSalaryStory,
  type ShopSignalSalaryStoryProps,
} from "./ShopSignalSalaryStory";
import {
  ShopSignalLiveConcept,
  type ShopSignalLiveConceptProps,
} from "./ShopSignalLiveConcept";
import {
  DekhKeBatataHoonReel,
  type DekhKeBatataHoonReelProps,
} from "./DekhKeBatataHoonReel";
import {
  DekhKeBatataHoonBoutiqueReel,
  type DekhKeBatataHoonBoutiqueReelProps,
} from "./DekhKeBatataHoonBoutiqueReel";
import {
  BasDekhRahaHoonReel,
  type BasDekhRahaHoonReelProps,
} from "./BasDekhRahaHoonReel";
import {
  OnlineSastaPart3Reel,
  type OnlineSastaPart3ReelProps,
} from "./OnlineSastaPart3Reel";
import {
  FamilySePoochkarPart4Reel,
  type FamilySePoochkarPart4ReelProps,
} from "./FamilySePoochkarPart4Reel";
import {
  DiscountPart5Reel,
  type DiscountPart5ReelProps,
} from "./DiscountPart5Reel";
import {
  DiscountPart5V2Reel,
  type DiscountPart5V2ReelProps,
} from "./DiscountPart5V2Reel";
import {
  SaamneWalaPart6PureRemotion,
  type SaamneWalaPart6PureRemotionProps,
} from "./SaamneWalaPart6PureRemotion";
import {
  MangolpuriStockPart7SyncedReel,
  type MangolpuriStockPart7SyncedReelProps,
} from "./MangolpuriStockPart7SyncedReel";
import {
  EmiVsDiscountViralReelV2,
  type EmiVsDiscountViralReelV2Props,
} from "./EmiVsDiscountViralReelV2";
import {
  EmiVsDiscountZeroFreezeV3,
  type EmiVsDiscountZeroFreezeV3Props,
} from "./EmiVsDiscountZeroFreezeV3";
import {
  ExchangeValueShockV2,
  type ExchangeValueShockV2Props,
} from "./ExchangeValueShockV2";
import { DEFAULT_TIMELINE } from "./data/timeline";
import { STORY_DURATION } from "./story/storyData";
import { SHORT_STORY_DURATION } from "./story/storyShortData";
import { SALARY_DURATION } from "./salary/salaryData";
import { LIVE_CONCEPT_DURATION } from "./liveConcept/liveConceptData";
import { DEKH_KE_DURATION } from "./dekhKeBatata/dekhKeData";
import { BAS_DEKH_DURATION } from "./basDekhReel/basDekhData";
import { ONLINE_PART3_DURATION } from "./onlinePart3Reel/onlinePart3Data";
import { FAMILY_PART4_DURATION } from "./familyPart4Reel/familyPart4Data";
import { DISCOUNT_PART5_DURATION } from "./discountPart5Reel/discountPart5Data";
import { DISCOUNT_PART5_V2_DURATION } from "./discountPart5Reel/discountPart5V2Data";
import { PART6_DURATION } from "./saamneWalaPart6/part6Data";
import { PART7_DURATION } from "./mangolpuriPart7/part7Data";
import { EMI_V2_DURATION } from "./emiVsDiscountV2/emiV2Data";
import { EMI_V3_DURATION } from "./emiVsDiscountV3/emiV3Data";
import {
  EXCHANGE_V2_DURATION,
  EXCHANGE_V2_FPS,
} from "./exchangeValueShockV2/exchangeV2Data";
import {
  AUDIO_SKIT_DURATION,
} from "./skit/skitData";

const EXPLAINER_AUDIO_FRAMES = 2092; // public/audio/explainer-voiceover.mp3 (69.72s @ 30fps)

const FPS = 30;

const getAudioDurationInSeconds = async (
  src: string,
  abortSignal?: AbortSignal,
): Promise<number> => {
  const input = new Input({
    formats: ALL_FORMATS,
    source: new UrlSource(src),
  });
  const onAbort = () => {
    input.dispose();
  };
  abortSignal?.addEventListener("abort", onAbort, { once: true });
  try {
    return await input.computeDuration();
  } finally {
    abortSignal?.removeEventListener("abort", onAbort);
    input.dispose();
  }
};

const calculateMetadata: CalculateMetadataFunction<
  ShopSignalReelProps
> = async ({ props, abortSignal }) => {
  const audioExists =
    Boolean(props.audioFile) &&
    getStaticFiles().some((file) => file.name === props.audioFile);

  if (!audioExists) {
    return {
      durationInFrames: DEFAULT_TIMELINE.totalFrames,
    };
  }

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(props.audioFile),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: DEFAULT_TIMELINE.totalFrames,
    };
  }
};

const calculateSkitMetadata: CalculateMetadataFunction<
  ShopSignalSkitReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/reel-02-skit.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: AUDIO_SKIT_DURATION,
    };
  }
};

const calculateExplainerMetadata: CalculateMetadataFunction<
  ShopSignalExplainerProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/explainer-voiceover.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: EXPLAINER_AUDIO_FRAMES,
    };
  }
};

const calculateYouTubeMetadata: CalculateMetadataFunction<
  ShopSignalYouTubeProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/explainer-voiceover.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: EXPLAINER_AUDIO_FRAMES,
    };
  }
};

const calculateStoryMetadata: CalculateMetadataFunction<
  ShopSignalSalesmanStoryProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/salesman_story.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: STORY_DURATION,
    };
  }
};

const calculateShortStoryMetadata: CalculateMetadataFunction<
  ShopSignalSalesmanStoryShortProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/salesman_story_short.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: SHORT_STORY_DURATION,
    };
  }
};

const calculateStoryYouTubeMetadata: CalculateMetadataFunction<
  ShopSignalSalesmanStoryYouTubeProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/salesman_story.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: STORY_DURATION,
    };
  }
};

const calculateSalaryMetadata: CalculateMetadataFunction<
  ShopSignalSalaryStoryProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/salary_story.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: SALARY_DURATION,
    };
  }
};

const calculateLiveConceptMetadata: CalculateMetadataFunction<
  ShopSignalLiveConceptProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/build_shopsignal.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: LIVE_CONCEPT_DURATION,
    };
  }
};

const calculateDekhKeMetadata: CalculateMetadataFunction<
  DekhKeBatataHoonReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/dekh-ke-batata-hoon.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: DEKH_KE_DURATION,
    };
  }
};

const calculateBoutiqueMetadata: CalculateMetadataFunction<
  DekhKeBatataHoonBoutiqueReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/dekh-ke-batata-hoon.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: DEKH_KE_DURATION,
    };
  }
};

const calculateBasDekhMetadata: CalculateMetadataFunction<
  BasDekhRahaHoonReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/just-looking-tip.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: BAS_DEKH_DURATION,
    };
  }
};

const calculateOnlinePart3Metadata: CalculateMetadataFunction<
  OnlineSastaPart3ReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/online-sasta-part3.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: ONLINE_PART3_DURATION,
    };
  }
};

const calculateFamilyPart4Metadata: CalculateMetadataFunction<
  FamilySePoochkarPart4ReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/family-se-poochkar-part4.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: FAMILY_PART4_DURATION,
    };
  }
};

const calculateDiscountPart5Metadata: CalculateMetadataFunction<
  DiscountPart5ReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/discount-part5.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: DISCOUNT_PART5_DURATION,
    };
  }
};

const calculateDiscountPart5V2Metadata: CalculateMetadataFunction<
  DiscountPart5V2ReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/discount-part5-v2.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: DISCOUNT_PART5_V2_DURATION,
    };
  }
};

const calculatePart6PureMetadata: CalculateMetadataFunction<
  SaamneWalaPart6PureRemotionProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/saamne-wala-part6-viral.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: PART6_DURATION,
    };
  }
};

const calculatePart7Metadata: CalculateMetadataFunction<
  MangolpuriStockPart7SyncedReelProps
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/mangolpuri-stock-part7-viral.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: PART7_DURATION,
    };
  }
};

const calculateEmiV2Metadata: CalculateMetadataFunction<
  EmiVsDiscountViralReelV2Props
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/emi-vs-discount-viral-v2.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: EMI_V2_DURATION,
    };
  }
};

const calculateEmiV3Metadata: CalculateMetadataFunction<
  EmiVsDiscountZeroFreezeV3Props
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/emi-vs-discount-viral-v2.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(1, Math.ceil(durationInSeconds * FPS)),
    };
  } catch {
    return {
      durationInFrames: EMI_V3_DURATION,
    };
  }
};

const calculateExchangeV2Metadata: CalculateMetadataFunction<
  ExchangeValueShockV2Props
> = async ({ props, abortSignal }) => {
  const audioPath = props.audioFile || "audio/exchange-value-shock.mp3";

  try {
    const durationInSeconds = await getAudioDurationInSeconds(
      staticFile(audioPath),
      abortSignal,
    );
    return {
      durationInFrames: Math.max(
        1,
        Math.ceil(durationInSeconds * EXCHANGE_V2_FPS),
      ),
    };
  } catch {
    return {
      durationInFrames: EXCHANGE_V2_DURATION,
    };
  }
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ShopSignalReel"
        component={ShopSignalReel}
        durationInFrames={960}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateMetadata}
        defaultProps={{
          audioFile: "voiceover.mp3",
        }}
      />
      <Composition
        id="ShopSignalSkitReel"
        component={ShopSignalSkitReel}
        durationInFrames={1420}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateSkitMetadata}
        defaultProps={{
          audioFile: "audio/reel-02-skit.mp3",
        }}
      />
      <Composition
        id="ShopSignalExplainer"
        component={ShopSignalExplainer}
        durationInFrames={EXPLAINER_AUDIO_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateExplainerMetadata}
        defaultProps={{
          audioFile: "audio/explainer-voiceover.mp3",
        }}
      />
      <Composition
        id="ShopSignalYouTube"
        component={ShopSignalYouTube}
        durationInFrames={EXPLAINER_AUDIO_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        calculateMetadata={calculateYouTubeMetadata}
        defaultProps={{
          audioFile: "audio/explainer-voiceover.mp3",
        }}
      />
      <Composition
        id="ShopSignalSalesmanStory"
        component={ShopSignalSalesmanStory}
        durationInFrames={STORY_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateStoryMetadata}
        defaultProps={{
          audioFile: "audio/salesman_story.mp3",
        }}
      />
      <Composition
        id="ShopSignalSalesmanStoryShort"
        component={ShopSignalSalesmanStoryShort}
        durationInFrames={SHORT_STORY_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateShortStoryMetadata}
        defaultProps={{
          audioFile: "audio/salesman_story_short.mp3",
        }}
      />
      <Composition
        id="ShopSignalSalesmanStoryYouTube"
        component={ShopSignalSalesmanStoryYouTube}
        durationInFrames={STORY_DURATION}
        fps={FPS}
        width={1920}
        height={1080}
        calculateMetadata={calculateStoryYouTubeMetadata}
        defaultProps={{
          audioFile: "audio/salesman_story.mp3",
        }}
      />
      <Composition
        id="ShopSignalSalaryStory"
        component={ShopSignalSalaryStory}
        durationInFrames={SALARY_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateSalaryMetadata}
        defaultProps={{
          audioFile: "audio/salary_story.mp3",
        }}
      />
      <Composition
        id="ShopSignalLiveConcept"
        component={ShopSignalLiveConcept}
        durationInFrames={LIVE_CONCEPT_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateLiveConceptMetadata}
        defaultProps={{
          audioFile: "audio/build_shopsignal.mp3",
        }}
      />
      <Composition
        id="DekhKeBatataHoonReel"
        component={DekhKeBatataHoonReel}
        durationInFrames={DEKH_KE_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateDekhKeMetadata}
        defaultProps={{
          audioFile: "audio/dekh-ke-batata-hoon.mp3",
        }}
      />
      <Composition
        id="DekhKeBatataHoonBoutiqueReel"
        component={DekhKeBatataHoonBoutiqueReel}
        durationInFrames={DEKH_KE_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateBoutiqueMetadata}
        defaultProps={{
          audioFile: "audio/dekh-ke-batata-hoon.mp3",
        }}
      />
      <Composition
        id="BasDekhRahaHoonReel"
        component={BasDekhRahaHoonReel}
        durationInFrames={BAS_DEKH_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateBasDekhMetadata}
        defaultProps={{
          audioFile: "audio/just-looking-tip.mp3",
        }}
      />
      <Composition
        id="OnlineSastaPart3Reel"
        component={OnlineSastaPart3Reel}
        durationInFrames={ONLINE_PART3_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateOnlinePart3Metadata}
        defaultProps={{
          audioFile: "audio/online-sasta-part3.mp3",
        }}
      />
      <Composition
        id="FamilySePoochkarPart4Reel"
        component={FamilySePoochkarPart4Reel}
        durationInFrames={FAMILY_PART4_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateFamilyPart4Metadata}
        defaultProps={{
          audioFile: "audio/family-se-poochkar-part4.mp3",
        }}
      />
      <Composition
        id="DiscountPart5Reel"
        component={DiscountPart5Reel}
        durationInFrames={DISCOUNT_PART5_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateDiscountPart5Metadata}
        defaultProps={{
          audioFile: "audio/discount-part5.mp3",
        }}
      />
      <Composition
        id="DiscountPart5V2Reel"
        component={DiscountPart5V2Reel}
        durationInFrames={DISCOUNT_PART5_V2_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateDiscountPart5V2Metadata}
        defaultProps={{
          audioFile: "audio/discount-part5-v2.mp3",
        }}
      />
      <Composition
        id="SaamneWalaPart6PureRemotion"
        component={SaamneWalaPart6PureRemotion}
        durationInFrames={PART6_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculatePart6PureMetadata}
        defaultProps={{
          audioFile: "audio/saamne-wala-part6-viral.mp3",
        }}
      />
      <Composition
        id="MangolpuriStockPart7SyncedReel"
        component={MangolpuriStockPart7SyncedReel}
        durationInFrames={PART7_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculatePart7Metadata}
        defaultProps={{
          audioFile: "audio/mangolpuri-stock-part7-viral.mp3",
        }}
      />
      <Composition
        id="EmiVsDiscountViralReelV2"
        component={EmiVsDiscountViralReelV2}
        durationInFrames={EMI_V2_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateEmiV2Metadata}
        defaultProps={{
          audioFile: "audio/emi-vs-discount-viral-v2.mp3",
        }}
      />
      <Composition
        id="EmiVsDiscountZeroFreezeV3"
        component={EmiVsDiscountZeroFreezeV3}
        durationInFrames={EMI_V3_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateEmiV3Metadata}
        defaultProps={{
          audioFile: "audio/emi-vs-discount-viral-v2.mp3",
        }}
      />
      <Composition
        id="ExchangeValueShockV2"
        component={ExchangeValueShockV2}
        durationInFrames={EXCHANGE_V2_DURATION}
        fps={EXCHANGE_V2_FPS}
        width={1080}
        height={1920}
        calculateMetadata={calculateExchangeV2Metadata}
        defaultProps={{
          audioFile: "audio/exchange-value-shock.mp3",
        }}
      />
    </>
  );
};
