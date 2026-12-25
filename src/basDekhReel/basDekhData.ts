export const BAS_DEKH_FPS = 30;
// Exact duration of public/audio/just-looking-tip.mp3 (42.841s -> 1286 frames @ 30fps)
export const BAS_DEKH_DURATION = 1286;

export const BAS_DEKH_SCENES = {
  scene1: { from: 0, durationInFrames: 237 }, // 0.00s - 7.90s: Hook
  scene2: { from: 237, durationInFrames: 298 }, // 7.90s - 17.83s: The Two Mistakes (Split)
  scene3: { from: 535, durationInFrames: 388 }, // 17.83s - 30.77s: Pro Solution
  scene4: { from: 923, durationInFrames: 363 }, // 30.77s - 42.84s: Cliffhanger
} as const;

export type BasDekhCaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Pause-aligned Hinglish caption segments synced to just-looking-tip.mp3
export const BAS_DEKH_CAPTIONS: BasDekhCaptionSegment[] = [
  // Scene 1
  {
    words: toWords("Showroom mein grahak ghuste hi agar ye bol de —"),
    startFrame: 0,
    endFrame: 78,
    displayEndFrame: 85,
  },
  {
    words: toWords("Bas dekh raha hoon, kuch lena nahi hai —"),
    startFrame: 85,
    endFrame: 141,
    displayEndFrame: 150,
  },
  {
    words: toWords("toh 90% salesmen wahin haar jaate hain!"),
    startFrame: 150,
    endFrame: 232,
    displayEndFrame: 237,
  },

  // Scene 2
  {
    words: toWords("Kyunki ya toh woh peeche-peeche ghoomkar grahak ko irritate kar dete hain,"),
    startFrame: 242,
    endFrame: 344,
    displayEndFrame: 350,
  },
  {
    words: toWords("ya phir theek hai dekh lo bolkar phone chalane lagte hain."),
    startFrame: 350,
    endFrame: 450,
    displayEndFrame: 458,
  },
  {
    words: toWords("Dono haal mein customer bina liye bahar!"),
    startFrame: 458,
    endFrame: 528,
    displayEndFrame: 535,
  },

  // Scene 3
  {
    words: toWords("Professional salesman sirf 3 second mein ye line bolta hai —"),
    startFrame: 542,
    endFrame: 642,
    displayEndFrame: 650,
  },
  {
    words: toWords("Bilkul sir, aaram se dekhiye!"),
    startFrame: 650,
    endFrame: 724,
    displayEndFrame: 730,
  },
  {
    words: toWords("Bas ek baat, is hafte ke best-sellers us side lage hain —"),
    startFrame: 730,
    endFrame: 796,
    displayEndFrame: 800,
  },
  {
    words: toWords("koi bhi madad lage toh main yahin hoon."),
    startFrame: 800,
    endFrame: 854,
    displayEndFrame: 862,
  },
  {
    words: toWords("Pressure khatam, trust shuru!"),
    startFrame: 862,
    endFrame: 919,
    displayEndFrame: 923,
  },

  // Scene 4
  {
    words: toWords("Bechne ki koshish mat karo,"),
    startFrame: 926,
    endFrame: 976,
    displayEndFrame: 981,
  },
  {
    words: toWords("bas kharidne mein madad karo."),
    startFrame: 981,
    endFrame: 1032,
    displayEndFrame: 1039,
  },
  {
    words: toWords("Agle part mein dekhenge — jab grahak bole"),
    startFrame: 1039,
    endFrame: 1126,
    displayEndFrame: 1128,
  },
  {
    words: toWords("bhaiya online toh sasta mil raha hai, tab kya bolna hai."),
    startFrame: 1128,
    endFrame: 1200,
    displayEndFrame: 1208,
  },
  {
    words: toWords("Miss na ho, isliye abhi Follow kar lo!"),
    startFrame: 1208,
    endFrame: 1280,
    displayEndFrame: 1286,
  },
];
