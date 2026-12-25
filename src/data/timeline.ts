export type SceneTiming = {
  readonly id: string;
  readonly from: number;
  readonly durationInFrames: number;
};

// Default (no voiceover.mp3): 32s / 960 frames @ 30fps
export const DEFAULT_TIMELINE = {
  totalFrames: 960,
  scene1: { from: 0, durationInFrames: 120 },
  scene2: { from: 120, durationInFrames: 90 },
  scene3: { from: 210, durationInFrames: 90 },
  scene4: { from: 300, durationInFrames: 180 },
  scene5: { from: 480, durationInFrames: 180 },
  scene6: { from: 660, durationInFrames: 120 },
  scene7: { from: 780, durationInFrames: 180, partBStart: 75, partCStart: 135 },
} as const;

// Voiceover-synced timeline matching public/voiceover.mp3 (38.77s / 1163 frames @ 30fps)
export const VOICEOVER_TIMELINE = {
  totalFrames: 1163,
  scene1: { from: 0, durationInFrames: 76 },
  scene2: { from: 76, durationInFrames: 74 },
  scene3: { from: 150, durationInFrames: 61 },
  scene4: { from: 211, durationInFrames: 181 },
  scene5: { from: 392, durationInFrames: 281 },
  scene6: { from: 673, durationInFrames: 194 },
  scene7: { from: 867, durationInFrames: 296, partBStart: 120, partCStart: 224 },
} as const;

export type VideoTimeline = {
  readonly totalFrames: number;
  readonly scene1: { readonly from: number; readonly durationInFrames: number };
  readonly scene2: { readonly from: number; readonly durationInFrames: number };
  readonly scene3: { readonly from: number; readonly durationInFrames: number };
  readonly scene4: { readonly from: number; readonly durationInFrames: number };
  readonly scene5: { readonly from: number; readonly durationInFrames: number };
  readonly scene6: { readonly from: number; readonly durationInFrames: number };
  readonly scene7: {
    readonly from: number;
    readonly durationInFrames: number;
    readonly partBStart: number;
    readonly partCStart: number;
  };
};

export function scaleTimeline(
  base: VideoTimeline,
  targetTotalFrames: number,
): VideoTimeline {
  if (targetTotalFrames === base.totalFrames || targetTotalFrames <= 0) {
    return base;
  }
  const ratio = targetTotalFrames / base.totalFrames;
  const s1From = 0;
  const s2From = Math.round(base.scene2.from * ratio);
  const s3From = Math.round(base.scene3.from * ratio);
  const s4From = Math.round(base.scene4.from * ratio);
  const s5From = Math.round(base.scene5.from * ratio);
  const s6From = Math.round(base.scene6.from * ratio);
  const s7From = Math.round(base.scene7.from * ratio);

  return {
    totalFrames: targetTotalFrames,
    scene1: { from: s1From, durationInFrames: s2From - s1From },
    scene2: { from: s2From, durationInFrames: s3From - s2From },
    scene3: { from: s3From, durationInFrames: s4From - s3From },
    scene4: { from: s4From, durationInFrames: s5From - s4From },
    scene5: { from: s5From, durationInFrames: s6From - s5From },
    scene6: { from: s6From, durationInFrames: s7From - s6From },
    scene7: {
      from: s7From,
      durationInFrames: targetTotalFrames - s7From,
      partBStart: Math.round(base.scene7.partBStart * ratio),
      partCStart: Math.round(base.scene7.partCStart * ratio),
    },
  };
}
