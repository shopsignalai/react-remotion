import { getStaticFiles } from "remotion";

export function resolveStaticFile(
  candidates: readonly string[],
): string | null {
  const files = getStaticFiles();
  for (const name of candidates) {
    const match = files.find((f) => f.name === name);
    if (match) {
      return match.src;
    }
  }
  return null;
}

export const LOGO_CANDIDATES = [
  "shopsignal-logo.png",
  "shopsignal-logo.svg",
  "logo.png",
  "logo.svg",
] as const;

export const REEL1_AUDIO_CANDIDATES = [
  "audio/reel-01-strategy.mp3",
  "voiceover.mp3",
] as const;

export const REEL2_AUDIO_CANDIDATES = [
  "audio/reel-02-skit.mp3",
  "skit-voiceover.mp3",
] as const;
