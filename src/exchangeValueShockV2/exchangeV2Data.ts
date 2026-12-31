export const EXCHANGE_V2_FPS = 60;
// Exact duration of public/audio/exchange-value-shock.mp3 (50.991s -> 3060 frames @ 60fps)
export const EXCHANGE_V2_DURATION = 3060;

// 10 Audio-Synced Beats at 60fps mapped to RMS speech bursts
export const EXCHANGE_V2_BEATS = {
  beat1: { from: 0, durationInFrames: 142 }, // 0.00s - 2.37s: Customer brings old phone
  beat2: { from: 142, durationInFrames: 208 }, // 2.37s - 5.83s: Salesman dismisses -> "Sirf ₹4,000 milenge!"
  beat3: { from: 350, durationInFrames: 278 }, // 5.83s - 10.47s: Ego hurt + customer walks out left
  beat4: { from: 628, durationInFrames: 292 }, // 10.47s - 15.33s: Dark-tech mistake glass card
  beat5: { from: 920, durationInFrames: 420 }, // 15.33s - 22.33s: Emerald whip-wipe -> Pro Salesman framing shift
  beat6: { from: 1340, durationInFrames: 196 }, // 22.33s - 25.60s: Line 1 Base Exchange Value ₹4,000
  beat7: { from: 1536, durationInFrames: 234 }, // 25.60s - 29.50s: Line 2 + Brand Exchange Bonus ₹2,000
  beat8: { from: 1770, durationInFrames: 208 }, // 29.50s - 32.97s: Merge count-up ₹4,000 -> ₹6,000!
  beat9: { from: 1978, durationInFrames: 560 }, // 32.97s - 42.30s: Same price, deal saved + ShopSignal Tip
  beat10: { from: 2538, durationInFrames: 522 }, // 42.30s - 51.00s: DM share paper-plane + Follow @shopsignalai
} as const;

export type ExchangeV2CaptionSegment = {
  words: string[];
  startFrame: number;
  endFrame: number;
  displayEndFrame: number;
};

const toWords = (text: string): string[] => text.trim().split(/\s+/);

// Exact 60fps word-by-word captions synced to public/audio/exchange-value-shock.mp3
export const EXCHANGE_V2_CAPTIONS: ExchangeV2CaptionSegment[] = [
  // Beat 1 (0 - 142f)
  {
    words: toWords("Customer apna purana phone exchange karne laaya"),
    startFrame: 4,
    endFrame: 133,
    displayEndFrame: 142,
  },

  // Beat 2 (142 - 350f)
  {
    words: toWords("aur salesman ne bola —"),
    startFrame: 151,
    endFrame: 210,
    displayEndFrame: 222,
  },
  {
    words: toWords("Sir, iske sirf ₹4,000 milenge!"),
    startFrame: 225,
    endFrame: 337,
    displayEndFrame: 350,
  },

  // Beat 3 (350 - 628f)
  {
    words: toWords("Bas, customer ka ego hurt hua"),
    startFrame: 366,
    endFrame: 478,
    displayEndFrame: 484,
  },
  {
    words: toWords("aur woh bina kuch liye bahar nikal gaya."),
    startFrame: 484,
    endFrame: 611,
    displayEndFrame: 628,
  },

  // Beat 4 (628 - 920f)
  {
    words: toWords("Galti kya thi?"),
    startFrame: 644,
    endFrame: 692,
    displayEndFrame: 716,
  },
  {
    words: toWords("Bina koi wajah bataye"),
    startFrame: 722,
    endFrame: 822,
    displayEndFrame: 828,
  },
  {
    words: toWords("seedhe kam daam munh par bol dena."),
    startFrame: 828,
    endFrame: 902,
    displayEndFrame: 920,
  },

  // Beat 5 (920 - 1340f)
  {
    words: toWords("Ab dekho pro salesman isse kaise frame karta hai —"),
    startFrame: 940,
    endFrame: 1103,
    displayEndFrame: 1124,
  },
  {
    words: toWords("daam wahi rakhta hai,"),
    startFrame: 1129,
    endFrame: 1185,
    displayEndFrame: 1202,
  },
  {
    words: toWords("bas bolne ka tareeka badal deta hai:"),
    startFrame: 1208,
    endFrame: 1324,
    displayEndFrame: 1340,
  },

  // Beat 6 (1340 - 1536f)
  {
    words: toWords("Sir, online iska base rate ₹4,000 hi aa raha hai…"),
    startFrame: 1353,
    endFrame: 1525,
    displayEndFrame: 1536,
  },

  // Beat 7 (1536 - 1770f)
  {
    words: toWords("par main is par ₹2,000 ka brand exchange bonus aur jod deta hoon —"),
    startFrame: 1549,
    endFrame: 1758,
    displayEndFrame: 1770,
  },

  // Beat 8 (1770 - 1978f)
  {
    words: toWords("toh aapko naya phone seedha ₹6,000 sasta padega!"),
    startFrame: 1782,
    endFrame: 1964,
    displayEndFrame: 1978,
  },

  // Beat 9 (1978 - 2538f)
  {
    words: toWords("Dekha? Daam wahi,"),
    startFrame: 1993,
    endFrame: 2073,
    displayEndFrame: 2088,
  },
  {
    words: toWords("par framing badalte hi deal bach gayi!"),
    startFrame: 2091,
    endFrame: 2200,
    displayEndFrame: 2218,
  },
  {
    words: toWords("Yahi asli counter psychology hai,"),
    startFrame: 2223,
    endFrame: 2333,
    displayEndFrame: 2344,
  },
  {
    words: toWords("jise ShopSignal har showroom ke liye aasaan bana raha hai."),
    startFrame: 2348,
    endFrame: 2529,
    displayEndFrame: 2538,
  },

  // Beat 10 (2538 - 3060f)
  {
    words: toWords("Yeh reel us mobile ya electronics dukandaar dost ko abhi bhejo!"),
    startFrame: 2548,
    endFrame: 2762,
    displayEndFrame: 2776,
  },
  {
    words: toWords("Aur roz aisi hi real sales tips ke liye"),
    startFrame: 2780,
    endFrame: 2914,
    displayEndFrame: 2922,
  },
  {
    words: toWords("@shopsignalai ko follow kar lo."),
    startFrame: 2926,
    endFrame: 3037,
    displayEndFrame: 3060,
  },
];
