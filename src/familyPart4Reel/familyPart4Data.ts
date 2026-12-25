export const FAMILY_PART4_FPS = 30;
// Exact duration of public/audio/family-se-poochkar-part4.mp3 (32.836s -> 986 frames @ 30fps)
export const FAMILY_PART4_DURATION = 986;

export const FAMILY_PART4_SCENES = {
  scene1: { from: 0, durationInFrames: 227 }, // 0.00s - 7.57s: Hook
  scene2: { from: 227, durationInFrames: 235 }, // 7.57s - 15.40s: Mistake / Ghost Exit
  scene3: { from: 462, durationInFrames: 310 }, // 15.40s - 25.73s: Smart Solution + WhatsApp
  scene4: { from: 772, durationInFrames: 214 }, // 25.73s - 32.84s: Cliffhanger
} as const;

export type FamilyPart4CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Pause-aligned Hinglish captions synced to family-se-poochkar-part4.mp3
export const FAMILY_PART4_CAPTIONS: FamilyPart4CaptionSegment[] = [
  // Scene 1
  {
    words: toWords("Customer ne sab pasand kar liya,"),
    startFrame: 0,
    endFrame: 52,
    displayEndFrame: 57,
  },
  {
    words: toWords("phir bola — Family se poochkar aaunga!"),
    startFrame: 57,
    endFrame: 120,
    displayEndFrame: 130,
  },
  {
    words: toWords("aur 80% salesmen yahin deal kho dete hain."),
    startFrame: 130,
    endFrame: 221,
    displayEndFrame: 227,
  },

  // Scene 2
  {
    words: toWords("Kyunki woh bas theek hai sir, aaiyega bolkar jaane dete hain."),
    startFrame: 233,
    endFrame: 336,
    displayEndFrame: 344,
  },
  {
    words: toWords("Na number, na follow-up —"),
    startFrame: 344,
    endFrame: 391,
    displayEndFrame: 398,
  },
  {
    words: toWords("customer phir kabhi wapas nahi aata."),
    startFrame: 398,
    endFrame: 456,
    displayEndFrame: 462,
  },

  // Scene 3
  {
    words: toWords("Smart salesman bolta hai —"),
    startFrame: 467,
    endFrame: 515,
    displayEndFrame: 519,
  },
  {
    words: toWords("Zaroor sir, family ki rai zaroori hai!"),
    startFrame: 519,
    endFrame: 592,
    displayEndFrame: 598,
  },
  {
    words: toWords("Main yeh 2 best photos aapko WhatsApp kar deta hoon —"),
    startFrame: 598,
    endFrame: 672,
    displayEndFrame: 678,
  },
  {
    words: toWords("aur kal shaam tak yeh piece aapke naam se hold rakh doon?"),
    startFrame: 678,
    endFrame: 765,
    displayEndFrame: 772,
  },

  // Scene 4
  {
    words: toWords("Follow-up se hi asli sale banti hai."),
    startFrame: 778,
    endFrame: 842,
    displayEndFrame: 850,
  },
  {
    words: toWords("Agle part mein — thoda aur discount de do na ka jawab."),
    startFrame: 850,
    endFrame: 952,
    displayEndFrame: 958,
  },
  {
    words: toWords("Follow kar lo!"),
    startFrame: 958,
    endFrame: 982,
    displayEndFrame: 986,
  },
];
