export type ExplainerWordTiming = {
  readonly word: string;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type ExplainerSubtitlePhrase = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly accent: "blue" | "emerald";
  readonly darkBg?: boolean;
  readonly words: readonly ExplainerWordTiming[];
};

function buildPhrase(
  wordsText: readonly string[],
  startFrame: number,
  endFrame: number,
  accent: "blue" | "emerald" = "blue",
  darkBg = false,
): ExplainerSubtitlePhrase {
  const totalFrames = endFrame - startFrame;
  const weights = wordsText.map((w) =>
    Math.max(3, w.replace(/[^a-zA-Z0-9]/g, "").length),
  );
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  let cursor = startFrame;
  const words: ExplainerWordTiming[] = wordsText.map((word, idx) => {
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

  return { startFrame, endFrame, accent, darkBg, words };
}

export const EXPLAINER_DURATION = 1200; // 40s @ 30fps

export const EXPLAINER_SCENES = {
  scene1: { from: 0, durationInFrames: 180 },
  scene2: { from: 180, durationInFrames: 150 },
  scene3: { from: 330, durationInFrames: 150 },
  scene4: { from: 480, durationInFrames: 210 },
  scene5: { from: 690, durationInFrames: 180 },
  scene6: { from: 870, durationInFrames: 180 },
  scene7: { from: 1050, durationInFrames: 150 },
} as const;

export type ExplainerTimeline = {
  readonly totalFrames: number;
  readonly scene1: { readonly from: number; readonly durationInFrames: number };
  readonly scene2: { readonly from: number; readonly durationInFrames: number };
  readonly scene3: { readonly from: number; readonly durationInFrames: number };
  readonly scene4: { readonly from: number; readonly durationInFrames: number };
  readonly scene5: { readonly from: number; readonly durationInFrames: number };
  readonly scene6: { readonly from: number; readonly durationInFrames: number };
  readonly scene7: { readonly from: number; readonly durationInFrames: number };
};

export function scaleExplainerTimeline(
  targetTotalFrames: number,
): ExplainerTimeline {
  if (targetTotalFrames === EXPLAINER_DURATION || targetTotalFrames <= 0) {
    return { totalFrames: EXPLAINER_DURATION, ...EXPLAINER_SCENES };
  }
  const r = targetTotalFrames / EXPLAINER_DURATION;
  const s2 = Math.round(180 * r);
  const s3 = Math.round(330 * r);
  const s4 = Math.round(480 * r);
  const s5 = Math.round(690 * r);
  const s6 = Math.round(870 * r);
  const s7 = Math.round(1050 * r);

  return {
    totalFrames: targetTotalFrames,
    scene1: { from: 0, durationInFrames: s2 },
    scene2: { from: s2, durationInFrames: s3 - s2 },
    scene3: { from: s3, durationInFrames: s4 - s3 },
    scene4: { from: s4, durationInFrames: s5 - s4 },
    scene5: { from: s5, durationInFrames: s6 - s5 },
    scene6: { from: s6, durationInFrames: s7 - s6 },
    scene7: { from: s7, durationInFrames: targetTotalFrames - s7 },
  };
}

export const EXPLAINER_SUBTITLES: readonly ExplainerSubtitlePhrase[] = [
  // Scene 1 (0–180f)
  buildPhrase(
    ["Showroom", "mein", "customer", "toh", "roz", "aate", "hain…"],
    8,
    84,
    "blue",
  ),
  buildPhrase(
    [
      "asli",
      "nuksan",
      "woh",
      "hai",
      "jo",
      "soch",
      "ke",
      "batayenge",
      "bol",
      "kar",
      "nikal",
      "jaaye.",
    ],
    84,
    174,
    "blue",
  ),

  // Scene 2 (180–330f)
  buildPhrase(
    ["Aapka", "billing", "software", "sirf", "wahi", "batata", "hai", "jo", "bik", "gaya."],
    186,
    258,
    "blue",
  ),
  buildPhrase(
    ["Counter", "par", "kya", "baat", "hui,", "yeh", "kisi", "ko", "nahi", "pata."],
    258,
    324,
    "blue",
  ),

  // Scene 3 (330–480f)
  buildPhrase(["Isliye", "humne", "banaya", "ShopSignal", "—"], 336, 396, "emerald"),
  buildPhrase(
    [
      "bina",
      "kisi",
      "extra",
      "hardware",
      "ya",
      "badge",
      "ke,",
      "seedha",
      "aapke",
      "counter",
      "ke",
      "phone",
      "ya",
      "tablet",
      "par.",
    ],
    396,
    474,
    "blue",
  ),

  // Scene 4 (480–690f)
  buildPhrase(
    ["Jaise", "hi", "customer", "baat", "karke", "nikalta", "hai,"],
    486,
    566,
    "blue",
  ),
  buildPhrase(
    [
      "ShopSignal",
      "us",
      "poori",
      "baat-cheet",
      "ko",
      "aapki",
      "sales",
      "checklist",
      "se",
      "check",
      "karta",
      "hai...",
    ],
    566,
    684,
    "emerald",
  ),

  // Scene 5 (690–870f)
  buildPhrase(
    ["Salesman", "ko", "tees", "second", "mein", "private", "tip…"],
    696,
    764,
    "blue",
  ),
  buildPhrase(
    [
      "Stock",
      "team",
      "ko",
      "pata",
      "chalta",
      "hai",
      "kaunsa",
      "size,",
      "color",
      "ya",
      "model",
      "khatam",
      "hone",
      "se",
      "sale",
      "ruki.",
    ],
    764,
    864,
    "blue",
  ),

  // Scene 6 (870–1050f)
  buildPhrase(
    ["Aur", "owner", "ko", "raat", "nau", "baje", "WhatsApp", "par", "poori", "report", "—"],
    876,
    964,
    "emerald",
  ),
  buildPhrase(
    ["bina", "kisi", "dashboard", "kholne", "ke", "jhanjhat", "ke."],
    964,
    1044,
    "emerald",
  ),
];

export function scaleExplainerSubtitles(
  phrases: readonly ExplainerSubtitlePhrase[],
  targetTotalFrames: number,
): readonly ExplainerSubtitlePhrase[] {
  if (targetTotalFrames === EXPLAINER_DURATION || targetTotalFrames <= 0) {
    return phrases;
  }
  const r = targetTotalFrames / EXPLAINER_DURATION;
  return phrases.map((p) => ({
    ...p,
    startFrame: Math.round(p.startFrame * r),
    endFrame: Math.round(p.endFrame * r),
    words: p.words.map((w) => ({
      ...w,
      startFrame: Math.round(w.startFrame * r),
      endFrame: Math.max(Math.round(w.startFrame * r) + 1, Math.round(w.endFrame * r)),
    })),
  }));
}
