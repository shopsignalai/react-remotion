export const DISCOUNT_PART5_FPS = 30;
// Exact duration of public/audio/discount-part5.mp3 (38.609s -> 1159 frames @ 30fps)
export const DISCOUNT_PART5_DURATION = 1159;

export const DISCOUNT_PART5_SCENES = {
  scene1: { from: 0, durationInFrames: 266 }, // 0.00s - 8.87s: Hook ("last kitna lag jayega?" -> -10% -> TRUST GIRA)
  scene2: { from: 266, durationInFrames: 210 }, // 8.87s - 15.87s: Mistake (Price ↓ Trust ↓ -> Doubt ❌)
  scene3: { from: 476, durationInFrames: 403 }, // 15.87s - 29.30s: Solution (Fixed Rate + Care Kit + 2nd Suitcase Combo)
  scene4: { from: 879, durationInFrames: 280 }, // 29.30s - 38.61s: Value Punch + Part 6 Cliffhanger
} as const;

export type DiscountPart5CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Word-by-word Hinglish captions aligned to public/audio/discount-part5.mp3 RMS pauses
export const DISCOUNT_PART5_CAPTIONS: DiscountPart5CaptionSegment[] = [
  // Scene 1 (0 - 266f)
  {
    words: toWords("Grahak ne poocha —"),
    startFrame: 0,
    endFrame: 34,
    displayEndFrame: 40,
  },
  {
    words: toWords("Bhaiya, isme last kitna lag jayega?"),
    startFrame: 40,
    endFrame: 108,
    displayEndFrame: 118,
  },
  {
    words: toWords("aur aapne turant 10% kam kar diya,"),
    startFrame: 118,
    endFrame: 196,
    displayEndFrame: 202,
  },
  {
    words: toWords("toh yahin aapka bharosa bhi gir gaya!"),
    startFrame: 202,
    endFrame: 256,
    displayEndFrame: 266,
  },

  // Scene 2 (266 - 476f)
  {
    words: toWords("Turant rate gira dene se grahak ko lagta hai"),
    startFrame: 274,
    endFrame: 348,
    displayEndFrame: 350,
  },
  {
    words: toWords("ki pehle aapne zyada bataya tha —"),
    startFrame: 350,
    endFrame: 398,
    displayEndFrame: 404,
  },
  {
    words: toWords("aur woh aur kam karne ki zid karta hai."),
    startFrame: 404,
    endFrame: 468,
    displayEndFrame: 476,
  },

  // Scene 3 (476 - 879f)
  {
    words: toWords("Smart salesman bolta hai —"),
    startFrame: 482,
    endFrame: 528,
    displayEndFrame: 538,
  },
  {
    words: toWords("Sir, ye hamara fixed best rate hai"),
    startFrame: 538,
    endFrame: 610,
    displayEndFrame: 620,
  },
  {
    words: toWords("kyunki isme warranty aur free care kit saath mil rahi hai."),
    startFrame: 620,
    endFrame: 712,
    displayEndFrame: 724,
  },
  {
    words: toWords("Haan, agar aap doosra piece bhi lete hain"),
    startFrame: 724,
    endFrame: 790,
    displayEndFrame: 796,
  },
  {
    words: toWords("toh aapke liye combo offer zaroor lagwa doonga!"),
    startFrame: 796,
    endFrame: 871,
    displayEndFrame: 879,
  },

  // Scene 4 (879 - 1159f)
  {
    words: toWords("Margin nahi, value becho."),
    startFrame: 886,
    endFrame: 950,
    displayEndFrame: 962,
  },
  {
    words: toWords("Agle part mein — jab grahak bole"),
    startFrame: 962,
    endFrame: 1024,
    displayEndFrame: 1029,
  },
  {
    words: toWords("saamne wala toh itne mein de raha hai,"),
    startFrame: 1029,
    endFrame: 1080,
    displayEndFrame: 1089,
  },
  {
    words: toWords("tab kya bolna hai. Follow kar lo!"),
    startFrame: 1089,
    endFrame: 1153,
    displayEndFrame: 1159,
  },
];
