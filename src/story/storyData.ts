import { Easing } from "remotion";
import captionsJson from "../data/salesmanStoryCaptions.json";

export const STORY_FPS = 30;
export const STORY_DURATION = captionsJson.durationInFrames; // 2471 frames (82.364s @ 30fps)

export const CINEMATIC_SPRING = {
  damping: 16,
  stiffness: 120,
  mass: 0.8,
} as const;

export const CINEMATIC_EASE = Easing.bezier(0.22, 1, 0.36, 1);

export type StorySceneTiming = {
  readonly from: number;
  readonly durationInFrames: number;
};

export type StoryTimeline = {
  readonly totalFrames: number;
  readonly scene1: StorySceneTiming;
  readonly scene2: StorySceneTiming;
  readonly scene3: StorySceneTiming;
  readonly scene4: StorySceneTiming;
  readonly scene5: StorySceneTiming;
  readonly scene6: StorySceneTiming;
  readonly scene7: StorySceneTiming;
};

// Audio-synced scene boundaries mapped directly to spoken phrase transitions:
// Scene 1: 0.00s -> "paanchvi baar hai." (10.53s) => cut at 11.00s (330f)
// Scene 2: "Mann mein ek hi baat" (11.46s) -> "aaj ka bhi commission gaya." (16.33s) => cut at 16.57s (497f)
// Scene 3: "Upar se shaam ko manager" (16.76s) -> "galti kahan hui." (25.18s) => cut at 25.57s (767f)
// Scene 4: "Sach kahoon?" (25.92s) -> "closing sawaal hi nahi pooch paate." (50.95s) => cut at 51.27s (1538f)
// Scene 5: "Apni hi galti" / "ShopSignal" (51.58s) -> "agli deal kaise close karni hai." (68.22s) => cut at 68.37s (2051f)
// Scene 6: "Ab har din ek jaisa nahi jaata" (68.56s) -> "aur commission bhi." (74.47s) => cut at 74.70s (2241f)
// Scene 7: "ShopSignal — jasoosi nahi" (74.94s) -> end of audio (82.36s, 2471f)
export const STORY_SCENES: StoryTimeline = {
  totalFrames: STORY_DURATION,
  scene1: { from: 0, durationInFrames: 330 },
  scene2: { from: 330, durationInFrames: 167 },
  scene3: { from: 497, durationInFrames: 270 },
  scene4: { from: 767, durationInFrames: 771 },
  scene5: { from: 1538, durationInFrames: 513 },
  scene6: { from: 2051, durationInFrames: 190 },
  scene7: { from: 2241, durationInFrames: STORY_DURATION - 2241 },
};

export const scaleStoryTimeline = (
  targetTotalFrames: number,
): StoryTimeline => {
  if (
    targetTotalFrames <= 0 ||
    Math.abs(targetTotalFrames - STORY_DURATION) <= 2
  ) {
    return STORY_SCENES;
  }

  const ratio = targetTotalFrames / STORY_DURATION;
  const s1End = Math.round(330 * ratio);
  const s2End = Math.round(497 * ratio);
  const s3End = Math.round(767 * ratio);
  const s4End = Math.round(1538 * ratio);
  const s5End = Math.round(2051 * ratio);
  const s6End = Math.round(2241 * ratio);
  const total = Math.max(s6End + 30, targetTotalFrames);

  return {
    totalFrames: total,
    scene1: { from: 0, durationInFrames: s1End },
    scene2: { from: s1End, durationInFrames: Math.max(30, s2End - s1End) },
    scene3: { from: s2End, durationInFrames: Math.max(30, s3End - s2End) },
    scene4: { from: s3End, durationInFrames: Math.max(30, s4End - s3End) },
    scene5: { from: s4End, durationInFrames: Math.max(30, s5End - s4End) },
    scene6: { from: s5End, durationInFrames: Math.max(30, s6End - s5End) },
    scene7: { from: s6End, durationInFrames: Math.max(30, total - s6End) },
  };
};

export type StorySubtitleWord = {
  readonly text: string;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly tone?: "blue" | "emerald";
};

export type StorySubtitlePhrase = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly words: readonly StorySubtitleWord[];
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

const MAX_WORDS_PER_CAPTION_LINE = 7;

const buildCaptionPhrasesFromJson = (): readonly StorySubtitlePhrase[] => {
  const rawPhrases = captionsJson.phrases as readonly CaptionJsonPhrase[];
  const result: StorySubtitlePhrase[] = [];

  for (const raw of rawPhrases) {
    // Split long phrases into balanced <= 7-word chunks while preserving exact per-word start/end timestamps
    const totalWords = raw.words.length;
    if (totalWords <= MAX_WORDS_PER_CAPTION_LINE) {
      result.push({
        startFrame: Math.round(raw.start * STORY_FPS),
        endFrame: Math.round(raw.end * STORY_FPS),
        words: raw.words.map((w) => ({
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
        })),
      });
      continue;
    }

    const chunkCount = Math.ceil(totalWords / MAX_WORDS_PER_CAPTION_LINE);
    const chunkSize = Math.ceil(totalWords / chunkCount);
    for (let i = 0; i < totalWords; i += chunkSize) {
      const slice = raw.words.slice(i, i + chunkSize);
      const firstWord = slice[0];
      const lastWord = slice[slice.length - 1];
      result.push({
        startFrame: Math.round(firstWord.start * STORY_FPS),
        endFrame: Math.max(
          Math.round(firstWord.start * STORY_FPS) + 2,
          Math.round(lastWord.end * STORY_FPS),
        ),
        words: slice.map((w) => ({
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
        })),
      });
    }
  }

  return result;
};

export const STORY_SUBTITLES: readonly StorySubtitlePhrase[] =
  buildCaptionPhrasesFromJson();

export const scaleStorySubtitles = (
  phrases: readonly StorySubtitlePhrase[],
  targetTotalFrames: number,
): readonly StorySubtitlePhrase[] => {
  if (
    targetTotalFrames <= 0 ||
    Math.abs(targetTotalFrames - STORY_DURATION) <= 2
  ) {
    return phrases;
  }

  const ratio = targetTotalFrames / STORY_DURATION;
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
