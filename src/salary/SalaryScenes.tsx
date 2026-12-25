import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LOGO_CANDIDATES, resolveStaticFile } from "../data/assets";
import { monoFont, sansFont } from "../fonts";
import { SALARY_SPRING } from "./salaryData";
import { SalaryShowroomBackdrop } from "./SalaryBackdrop";
import {
  CustomerCharacter,
  OwnerCharacter,
  StaffCharacter,
} from "./SalaryCharacters";

/* -------------------------------------------------------------------------- */
/* Scene 1 (0–240f / Hook & Desi Math: ₹5,000 SAVED vs -₹50,000 LOSS!)        */
/* -------------------------------------------------------------------------- */
const FALLING_NOTES = [
  { x: 180, delay: 112, speed: 9.5, rot: -18 },
  { x: 340, delay: 116, speed: 11, rot: 22 },
  { x: 540, delay: 114, speed: 10.2, rot: -12 },
  { x: 720, delay: 120, speed: 11.4, rot: 16 },
  { x: 860, delay: 115, speed: 9.8, rot: -24 },
] as const;

export const SalaryScene1HookMath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ownerPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: SALARY_SPRING,
  });

  const savedPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: SALARY_SPRING,
  });

  // Slams down right on "₹50,000 ka nuksaan kar liya!" (3.85s = 115f)
  const isLossSlam = frame >= 110;
  const lossSlam = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.7 },
  });

  const shakeActive = frame >= 110 && frame <= 138;
  const shakeX = shakeActive ? Math.sin(frame * 2.4) * 10 : 0;
  const shakeY = shakeActive ? Math.cos(frame * 2.9) * 8 : 0;

  return (
    <AbsoluteFill>
      <SalaryShowroomBackdrop tint="cream" shakeX={shakeX} shakeY={shakeY} />

      {/* Owner Character on Left (Full legs & shoes visible cleanly above y=1285 floor line) */}
      <div
        className="absolute"
        style={{
          left: 115,
          top: 720,
          width: 345,
          height: 575,
          zIndex: 15,
          opacity: ownerPop,
          transform: `translateY(${(1 - ownerPop) * 50}px) scale(${0.9 + ownerPop * 0.1})`,
        }}
      >
        <OwnerCharacter
          frame={frame}
          expression={isLossSlam ? "shocked" : "smug"}
          armPose={isLossSlam ? "holdingCalculator" : "pointing"}
        />
      </div>

      {/* Falling Red Rupee Notes / Coins on Slam */}
      {isLossSlam
        ? FALLING_NOTES.map((n, i) => {
            const elapsed = Math.max(0, frame - n.delay);
            const y = 380 + elapsed * n.speed;
            const alpha = interpolate(y, [380, 1280], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                className="pointer-events-none absolute flex h-16 w-16 items-center justify-center rounded-full bg-red-500 font-black text-white shadow-lg"
                style={{
                  left: n.x,
                  top: y,
                  zIndex: 25,
                  opacity: alpha,
                  border: "3px solid #0F172A",
                  fontSize: 30,
                  transform: `rotate(${n.rot + elapsed * 2.5}deg)`,
                }}
              >
                ₹
              </div>
            );
          })
        : null}

      {/* Center-Top Giant Comparison Badges (top: 245px, clear of top 220px safe zone) */}
      <div
        className="absolute inset-x-0 flex flex-col items-center gap-5"
        style={{ top: 245, zIndex: 40 }}
      >
        {/* ₹5,000 SAVED Green Badge */}
        <div
          className="flex items-center gap-3 rounded-2xl bg-emerald-600 px-8 py-4 shadow-xl"
          style={{
            border: "3.5px solid #0F172A",
            boxShadow: "0 10px 0 #0F172A",
            opacity: savedPop,
            transform: `scale(${isLossSlam ? 0.88 : 0.86 + savedPop * 0.14})`,
          }}
        >
          <span className="text-3xl font-black text-white">✓</span>
          <span
            className="font-black text-white"
            style={{ fontFamily: sansFont, fontSize: 40 }}
          >
            ₹5,000 SAVED
          </span>
        </div>

        {/* Slams down into Massive Shaking Red -₹50,000 LOSS! Badge */}
        {isLossSlam ? (
          <div
            className="flex items-center gap-4 rounded-3xl bg-red-500 px-10 py-6 shadow-2xl"
            style={{
              border: "4px solid #0F172A",
              boxShadow: "0 14px 0 #0F172A",
              opacity: lossSlam,
              transform: `scale(${1.28 - lossSlam * 0.28}) translate(${shakeX * 0.8}px, ${shakeY * 0.8}px)`,
            }}
          >
            <span
              className="font-black tracking-tight text-white"
              style={{ fontFamily: sansFont, fontSize: 58 }}
            >
              -₹50,000 LOSS!
            </span>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 2 (240–540f / The Swap & 3 Months of Missed Deals)                   */
/* -------------------------------------------------------------------------- */
export const SalaryScene2SwapMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Experienced staff slides out left (0..45f)
  const expSlide = spring({
    frame,
    fps,
    config: SALARY_SPRING,
  });
  const expX = interpolate(expSlide, [0, 1], [150, -380]);
  const expOpacity = interpolate(frame, [24, 46], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Newbie in yellow shirt bounces in right for "₹10,000 wala naya rakh liya" (8.56s = local 69f)
  const newbieIn = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: SALARY_SPRING,
  });

  // Flip calendar Month 1 -> Month 2 -> Month 3 & Deals Lost 1 -> 5 -> 10
  const monthNum = frame < 195 ? 1 : frame < 306 ? 2 : 3;
  const dealsLost = frame < 195 ? 1 : frame < 306 ? 5 : 10;

  // Comic Montage Speech Bubbles synced to "Kabhi zyada bol gaya, kabhi doubt miss kar diya" (13.75s = local 224f)
  const isBubble1 = frame >= 216 && frame < 268;
  const isBubble2 = frame >= 268;

  const b1Pop = spring({
    frame: Math.max(0, frame - 216),
    fps,
    config: SALARY_SPRING,
  });
  const b2Pop = spring({
    frame: Math.max(0, frame - 268),
    fps,
    config: SALARY_SPRING,
  });
  const xStamp = spring({
    frame: Math.max(0, frame - 284),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.6 },
  });

  // Customer walks away during montage (210..315)
  const custWalk = interpolate(frame, [210, 315], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const custX = interpolate(custWalk, [0, 1], [560, 1120]);

  return (
    <AbsoluteFill>
      <SalaryShowroomBackdrop tint="cream" />

      {/* Top Animated Flip Calendar + Live Red Deals Lost Counter (top: 245px) */}
      <div
        className="absolute inset-x-0 flex items-center justify-center gap-5"
        style={{ top: 245, zIndex: 45 }}
      >
        <div
          className="flex flex-col items-center rounded-2xl bg-white px-6 py-3 shadow-lg"
          style={{
            border: "3px solid #0F172A",
            boxShadow: "0 8px 0 #0F172A",
          }}
        >
          <span
            className="font-bold uppercase tracking-wider text-slate-500"
            style={{ fontFamily: monoFont, fontSize: 15 }}
          >
            TIMELINE
          </span>
          <span
            className="font-black text-slate-900"
            style={{ fontFamily: sansFont, fontSize: 32 }}
          >
            Month {monthNum}
          </span>
        </div>

        <div
          className="flex flex-col items-center rounded-2xl bg-red-500 px-7 py-3 shadow-lg"
          style={{
            border: "3px solid #0F172A",
            boxShadow: "0 8px 0 #0F172A",
          }}
        >
          <span
            className="font-bold uppercase tracking-wider text-red-100"
            style={{ fontFamily: monoFont, fontSize: 15 }}
          >
            DEALS LOST: {dealsLost}
          </span>
          <span
            className="font-black text-white"
            style={{ fontFamily: sansFont, fontSize: 32 }}
          >
            -₹50,000
          </span>
        </div>
      </div>

      {/* Experienced Teal Staff Sliding Out Left */}
      {expOpacity > 0.02 ? (
        <div
          className="absolute"
          style={{
            left: expX,
            top: 725,
            width: 340,
            height: 570,
            opacity: expOpacity,
            zIndex: 14,
          }}
        >
          <StaffCharacter
            frame={frame}
            variant="experienced"
            expression="confident"
            armPose="explaining"
          />
        </div>
      ) : null}

      {/* Newbie Mustard-Yellow Staff Bouncing In */}
      <div
        className="absolute"
        style={{
          left: 110,
          top: 725,
          width: 340,
          height: 570,
          zIndex: 15,
          opacity: newbieIn,
          transform: `translateY(${(1 - newbieIn) * 60}px) scale(${0.88 + newbieIn * 0.12})`,
        }}
      >
        <StaffCharacter
          frame={frame}
          variant="newbie"
          expression="confused"
          armPose={isBubble1 ? "explaining" : "scratchingHead"}
        />

        {/* Floating ₹10,000/mo Tag */}
        <div
          className="absolute -top-14 left-12 rounded-full bg-amber-400 px-5 py-2 font-black text-slate-900 shadow-md"
          style={{
            fontFamily: monoFont,
            fontSize: 22,
            border: "2.5px solid #0F172A",
            boxShadow: "0 5px 0 #0F172A",
          }}
        >
          ₹10,000/mo
        </div>
      </div>

      {/* Walking-Away Customer */}
      <div
        className="absolute"
        style={{
          left: custX,
          top: 728,
          width: 320,
          height: 565,
          zIndex: 14,
        }}
      >
        <CustomerCharacter
          frame={frame}
          expression={custWalk > 0.05 ? "walkingAway" : "curious"}
        />
      </div>

      {/* Comic Speech Bubbles */}
      {isBubble1 ? (
        <div
          className="absolute rounded-3xl bg-white px-7 py-5 shadow-xl"
          style={{
            left: 390,
            top: 470,
            border: "3px solid #0F172A",
            boxShadow: "0 8px 0 #0F172A",
            zIndex: 40,
            opacity: b1Pop,
            transform: `scale(${0.85 + b1Pop * 0.15})`,
          }}
        >
          <span
            className="font-black text-slate-900"
            style={{ fontFamily: sansFont, fontSize: 34 }}
          >
            &ldquo;blah blah blah...&rdquo;
          </span>
        </div>
      ) : null}

      {isBubble2 ? (
        <div
          className="absolute"
          style={{
            left: 250,
            top: 455,
            zIndex: 40,
            opacity: b2Pop,
            transform: `scale(${0.85 + b2Pop * 0.15})`,
          }}
        >
          <div
            className="relative rounded-3xl bg-white px-7 py-5 shadow-xl"
            style={{
              border: "3px solid #EF4444",
              boxShadow: "0 8px 0 #0F172A",
            }}
          >
            <span
              className="font-black text-slate-900"
              style={{ fontFamily: sansFont, fontSize: 32 }}
            >
              &ldquo;? Warranty / Delivery ?&rdquo;
            </span>

            {/* Red X Stamp */}
            <div
              className="absolute -right-6 -top-6 flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-3xl font-black text-white shadow-lg"
              style={{
                border: "3px solid #0F172A",
                transform: `scale(${xStamp}) rotate(12deg)`,
              }}
            >
              ✕
            </div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 3 (540–720f / The Real Insight Blackboard)                           */
/* -------------------------------------------------------------------------- */
export const SalaryScene3InsightBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boardSlide = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: SALARY_SPRING,
  });

  const strikeWidth = interpolate(frame, [16, 44], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Synced to "coaching na milne ka hai!" (21.54s = local 64f)
  const greenPop = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: SALARY_SPRING,
  });

  const underlinePct = interpolate(frame, [62, 92], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <SalaryShowroomBackdrop tint="darkOverlay" />

      {/* Flat Chalkboard Centered Inside Safe Zones (width: 800px so right 140px clear) */}
      <div
        className="relative flex h-full w-full items-start justify-center"
        style={{ paddingTop: 310, zIndex: 45 }}
      >
        <div
          className="flex flex-col gap-10 rounded-[32px] bg-slate-800 p-10 shadow-2xl"
          style={{
            width: 800,
            border: "12px solid #D97706",
            boxShadow: "0 28px 60px rgba(2, 6, 23, 0.55)",
            opacity: boardSlide,
            transform: `translateY(${(1 - boardSlide) * 80}px) scale(${0.92 + boardSlide * 0.08})`,
          }}
        >
          <div
            className="text-center font-bold uppercase tracking-widest text-amber-300"
            style={{ fontFamily: monoFont, fontSize: 18 }}
          >
            THE REAL INSIGHT
          </div>

          {/* ❌ Salary Bachana (Crossed out in Red) */}
          <div className="relative flex items-center gap-5 rounded-2xl bg-slate-900/70 px-8 py-6">
            <span className="text-4xl font-black text-red-500">✕</span>
            <span
              className="font-black text-slate-300"
              style={{ fontFamily: sansFont, fontSize: 44 }}
            >
              Salary Bachana
            </span>
            <div
              className="absolute left-20 right-8 h-2 rounded-full bg-red-500"
              style={{
                width: `${strikeWidth * 0.72}%`,
                top: "50%",
              }}
            />
          </div>

          {/* ✅ Coaching Na Milna (Highlighted Emerald with Animated Underline) */}
          <div
            className="flex flex-col rounded-2xl px-8 py-7"
            style={{
              backgroundColor: "rgba(22, 163, 74, 0.22)",
              border: "3px solid #16A34A",
              opacity: greenPop,
              transform: `scale(${0.92 + greenPop * 0.08})`,
            }}
          >
            <div className="flex items-center gap-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-3xl font-black text-white">
                ✓
              </span>
              <span
                className="font-black text-white"
                style={{ fontFamily: sansFont, fontSize: 44 }}
              >
                Coaching Na Milna
              </span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-emerald-950">
              <div
                className="h-full rounded-full bg-emerald-400"
                style={{ width: `${underlinePct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 4 (720–960f / ShopSignal 30s Mobile Coaching)                        */
/* -------------------------------------------------------------------------- */
export const SalaryScene4CoachPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  const staffIn = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: SALARY_SPRING,
  });

  const phoneSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: SALARY_SPRING,
  });

  // Talk ratio fills on "30 second mein aapke staff ko phone par batata hai" (26.56s = local 105f)
  const ratioPct = Math.round(
    interpolate(frame, [100, 152], [50, 82], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  // Instant tip pops right on "kya miss hua, aur agli deal kaise close karni hai" (29.07s = local 180f)
  const tipPop = spring({
    frame: Math.max(0, frame - 180),
    fps,
    config: SALARY_SPRING,
  });

  return (
    <AbsoluteFill>
      <SalaryShowroomBackdrop tint="blue" />

      {/* Left: Newbie Staff Happy Holding Phone */}
      <div
        className="absolute"
        style={{
          left: 42,
          top: 725,
          width: 325,
          height: 570,
          zIndex: 15,
          opacity: staffIn,
          transform: `translateX(${(1 - staffIn) * -40}px)`,
        }}
      >
        <StaffCharacter
          frame={frame}
          variant="newbie"
          expression="happy"
          armPose="holdingPhone"
        />
      </div>

      {/* Right-Center: Crisp Flat Light-Mode Vertical Phone (520x920, right 150px clear!) */}
      <div
        className="absolute"
        style={{
          left: 410,
          top: 245,
          width: 520,
          height: 920,
          zIndex: 45,
          opacity: phoneSpring,
          transform: `translateY(${(1 - phoneSpring) * 160}px) scale(${0.92 + phoneSpring * 0.08})`,
        }}
      >
        <div
          className="flex h-full w-full flex-col justify-between bg-slate-900 p-3.5 shadow-2xl"
          style={{
            borderRadius: 52,
            border: "4px solid #0F172A",
            boxShadow: "0 16px 0 #0F172A",
          }}
        >
          <div
            className="flex h-full w-full flex-col justify-between bg-white px-6 pb-6 pt-4"
            style={{ borderRadius: 40 }}
          >
            <div className="mx-auto h-5 w-28 rounded-full bg-slate-900" />

            {/* Header: ShopSignal Logo + 30s Coach Pill */}
            <div className="mt-3 flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-3">
                {logoSrc ? (
                  <Img
                    src={logoSrc}
                    alt="ShopSignal"
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      objectFit: "contain",
                    }}
                  />
                ) : null}
                <span
                  className="font-black text-slate-900"
                  style={{ fontFamily: sansFont, fontSize: 24 }}
                >
                  Shop<span className="text-blue-600">Signal</span>
                </span>
              </div>

              <span
                className="rounded-full bg-emerald-50 px-3.5 py-1.5 font-extrabold text-emerald-700"
                style={{
                  fontFamily: monoFont,
                  fontSize: 13,
                  border: "1.5px solid #16A34A",
                }}
              >
                30s Coach
              </span>
            </div>

            {/* Simple Talk Ratio Bar */}
            <div
              className="rounded-2xl bg-slate-100 p-5"
              style={{ border: "1.5px solid #E2E8F0" }}
            >
              <div className="mb-2.5 flex justify-between">
                <span
                  className="font-extrabold text-slate-900"
                  style={{ fontFamily: sansFont, fontSize: 19 }}
                >
                  You talked: {ratioPct}%
                </span>
                <span
                  className="font-bold text-slate-500"
                  style={{ fontFamily: sansFont, fontSize: 19 }}
                >
                  Customer: {100 - ratioPct}%
                </span>
              </div>
              <div className="flex h-10 w-full overflow-hidden rounded-xl bg-slate-200 p-1">
                <div
                  className="rounded-l-lg"
                  style={{
                    width: `${ratioPct}%`,
                    background: "linear-gradient(90deg, #EF4444, #2563EB)",
                  }}
                />
                <div
                  className="rounded-r-lg bg-slate-300"
                  style={{ width: `${100 - ratioPct}%` }}
                />
              </div>
            </div>

            {/* Soft Red Tag */}
            <div
              className="flex items-center gap-3 rounded-2xl bg-red-50 px-5 py-4"
              style={{ border: "1.5px solid #FECACA" }}
            >
              <span className="h-3 w-3 rounded-full bg-red-600" />
              <span
                className="font-extrabold text-red-700"
                style={{ fontFamily: sansFont, fontSize: 21 }}
              >
                Missed: Delivery doubt
              </span>
            </div>

            {/* Glowing Green Tip Card */}
            <div
              className="rounded-2xl bg-emerald-50 p-5 shadow-lg"
              style={{
                border: "2.5px solid #16A34A",
                opacity: tipPop,
                transform: `scale(${0.92 + tipPop * 0.08})`,
                boxShadow: "0 10px 26px rgba(22, 163, 74, 0.22)",
              }}
            >
              <div
                className="mb-1.5 font-extrabold uppercase tracking-wider text-emerald-700"
                style={{ fontFamily: monoFont, fontSize: 13 }}
              >
                ✓ INSTANT TIP
              </div>
              <div
                className="font-black text-emerald-950"
                style={{ fontFamily: sansFont, fontSize: 27, lineHeight: 1.25 }}
              >
                &ldquo;Pehle doubt clear karo, phir close!&rdquo;
              </div>
            </div>

            <div className="mx-auto h-1.5 w-28 rounded-full bg-slate-300" />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Scene 5 (960–1200f / Turnaround & CTA Brand Card)                          */
/* -------------------------------------------------------------------------- */
export const SalaryScene5TurnaroundCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoSrc = resolveStaticFile(LOGO_CANDIDATES);

  // Part A (0..78): "Sasta staff bhi top closer ban jaata hai!" (31.76s -> 34.4s)
  const partAFade = interpolate(frame, [70, 84], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const statFloat = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: SALARY_SPRING,
  });

  // Part B (76..225): "Aapke showroom mein kabhi aisa hua hai? Comment mein likho PILOT, free 14-day trial ke liye!"
  const partBIn = spring({
    frame: Math.max(0, frame - 76),
    fps,
    config: SALARY_SPRING,
  });
  const ctaPulse = 1 + 0.025 * Math.sin(frame * 0.2);

  return (
    <AbsoluteFill>
      {/* Part A: Happy Showroom Team + Growth Arrows */}
      {partAFade > 0.02 ? (
        <AbsoluteFill style={{ opacity: partAFade }}>
          <SalaryShowroomBackdrop tint="cream" />

          {/* Staff Proudly Standing Left */}
          <div
            className="absolute"
            style={{
              left: 165,
              top: 725,
              width: 340,
              height: 570,
              zIndex: 15,
            }}
          >
            <StaffCharacter
              frame={frame}
              variant="newbie"
              expression="confident"
              armPose="explaining"
            />
          </div>

          {/* Owner Proud Thumbs-Up Right */}
          <div
            className="absolute"
            style={{
              left: 550,
              top: 720,
              width: 345,
              height: 575,
              zIndex: 15,
            }}
          >
            <OwnerCharacter
              frame={frame}
              expression="proud"
              armPose="thumbsUp"
            />
          </div>

          {/* Floating Emerald Growth Pills */}
          <div
            className="absolute inset-x-0 flex justify-center gap-6"
            style={{
              top: 265,
              zIndex: 45,
              opacity: statFloat,
              transform: `translateY(${(1 - statFloat) * 44}px)`,
            }}
          >
            <div
              className="rounded-2xl bg-emerald-600 px-8 py-5 text-white shadow-xl"
              style={{
                border: "3px solid #0F172A",
                boxShadow: "0 10px 0 #0F172A",
              }}
            >
              <span
                className="font-black"
                style={{ fontFamily: sansFont, fontSize: 38 }}
              >
                Deals ↑
              </span>
            </div>

            <div
              className="rounded-2xl bg-blue-600 px-8 py-5 text-white shadow-xl"
              style={{
                border: "3px solid #0F172A",
                boxShadow: "0 10px 0 #0F172A",
              }}
            >
              <span
                className="font-black"
                style={{ fontFamily: sansFont, fontSize: 38 }}
              >
                ₹ Commission ↑
              </span>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}

      {/* Part B: Clean Editorial Brand Card + Comment: PILOT */}
      {frame >= 72 ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#FFFBEB",
            opacity: partBIn,
          }}
        >
          <div
            className="flex h-full w-full flex-col items-center justify-center px-16 text-center"
            style={{ paddingTop: 220, paddingBottom: 490 }}
          >
            {logoSrc ? (
              <div
                className="flex h-36 w-36 items-center justify-center rounded-[32px] bg-slate-900 p-4 shadow-xl"
                style={{
                  border: "4px solid #0F172A",
                  boxShadow: "0 12px 0 #2563EB",
                }}
              >
                <Img
                  src={logoSrc}
                  alt="ShopSignal"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 18,
                    objectFit: "contain",
                  }}
                />
              </div>
            ) : null}

            <div
              className="mt-6 font-black text-slate-900"
              style={{ fontFamily: sansFont, fontSize: 70, lineHeight: 1.05 }}
            >
              Shop<span className="text-blue-600">Signal</span>
            </div>

            <h2
              className="mt-6 font-black text-slate-900"
              style={{
                maxWidth: 780,
                fontFamily: sansFont,
                fontSize: 44,
                lineHeight: 1.24,
              }}
            >
              &ldquo;Aapke showroom mein kabhi aisa hua hai?&rdquo;
            </h2>

            {/* Pulsing Green/Blue CTA Pill */}
            <div
              className="mt-10 flex flex-col items-center rounded-3xl px-12 py-6 text-white shadow-2xl"
              style={{
                background: "linear-gradient(135deg, #16A34A 0%, #2563EB 100%)",
                border: "4px solid #0F172A",
                boxShadow: "0 12px 0 #0F172A",
                transform: `scale(${ctaPulse})`,
              }}
            >
              <span
                className="font-black tracking-tight"
                style={{ fontFamily: sansFont, fontSize: 40 }}
              >
                Comment: PILOT
              </span>
              <span
                className="mt-1 font-bold text-blue-50"
                style={{ fontFamily: monoFont, fontSize: 22 }}
              >
                Free 14-Day Trial · shopsignal.in
              </span>
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
