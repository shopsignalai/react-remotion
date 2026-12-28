export const PART6_FPS = 30;
// Exact duration of public/audio/saamne-wala-part6-viral.mp3 (46.524s -> 1396 frames @ 30fps)
export const PART6_DURATION = 1396;

export const PART6_SCENES = {
  scene1: { from: 0, durationInFrames: 110 }, // 0.00s - 3.67s: Close-Up Customer & Rival Shop
  scene2: { from: 110, durationInFrames: 243 }, // 3.67s - 11.77s: Graphic Cut-Away (No Characters)
  scene3: { from: 353, durationInFrames: 158 }, // 11.77s - 17.03s: OTS Hero Shot Salesman
  scene4: { from: 511, durationInFrames: 253 }, // 17.03s - 25.47s: Q1 Diagonal Split-Panel Cut
  scene5: { from: 764, durationInFrames: 354 }, // 25.47s - 37.27s: Q2 Checkout Zone + Smile Close-Up
  scene6: { from: 1118, durationInFrames: 278 }, // 37.27s - 46.52s: Studio End-Card Share + SCRIPT
} as const;

export type Part6CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Word-by-word Hinglish captions aligned to public/audio/saamne-wala-part6-viral.mp3 RMS pauses
export const PART6_CAPTIONS: Part6CaptionSegment[] = [
  // Scene 1 (0 - 110f)
  {
    words: toWords("Bhaiya, saamne wali dukaan se"),
    startFrame: 2,
    endFrame: 58,
    displayEndFrame: 60,
  },
  {
    words: toWords("₹500 sasta mil raha hai!"),
    startFrame: 60,
    endFrame: 102,
    displayEndFrame: 110,
  },

  // Scene 2 (110 - 353f)
  {
    words: toWords("Ye sunte hi 80% salesmen"),
    startFrame: 118,
    endFrame: 190,
    displayEndFrame: 194,
  },
  {
    words: toWords("ya toh rate gira dete hain,"),
    startFrame: 194,
    endFrame: 233,
    displayEndFrame: 238,
  },
  {
    words: toWords("ya padosi ki burai karte hain."),
    startFrame: 238,
    endFrame: 282,
    displayEndFrame: 290,
  },
  {
    words: toWords("Dono mein nuksaan aapka!"),
    startFrame: 290,
    endFrame: 344,
    displayEndFrame: 353,
  },

  // Scene 3 (353 - 511f)
  {
    words: toWords("Pro salesman rate nahi girata —"),
    startFrame: 363,
    endFrame: 418,
    displayEndFrame: 425,
  },
  {
    words: toWords("woh muskurakar sirf 2 sawaal poochta hai:"),
    startFrame: 425,
    endFrame: 504,
    displayEndFrame: 511,
  },

  // Scene 4 (511 - 1118f)
  {
    words: toWords("Pehla: Sir, agar main bhi aapko"),
    startFrame: 519,
    endFrame: 590,
    displayEndFrame: 592,
  },
  {
    words: toWords("wahi ₹500 kam karke de doon,"),
    startFrame: 592,
    endFrame: 648,
    displayEndFrame: 656,
  },
  {
    words: toWords("toh kya aap abhi mujhse hi loge?"),
    startFrame: 656,
    endFrame: 702,
    displayEndFrame: 714,
  },
  {
    words: toWords("Customer bolega — Haan!"),
    startFrame: 714,
    endFrame: 760,
    displayEndFrame: 768,
  },
  {
    words: toWords("Fir doosra sawaal:"),
    startFrame: 768,
    endFrame: 798,
    displayEndFrame: 810,
  },
  {
    words: toWords("Toh sir, agar rate same ho jaye,"),
    startFrame: 810,
    endFrame: 872,
    displayEndFrame: 878,
  },
  {
    words: toWords("toh aap mujhse hi kyun lena chahte hain?"),
    startFrame: 878,
    endFrame: 930,
    displayEndFrame: 938,
  },
  {
    words: toWords("Ab customer khud aapki service"),
    startFrame: 938,
    endFrame: 1002,
    displayEndFrame: 1004,
  },
  {
    words: toWords("aur bharose ki tareef karega"),
    startFrame: 1004,
    endFrame: 1056,
    displayEndFrame: 1068,
  },
  {
    words: toWords("aur ₹500 bach jayenge!"),
    startFrame: 1068,
    endFrame: 1114,
    displayEndFrame: 1118,
  },

  // Scene 5 (1118 - 1396f)
  {
    words: toWords("Yeh reel us salesman dost ko bhejo"),
    startFrame: 1122,
    endFrame: 1186,
    displayEndFrame: 1190,
  },
  {
    words: toWords("jo har deal mein price gira deta hai!"),
    startFrame: 1190,
    endFrame: 1248,
    displayEndFrame: 1255,
  },
  {
    words: toWords("Aur comment mein likho SCRIPT —"),
    startFrame: 1255,
    endFrame: 1298,
    displayEndFrame: 1303,
  },
  {
    words: toWords("main aise 10 killer replies ki PDF bhej dunga!"),
    startFrame: 1303,
    endFrame: 1390,
    displayEndFrame: 1396,
  },
];
