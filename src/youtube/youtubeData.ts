export const YOUTUBE_DURATION = 1740; // 58s @ 30fps

export type YouTubeSceneTiming = {
  readonly from: number;
  readonly durationInFrames: number;
};

export type YouTubeTimeline = {
  readonly totalFrames: number;
  readonly scene1: YouTubeSceneTiming;
  readonly scene2: YouTubeSceneTiming;
  readonly scene3: YouTubeSceneTiming;
  readonly scene4: YouTubeSceneTiming;
  readonly scene5: YouTubeSceneTiming;
  readonly scene6: YouTubeSceneTiming;
  readonly scene7: YouTubeSceneTiming;
};

export const YOUTUBE_SCENES: YouTubeTimeline = {
  totalFrames: YOUTUBE_DURATION,
  scene1: { from: 0, durationInFrames: 240 }, // 0–8s
  scene2: { from: 240, durationInFrames: 210 }, // 8–15s
  scene3: { from: 450, durationInFrames: 240 }, // 15–23s
  scene4: { from: 690, durationInFrames: 330 }, // 23–34s
  scene5: { from: 1020, durationInFrames: 270 }, // 34–43s
  scene6: { from: 1290, durationInFrames: 240 }, // 43–51s
  scene7: { from: 1530, durationInFrames: 210 }, // 51–58s
};

export const scaleYouTubeTimeline = (
  targetTotalFrames: number,
): YouTubeTimeline => {
  if (
    targetTotalFrames <= 0 ||
    Math.abs(targetTotalFrames - YOUTUBE_DURATION) <= 2
  ) {
    return YOUTUBE_SCENES;
  }

  const ratio = targetTotalFrames / YOUTUBE_DURATION;
  const s1End = Math.round(240 * ratio);
  const s2End = Math.round(450 * ratio);
  const s3End = Math.round(690 * ratio);
  const s4End = Math.round(1020 * ratio);
  const s5End = Math.round(1290 * ratio);
  const s6End = Math.round(1530 * ratio);
  const total = Math.max(s6End + 30, targetTotalFrames);

  return {
    totalFrames: total,
    scene1: { from: 0, durationInFrames: s1End },
    scene2: { from: s1End, durationInFrames: Math.max(30, s2End - s1End) },
    scene3: { from: s2End, durationInFrames: Math.max(30, s3End - s2End) },
    scene4: { from: s3End, durationInFrames: Math.max(30, s4End - s3End) },
    scene5: { from: s4End, durationInFrames: Math.max(30, s5End - s4End) },
    scene6: { from: s5End, durationInFrames: Math.max(30, s6End - s5End) },
    scene7: { from: s6End, durationInFrames: Math.max(30, total - s6End) },
  };
};

export type YouTubeSubtitleWord = {
  readonly text: string;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly tone?: "blue" | "emerald";
};

export type YouTubeSubtitlePhrase = {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly words: readonly YouTubeSubtitleWord[];
};

const phrase = (
  startFrame: number,
  endFrame: number,
  tokens: readonly string[],
  highlights: Readonly<Record<string, "blue" | "emerald">> = {},
): YouTubeSubtitlePhrase => {
  const span = Math.max(tokens.length, endFrame - startFrame);
  const step = span / tokens.length;

  return {
    startFrame,
    endFrame,
    words: tokens.map((text, idx) => {
      const clean = text.replace(/[^a-zA-Z0-9%₹]/g, "").toLowerCase();
      return {
        text,
        startFrame: Math.round(startFrame + idx * step),
        endFrame: Math.round(startFrame + (idx + 1) * step),
        tone: highlights[clean],
      };
    }),
  };
};

export const YOUTUBE_SUBTITLES: readonly YouTubeSubtitlePhrase[] = [
  // Scene 1 (0–240f)
  phrase(
    8,
    108,
    ["Showroom", "mein", "roz", "customers", "aate", "hain..."],
    { showroom: "blue", customers: "blue" },
  ),
  phrase(
    114,
    234,
    ["Asli", "nuksan", "woh", "hai", "jo", "bina", "liye", "nikal", "jaaye."],
    { nuksan: "blue", bina: "blue" },
  ),
  // Scene 2 (240–450f)
  phrase(
    248,
    344,
    ["Aapka", "billing", "software", "sirf", "sold", "bills", "batata", "hai,"],
    { billing: "blue", sold: "emerald" },
  ),
  phrase(
    348,
    444,
    ["counter", "par", "kya", "baat", "hui,", "yeh", "kisi", "ko", "nahi", "pata."],
    { counter: "blue", baat: "blue" },
  ),
  // Scene 3 (450–690f)
  phrase(
    458,
    562,
    ["Isliye", "ShopSignal", "aata", "hai", "bina", "badges", "ke,"],
    { shopsignal: "blue", badges: "emerald" },
  ),
  phrase(
    566,
    682,
    ["seedha", "aapke", "counter", "ke", "existing", "phone", "ya", "tablet", "par."],
    { existing: "emerald", phone: "blue", tablet: "blue" },
  ),
  // Scene 4 (690–1020f)
  phrase(
    698,
    845,
    ["Customer", "ke", "jaate", "hi", "ShopSignal", "har", "baat", "ko"],
    { shopsignal: "blue", baat: "emerald" },
  ),
  phrase(
    850,
    1012,
    ["aapki", "sales", "checklist", "se", "automatically", "check", "karta", "hai."],
    { checklist: "emerald", automatically: "blue" },
  ),
  // Scene 5 (1020–1290f)
  phrase(
    1028,
    1154,
    ["Advisor", "ko", "tees", "second", "mein", "private", "tip", "milti", "hai"],
    { advisor: "blue", tip: "emerald" },
  ),
  phrase(
    1158,
    1282,
    ["aur", "stock", "team", "ko", "missing", "model", "ya", "size", "ka", "alert."],
    { stock: "blue", alert: "blue" },
  ),
  // Scene 6 (1290–1530f)
  phrase(
    1298,
    1412,
    ["Raat", "nau", "baje", "owner", "ko", "WhatsApp", "par", "poori", "report"],
    { whatsapp: "emerald", report: "emerald" },
  ),
  phrase(
    1416,
    1522,
    ["bina", "kisi", "dashboard", "kholne", "ke", "jhanjhat", "ke."],
    { dashboard: "blue" },
  ),
  // Scene 7 (1530–1740f)
  phrase(
    1540,
    1685,
    ["Apne", "showroom", "ki", "har", "baat", "ko,", "sales", "mein", "badlein."],
    { showroom: "blue", sales: "emerald", badlein: "emerald" },
  ),
];

export const scaleYouTubeSubtitles = (
  phrases: readonly YouTubeSubtitlePhrase[],
  targetTotalFrames: number,
): readonly YouTubeSubtitlePhrase[] => {
  if (
    targetTotalFrames <= 0 ||
    Math.abs(targetTotalFrames - YOUTUBE_DURATION) <= 2
  ) {
    return phrases;
  }

  const ratio = targetTotalFrames / YOUTUBE_DURATION;
  return phrases.map((p) => ({
    startFrame: Math.round(p.startFrame * ratio),
    endFrame: Math.round(p.endFrame * ratio),
    words: p.words.map((w) => ({
      ...w,
      startFrame: Math.round(w.startFrame * ratio),
      endFrame: Math.round(w.endFrame * ratio),
    })),
  }));
};
