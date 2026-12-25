export const ONLINE_PART3_FPS = 30;
// Exact duration of public/audio/online-sasta-part3.mp3 (32.209s -> 967 frames @ 30fps)
export const ONLINE_PART3_DURATION = 967;

export const ONLINE_PART3_SCENES = {
  scene1: { from: 0, durationInFrames: 222 }, // 0.00s - 7.40s: Hook
  scene2: { from: 222, durationInFrames: 190 }, // 7.40s - 13.73s: Two Mistakes Split
  scene3: { from: 412, durationInFrames: 320 }, // 13.73s - 24.40s: Smart Solution
  scene4: { from: 732, durationInFrames: 235 }, // 24.40s - 32.21s: Cliffhanger
} as const;

export type OnlinePart3CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Pause-aligned Hinglish captions synced to online-sasta-part3.mp3
export const ONLINE_PART3_CAPTIONS: OnlinePart3CaptionSegment[] = [
  // Scene 1
  {
    words: toWords("Customer ne bola —"),
    startFrame: 0,
    endFrame: 31,
    displayEndFrame: 36,
  },
  {
    words: toWords("Bhaiya, online toh 2 hazaar sasta hai!"),
    startFrame: 36,
    endFrame: 109,
    displayEndFrame: 118,
  },
  {
    words: toWords("aur 90% salesmen bahas karke deal kho dete hain."),
    startFrame: 118,
    endFrame: 217,
    displayEndFrame: 222,
  },

  // Scene 2
  {
    words: toWords("Koi kehta hai online fake aata hai,"),
    startFrame: 228,
    endFrame: 288,
    displayEndFrame: 293,
  },
  {
    words: toWords("koi chup ho jaata hai."),
    startFrame: 293,
    endFrame: 323,
    displayEndFrame: 330,
  },
  {
    words: toWords("Isse gussa aata hai, trust nahi banta."),
    startFrame: 330,
    endFrame: 406,
    displayEndFrame: 412,
  },

  // Scene 3
  {
    words: toWords("Smart salesman bolta hai —"),
    startFrame: 418,
    endFrame: 465,
    displayEndFrame: 470,
  },
  {
    words: toWords("Bilkul sir!"),
    startFrame: 470,
    endFrame: 503,
    displayEndFrame: 508,
  },
  {
    words: toWords("Par yahan aap saamne check kar rahe ho,"),
    startFrame: 508,
    endFrame: 564,
    displayEndFrame: 568,
  },
  {
    words: toWords("aaj hi delivery milegi,"),
    startFrame: 568,
    endFrame: 608,
    displayEndFrame: 613,
  },
  {
    words: toWords("aur dikkat aayi toh customer care ki jagah seedha mere paas aaoge!"),
    startFrame: 613,
    endFrame: 726,
    displayEndFrame: 732,
  },

  // Scene 4
  {
    words: toWords("Customer saste se zyada bharosa kharidta hai."),
    startFrame: 740,
    endFrame: 818,
    displayEndFrame: 826,
  },
  {
    words: toWords("Agle part mein — Family se poochkar aaunga ka jawab."),
    startFrame: 826,
    endFrame: 932,
    displayEndFrame: 938,
  },
  {
    words: toWords("Follow kar lo!"),
    startFrame: 938,
    endFrame: 962,
    displayEndFrame: 967,
  },
];
