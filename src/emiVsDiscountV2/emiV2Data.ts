export const EMI_V2_FPS = 30;
// Exact duration of public/audio/emi-vs-discount-viral-v2.mp3 (56.347s -> 1691 frames @ 30fps)
export const EMI_V2_DURATION = 1691;

export const EMI_V2_SCENES = {
  scene1: { from: 0, durationInFrames: 242 }, // 0.00s - 8.07s: Hook — Shocking Price Drop + Big Mistake
  scene2: { from: 242, durationInFrames: 372 }, // 8.07s - 20.47s: The Mistake — Flat ₹30,000 Reply & Walkout
  scene3: { from: 614, durationInFrames: 466 }, // 20.47s - 36.00s: Smart Shift — EMI + Screen Guard Bundle
  scene4: { from: 1080, durationInFrames: 205 }, // 36.00s - 42.83s: Instant Conversion — Card Out & Deal Closed
  scene5: { from: 1285, durationInFrames: 406 }, // 42.83s - 56.37s: Share Trigger + CASH vs EMI Poll + Follow
} as const;

export type EmiV2CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Word-by-word Hinglish captions synced to public/audio/emi-vs-discount-viral-v2.mp3 RMS pauses
export const EMI_V2_CAPTIONS: EmiV2CaptionSegment[] = [
  // Scene 1 (0 - 242f)
  {
    words: toWords("Bharat ke showroom mein, 10 mein se 6 customer"),
    startFrame: 2,
    endFrame: 94,
    displayEndFrame: 96,
  },
  {
    words: toWords("rate sunte hi bahar kyun nikal jaate hain?"),
    startFrame: 96,
    endFrame: 147,
    displayEndFrame: 155,
  },
  {
    words: toWords("Kyunki salesman ek badi galti karta hai."),
    startFrame: 157,
    endFrame: 232,
    displayEndFrame: 242,
  },

  // Scene 2 (242 - 614f)
  {
    words: toWords("Customer poochta hai —"),
    startFrame: 250,
    endFrame: 278,
    displayEndFrame: 286,
  },
  {
    words: toWords("Bhaiya, yeh phone kitne ka hai?"),
    startFrame: 288,
    endFrame: 334,
    displayEndFrame: 348,
  },
  {
    words: toWords("Salesman seedhe bol deta hai —"),
    startFrame: 351,
    endFrame: 392,
    displayEndFrame: 402,
  },
  {
    words: toWords("Sir, ₹30,000 ka hai."),
    startFrame: 405,
    endFrame: 454,
    displayEndFrame: 488,
  },
  {
    words: toWords("Customer ko ₹30,000 bahut bada laga"),
    startFrame: 495,
    endFrame: 572,
    displayEndFrame: 578,
  },
  {
    words: toWords("aur woh nikal gaya."),
    startFrame: 580,
    endFrame: 605,
    displayEndFrame: 614,
  },

  // Scene 3 (614 - 1080f)
  {
    words: toWords("Lekin pro salesman ₹30,000 ka jhatka nahi deta."),
    startFrame: 624,
    endFrame: 724,
    displayEndFrame: 732,
  },
  {
    words: toWords("Woh muskurakar bolta hai —"),
    startFrame: 735,
    endFrame: 776,
    displayEndFrame: 785,
  },
  {
    words: toWords("Sir, din ka sirf ₹80 bhi nahi —"),
    startFrame: 788,
    endFrame: 859,
    displayEndFrame: 868,
  },
  {
    words: toWords("bas ₹2,500 mahine ki aasaan EMI par"),
    startFrame: 870,
    endFrame: 956,
    displayEndFrame: 960,
  },
  {
    words: toWords("aaj hi ghar le jaaiye!"),
    startFrame: 960,
    endFrame: 1007,
    displayEndFrame: 1018,
  },
  {
    words: toWords("Aur screen guard bhi saath mein laga doon?"),
    startFrame: 1020,
    endFrame: 1072,
    displayEndFrame: 1080,
  },

  // Scene 4 (1080 - 1285f)
  {
    words: toWords("Jahan ₹30,000 sunkar customer bhaag raha tha,"),
    startFrame: 1084,
    endFrame: 1168,
    displayEndFrame: 1173,
  },
  {
    words: toWords("wahin ₹2,500 sunkar turant card nikaal lega!"),
    startFrame: 1174,
    endFrame: 1279,
    displayEndFrame: 1285,
  },

  // Scene 5 (1285 - 1691f)
  {
    words: toWords("Yeh reel us salesman dost ya store partner ko abhi bhejo"),
    startFrame: 1291,
    endFrame: 1396,
    displayEndFrame: 1400,
  },
  {
    words: toWords("jo seedha poora rate bolkar customer bhaga deta hai!"),
    startFrame: 1401,
    endFrame: 1489,
    displayEndFrame: 1499,
  },
  {
    words: toWords("Aur comment mein batao —"),
    startFrame: 1502,
    endFrame: 1541,
    displayEndFrame: 1544,
  },
  {
    words: toWords("CASH ya EMI?"),
    startFrame: 1544,
    endFrame: 1576,
    displayEndFrame: 1586,
  },
  {
    words: toWords("Roz aisi hi real showroom psychology ke liye follow kar lo!"),
    startFrame: 1590,
    endFrame: 1684,
    displayEndFrame: 1691,
  },
];
