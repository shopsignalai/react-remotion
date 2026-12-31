import { EMI_V2_CAPTIONS } from "../emiVsDiscountV2/emiV2Data";

export const EMI_V3_FPS = 30;
// Exact duration of public/audio/emi-vs-discount-viral-v2.mp3 (56.347s -> 1691 frames @ 30fps)
export const EMI_V3_DURATION = 1691;

// 12 Rapid Beats synced to RMS speech bursts of public/audio/emi-vs-discount-viral-v2.mp3
export const EMI_V3_BEATS = {
  beat1: { from: 0, durationInFrames: 152 }, // "Bharat ke showroom mein 10 mein se 6 customer rate sunte hi bahar kyun nikal jaate hain?"
  beat2: { from: 152, durationInFrames: 92 }, // "Kyunki salesman ek badi galti karta hai."
  beat3: { from: 244, durationInFrames: 100 }, // "Customer poochta hai — Bhaiya, yeh phone kitne ka hai?"
  beat4: { from: 344, durationInFrames: 128 }, // "Salesman seedhe bol deta hai — Sir, ₹30,000 ka hai."
  beat5: { from: 472, durationInFrames: 144 }, // "Customer ko ₹30,000 bahut bada laga... aur woh nikal gaya."
  beat6: { from: 616, durationInFrames: 164 }, // "Lekin pro salesman ₹30,000 ka jhatka nahi deta — woh muskurakar bolta hai:"
  beat7: { from: 780, durationInFrames: 84 }, // "Sir, din ka sirf ₹80 bhi nahi —"
  beat8: { from: 864, durationInFrames: 148 }, // "— bas ₹2,500 mahine ki aasaan EMI par aaj hi ghar le jaaiye!"
  beat9: { from: 1012, durationInFrames: 66 }, // "Aur screen guard bhi saath mein laga doon?"
  beat10: { from: 1078, durationInFrames: 207 }, // "Jahan ₹30,000 sunkar customer bhaag raha tha, wahin ₹2,500 sunkar turant card nikaal lega!"
  beat11: { from: 1285, durationInFrames: 210 }, // "Yeh reel us salesman dost ya store partner ko abhi bhejo jo seedha poora rate bolkar customer bhaga deta hai!"
  beat12: { from: 1495, durationInFrames: 196 }, // "Aur comment mein batao — CASH ya EMI? Roz aisi hi real showroom psychology ke liye follow kar lo!"
} as const;

export const EMI_V3_CAPTIONS = EMI_V2_CAPTIONS;
