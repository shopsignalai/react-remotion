export const LIVE_CONCEPT_FPS = 30;
// Exact duration of public/audio/build_shopsignal.mp3 (42.527s -> 1276 frames @ 30fps)
export const LIVE_CONCEPT_DURATION = 1276;

export const LIVE_CONCEPT_SCENES = {
  scene1: { from: 0, durationInFrames: 312 }, // 0.00s - 10.40s: Retail Math & Hook
  scene2: { from: 312, durationInFrames: 164 }, // 10.40s - 15.87s: CCTV Punchline
  scene3: { from: 476, durationInFrames: 401 }, // 15.87s - 29.23s: Live Result & 3-Role Sync
  scene4: { from: 877, durationInFrames: 181 }, // 29.23s - 35.27s: Zero Hardware Checklist
  scene5: { from: 1058, durationInFrames: 218 }, // 35.27s - 42.53s: Branded Coming Soon CTA
} as const;

export type CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Pause-aligned caption segments synchronized with build_shopsignal.mp3
export const LIVE_CONCEPT_CAPTIONS: CaptionSegment[] = [
  // Scene 1
  {
    words: toWords("Roz pachaas customer aate hain,"),
    startFrame: 0,
    endFrame: 54,
    displayEndFrame: 60,
  },
  {
    words: toWords("par chaalees bina kharide chale jaate hain."),
    startFrame: 60,
    endFrame: 122,
    displayEndFrame: 134,
  },
  {
    words: toWords("Sabse bada nuksaan yeh na pata chalna hai—"),
    startFrame: 134,
    endFrame: 204,
    displayEndFrame: 207,
  },
  {
    words: toWords("ki deal price se gayi, ya staff ki kisi ek galti se."),
    startFrame: 207,
    endFrame: 306,
    displayEndFrame: 312,
  },

  // Scene 2
  {
    words: toWords("CCTV sirf dikhata hai ki customer chala gaya…"),
    startFrame: 316,
    endFrame: 406,
    displayEndFrame: 411,
  },
  {
    words: toWords("par yeh nahi batata ki kyun gaya!"),
    startFrame: 411,
    endFrame: 468,
    displayEndFrame: 476,
  },

  // Scene 3
  {
    words: toWords("Sochiye— jaise hi customer se baat khatam ho,"),
    startFrame: 482,
    endFrame: 562,
    displayEndFrame: 566,
  },
  {
    words: toWords("turant uska result nikal jaye!"),
    startFrame: 566,
    endFrame: 610,
    displayEndFrame: 616,
  },
  {
    words: toWords("Salesman ko seedha phone par tip mil jaye—"),
    startFrame: 616,
    endFrame: 682,
    displayEndFrame: 688,
  },
  {
    words: toWords("EMI option batana bhool gaye ya Warranty nahi samjhayi—"),
    startFrame: 688,
    endFrame: 774,
    displayEndFrame: 779,
  },
  {
    words: toWords("aur wahi live data manager aur owner ke paas bhi pahunch jaye."),
    startFrame: 779,
    endFrame: 873,
    displayEndFrame: 877,
  },

  // Scene 4
  {
    words: toWords("Woh bhi bina kisi naye hardware,"),
    startFrame: 880,
    endFrame: 941,
    displayEndFrame: 943,
  },
  {
    words: toWords("camera ya mehenge badge ke—"),
    startFrame: 943,
    endFrame: 988,
    displayEndFrame: 992,
  },
  {
    words: toWords("seedha staff ke apne phone se."),
    startFrame: 992,
    endFrame: 1052,
    displayEndFrame: 1058,
  },

  // Scene 5
  {
    words: toWords("Isi cheez ke liye hum laa rahe hain ShopSignal."),
    startFrame: 1062,
    endFrame: 1148,
    displayEndFrame: 1153,
  },
  {
    words: toWords("Agar aapke showroom mein bhi yehi dikkat hai, toh comment karein— PILOT!"),
    startFrame: 1153,
    endFrame: 1268,
    displayEndFrame: 1276,
  },
];
