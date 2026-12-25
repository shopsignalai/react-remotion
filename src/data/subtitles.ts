import type { VideoTimeline } from "./timeline";

export type SceneTheme = "dark" | "light" | "emerald";

export type WordTiming = {
  readonly word: string;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type SubtitlePhrase = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly theme: SceneTheme;
  readonly words: readonly WordTiming[];
};

function buildPhrase(
  wordsText: readonly string[],
  startFrame: number,
  endFrame: number,
  theme: SceneTheme,
): SubtitlePhrase {
  const totalFrames = endFrame - startFrame;
  const weights = wordsText.map((w) =>
    Math.max(3, w.replace(/[^a-zA-Z0-9]/g, "").length),
  );
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  let cursor = startFrame;
  const words: WordTiming[] = wordsText.map((word, idx) => {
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

  return {
    startFrame,
    endFrame,
    theme,
    words,
  };
}

// Default 32s / 960f captions
export const DEFAULT_SUBTITLE_PHRASES: readonly SubtitlePhrase[] = [
  buildPhrase(
    ["Agar", "hum", "aapke", "showroom", "ki", "sales", "handle", "karte"],
    6,
    114,
    "dark",
  ),
  buildPhrase(
    ["toh", "flat", "discount", "dene", "se", "shuruat", "nahi", "karte"],
    125,
    206,
    "light",
  ),
  buildPhrase(
    ["Hum", "focus", "karte", "teen", "cheezon", "par"],
    215,
    296,
    "dark",
  ),
  buildPhrase(["Pehla", "—", "wearable", "badges", "nahi,"], 305, 375, "light"),
  buildPhrase(
    [
      "counter",
      "ke",
      "existing",
      "phone",
      "par",
      "Hinglish",
      "talks",
      "record",
      "karte",
    ],
    375,
    475,
    "light",
  ),
  buildPhrase(["Doosra", "—", "customer", "ke", "jaate", "hi"], 486, 562, "dark"),
  buildPhrase(
    ["salesman", "ko", "30", "second", "mein", "private", "tip", "dete"],
    562,
    655,
    "dark",
  ),
  buildPhrase(
    ["Teesra", "—", "raat", "9", "baje", "owner", "ko", "WhatsApp", "par"],
    665,
    724,
    "light",
  ),
  buildPhrase(
    ["walk-out", "reasons", "aur", "follow-ups", "bhejte"],
    724,
    776,
    "light",
  ),
  buildPhrase(
    ["Footfall", "ka", "matlab", "closed", "deals", "nahi", "hota"],
    785,
    852,
    "emerald",
  ),
  buildPhrase(
    ["Aapka", "sabse", "bada", "challenge", "kya", "hai?"],
    859,
    912,
    "light",
  ),
];

// Voiceover-synced captions locked to public/voiceover.mp3 speech segments (1163 frames)
export const VOICEOVER_SUBTITLE_PHRASES: readonly SubtitlePhrase[] = [
  // Scene 1 (0–76f)
  buildPhrase(
    ["Agar", "hum", "aapke", "showroom", "ki", "sales", "handle", "karte"],
    2,
    73,
    "dark",
  ),

  // Scene 2 (76–150f)
  buildPhrase(
    ["toh", "flat", "discount", "dene", "se", "shuruat", "nahi", "karte"],
    79,
    143,
    "light",
  ),

  // Scene 3 (150–211f)
  buildPhrase(
    ["Hum", "focus", "karte", "teen", "cheezon", "par"],
    156,
    205,
    "dark",
  ),

  // Scene 4 (211–392f)
  {
    startFrame: 218,
    endFrame: 290,
    theme: "light",
    words: [
      { word: "Pehla", startFrame: 218, endFrame: 230 },
      { word: "—", startFrame: 230, endFrame: 243 },
      { word: "mehenge", startFrame: 243, endFrame: 256 },
      { word: "wearable", startFrame: 256, endFrame: 270 },
      { word: "badges", startFrame: 270, endFrame: 281 },
      { word: "nahi,", startFrame: 281, endFrame: 290 },
    ],
  },
  buildPhrase(
    [
      "counter",
      "ke",
      "existing",
      "phone",
      "par",
      "customer",
      "talks",
      "record",
      "karte",
    ],
    294,
    385,
    "light",
  ),

  // Scene 5 (392–673f)
  {
    startFrame: 398,
    endFrame: 480,
    theme: "dark",
    words: [
      { word: "Doosra", startFrame: 398, endFrame: 416 },
      { word: "—", startFrame: 416, endFrame: 427 },
      { word: "customer", startFrame: 427, endFrame: 441 },
      { word: "ke", startFrame: 441, endFrame: 448 },
      { word: "jaate", startFrame: 448, endFrame: 459 },
      { word: "hi", startFrame: 459, endFrame: 465 },
      { word: "salesman", startFrame: 465, endFrame: 475 },
      { word: "ko", startFrame: 475, endFrame: 480 },
    ],
  },
  buildPhrase(
    ["30", "second", "mein", "ek", "private", "tip", "dete,"],
    482,
    541,
    "dark",
  ),
  buildPhrase(
    [
      "taaki",
      "agla",
      "buyer",
      "0%",
      "EMI",
      "ya",
      "exchange",
      "offer",
      "par",
      "close",
      "ho",
    ],
    546,
    666,
    "dark",
  ),

  // Scene 6 (673–867f)
  {
    startFrame: 680,
    endFrame: 774,
    theme: "light",
    words: [
      { word: "Teesra", startFrame: 680, endFrame: 696 },
      { word: "—", startFrame: 696, endFrame: 704 },
      { word: "raat", startFrame: 704, endFrame: 713 },
      { word: "9", startFrame: 713, endFrame: 721 },
      { word: "baje", startFrame: 721, endFrame: 731 },
      { word: "owner", startFrame: 731, endFrame: 743 },
      { word: "ko", startFrame: 743, endFrame: 751 },
      { word: "WhatsApp", startFrame: 751, endFrame: 765 },
      { word: "par", startFrame: 765, endFrame: 774 },
    ],
  },
  buildPhrase(
    [
      "exact",
      "walk-out",
      "reasons",
      "aur",
      "ready",
      "follow-up",
      "drafts",
      "bhejte",
    ],
    774,
    861,
    "light",
  ),

  // Scene 7 Part A (867–987f)
  buildPhrase(
    ["Kyunki", "showroom", "ko", "sirf", "daily", "footfall", "nahi,"],
    873,
    942,
    "emerald",
  ),
  buildPhrase(["closed", "deals", "chahiye"], 945, 980, "emerald"),

  // Scene 7 Part B (987–1091f)
  {
    startFrame: 995,
    endFrame: 1086,
    theme: "light",
    words: [
      { word: "Aap", startFrame: 995, endFrame: 1003 },
      { word: "showroom", startFrame: 1003, endFrame: 1015 },
      { word: "owner", startFrame: 1015, endFrame: 1024 },
      { word: "hain?", startFrame: 1024, endFrame: 1039 },
      { word: "Sabse", startFrame: 1039, endFrame: 1050 },
      { word: "bada", startFrame: 1050, endFrame: 1059 },
      { word: "challenge", startFrame: 1059, endFrame: 1072 },
      { word: "comment", startFrame: 1072, endFrame: 1081 },
      { word: "karo", startFrame: 1081, endFrame: 1086 },
    ],
  },
];

export function getThemeAtFrame(
  frame: number,
  timeline: VideoTimeline,
): SceneTheme {
  if (frame < timeline.scene2.from) return "dark";
  if (frame < timeline.scene3.from) return "light";
  if (frame < timeline.scene4.from) return "dark";
  if (frame < timeline.scene5.from) return "light";
  if (frame < timeline.scene6.from) return "dark";
  if (frame < timeline.scene7.from) return "light";
  const s7Local = frame - timeline.scene7.from;
  if (s7Local < timeline.scene7.partBStart) return "emerald";
  if (s7Local < timeline.scene7.partCStart) return "light";
  return "dark";
}
