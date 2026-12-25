import captionsArray from "../data/salaryStoryCaptions.json";

export const SALARY_FPS = 30;
export const SALARY_DURATION = 1178; // public/audio/salary_story.mp3 (39.236s @ 30fps)

export const SALARY_SPRING = {
  damping: 14,
  stiffness: 130,
  mass: 0.7,
} as const;

export type SalarySceneTiming = {
  readonly from: number;
  readonly durationInFrames: number;
};

export type SalaryTimeline = {
  readonly totalFrames: number;
  readonly scene1: SalarySceneTiming;
  readonly scene2: SalarySceneTiming;
  readonly scene3: SalarySceneTiming;
  readonly scene4: SalarySceneTiming;
  readonly scene5: SalarySceneTiming;
};

// Audio-synced scene cuts mapped to public/audio/salary_story.mp3:
// Scene 1: 0.00s -> "₹50,000 ka nuksaan kar liya!" (6.01s) => cut at 6.27s (188f)
// Scene 2: "Purana experienced ladka..." (6.50s) -> "10 badi deals haath se nikal gayi." (19.13s) => cut at 19.40s (582f)
// Scene 3: "Asli nuksaan salary ka nahi..." (19.68s) -> "coaching na milne ka hai!" (22.87s) => cut at 23.07s (692f)
// Scene 4: "Yahi kaam karta hai ShopSignal." (23.25s) -> "agli deal kaise close karni hai." (31.58s) => cut at 31.77s (953f)
// Scene 5: "Sasta staff bhi top closer..." (31.94s) -> end (39.24s, 1178f)
export const SALARY_SCENES: SalaryTimeline = {
  totalFrames: SALARY_DURATION,
  scene1: { from: 0, durationInFrames: 188 },
  scene2: { from: 188, durationInFrames: 394 },
  scene3: { from: 582, durationInFrames: 110 },
  scene4: { from: 692, durationInFrames: 261 },
  scene5: { from: 953, durationInFrames: SALARY_DURATION - 953 },
};

export const scaleSalaryTimeline = (
  targetTotalFrames: number,
): SalaryTimeline => {
  if (
    targetTotalFrames <= 0 ||
    Math.abs(targetTotalFrames - SALARY_DURATION) <= 2
  ) {
    return SALARY_SCENES;
  }

  const ratio = targetTotalFrames / SALARY_DURATION;
  const s1End = Math.round(188 * ratio);
  const s2End = Math.round(582 * ratio);
  const s3End = Math.round(692 * ratio);
  const s4End = Math.round(953 * ratio);
  const total = Math.max(s4End + 30, targetTotalFrames);

  return {
    totalFrames: total,
    scene1: { from: 0, durationInFrames: s1End },
    scene2: { from: s1End, durationInFrames: Math.max(30, s2End - s1End) },
    scene3: { from: s2End, durationInFrames: Math.max(30, s3End - s2End) },
    scene4: { from: s3End, durationInFrames: Math.max(30, s4End - s3End) },
    scene5: { from: s4End, durationInFrames: Math.max(30, total - s4End) },
  };
};

export type SalarySubtitleWord = {
  readonly text: string;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly tone?: "blue" | "red";
};

export type SalarySubtitlePhrase = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly words: readonly SalarySubtitleWord[];
};

type RawWordEntry = {
  readonly word: string;
  readonly start: number;
  readonly end: number;
};

const RED_WORDS = new Set([
  "₹5,000",
  "₹50,000",
  "₹10,000",
  "nuksaan",
  "10",
  "pilot",
]);

const BLUE_WORDS = new Set([
  "shopsignal",
  "coaching",
  "30",
  "second",
  "close",
  "closer",
  "14-day",
  "trial",
  "comment",
]);

const classifyWordTone = (word: string): "blue" | "red" | undefined => {
  const clean = word.replace(/[^a-zA-Z0-9₹,-]/g, "").toLowerCase();
  if (RED_WORDS.has(clean)) {
    return "red";
  }
  if (BLUE_WORDS.has(clean)) {
    return "blue";
  }
  return undefined;
};

const buildSalarySubtitles = (): readonly SalarySubtitlePhrase[] => {
  const words = captionsArray as readonly RawWordEntry[];
  const phrases: SalarySubtitlePhrase[] = [];
  let bucket: RawWordEntry[] = [];

  const flushBucket = () => {
    if (bucket.length === 0) {
      return;
    }
    const first = bucket[0];
    const last = bucket[bucket.length - 1];
    phrases.push({
      startFrame: Math.round(first.start * SALARY_FPS),
      endFrame: Math.max(
        Math.round(first.start * SALARY_FPS) + 2,
        Math.round(last.end * SALARY_FPS),
      ),
      words: bucket.map((w) => ({
        text: w.word,
        startFrame: Math.round(w.start * SALARY_FPS),
        endFrame: Math.max(
          Math.round(w.start * SALARY_FPS) + 1,
          Math.round(w.end * SALARY_FPS),
        ),
        tone: classifyWordTone(w.word),
      })),
    });
    bucket = [];
  };

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = bucket[bucket.length - 1];
    const gap = prev ? w.start - prev.end : 0;
    const prevEndedSentence = prev ? /[.!?—]$/.test(prev.word) : false;

    if (bucket.length >= 6 || gap >= 0.24 || prevEndedSentence) {
      flushBucket();
    }
    bucket.push(w);
  }
  flushBucket();

  return phrases;
};

export const SALARY_SUBTITLES: readonly SalarySubtitlePhrase[] =
  buildSalarySubtitles();

export const scaleSalarySubtitles = (
  phrases: readonly SalarySubtitlePhrase[],
  targetTotalFrames: number,
): readonly SalarySubtitlePhrase[] => {
  if (
    targetTotalFrames <= 0 ||
    Math.abs(targetTotalFrames - SALARY_DURATION) <= 2
  ) {
    return phrases;
  }

  const ratio = targetTotalFrames / SALARY_DURATION;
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
