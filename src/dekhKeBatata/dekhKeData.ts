export const DEKH_KE_FPS = 30;
// Exact duration of public/audio/dekh-ke-batata-hoon.mp3 (33.489s -> 1005 frames @ 30fps)
export const DEKH_KE_DURATION = 1005;

export const DEKH_KE_SCENES = {
  scene1: { from: 0, durationInFrames: 144 }, // 0.00s - 4.80s: Hook
  scene2: { from: 144, durationInFrames: 220 }, // 4.80s - 12.13s: Mistake & SALE LOST
  scene3: { from: 364, durationInFrames: 352 }, // 12.13s - 23.87s: Winning Line
  scene4: { from: 716, durationInFrames: 289 }, // 23.87s - 33.49s: Win-Win Ending
} as const;

export type DekhKeCaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Pause-aligned Hinglish caption segments synced to dekh-ke-batata-hoon.mp3
export const DEKH_KE_CAPTIONS: DekhKeCaptionSegment[] = [
  // Scene 1
  {
    words: toWords("Showroom mein customer ka sabse khatarnak dialogue —"),
    startFrame: 0,
    endFrame: 86,
    displayEndFrame: 96,
  },
  {
    words: toWords("Bhaiya, dekh ke batata hoon!"),
    startFrame: 96,
    endFrame: 138,
    displayEndFrame: 144,
  },

  // Scene 2
  {
    words: toWords("90% salesmen bas bol dete hain —"),
    startFrame: 149,
    endFrame: 218,
    displayEndFrame: 224,
  },
  {
    words: toWords("Theek hai sir, aaiyega."),
    startFrame: 224,
    endFrame: 258,
    displayEndFrame: 266,
  },
  {
    words: toWords("Aur yahin par sale hamesha ke liye haath se nikal jaati hai."),
    startFrame: 266,
    endFrame: 356,
    displayEndFrame: 364,
  },

  // Scene 3
  {
    words: toWords("Agli baar bas muskura kar itna poochna —"),
    startFrame: 370,
    endFrame: 442,
    displayEndFrame: 450,
  },
  {
    words: toWords("Sir, budget mein thodi dikkat lagi"),
    startFrame: 450,
    endFrame: 514,
    displayEndFrame: 517,
  },
  {
    words: toWords("ya koi aur design dikhaoon?"),
    startFrame: 517,
    endFrame: 560,
    displayEndFrame: 566,
  },
  {
    words: toWords("Customer turant asli wajah bata dega,"),
    startFrame: 566,
    endFrame: 629,
    displayEndFrame: 632,
  },
  {
    words: toWords("aur deal bachaane ka ek mauka aur mil jayega!"),
    startFrame: 632,
    endFrame: 710,
    displayEndFrame: 716,
  },

  // Scene 4
  {
    words: toWords("Ek sahi line,"),
    startFrame: 721,
    endFrame: 749,
    displayEndFrame: 752,
  },
  {
    words: toWords("salesman ka incentive aur owner ki sale dono badha deti hai."),
    startFrame: 752,
    endFrame: 855,
    displayEndFrame: 862,
  },
  {
    words: toWords("Isse apne staff ko bhejo,"),
    startFrame: 862,
    endFrame: 904,
    displayEndFrame: 908,
  },
  {
    words: toWords("aur aise hi real showroom tips ke liye Follow kar lo!"),
    startFrame: 908,
    endFrame: 998,
    displayEndFrame: 1005,
  },
];
