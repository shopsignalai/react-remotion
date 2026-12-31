export const PART7_FPS = 30;
// Exact duration of public/audio/mangolpuri-stock-part7-viral.mp3 (57.156s -> 1715 frames @ 30fps)
export const PART7_DURATION = 1715;

export const PART7_SCENES = {
  scene1: { from: 0, durationInFrames: 128 }, // 0.00s - 4.27s: Wide Market -> Zoom Into Garment Shop
  scene2: { from: 128, durationInFrames: 158 }, // 4.27s - 9.53s: Size/Color Objection Close-Up
  scene3: { from: 286, durationInFrames: 252 }, // 9.53s - 17.93s: Stock Mistake, Walkout & Head-in-Hands
  scene4: { from: 538, durationInFrames: 238 }, // 17.93s - 25.87s: Pro Shift Hero Spotlight
  scene5: { from: 776, durationInFrames: 226 }, // 25.87s - 33.40s: Q1 Diagonal Split-Panel Cut
  scene6: { from: 1002, durationInFrames: 372 }, // 33.40s - 45.80s: Q2 Booking Counter & Sale Saved
  scene7: { from: 1374, durationInFrames: 341 }, // 45.80s - 57.16s: Hyper-Local Share + SCRIPT Magnet
} as const;

export type Part7CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Word-by-word Hinglish captions synced to public/audio/mangolpuri-stock-part7-viral.mp3 RMS pauses
export const PART7_CAPTIONS: Part7CaptionSegment[] = [
  // Scene 1 (0 - 128f)
  {
    words: toWords("Kal Mangolpuri Kala Mandir ki ek dukaan mein"),
    startFrame: 2,
    endFrame: 96,
    displayEndFrame: 99,
  },
  {
    words: toWords("ek customer pant lene gaya."),
    startFrame: 99,
    endFrame: 122,
    displayEndFrame: 128,
  },

  // Scene 2 (128 - 286f)
  {
    words: toWords("Pant pasand aa gayi, par woh bola —"),
    startFrame: 135,
    endFrame: 192,
    displayEndFrame: 198,
  },
  {
    words: toWords("Bhaiya, is design mein mera size ya color nahi hai!"),
    startFrame: 198,
    endFrame: 278,
    displayEndFrame: 286,
  },

  // Scene 3 (286 - 538f)
  {
    words: toWords("Dukaandaar ne seedha bol diya —"),
    startFrame: 294,
    endFrame: 336,
    displayEndFrame: 344,
  },
  {
    words: toWords("Sorry sir, stock mein nahi hai!"),
    startFrame: 344,
    endFrame: 390,
    displayEndFrame: 400,
  },
  {
    words: toWords("Customer bina kharide bahar nikal gaya"),
    startFrame: 400,
    endFrame: 466,
    displayEndFrame: 472,
  },
  {
    words: toWords("aur dukaandaar sar pakadkar baith gaya!"),
    startFrame: 472,
    endFrame: 532,
    displayEndFrame: 538,
  },

  // Scene 4 (538 - 776f)
  {
    words: toWords("Lekin Rohini aur Mangolpuri ke pro dukaandaar"),
    startFrame: 544,
    endFrame: 632,
    displayEndFrame: 638,
  },
  {
    words: toWords("‘Nahi’ par baat khatam nahi karte —"),
    startFrame: 638,
    endFrame: 690,
    displayEndFrame: 700,
  },
  {
    words: toWords("we muskurakar bas 2 sawaal poochte hain:"),
    startFrame: 700,
    endFrame: 768,
    displayEndFrame: 776,
  },

  // Scene 5 (776 - 1002f)
  {
    words: toWords("Pehla: Sir, bilkul mil jayega! Bas batayiye —"),
    startFrame: 782,
    endFrame: 876,
    displayEndFrame: 884,
  },
  {
    words: toWords("aapko yahi design zyada pasand aaya,"),
    startFrame: 884,
    endFrame: 948,
    displayEndFrame: 954,
  },
  {
    words: toWords("ya color zyada zaroori hai?"),
    startFrame: 954,
    endFrame: 994,
    displayEndFrame: 1002,
  },

  // Scene 6 (1002 - 1374f)
  {
    words: toWords("Phir doosra sawaal:"),
    startFrame: 1010,
    endFrame: 1036,
    displayEndFrame: 1046,
  },
  {
    words: toWords("Agar kal shaam tak main aapka wahi piece"),
    startFrame: 1046,
    endFrame: 1118,
    displayEndFrame: 1122,
  },
  {
    words: toWords("mangwakar ghar bhijwa doon,"),
    startFrame: 1122,
    endFrame: 1154,
    displayEndFrame: 1160,
  },
  {
    words: toWords("toh kya abhi ₹500 se book kar doon?"),
    startFrame: 1160,
    endFrame: 1218,
    displayEndFrame: 1226,
  },
  {
    words: toWords("Ab customer kahin aur nahi jayega —"),
    startFrame: 1226,
    endFrame: 1286,
    displayEndFrame: 1293,
  },
  {
    words: toWords("aur stock na hone par bhi sale pakki!"),
    startFrame: 1293,
    endFrame: 1368,
    displayEndFrame: 1374,
  },

  // Scene 7 (1374 - 1715f)
  {
    words: toWords("Mangolpuri, Sultanpuri ya Rohini mein"),
    startFrame: 1379,
    endFrame: 1430,
    displayEndFrame: 1432,
  },
  {
    words: toWords("kisi bhi dukaandaar ko jaante ho,"),
    startFrame: 1432,
    endFrame: 1453,
    displayEndFrame: 1456,
  },
  {
    words: toWords("toh yeh reel usse abhi bhej do!"),
    startFrame: 1456,
    endFrame: 1502,
    displayEndFrame: 1506,
  },
  {
    words: toWords("Aur comment mein likho SCRIPT —"),
    startFrame: 1506,
    endFrame: 1558,
    displayEndFrame: 1566,
  },
  {
    words: toWords("main aapko aise 10 killer replies ki PDF bhej doonga!"),
    startFrame: 1566,
    endFrame: 1708,
    displayEndFrame: 1715,
  },
];
