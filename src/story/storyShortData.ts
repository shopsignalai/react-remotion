import shortCaptionsJson from "../data/salesmanStoryShortCaptions.json";
import {
  STORY_FPS,
  type StorySceneTiming,
  type StorySubtitlePhrase,
  type StorySubtitleWord,
} from "./storyData";

export const SHORT_STORY_DURATION = shortCaptionsJson.durationInFrames; // 1415 frames (47.151s @ 30fps)

export type ShortStoryTimeline = {
  readonly totalFrames: number;
  readonly scene1: StorySceneTiming;
  readonly scene2: StorySceneTiming;
  readonly scene3: StorySceneTiming;
  readonly scene4: StorySceneTiming;
  readonly scene5: StorySceneTiming;
  readonly scene6: StorySceneTiming;
};

// Snappy 6-scene timing mapped directly to spoken phrases:
// Scene 1: 0.00s -> "aaj ka bhi commission gaya." (11.08s) => cut at 11.45s (344f)
// Scene 2: "Shaam ko manager" (11.98s) -> "koi jawab nahi." (17.78s) => cut at 17.95s (539f)
// Scene 3: "Sach yeh hai" (18.32s) -> "closing sawaal hi nahi poochte." (28.73s) => cut at 28.90s (867f)
// Scene 4: "Yahin kaam aata hai ShopSignal" (29.13s) -> "agli deal kaise close karni hai." (37.98s) => cut at 38.10s (1143f)
// Scene 5: "Ab har deal pichhli se behtar" (38.28s) -> "aur commission bhi." (41.18s) => cut at 41.35s (1241f)
// Scene 6: "ShopSignal — aapka personal sales coach" (41.59s) -> end (47.15s, 1415f)
export const SHORT_STORY_SCENES: ShortStoryTimeline = {
  totalFrames: SHORT_STORY_DURATION,
  scene1: { from: 0, durationInFrames: 344 },
  scene2: { from: 344, durationInFrames: 195 },
  scene3: { from: 539, durationInFrames: 328 },
  scene4: { from: 867, durationInFrames: 276 },
  scene5: { from: 1143, durationInFrames: 98 },
  scene6: { from: 1241, durationInFrames: SHORT_STORY_DURATION - 1241 },
};

export const scaleShortStoryTimeline = (
  targetTotalFrames: number,
): ShortStoryTimeline => {
  if (
    targetTotalFrames <= 0 ||
    Math.abs(targetTotalFrames - SHORT_STORY_DURATION) <= 2
  ) {
    return SHORT_STORY_SCENES;
  }

  const ratio = targetTotalFrames / SHORT_STORY_DURATION;
  const s1End = Math.round(344 * ratio);
  const s2End = Math.round(539 * ratio);
  const s3End = Math.round(867 * ratio);
  const s4End = Math.round(1143 * ratio);
  const s5End = Math.round(1241 * ratio);
  const total = Math.max(s5End + 30, targetTotalFrames);

  return {
    totalFrames: total,
    scene1: { from: 0, durationInFrames: s1End },
    scene2: { from: s1End, durationInFrames: Math.max(30, s2End - s1End) },
    scene3: { from: s2End, durationInFrames: Math.max(30, s3End - s2End) },
    scene4: { from: s3End, durationInFrames: Math.max(30, s4End - s3End) },
    scene5: { from: s4End, durationInFrames: Math.max(30, s5End - s4End) },
    scene6: { from: s5End, durationInFrames: Math.max(30, total - s5End) },
  };
};

type CaptionJsonWord = {
  readonly word: string;
  readonly start: number;
  readonly end: number;
  readonly tone?: string;
};

type CaptionJsonPhrase = {
  readonly start: number;
  readonly end: number;
  readonly words: readonly CaptionJsonWord[];
};

const toWord = (w: CaptionJsonWord): StorySubtitleWord => ({
  text: w.word,
  startFrame: Math.round(w.start * STORY_FPS),
  endFrame: Math.max(
    Math.round(w.start * STORY_FPS) + 1,
    Math.round(w.end * STORY_FPS),
  ),
  tone:
    w.tone === "emerald"
      ? "emerald"
      : w.tone === "blue"
        ? "blue"
        : undefined,
});

const buildShortSubtitles = (): readonly StorySubtitlePhrase[] => {
  const rawPhrases = shortCaptionsJson.phrases as readonly CaptionJsonPhrase[];
  const result: StorySubtitlePhrase[] = [];
  const maxWords = 7;

  for (const raw of rawPhrases) {
    const totalWords = raw.words.length;
    if (totalWords <= maxWords) {
      result.push({
        startFrame: Math.round(raw.start * STORY_FPS),
        endFrame: Math.round(raw.end * STORY_FPS),
        words: raw.words.map(toWord),
      });
      continue;
    }

    const chunkCount = Math.ceil(totalWords / maxWords);
    const chunkSize = Math.ceil(totalWords / chunkCount);
    for (let i = 0; i < totalWords; i += chunkSize) {
      const slice = raw.words.slice(i, i + chunkSize);
      const first = slice[0];
      const last = slice[slice.length - 1];
      result.push({
        startFrame: Math.round(first.start * STORY_FPS),
        endFrame: Math.max(
          Math.round(first.start * STORY_FPS) + 2,
          Math.round(last.end * STORY_FPS),
        ),
        words: slice.map(toWord),
      });
    }
  }

  return result;
};

export const SHORT_STORY_SUBTITLES: readonly StorySubtitlePhrase[] =
  buildShortSubtitles();

export const scaleShortStorySubtitles = (
  phrases: readonly StorySubtitlePhrase[],
  targetTotalFrames: number,
): readonly StorySubtitlePhrase[] => {
  if (
    targetTotalFrames <= 0 ||
    Math.abs(targetTotalFrames - SHORT_STORY_DURATION) <= 2
  ) {
    return phrases;
  }

  const ratio = targetTotalFrames / SHORT_STORY_DURATION;
  return phrases.map((p) => ({
    startFrame: Math.round(p.startFrame * ratio),
    endFrame: Math.round(p.endFrame * ratio),
    words: p.words.map((w) => ({
      ...w,
      startFrame: Math.round(w.startFrame * ratio),
      endFrame: Math.round(w.endFrame * ratio),
    })),
  }));
};
