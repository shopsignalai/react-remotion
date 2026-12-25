export type SkitWordTiming = {
  readonly word: string;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type SkitSubtitlePhrase = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly speaker: "Rohan" | "Vikram";
  readonly words: readonly SkitWordTiming[];
};

export type SkitBeats = {
  readonly rootCauseStart: number;
  readonly shockStart: number;
  readonly solutionStart: number;
  readonly conversionStart: number;
  readonly digestStart: number;
  readonly ctaStart: number;
};

function buildSkitPhrase(
  wordsText: readonly string[],
  startFrame: number,
  endFrame: number,
  speaker: "Rohan" | "Vikram",
): SkitSubtitlePhrase {
  const totalFrames = endFrame - startFrame;
  const weights = wordsText.map((w) =>
    Math.max(3, w.replace(/[^a-zA-Z0-9]/g, "").length),
  );
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  let cursor = startFrame;
  const words: SkitWordTiming[] = wordsText.map((word, idx) => {
    const share = (weights[idx] / totalWeight) * totalFrames;
    const wordStart = Math.round(cursor);
    cursor += share;
    const wordEnd = idx === wordsText.length - 1 ? endFrame : Math.round(cursor);
    return {
      word,
      startFrame: wordStart,
      endFrame: Math.max(wordStart + 1, wordEnd),
    };
  });

  return { startFrame, endFrame, speaker, words };
}

export const DEFAULT_SKIT_DURATION = 1050; // 35s @ 30fps (fallback when no audio)
export const AUDIO_SKIT_DURATION = 1420; // 47.31s @ 30fps (public/audio/reel-02-skit.mp3)

export const DEFAULT_SKIT_BEATS: SkitBeats = {
  rootCauseStart: 150,
  shockStart: 330,
  solutionStart: 450,
  conversionStart: 660,
  digestStart: 810,
  ctaStart: 930,
};

export const AUDIO_SKIT_BEATS: SkitBeats = {
  rootCauseStart: 254,
  shockStart: 516,
  solutionStart: 618,
  conversionStart: 960,
  digestStart: 1190,
  ctaStart: 1325,
};

export function getSkitBeats(
  totalFrames: number,
  hasVoiceover: boolean,
): SkitBeats {
  const base = hasVoiceover ? AUDIO_SKIT_BEATS : DEFAULT_SKIT_BEATS;
  const baseTotal = hasVoiceover ? AUDIO_SKIT_DURATION : DEFAULT_SKIT_DURATION;
  if (totalFrames === baseTotal || totalFrames <= 0) {
    return base;
  }
  const ratio = totalFrames / baseTotal;
  return {
    rootCauseStart: Math.round(base.rootCauseStart * ratio),
    shockStart: Math.round(base.shockStart * ratio),
    solutionStart: Math.round(base.solutionStart * ratio),
    conversionStart: Math.round(base.conversionStart * ratio),
    digestStart: Math.round(base.digestStart * ratio),
    ctaStart: Math.round(base.ctaStart * ratio),
  };
}

export const SKIT_SUBTITLE_PHRASES: readonly SkitSubtitlePhrase[] = [
  // Segment 1 (0–150f): The Loss — Rohan
  buildSkitPhrase(
    ["Yaar", "Vikram,", "100", "walk-ins", "aate", "hain,"],
    8,
    76,
    "Rohan",
  ),
  buildSkitPhrase(
    ["par", "70", "log", "bina", "liye", "chale", "jaate", "hain!"],
    76,
    144,
    "Rohan",
  ),

  // Segment 2 (150–330f): Root Cause — Vikram
  buildSkitPhrase(
    [
      "Kyunki",
      "counter",
      "par",
      "salesman",
      "sirf",
      "₹48,000",
      "MRP",
      "bol",
      "deta",
      "hai—",
    ],
    156,
    244,
    "Vikram",
  ),
  buildSkitPhrase(
    ["0%", "EMI,", "cashback,", "exchange", "koi", "batata", "hi", "nahi!"],
    244,
    324,
    "Vikram",
  ),

  // Segment 3 (330–450f): Shock Reaction — Rohan
  buildSkitPhrase(
    ["Kya?!", "Par", "mujhe", "kaise", "pata", "chalega"],
    334,
    392,
    "Rohan",
  ),
  buildSkitPhrase(
    ["counter", "par", "kya", "baat", "hui?"],
    392,
    444,
    "Rohan",
  ),

  // Segment 4 (450–660f): ShopSignal Solution — Vikram
  buildSkitPhrase(
    ["ShopSignal", "use", "kar!", "₹0", "extra", "hardware,"],
    456,
    546,
    "Vikram",
  ),
  buildSkitPhrase(
    [
      "30",
      "sec",
      "mein",
      "EMI",
      "tip",
      "aur",
      "1-tap",
      "WhatsApp",
      "follow-up!",
    ],
    546,
    654,
    "Vikram",
  ),

  // Segment 5 (660–810f): Conversion Jump — Vikram
  buildSkitPhrase(
    ["Seedha", "+18", "deals", "har", "mahine", "recover", "hongi"],
    666,
    744,
    "Vikram",
  ),
  buildSkitPhrase(
    ["bina", "kisi", "flat", "discount", "ke!"],
    744,
    804,
    "Vikram",
  ),

  // Segment 6 (810–1050f): 9 PM Digest & CTA — Vikram
  buildSkitPhrase(
    ["Raat", "9", "baje", "WhatsApp", "par", "poora", "owner", "digest!"],
    816,
    918,
    "Vikram",
  ),
  buildSkitPhrase(
    ["Free", "14-day", "trial", "ke", "liye", "comment", "karo", '"PILOT"!'],
    922,
    1038,
    "Vikram",
  ),
];

// Exact spoken-word Hinglish captions synced to public/audio/reel-02-skit.mp3 (1420f / 47.31s)
export const AUDIO_SKIT_SUBTITLE_PHRASES: readonly SkitSubtitlePhrase[] = [
  // Rohan (0–254f)
  buildSkitPhrase(
    ["Bhai", "showroom", "mein", "roz", "100", "customer", "aa", "rahe", "hain,"],
    0,
    68,
    "Rohan",
  ),
  buildSkitPhrase(
    [
      "par",
      "70",
      "log",
      "soch",
      "ke",
      "batayenge",
      "bolkar",
      "khaali",
      "haath",
      "nikal",
      "jaate",
      "hain.",
    ],
    75,
    172,
    "Rohan",
  ),
  buildSkitPhrase(
    ["Mahine", "ka", "₹4", "lakh", "ka", "nuksaan", "ho", "raha", "hai!"],
    180,
    248,
    "Rohan",
  ),

  // Vikram (254–516f)
  buildSkitPhrase(
    [
      "Kyunki",
      "tumhare",
      "salesman",
      "grahak",
      "ko",
      "sirf",
      "MRP",
      "suna",
      "kar",
      "bhej",
      "rahe",
      "hain.",
    ],
    258,
    372,
    "Vikram",
  ),
  buildSkitPhrase(
    [
      "0%",
      "EMI,",
      "bank",
      "cashback",
      "aur",
      "exchange",
      "offer",
      "toh",
      "batate",
      "hi",
      "nahi!",
    ],
    378,
    510,
    "Vikram",
  ),

  // Rohan Shock Reaction (516–618f)
  {
    startFrame: 516,
    endFrame: 615,
    speaker: "Rohan",
    words: [
      { word: "Kya?!", startFrame: 516, endFrame: 538 },
      { word: "Par", startFrame: 538, endFrame: 548 },
      { word: "mujhe", startFrame: 548, endFrame: 558 },
      { word: "kaise", startFrame: 558, endFrame: 568 },
      { word: "pata", startFrame: 568, endFrame: 577 },
      { word: "chalega", startFrame: 577, endFrame: 589 },
      { word: "counter", startFrame: 589, endFrame: 599 },
      { word: "par", startFrame: 599, endFrame: 604 },
      { word: "kya", startFrame: 604, endFrame: 609 },
      { word: "baat", startFrame: 609, endFrame: 612 },
      { word: "hui?", startFrame: 612, endFrame: 615 },
    ],
  },

  // Vikram Solution (618–1190f)
  buildSkitPhrase(
    [
      "Simple!",
      "Counter",
      "ke",
      "existing",
      "phone",
      "par",
      "ShopSignal",
      "lagao.",
    ],
    620,
    718,
    "Vikram",
  ),
  buildSkitPhrase(
    ["Koi", "mehenga", "mic", "ya", "badge", "nahi."],
    724,
    774,
    "Vikram",
  ),
  buildSkitPhrase(
    [
      "Customer",
      "ke",
      "jaate",
      "hi",
      "salesman",
      "ko",
      "30",
      "second",
      "mein",
      "ek",
      "private",
      "tip",
      "milti",
      "hai",
    ],
    778,
    904,
    "Vikram",
  ),
  buildSkitPhrase(
    [
      "ki",
      "agle",
      "customer",
      "ko",
      "₹4,500",
      "bank",
      "cashback",
      "aur",
      "0%",
      "EMI",
      "pehle",
      "batao.",
    ],
    908,
    1076,
    "Vikram",
  ),
  buildSkitPhrase(
    [
      "Aur",
      "purane",
      "customer",
      "ko",
      "ek",
      "tap",
      "mein",
      "WhatsApp",
      "follow-up",
      "bhej",
      "do!",
    ],
    1082,
    1186,
    "Vikram",
  ),

  // Rohan asks + Vikram Digest & CTA (1190–1420f)
  buildSkitPhrase(
    ["Aur", "owner", "ko", "kya", "milta", "hai?"],
    1192,
    1228,
    "Rohan",
  ),
  buildSkitPhrase(
    [
      "Raat",
      "9",
      "baje",
      "WhatsApp",
      "par",
      "poore",
      "showroom",
      "ki",
      "report!",
    ],
    1234,
    1324,
    "Vikram",
  ),
  buildSkitPhrase(
    [
      "Comment",
      "karo",
      "PILOT",
      "aur",
      "apne",
      "showroom",
      "ka",
      "nuksaan",
      "roko!",
    ],
    1330,
    1416,
    "Vikram",
  ),
];

export function scaleSkitPhrases(
  phrases: readonly SkitSubtitlePhrase[],
  baseDuration: number,
  targetTotalFrames: number,
): readonly SkitSubtitlePhrase[] {
  if (targetTotalFrames === baseDuration || targetTotalFrames <= 0) {
    return phrases;
  }
  const ratio = targetTotalFrames / baseDuration;
  return phrases.map((phrase) => ({
    ...phrase,
    startFrame: Math.round(phrase.startFrame * ratio),
    endFrame: Math.round(phrase.endFrame * ratio),
    words: phrase.words.map((w) => ({
      ...w,
      startFrame: Math.round(w.startFrame * ratio),
      endFrame: Math.max(
        Math.round(w.startFrame * ratio) + 1,
        Math.round(w.endFrame * ratio),
      ),
    })),
  }));
}
