export const DISCOUNT_PART5_V2_FPS = 30;
// Exact duration of public/audio/discount-part5-v2.mp3 (41.482s -> 1245 frames @ 30fps)
export const DISCOUNT_PART5_V2_DURATION = 1245;

export const DISCOUNT_PART5_V2_SCENES = {
  scene1: { from: 0, durationInFrames: 150 }, // 0.00s - 5.00s: Contradiction Hook (DEAL ❌ -> TRUST ↓)
  scene2: { from: 150, durationInFrames: 385 }, // 5.00s - 17.83s: Mistake 2-Beat Cut (80% Salesmen -> Price ↓ Trust ↓)
  scene3: { from: 535, durationInFrames: 143 }, // 17.83s - 22.60s: Re-hook Spotlight Freeze (SIRF YEH 1 LINE 👇)
  scene4: { from: 678, durationInFrames: 314 }, // 22.60s - 33.07s: Pro Line (Fixed Rate + Care Kit + Combo Suitcase)
  scene5: { from: 992, durationInFrames: 253 }, // 33.07s - 41.48s: Dual Share Trigger + Part 6 Cliffhanger
} as const;

export type DiscountPart5V2CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Pause-aligned Hinglish captions synced to public/audio/discount-part5-v2.mp3
export const DISCOUNT_PART5_V2_CAPTIONS: DiscountPart5V2CaptionSegment[] = [
  // Scene 1 (0 - 150f)
  {
    words: toWords("Turant discount dene se deal close nahi hoti —"),
    startFrame: 2,
    endFrame: 76,
    displayEndFrame: 82,
  },
  {
    words: toWords("balki aapka bharosa gir jaata hai!"),
    startFrame: 82,
    endFrame: 142,
    displayEndFrame: 150,
  },

  // Scene 2 (150 - 535f)
  {
    words: toWords("Customer ne poocha —"),
    startFrame: 156,
    endFrame: 185,
    displayEndFrame: 190,
  },
  {
    words: toWords("Bhaiya, last kitna lag jayega?"),
    startFrame: 190,
    endFrame: 240,
    displayEndFrame: 248,
  },
  {
    words: toWords("aur 80% salesmen ne turant 10% kam kar diya."),
    startFrame: 248,
    endFrame: 364,
    displayEndFrame: 372,
  },
  {
    words: toWords("Result? Customer ko laga pehle zyada bataya tha —"),
    startFrame: 372,
    endFrame: 460,
    displayEndFrame: 466,
  },
  {
    words: toWords("aur usne aur kam karne ki zid kar di!"),
    startFrame: 466,
    endFrame: 528,
    displayEndFrame: 535,
  },

  // Scene 3 (535 - 678f)
  {
    words: toWords("Par smart salesman rate nahi girata..."),
    startFrame: 542,
    endFrame: 608,
    displayEndFrame: 612,
  },
  {
    words: toWords("woh sirf yeh 1 line bolta hai:"),
    startFrame: 612,
    endFrame: 672,
    displayEndFrame: 678,
  },

  // Scene 4 (678 - 992f)
  {
    words: toWords("Sir, ye hamara fixed best rate hai"),
    startFrame: 685,
    endFrame: 754,
    displayEndFrame: 760,
  },
  {
    words: toWords("kyunki isme warranty aur free care kit saath hai."),
    startFrame: 760,
    endFrame: 842,
    displayEndFrame: 850,
  },
  {
    words: toWords("Haan, agar aap doosra piece bhi lete hain"),
    startFrame: 850,
    endFrame: 910,
    displayEndFrame: 914,
  },
  {
    words: toWords("toh aapke liye combo offer zaroor lagwa doonga!"),
    startFrame: 914,
    endFrame: 985,
    displayEndFrame: 992,
  },

  // Scene 5 (992 - 1245f)
  {
    words: toWords("Yeh video apne sales staff ko abhi bhejo"),
    startFrame: 997,
    endFrame: 1065,
    displayEndFrame: 1070,
  },
  {
    words: toWords("taaki margin na kate!"),
    startFrame: 1070,
    endFrame: 1108,
    displayEndFrame: 1114,
  },
  {
    words: toWords("Aur Part 6 mein —"),
    startFrame: 1114,
    endFrame: 1147,
    displayEndFrame: 1150,
  },
  {
    words: toWords("saamne wala toh itne mein de raha hai ka tod."),
    startFrame: 1150,
    endFrame: 1212,
    displayEndFrame: 1218,
  },
  {
    words: toWords("Follow kar lo!"),
    startFrame: 1218,
    endFrame: 1240,
    displayEndFrame: 1245,
  },
];
