import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import captionsData from "../../public/vid3_captions.json";
import trackingData from "../../public/vid3_tracking.json";
import {
  BRAND,
  BrandCodeBrackets,
  BrandCrownIcon,
  CaptionWord,
  EditorialPaperBackground,
  EditorialSafeCaptions,
  FONTS,
  GlobalBrandStyles,
  LiquidGlassPanel,
  NeoBrutalistCard,
  OfficialTechIcon,
  RubberStampBadge,
  TypographicFusionHeadline,
} from "./BurgundyEditorialSystem";

const WORDS = captionsData as CaptionWord[];

interface TrackSample {
  t: number;
  cx: number;
  cy: number;
  headY: number;
  area: number;
}
const TRACK_SAMPLES = trackingData as TrackSample[];

// All 18 major jump-cut timestamps in vid3.mp4 detected by frame-to-frame analysis
const JUMP_CUT_TIMES = [
  3.43, 8.57, 13.3, 22.13, 24.67, 30.1, 35.83, 40.9, 44.0, 47.9, 51.63, 53.97,
  57.07, 61.4, 67.6, 70.53, 73.9, 80.07,
];

// ============================================================================
// SMOOTH INTERPOLATED CAMERA TRACKER (After Effects 2D/3D Null Object Tracker)
// ============================================================================
function getTrackedPointAtTime(t: number): TrackSample {
  if (TRACK_SAMPLES.length === 0) {
    return { t, cx: 540, cy: 1320, headY: 980, area: 0.36 };
  }
  // Smooth 0.5s window average to eliminate jitter while preserving real body movement
  const windowSamples = TRACK_SAMPLES.filter((s) => Math.abs(s.t - t) <= 0.35);
  if (windowSamples.length === 0) {
    return TRACK_SAMPLES[
      Math.min(TRACK_SAMPLES.length - 1, Math.max(0, Math.floor(t * 10)))
    ];
  }
  const cx =
    windowSamples.reduce((acc, s) => acc + s.cx, 0) / windowSamples.length;
  const cy =
    windowSamples.reduce((acc, s) => acc + s.cy, 0) / windowSamples.length;
  const headY =
    windowSamples.reduce((acc, s) => acc + s.headY, 0) / windowSamples.length;
  const area =
    windowSamples.reduce((acc, s) => acc + s.area, 0) / windowSamples.length;
  return { t, cx, cy, headY, area };
}

// ============================================================================
// AFTER-EFFECTS TRACKED HUD CALLOUT (Follows Creator's Tracked Body Coordinates)
// ============================================================================
const TrackedHudCallout: React.FC<{
  trackX: number;
  trackY: number;
  cardSide: "left" | "right";
  label: string;
  sublabel: string;
  codeTag: string;
}> = ({ trackX, trackY, cardSide, label, sublabel, codeTag }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });

  // Anchor point on creator's upper torso/shoulder (never on face!)
  const anchorX =
    cardSide === "left"
      ? Math.max(260, Math.min(480, trackX - 110))
      : Math.max(580, Math.min(820, trackX + 110));
  const anchorY = Math.max(1120, Math.min(1300, trackY - 30));

  const cardX = cardSide === "left" ? 64 : 556;
  const cardY = Math.max(1060, Math.min(1210, anchorY - 70));
  const lineEndX = cardSide === "left" ? cardX + 460 : cardX;
  const lineEndY = cardY + 65;

  const dashOffset = interpolate(pop, [0, 1], [320, 0]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      {/* SVG Tracked Target Reticle & Trim-Path Leader Line */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Outer Rotating Tracking Ring */}
        <circle
          cx={anchorX}
          cy={anchorY}
          r={24 * pop}
          fill="none"
          stroke={BRAND.creamSurface}
          strokeWidth="3.5"
          strokeDasharray="10 6"
        />
        {/* Inner Lock Dot */}
        <circle
          cx={anchorX}
          cy={anchorY}
          r={8 * pop}
          fill={BRAND.burgundy}
          stroke={BRAND.creamSurface}
          strokeWidth="2.5"
        />
        {/* Animated Trim-Path Leader Line */}
        <path
          d={`M ${anchorX} ${anchorY} L ${(anchorX + lineEndX) / 2} ${lineEndY} L ${lineEndX} ${lineEndY}`}
          fill="none"
          stroke={BRAND.inkBlack}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="320"
          strokeDashoffset={dashOffset}
        />
        <path
          d={`M ${anchorX} ${anchorY} L ${(anchorX + lineEndX) / 2} ${lineEndY} L ${lineEndX} ${lineEndY}`}
          fill="none"
          stroke={BRAND.creamSurface}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="320"
          strokeDashoffset={dashOffset}
        />
      </svg>

      {/* Tracked Floating Callout Card */}
      <div
        style={{
          position: "absolute",
          left: cardX,
          top: cardY,
          width: 460,
          transform: `scale(${pop})`,
          opacity: pop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          borderColor={BRAND.creamSurface}
          shadowColor={BRAND.inkBlack}
          shadowOffset={8}
          padding="16px 22px"
        >
          <div
            dir="ltr"
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONTS.mono,
              fontSize: 15,
              color: BRAND.warmBeige,
              fontWeight: 800,
              marginBottom: 4,
            }}
          >
            <span>{codeTag}</span>
            <span>
              TRK [{Math.round(anchorX)}, {Math.round(anchorY)}]
            </span>
          </div>
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.ruqah,
              fontSize: 36,
              color: BRAND.creamSurface,
              fontWeight: 700,
              lineHeight: 1.15,
            }}
          >
            {label}
          </div>
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 21,
              color: BRAND.warmBeige,
              fontWeight: 800,
              marginTop: 4,
            }}
          >
            {sublabel}
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MULTI-LAYERED BRAND WAVE TRANSITION OVERLAY (After Effects Liquid Wave Wipe)
// Triggers on Jump Cuts with Burgundy, Rose, and Cream Waves + Swoosh SFX
// ============================================================================
const BrandWaveTransitionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Find if we are within +/- 0.27s (8 frames each side = 16 frames total) of any jump cut
  const halfWindow = 0.27;
  let activeCutIndex = -1;
  let activeCutTime = 0;

  for (let i = 0; i < JUMP_CUT_TIMES.length; i++) {
    if (Math.abs(t - JUMP_CUT_TIMES[i]) <= halfWindow) {
      activeCutIndex = i;
      activeCutTime = JUMP_CUT_TIMES[i];
      break;
    }
  }

  if (activeCutIndex === -1) return null;

  // Progress from 0.0 -> 0.5 (covers screen at exact cut frame) -> 1.0 (exits screen)
  const rawProgress = (t - (activeCutTime - halfWindow)) / (halfWindow * 2);
  const progress = Math.max(0, Math.min(1, rawProgress));
  // Smooth S-curve easing
  const eased =
    progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;

  const dir = activeCutIndex % 2 === 0 ? 1 : -1; // Alternate Right-to-Left and Left-to-Right
  const baseTranslateX = interpolate(eased, [0, 0.5, 1], [dir * 1650, 0, -dir * 1650]);
  const secondaryTranslateX = interpolate(
    eased,
    [0, 0.5, 1],
    [dir * 1900, dir * 90, -dir * 1500]
  );
  const tertiaryTranslateX = interpolate(
    eased,
    [0, 0.5, 1],
    [dir * 2150, dir * 180, -dir * 1350]
  );

  const wavePhase = frame * 0.35;
  const w1 = Math.sin(wavePhase) * 65;
  const w2 = Math.cos(wavePhase * 0.9) * 65;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 90, overflow: "hidden" }}>
      {/* Layer 1: Warm Beige / Cream Trailing Wave Ribbon */}
      <svg
        width="1800"
        height="1920"
        viewBox="0 0 1800 1920"
        style={{
          position: "absolute",
          top: 0,
          left: -360,
          transform: `translateX(${tertiaryTranslateX}px)`,
        }}
      >
        <path
          d={`M 220 0 C ${120 + w1} 480, ${320 - w2} 960, ${180 + w1} 1440 C ${100 - w1} 1680, 260 1820, 200 1920 L 1580 1920 C 1660 1650, ${1480 - w1} 1200, ${1620 + w2} 720 C 1700 360, 1520 150, 1600 0 Z`}
          fill={BRAND.warmBeige}
          stroke={BRAND.inkBlack}
          strokeWidth="8"
        />
      </svg>

      {/* Layer 2: Accent Rose Wave Ribbon */}
      <svg
        width="1800"
        height="1920"
        viewBox="0 0 1800 1920"
        style={{
          position: "absolute",
          top: 0,
          left: -360,
          transform: `translateX(${secondaryTranslateX}px)`,
        }}
      >
        <path
          d={`M 260 0 C ${150 - w2} 420, ${350 + w1} 920, ${210 - w1} 1420 C 140 1680, 290 1820, 240 1920 L 1540 1920 C 1620 1640, ${1440 + w2} 1160, ${1590 - w1} 680 C 1660 320, 1490 140, 1560 0 Z`}
          fill={BRAND.accentRose}
          stroke={BRAND.inkBlack}
          strokeWidth="8"
        />
      </svg>

      {/* Layer 3: Primary Burgundy Core Wave with Brand Mark */}
      <svg
        width="1800"
        height="1920"
        viewBox="0 0 1800 1920"
        style={{
          position: "absolute",
          top: 0,
          left: -360,
          transform: `translateX(${baseTranslateX}px)`,
        }}
      >
        <path
          d={`M 300 0 C ${180 + w1} 450, ${380 - w2} 960, ${240 + w2} 1440 C 160 1700, 320 1830, 280 1920 L 1500 1920 C 1580 1650, ${1410 - w1} 1180, ${1550 + w2} 700 C 1620 340, 1450 150, 1520 0 Z`}
          fill={BRAND.burgundy}
          stroke={BRAND.inkBlack}
          strokeWidth="10"
        />
        {/* Decorative Cream Inner Wave Line */}
        <path
          d={`M 420 0 C ${310 + w1} 450, ${490 - w2} 960, ${360 + w2} 1440 C 290 1700, 430 1830, 390 1920`}
          fill="none"
          stroke={BRAND.creamSurface}
          strokeWidth="4"
          strokeDasharray="18 12"
          opacity="0.65"
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// DYNAMIC CREATOR STAGE & CAMERA TRACKING CONTROLLER
// ============================================================================
interface CreatorStageState {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
  borderWidth: number;
  shadowOffset: number;
  opacity: number;
  innerScale: number;
  innerX: number;
  innerY: number;
  tagText?: string;
  isFullBleed?: boolean;
}

function getCreatorStageForTime(
  t: number,
  track: TrackSample
): CreatorStageState {
  // Subtle camera tracking pan so the virtual camera follows Mohamed Salama smoothly
  const trackedPanX = interpolate(track.cx, [460, 640], [18, -18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trackedPanY = interpolate(track.headY, [920, 1080], [14, -14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 1. Scene 01 (0.00s - 8.57s): FULL-SCREEN CAMERA WITH CAMERA TRACKING
  if (t < 8.57) {
    const baseZoom =
      t < 3.43
        ? interpolate(t, [0, 3.43], [1.02, 1.1], { extrapolateRight: "clamp" })
        : interpolate(t, [3.43, 8.57], [1.12, 1.04], {
            extrapolateRight: "clamp",
          });
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: baseZoom,
      innerX: trackedPanX,
      innerY: trackedPanY,
      isFullBleed: true,
    };
  }

  // 2. Scene 02 (8.57s - 13.30s): FULL-SCREEN MOVING-CAMERA AE MOTION GRAPHICS (15 Courses vs 0 Projects)
  if (t < 13.3) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerX: 0,
      innerY: 0,
    };
  }

  // 3A. Scene 03A (13.30s - 18.20s): FULL-SCREEN CAMERA WITH AUTO-ZOOM TRACKING (He stands further back here!)
  if (t < 18.2) {
    const zoomIn = interpolate(t, [13.3, 18.2], [1.14, 1.22], {
      extrapolateRight: "clamp",
    });
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: zoomIn,
      innerX: trackedPanX * 1.4,
      innerY: trackedPanY + 15,
      isFullBleed: true,
    };
  }

  // 3B. Scene 03B (18.20s - 22.13s): Editorial Split Card Top-Left (1% Output Gauge fills screen)
  if (t < 22.13) {
    return {
      x: 64,
      y: 140,
      width: 430,
      height: 500,
      borderRadius: 24,
      borderWidth: 4,
      shadowOffset: 9,
      opacity: 1,
      innerScale: 1.24,
      innerX: trackedPanX,
      innerY: 25,
      tagText: "محصلة 1% فقط",
    };
  }

  // 4A. Scene 04A (22.13s - 24.67s): FULL-SCREEN CAMERA ("بس عارف المشكلة فين؟ المشكلة فينا إحنا")
  if (t < 24.67) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: 1.16,
      innerX: trackedPanX,
      innerY: trackedPanY,
      isFullBleed: true,
    };
  }

  // 4B. Scene 04B (24.67s - 30.10s): FULL-SCREEN MOVING-CAMERA AE UI WORLD (Fake Progress Video Playlist)
  if (t < 30.1) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerX: 0,
      innerY: 0,
    };
  }

  // 5. Scene 05 (30.10s - 35.83s): FULL-SCREEN CAMERA ("طيب إيه الحل؟ وإمتى أقدر أقول على نفسي مبرمج؟")
  if (t < 35.83) {
    const zoom = interpolate(t, [30.1, 35.83], [1.04, 1.14], {
      extrapolateRight: "clamp",
    });
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: zoom,
      innerX: trackedPanX,
      innerY: trackedPanY,
      isFullBleed: true,
    };
  }

  // 6A. Scene 06A (35.83s - 40.90s): FULL-SCREEN MOVING-CAMERA AE MOTION GRAPHICS ("مش مطلوب تبني فيسبوك من جديد")
  if (t < 40.9) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerX: 0,
      innerY: 0,
    };
  }

  // 6B. Scene 06B (40.90s - 47.90s): Editorial Split Card Top-Right (To-Do List & Portfolio Blueprint)
  if (t < 47.9) {
    return {
      x: 600,
      y: 140,
      width: 416,
      height: 485,
      borderRadius: 24,
      borderWidth: 4,
      shadowOffset: 9,
      opacity: 1,
      innerScale: 1.2,
      innerX: trackedPanX,
      innerY: 25,
      tagText: "مشاريع البداية العملية",
    };
  }

  // 7A. Scene 07A (47.90s - 51.63s): FULL-SCREEN CAMERA ("لو قابلتك مشكلة دور على حل وطبق بإيدك")
  if (t < 51.63) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: 1.1,
      innerX: trackedPanX,
      innerY: trackedPanY,
      isFullBleed: true,
    };
  }

  // 7B. Scene 07B (51.63s - 57.07s): FULL-SCREEN MOVING-CAMERA AE MOTION GRAPHICS ("ما تاخدش الكود Copy-Paste!")
  if (t < 57.07) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerX: 0,
      innerY: 0,
    };
  }

  // 8A. Scene 08A (57.07s - 61.40s): FULL-SCREEN MOVING-CAMERA GITHUB & FEATURES PIPELINE
  if (t < 61.4) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerX: 0,
      innerY: 0,
    };
  }

  // 8B. Scene 08B (61.40s - 70.53s): FULL-SCREEN CAMERA ("ومع مرور الوقت وكذا مشروع.. تبدأ من الصفر وقلبك حديد")
  if (t < 70.53) {
    const zoom = interpolate(t, [61.4, 70.53], [1.04, 1.15], {
      extrapolateRight: "clamp",
    });
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: zoom,
      innerX: trackedPanX,
      innerY: trackedPanY,
      isFullBleed: true,
    };
  }

  // 9A. Scene 09A (70.53s - 80.07s): Editorial Split Card Top-Left (Smart Programmer Comparison)
  if (t < 80.07) {
    return {
      x: 64,
      y: 140,
      width: 420,
      height: 490,
      borderRadius: 24,
      borderWidth: 4,
      shadowOffset: 9,
      opacity: 1,
      innerScale: 1.2,
      innerX: trackedPanX,
      innerY: 25,
      tagText: "المبرمج الشاطر",
    };
  }

  // 9B. Scene 09B (80.07s - 84.90s): FULL-SCREEN CAMERA OUTRO ("افتح مشروعك القديم وكمله وطور نفسك")
  return {
    x: 0,
    y: 0,
    width: 1080,
    height: 1920,
    borderRadius: 0,
    borderWidth: 0,
    shadowOffset: 0,
    opacity: 1,
    innerScale: 1.08,
    innerX: trackedPanX,
    innerY: trackedPanY,
    isFullBleed: true,
  };
}

// ============================================================================
// SCENE 01 (0.00s - 8.57s): FULL-SCREEN CAMERA + TRACKED HUD CALLOUTS
// ============================================================================
const Scene01HookAndWarning: React.FC<{ track: TrackSample }> = ({ track }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Top Banner in Open Wall Space (y: 145..375) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 64,
          right: 64,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          padding="20px 26px"
          tornBottom
        >
          {t < 3.43 ? (
            <TypographicFusionHeadline
              cairoPrefix="بصراحة.. هقول كلمتين"
              ruqahWord="هيزعلوا ناس كتير!"
              subtitle="حقيقة لازم تسمعها لو بتتعلم برمجة"
              fontSize={38}
              ruqahSize={46}
            />
          ) : (
            <TypographicFusionHeadline
              cairoPrefix="مش كل اللي اشترى كورس أو دبلومة"
              ruqahWord="بيتعلم برمجة فعلاً!"
              subtitle="شراء الكورسات لوحده مش معناه إنك بقيت مبرمج"
              fontSize={35}
              ruqahSize={44}
            />
          )}
        </NeoBrutalistCard>
      </div>

      {/* Motion-Tracked HUD Callout Locked to Mohamed Salama's Torso */}
      {t < 3.43 ? (
        <TrackedHudCallout
          trackX={track.cx}
          trackY={track.cy}
          cardSide="left"
          codeTag="TRUTH_ALERT // 01"
          label="حقيقة صادمة شوية"
          sublabel="ركّز في الكلام ده للآخر"
        />
      ) : (
        <TrackedHudCallout
          trackX={track.cx}
          trackY={track.cy}
          cardSide="right"
          codeTag="COURSE_TRAP // 02"
          label="شراء الكورس ≠ التعلم"
          sublabel="العبرة بالتطبيق العملي بإيدك"
        />
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 02 (8.57s - 13.30s): FULL-SCREEN MOVING-CAMERA AE MOTION GRAPHICS (15 Courses vs 0 Projects)
// ============================================================================
const Scene02FifteenCoursesTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camZoom = interpolate(frame, [0, 140], [0.94, 1.04], {
    extrapolateRight: "clamp",
  });
  const camY = interpolate(frame, [0, 140], [28, -22], {
    extrapolateRight: "clamp",
  });
  const camRotate = interpolate(frame, [0, 140], [-1.0, 0.7], {
    extrapolateRight: "clamp",
  });

  const coursesCount = Math.round(
    interpolate(frame, [5, 50], [1, 15], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 28,
        transform: `scale(${camZoom}) translateY(${camY}px) rotate(${camRotate}deg)`,
      }}
    >
      {/* Background Watermark */}
      <div
        dir="ltr"
        style={{
          position: "absolute",
          top: 420,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: FONTS.english,
          fontSize: 165,
          fontWeight: 900,
          color: "rgba(128, 0, 32, 0.06)",
          lineHeight: 0.9,
        }}
      >
        TUTORIAL
        <br />
        HELL
      </div>

      {/* Top Headline Card (y: 145..375) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.burgundy} padding="26px 30px">
          <div dir="rtl" style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 54,
                color: BRAND.creamSurface,
                fontWeight: 700,
              }}
            >
              فخ تجميع الكورسات بدون تطبيق!
            </div>
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 27,
                color: BRAND.warmBeige,
                fontWeight: 800,
                marginTop: 8,
              }}
            >
              ناس معاها 15 كورس ومش عارفة تبني مشروع واحد على بعضه
            </div>
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Center Split Counter Cards: 15 Courses vs 0 Projects (y: 405..960) */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 405,
          left: 60,
          right: 60,
          display: "flex",
          gap: 22,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          padding="30px 24px"
          style={{ flex: 1, textAlign: "center" }}
        >
          <div
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 28,
              fontWeight: 900,
              color: BRAND.burgundy,
            }}
          >
            عدد الكورسات المشتركة
          </div>
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 105,
              fontWeight: 900,
              color: BRAND.inkBlack,
              lineHeight: 1.1,
              margin: "14px 0",
            }}
          >
            +{coursesCount}
          </div>
          <div
            style={{
              backgroundColor: BRAND.warmBeige,
              border: `2.5px solid ${BRAND.inkBlack}`,
              borderRadius: 12,
              padding: "10px 14px",
              fontFamily: FONTS.cairo,
              fontSize: 22,
              fontWeight: 800,
              color: BRAND.inkBlack,
            }}
          >
            فيديوهات محفوظة على الهارد
          </div>
        </NeoBrutalistCard>

        <NeoBrutalistCard
          bg={BRAND.burgundy}
          padding="30px 24px"
          style={{ flex: 1, textAlign: "center" }}
        >
          <div
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 28,
              fontWeight: 900,
              color: BRAND.warmBeige,
            }}
          >
            المشاريع اللي بناها بإيده
          </div>
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 105,
              fontWeight: 900,
              color: BRAND.creamSurface,
              lineHeight: 1.1,
              margin: "14px 0",
            }}
          >
            ZERO
          </div>
          <div
            style={{
              backgroundColor: BRAND.creamSurface,
              border: `2.5px solid ${BRAND.inkBlack}`,
              borderRadius: 12,
              padding: "10px 14px",
              fontFamily: FONTS.cairo,
              fontSize: 22,
              fontWeight: 900,
              color: BRAND.burgundy,
            }}
          >
            ولا مشروع واحد شغال!
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Bottom Full-Width Diagnostic Card (y: 990..1370) */}
      <div
        style={{
          position: "absolute",
          top: 990,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="28px 32px" tornTop>
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 18,
                  backgroundColor: BRAND.palePink,
                  border: `3px solid ${BRAND.inkBlack}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <BrandCodeBrackets size={48} color={BRAND.burgundy} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 32,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                  }}
                >
                  تجميع الشهادات والكورسات بدون كود عملي
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 24,
                    fontWeight: 800,
                    color: BRAND.burgundy,
                    marginTop: 6,
                  }}
                >
                  بيخليك فاكر إنك بتتعلم وأنت واقف مكانك!
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                fontFamily: FONTS.ruqah,
                fontSize: 36,
                padding: "10px 24px",
                borderRadius: 14,
                border: `3px solid ${BRAND.inkBlack}`,
              }}
            >
              وهم المعرفة
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 03 (13.30s - 22.13s): TRACKED CAMERA -> 1% OUTPUT INFOGRAPHIC
// ============================================================================
const Scene03MultipleTracksOnePercent: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 13.3 + frame / fps;

  if (t < 18.2) {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 64,
            right: 64,
          }}
        >
          <NeoBrutalistCard bg={BRAND.creamSurface} padding="20px 26px">
            <TypographicFusionHeadline
              cairoPrefix="ناس بتخلص"
              ruqahWord="أكتر من تراك!"
              subtitle="بس لما تطلب منهم مشروع واحد بس من الصفر..."
              fontSize={38}
              ruqahSize={46}
            />
          </NeoBrutalistCard>
        </div>

        <TrackedHudCallout
          trackX={track.cx}
          trackY={track.cy}
          cardSide="left"
          codeTag="MULTI_TRACK // 03"
          label="تشتت بين التراكات"
          sublabel="معلومات نظري كتير بدون تطبيق"
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Right Header beside Left Creator Card */}
      <div
        style={{
          position: "absolute",
          top: 140,
          right: 64,
          width: 496,
          height: 500,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          padding="26px 26px"
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 34,
              fontWeight: 900,
              color: BRAND.warmBeige,
              lineHeight: 1.35,
            }}
          >
            لو طلبت منهم مشروع واحد من الصفر:
          </div>
          <div
            dir="rtl"
            style={{
              marginTop: 18,
              backgroundColor: BRAND.creamSurface,
              color: BRAND.burgundy,
              fontFamily: FONTS.ruqah,
              fontSize: 44,
              fontWeight: 700,
              padding: "10px 22px 14px 22px",
              borderRadius: 16,
              border: `3.5px solid ${BRAND.inkBlack}`,
              boxShadow: `6px 6px 0px ${BRAND.inkBlack}`,
              textAlign: "center",
            }}
          >
            مش هيطلعوا 1% من المطلوب!
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Bottom Full-Height 1% Output Breakdown (y: 670..1375) */}
      <div
        style={{
          position: "absolute",
          top: 670,
          left: 64,
          right: 64,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="28px 30px">
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 32,
              fontWeight: 900,
              color: BRAND.burgundy,
              marginBottom: 22,
            }}
          >
            الفرق بين المشاهدة النظرية والقدرة على البناء من الصفر:
          </div>

          {[
            {
              title: "مشاهدة الفيديوهات وتخليص التراكات نظرياً",
              pct: 100,
              val: "100% مشاهدة",
              color: BRAND.dustyRose,
            },
            {
              title: "القدرة على بناء مشروع حقيقي من الصفر لوحدك",
              pct: 4,
              val: "أقل من 1% تنفيذ!",
              color: BRAND.burgundy,
            },
          ].map((bar, i) => (
            <div key={i} dir="rtl" style={{ marginBottom: i === 0 ? 26 : 0 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: FONTS.cairo,
                  fontSize: 25,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                  marginBottom: 10,
                }}
              >
                <span>{bar.title}</span>
                <span style={{ color: BRAND.burgundy }}>{bar.val}</span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 36,
                  backgroundColor: BRAND.warmBeige,
                  borderRadius: 12,
                  border: `3px solid ${BRAND.inkBlack}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${bar.pct}%`,
                    height: "100%",
                    backgroundColor: bar.color,
                  }}
                />
              </div>
            </div>
          ))}
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 04 (22.13s - 30.10s): FAKE PROGRESS ILLUSION (TRACKED CAMERA -> AE UI WORLD)
// ============================================================================
const Scene04FakeProgressIllusion: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 22.13 + frame / fps;

  if (t < 24.67) {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 64,
            right: 64,
          }}
        >
          <NeoBrutalistCard bg={BRAND.creamSurface} padding="22px 28px">
            <TypographicFusionHeadline
              cairoPrefix="بس عارف المشكلة فين؟"
              ruqahWord="المشكلة فينا إحنا!"
              subtitle="لأننا بنقيس التقدم بطريقة غلط تماماً"
              fontSize={38}
              ruqahSize={46}
            />
          </NeoBrutalistCard>
        </div>

        <TrackedHudCallout
          trackX={track.cx}
          trackY={track.cy}
          cardSide="right"
          codeTag="ROOT_CAUSE // 04"
          label="طريقة قياس غلط"
          sublabel="المشاهدة لوحدها مش مقياس تقدم"
        />
      </AbsoluteFill>
    );
  }

  // 24.67s - 30.10s: Full-Screen Moving-Camera AE UI World
  const localF = Math.max(0, Math.round((t - 24.67) * fps));
  const camScale = interpolate(localF, [0, 160], [0.95, 1.04], {
    extrapolateRight: "clamp",
  });
  const camY = interpolate(localF, [0, 160], [24, -18], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 28,
        transform: `scale(${camScale}) translateY(${camY}px)`,
      }}
    >
      {/* Top Banner (y: 145..365) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="22px 28px">
          <TypographicFusionHeadline
            cairoPrefix="بقينا فاكرين إن التقدم هو"
            ruqahWord="تخليص فيديوهات ومحاضرات!"
            fontSize={36}
            ruqahSize={44}
            align="center"
          />
        </NeoBrutalistCard>
      </div>

      {/* Center Fake Course Player Playlist UI (y: 390..975) */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.inkBlack}
          borderColor={BRAND.inkBlack}
          shadowColor={BRAND.burgundy}
          shadowOffset={12}
          padding="26px 28px"
        >
          <div
            dir="ltr"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: 16,
              borderBottom: "2px solid rgba(255,249,242,0.18)",
              marginBottom: 18,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                color: BRAND.accentRose,
                fontWeight: 800,
              }}
            >
              COURSE_PLAYER.EXE — BINGE WATCHING MODE
            </span>
            <span
              style={{
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                fontFamily: FONTS.mono,
                fontSize: 18,
                padding: "4px 14px",
                borderRadius: 8,
              }}
            >
              SPEED: 2.0x
            </span>
          </div>

          {[
            "المحاضرة 01: مقدمة الكورس — تمت المشاهدة (بدون كود)",
            "المحاضرة 15: شرح الـ Functions — تمت المشاهدة (بدون كود)",
            "المحاضرة 40: نهاية الكورس — تمت المشاهدة (وهم الإنجاز)",
          ].map((item, idx) => (
            <div
              key={idx}
              dir="rtl"
              style={{
                backgroundColor: "rgba(255,249,242,0.08)",
                border: `2px solid rgba(212,80,96,0.45)`,
                borderRadius: 14,
                padding: "16px 20px",
                marginBottom: idx < 2 ? 14 : 0,
                fontFamily: FONTS.cairo,
                fontSize: 25,
                fontWeight: 800,
                color: BRAND.creamSurface,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{item}</span>
              <span
                style={{
                  color: BRAND.accentRose,
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                }}
              >
                WATCHED
              </span>
            </div>
          ))}
        </NeoBrutalistCard>

        {/* Stamp Over Course Player */}
        <div
          style={{
            position: "absolute",
            bottom: -24,
            left: 40,
          }}
        >
          <RubberStampBadge
            text="ده مش تقدم حقيقي!"
            subtext="المشاهدة بدون تطبيق = نسيان سريع"
            bg={BRAND.burgundy}
            color={BRAND.creamSurface}
            rotate={-6}
            delayFrames={6}
          />
        </div>
      </div>

      {/* Bottom Equation Card (y: 1030..1370) */}
      <div
        style={{
          position: "absolute",
          top: 1030,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.warmBeige} padding="26px 30px">
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 31,
              fontWeight: 900,
              color: BRAND.burgundy,
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            التقدم الحقيقي مش بعدد الساعات اللي اتفرجت عليها..
            <br />
            <span style={{ color: BRAND.inkBlack }}>
              التقدم الحقيقي بعدد السطور والمشاريع اللي كتبتها بإيدك!
            </span>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 05 & 06 (30.10s - 47.90s): THE SOLUTION — TO-DO LIST & PORTFOLIO
// ============================================================================
const Scene05And06PracticalSolution: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 30.1 + frame / fps;

  // Part A (30.10s - 35.83s): Full-Screen Camera Question
  if (t < 35.83) {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 64,
            right: 64,
          }}
        >
          <NeoBrutalistCard bg={BRAND.creamSurface} padding="20px 26px">
            <TypographicFusionHeadline
              cairoPrefix="طيب إيه الحل؟ وإمتى أقول"
              ruqahWord="أنا فعلاً مبرمج؟!"
              subtitle="قادر أطبق اللي اتعلمته بإيدي من الصفر"
              fontSize={36}
              ruqahSize={44}
            />
          </NeoBrutalistCard>
        </div>

        <TrackedHudCallout
          trackX={track.cx}
          trackY={track.cy}
          cardSide="left"
          codeTag="SOLUTION_MODE // 05"
          label="خطة التحول لمبرمج"
          sublabel="ابدأ بالتطبيق التدريجي"
        />
      </AbsoluteFill>
    );
  }

  // Part B (35.83s - 40.90s): Full-Screen Moving-Camera AE Motion Graphics (Don't Build Facebook!)
  if (t < 40.9) {
    const localF = Math.max(0, Math.round((t - 35.83) * fps));
    const camZoom = interpolate(localF, [0, 150], [0.95, 1.03], {
      extrapolateRight: "clamp",
    });

    return (
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 28,
          transform: `scale(${camZoom})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.burgundy} padding="24px 28px">
            <div dir="rtl" style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: FONTS.ruqah,
                  fontSize: 52,
                  color: BRAND.creamSurface,
                  fontWeight: 700,
                }}
              >
                مش مطلوب منك تبني فيسبوك من جديد!
              </div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 28,
                  color: BRAND.warmBeige,
                  fontWeight: 800,
                  marginTop: 8,
                }}
              >
                ولا لازم تبدأ أول يوم بمشروع عملاق ومعقد
              </div>
            </div>
          </NeoBrutalistCard>
        </div>

        {/* Comparison: Giant Complex System (Crossed Out) vs Simple Finished App */}
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 405,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <NeoBrutalistCard bg={BRAND.palePink} padding="28px 30px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 36,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    textDecoration: "line-through",
                    textDecorationColor: BRAND.burgundy,
                    textDecorationThickness: 5,
                  }}
                >
                  بناء منصة تواصل اجتماعي ضخمة كأول مشروع
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 24,
                    fontWeight: 800,
                    color: BRAND.burgundy,
                    marginTop: 6,
                  }}
                >
                  نتيجة متوقعة: إحباط وتوقف في نص الطريق
                </div>
              </div>
              <div
                style={{
                  backgroundColor: BRAND.inkBlack,
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.cairo,
                  fontSize: 24,
                  fontWeight: 900,
                  padding: "10px 22px",
                  borderRadius: 12,
                }}
              >
                بداية خاطئة
              </div>
            </div>
          </NeoBrutalistCard>

          <NeoBrutalistCard bg={BRAND.creamSurface} padding="30px 30px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 36,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  ابدأ بمشروع صغير وواضح يخلص للآخر بإيدك
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 24,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                    marginTop: 6,
                  }}
                >
                  يكسر رهبة الكود ويعلّمك تربط الأجزاء ببعضها
                </div>
              </div>
              <div
                style={{
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.ruqah,
                  fontSize: 36,
                  padding: "10px 24px",
                  borderRadius: 14,
                  border: `3px solid ${BRAND.inkBlack}`,
                }}
              >
                البداية الصح
              </div>
            </div>
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    );
  }

  // Part C (40.90s - 47.90s): Editorial Split Card + To-Do List & Portfolio Blueprint (y: 140..1375)
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 64,
          width: 510,
          height: 485,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          padding="24px 26px"
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            dir="ltr"
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              color: BRAND.warmBeige,
              fontWeight: 800,
            }}
          >
            STEP 01 • STARTER PROJECTS
          </div>
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 36,
              fontWeight: 900,
              color: BRAND.creamSurface,
              marginTop: 8,
              lineHeight: 1.35,
            }}
          >
            ابدأ بحاجة بسيطة تنفذها بنفسك وبإيدك:
          </div>
          <div
            dir="ltr"
            style={{
              marginTop: 18,
              display: "flex",
              gap: 12,
            }}
          >
            {["To-Do List", "Portfolio"].map((tag) => (
              <span
                key={tag}
                style={{
                  backgroundColor: BRAND.creamSurface,
                  color: BRAND.burgundy,
                  fontFamily: FONTS.english,
                  fontSize: 24,
                  fontWeight: 900,
                  padding: "8px 18px",
                  borderRadius: 12,
                  border: `3px solid ${BRAND.inkBlack}`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Lower Half Interactive Project Cards (y: 650..1375) */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 650,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="24px 28px">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <OfficialTechIcon name="js" size={62} />
              <div>
                <div
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 30,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  01. To-Do List Application
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 23,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                    marginTop: 4,
                  }}
                >
                  إضافة مهام • تعديل وحذف • حفظ البيانات في المتصفح
                </div>
              </div>
            </div>
            <div
              style={{
                backgroundColor: BRAND.warmBeige,
                color: BRAND.inkBlack,
                fontFamily: FONTS.cairo,
                fontSize: 22,
                fontWeight: 900,
                padding: "8px 18px",
                borderRadius: 12,
                border: `2.5px solid ${BRAND.inkBlack}`,
              }}
            >
              منطق برمجي
            </div>
          </div>
        </NeoBrutalistCard>

        <NeoBrutalistCard bg={BRAND.creamSurface} padding="24px 28px">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <OfficialTechIcon name="react" size={62} />
              <div>
                <div
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 30,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  02. Personal Portfolio Website
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 23,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                    marginTop: 4,
                  }}
                >
                  تصميم متجاوب • عرض أعمالك • واجهة حقيقية كاملة بإيدك
                </div>
              </div>
            </div>
            <div
              style={{
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                fontFamily: FONTS.cairo,
                fontSize: 22,
                fontWeight: 900,
                padding: "8px 18px",
                borderRadius: 12,
                border: `2.5px solid ${BRAND.inkBlack}`,
              }}
            >
              تطبيق بإيدك
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 07 (47.90s - 57.07s): PROBLEM SOLVING vs NO COPY-PASTE TRAP
// ============================================================================
const Scene07NoCopyPasteTrap: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 47.9 + frame / fps;

  if (t < 51.63) {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 64,
            right: 64,
          }}
        >
          <NeoBrutalistCard bg={BRAND.creamSurface} padding="20px 26px">
            <TypographicFusionHeadline
              cairoPrefix="لو قابلتك مشكلة وأنت بتنفذ.."
              ruqahWord="دوّر على الحل وطبق بإيدك!"
              subtitle="البحث عن حل الـ Bugs هو اللي بيصنع المبرمج الحقيقي"
              fontSize={36}
              ruqahSize={44}
            />
          </NeoBrutalistCard>
        </div>

        <TrackedHudCallout
          trackX={track.cx}
          trackY={track.cy}
          cardSide="right"
          codeTag="DEBUG_SKILL // 06"
          label="حل المشاكل بنفسك"
          sublabel="كل خطأ بتصلحه بيعلمك ضعف الكورس"
        />
      </AbsoluteFill>
    );
  }

  // 51.63s - 57.07s: Full-Screen Moving-Camera AE Warning Scene (NO Copy-Paste!)
  const localF = Math.max(0, Math.round((t - 51.63) * fps));
  const camZoom = interpolate(localF, [0, 160], [0.94, 1.04], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 28,
        transform: `scale(${camZoom})`,
      }}
    >
      {/* Top Warning Banner (y: 145..370) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.burgundy} padding="26px 30px">
          <div dir="rtl" style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 54,
                color: BRAND.creamSurface,
                fontWeight: 700,
              }}
            >
              إياك تاخد الكود والحل Copy-Paste!
            </div>
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 27,
                color: BRAND.warmBeige,
                fontWeight: 800,
                marginTop: 8,
              }}
            >
              دي أكتر غلطة بتدمر مستوى أي حد بيتعلم برمجة
            </div>
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Center Giant Keyboard Keys: Ctrl+C / Ctrl+V Crossed Out (y: 405..940) */}
      <div
        dir="ltr"
        style={{
          position: "absolute",
          top: 405,
          left: 60,
          right: 60,
          display: "flex",
          gap: 24,
        }}
      >
        {["CTRL + C", "CTRL + V"].map((keyText) => (
          <NeoBrutalistCard
            key={keyText}
            bg={BRAND.creamSurface}
            shadowOffset={12}
            padding="42px 24px"
            style={{ flex: 1, textAlign: "center", position: "relative" }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 56,
                fontWeight: 900,
                color: BRAND.inkBlack,
                textDecoration: "line-through",
                textDecorationColor: BRAND.burgundy,
                textDecorationThickness: 8,
              }}
            >
              {keyText}
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 25,
                fontWeight: 900,
                color: BRAND.burgundy,
                marginTop: 14,
              }}
            >
              نسخ الكود الجاهز بدون فهم = صفر تعلم
            </div>
          </NeoBrutalistCard>
        ))}
      </div>

      {/* Bottom Correct Workflow Card (y: 975..1370) */}
      <div
        style={{
          position: "absolute",
          top: 975,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.inkBlack} padding="28px 32px">
          <div dir="rtl">
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 30,
                fontWeight: 900,
                color: BRAND.warmBeige,
                marginBottom: 16,
              }}
            >
              الطريقة الصح لما تلاقي حل لمشكلتك:
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              {[
                "1. اقرأ الحل وافهم منطق الكود",
                "2. اقفل الصفحة واكتبه بإيدك",
                "3. عدّل عليه ليناسب مشروعك",
              ].map((step, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    backgroundColor: BRAND.burgundy,
                    border: `2.5px solid ${BRAND.creamSurface}`,
                    borderRadius: 14,
                    padding: "16px 14px",
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                    textAlign: "center",
                  }}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 08 (57.07s - 70.53s): ADD FEATURES & GITHUB -> CONFIDENCE TRACKED CAMERA
// ============================================================================
const Scene08FeaturesGitHubAndConfidence: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 57.07 + frame / fps;

  // Part A (57.07s - 61.40s): Full-Screen Moving-Camera GitHub & Features Pipeline
  if (t < 61.4) {
    const camScale = interpolate(frame, [0, 130], [0.95, 1.04], {
      extrapolateRight: "clamp",
    });

    return (
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 28,
          transform: `scale(${camScale})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.burgundy} padding="24px 28px">
            <TypographicFusionHeadline
              cairoPrefix="وبعدها زوّد"
              ruqahWord="Features جديدة!"
              cairoSuffix="وارفع شغلك على GitHub"
              ruqahBg={BRAND.creamSurface}
              ruqahColor={BRAND.burgundy}
              textColor={BRAND.creamSurface}
              fontSize={38}
              ruqahSize={46}
              align="center"
            />
          </NeoBrutalistCard>
        </div>

        {/* 3-Step Project Evolution Pipeline (y: 390..1365) */}
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 390,
            left: 60,
            right: 60,
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          {[
            {
              tag: "V1.0 • BASE PROJECT",
              title: "النسخة الأولى البسيطة من المشروع",
              desc: "تشتغل وتؤدي الغرض الأساسي اللي اتعلمته",
              bg: BRAND.creamSurface,
              text: BRAND.inkBlack,
            },
            {
              tag: "V2.0 • ADD FEATURES",
              title: "تزويد مميزات وخصائص من تفكيرك",
              desc: "فلترة • بحث • الوضع الليلي • ربط بـ API حقيقي",
              bg: BRAND.warmBeige,
              text: BRAND.inkBlack,
            },
            {
              tag: "V3.0 • PUSH TO GITHUB",
              title: "رفع المشروع على GitHub في الـ Portfolio",
              desc: "دليل عملي قدام أي شركة إنك بتعرف تبني بإيدك",
              bg: BRAND.inkBlack,
              text: BRAND.creamSurface,
            },
          ].map((card, i) => (
            <NeoBrutalistCard
              key={i}
              bg={card.bg}
              padding="26px 30px"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 900,
                    color: BRAND.accentRose,
                  }}
                >
                  {card.tag}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 33,
                    fontWeight: 900,
                    color:
                      card.bg === BRAND.inkBlack
                        ? BRAND.creamSurface
                        : BRAND.burgundy,
                    marginTop: 4,
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 23,
                    fontWeight: 700,
                    color: card.text,
                    marginTop: 4,
                  }}
                >
                  {card.desc}
                </div>
              </div>
              <BrandCodeBrackets
                size={54}
                color={
                  card.bg === BRAND.inkBlack
                    ? BRAND.warmBeige
                    : BRAND.burgundy
                }
              />
            </NeoBrutalistCard>
          ))}
        </div>
      </AbsoluteFill>
    );
  }

  // Part B (61.40s - 70.53s): Full-Screen Camera with Camera Tracking ("تبدأ من الصفر بكل ثقة وأنت قلبك حديد")
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 64,
          right: 64,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="20px 26px">
          {t < 67.6 ? (
            <TypographicFusionHeadline
              cairoPrefix="مع الوقت وكذا مشروع.."
              ruqahWord="هتلاقي مستواك بيتطور بجد!"
              subtitle="بقيت بتقدر تبني حاجة صح بإيدك"
              fontSize={36}
              ruqahSize={44}
            />
          ) : (
            <TypographicFusionHeadline
              cairoPrefix="وتبدأ أي مشروع من الصفر"
              ruqahWord="وأنت قلبك حديد!"
              subtitle="ثقة حقيقية جاية من الشغل العملي مش الحفظ"
              fontSize={38}
              ruqahSize={46}
            />
          )}
        </NeoBrutalistCard>
      </div>

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide={t < 67.6 ? "left" : "right"}
        codeTag="CONFIDENCE // 100%"
        label={t < 67.6 ? "تطور عملي مستمر" : "ثقة وقلبك حديد"}
        sublabel="مشروع ورا مشروع بيصنع خبرتك"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 09 (70.53s - 84.90s): THE SMART PROGRAMMER & FINAL CTA
// ============================================================================
const Scene09SmartProgrammerAndOutro: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 70.53 + frame / fps;

  // Part A (70.53s - 80.07s): Editorial Split Comparison (Memorizer vs Problem Solver)
  if (t < 80.07) {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
        {/* Right Header beside Left Creator Card */}
        <div
          style={{
            position: "absolute",
            top: 140,
            right: 64,
            width: 505,
            height: 490,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            padding="26px 26px"
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 48,
                color: BRAND.creamSurface,
                fontWeight: 700,
              }}
            >
              مين هو المبرمج الشاطر؟
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 28,
                fontWeight: 900,
                color: BRAND.warmBeige,
                marginTop: 14,
                lineHeight: 1.4,
              }}
            >
              مش اللي حافظ دالتين أو صامم كود نظري وخلاص!
            </div>
          </NeoBrutalistCard>
        </div>

        {/* Lower Half Comparison Cards (y: 660..1375) */}
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 660,
            left: 64,
            right: 64,
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <NeoBrutalistCard bg={BRAND.palePink} padding="24px 28px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 30,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    textDecoration: "line-through",
                  }}
                >
                  حافظ دالتين وبيكرر أمثلة الكورس بس
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 700,
                    color: BRAND.burgundy,
                    marginTop: 4,
                  }}
                >
                  أول ما يقابل فكرة جديدة بيقف ومبيعرفش يبدأ
                </div>
              </div>
              <span
                style={{
                  backgroundColor: BRAND.inkBlack,
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 900,
                  padding: "8px 18px",
                  borderRadius: 12,
                }}
              >
                حفظ نظري
              </span>
            </div>
          </NeoBrutalistCard>

          <NeoBrutalistCard bg={BRAND.creamSurface} padding="26px 28px">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 32,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  بياخد الفكرة ويحولها لكود شغال فعلاً
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 24,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                    marginTop: 6,
                  }}
                >
                  بيخدم مشكلة حقيقية ويطلع منتج يعتمد عليه
                </div>
              </div>
              <span
                style={{
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.ruqah,
                  fontSize: 34,
                  padding: "8px 22px",
                  borderRadius: 14,
                  border: `3px solid ${BRAND.inkBlack}`,
                }}
              >
                المبرمج الشاطر
              </span>
            </div>
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    );
  }

  // Part B (80.07s - 84.90s): Full-Screen Camera Outro + Brand CTA
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 64,
          right: 64,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="22px 28px">
          <TypographicFusionHeadline
            cairoPrefix="بدل ما تبدأ كورس جديد.."
            ruqahWord="افتح مشروعك القديم وكمّله!"
            subtitle="Mohamed Salama • نطوّر . نعلّم . نبتكر"
            fontSize={36}
            ruqahSize={44}
          />
        </NeoBrutalistCard>
      </div>

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="left"
        codeTag="ACTION_NOW // 07"
        label="كمّل مشروعك وطور نفسك"
        sublabel="@devmohamed7salama"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION V3: CoursesTrapMontage (1080x1920 @ 30fps, 2547 frames = 84.9s)
// ============================================================================
export const CoursesTrapMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const track = getTrackedPointAtTime(t);
  const stage = getCreatorStageForTime(t, track);

  let bgVariant: "beige" | "cream" | "burgundy" = "beige";
  let secNum = "01";
  let secLabel = "MOHAMED SALAMA • وهم الكورسات";

  if (t >= 8.57 && t < 22.13) {
    bgVariant = "cream";
    secNum = "02";
    secLabel = "15 COURSES TRAP • فخ التجميع";
  } else if (t >= 22.13 && t < 30.1) {
    bgVariant = "beige";
    secNum = "03";
    secLabel = "FAKE PROGRESS • وهم التقدم";
  } else if (t >= 30.1 && t < 47.9) {
    bgVariant = "cream";
    secNum = "04";
    secLabel = "START SIMPLE • مشاريع البداية";
  } else if (t >= 47.9 && t < 57.07) {
    bgVariant = "beige";
    secNum = "05";
    secLabel = "NO COPY-PASTE • افهم وطبق بإيدك";
  } else if (t >= 57.07 && t < 70.53) {
    bgVariant = "cream";
    secNum = "06";
    secLabel = "GITHUB & CONFIDENCE • قلبك حديد";
  } else if (t >= 70.53) {
    bgVariant = "beige";
    secNum = "07";
    secLabel = "REAL DEVELOPER • المبرمج الشاطر";
  }

  const progressPct = (frame / durationInFrames) * 100;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.warmBeige,
        overflow: "hidden",
      }}
    >
      <GlobalBrandStyles />

      {/* 1. Editorial Magazine Paper Background */}
      <EditorialPaperBackground
        variant={bgVariant}
        sectionNumber={secNum}
        sectionLabel={secLabel}
      />

      {/* 2. Continuous Master Video + Audio with 2D/3D Camera Tracking */}
      <div
        style={{
          position: "absolute",
          left: stage.x,
          top: stage.y,
          width: stage.width,
          height: stage.height,
          borderRadius: stage.borderRadius,
          border:
            stage.borderWidth > 0
              ? `${stage.borderWidth}px solid ${BRAND.inkBlack}`
              : "none",
          boxShadow:
            stage.shadowOffset > 0
              ? `${stage.shadowOffset}px ${stage.shadowOffset}px 0px ${BRAND.deepBurgundy}`
              : "none",
          overflow: "hidden",
          opacity: stage.opacity,
          backgroundColor: BRAND.inkBlack,
          zIndex: stage.isFullBleed ? 4 : 15,
        }}
      >
        <OffthreadVideo
          src={staticFile("vid3_master.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${stage.innerScale}) translate(${stage.innerX}px, ${stage.innerY}px)`,
            transformOrigin: "50% 45%",
          }}
        />

        {stage.isFullBleed && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(36,21,26,0.38) 0%, rgba(36,21,26,0.0) 20%, rgba(36,21,26,0.0) 76%, rgba(36,21,26,0.45) 100%)",
              pointerEvents: "none",
            }}
          />
        )}

        {stage.tagText && stage.opacity > 0 && !stage.isFullBleed && (
          <div
            dir="rtl"
            style={{
              position: "absolute",
              bottom: 14,
              right: 14,
              backgroundColor: BRAND.burgundy,
              color: BRAND.creamSurface,
              fontFamily: FONTS.cairo,
              fontSize: 19,
              fontWeight: 900,
              padding: "5px 15px",
              borderRadius: 10,
              border: `2.5px solid ${BRAND.creamSurface}`,
              boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            }}
          >
            {stage.tagText}
          </div>
        )}
      </div>

      {/* High-Contrast Top Masthead Pills Over Full-Bleed Camera */}
      {stage.isFullBleed && (
        <div
          dir="ltr"
          style={{
            position: "absolute",
            top: 68,
            left: 64,
            right: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: BRAND.creamSurface,
              padding: "4px 14px 4px 6px",
              borderRadius: 999,
              border: `2.5px solid ${BRAND.inkBlack}`,
              boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            }}
          >
            <div
              style={{
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                padding: "2px 10px",
                borderRadius: 999,
              }}
            >
              #{secNum}
            </div>
            <span
              style={{
                fontFamily: `${FONTS.english}, ${FONTS.cairo}`,
                fontSize: 16,
                fontWeight: 800,
                color: BRAND.burgundy,
              }}
            >
              {secLabel}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: BRAND.creamSurface,
              padding: "5px 14px",
              borderRadius: 999,
              border: `2.5px solid ${BRAND.inkBlack}`,
              boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            }}
          >
            <BrandCrownIcon size={20} color={BRAND.accentRose} />
            <span
              style={{
                fontFamily: FONTS.english,
                fontSize: 16,
                fontWeight: 700,
                color: BRAND.burgundy,
              }}
            >
              @devmohamed7salama
            </span>
          </div>
        </div>
      )}

      {/* 3. Scene-Specific Motion Graphics & Camera-Tracked Overlays */}
      <Sequence from={0} durationInFrames={Math.round(8.57 * fps)}>
        <Scene01HookAndWarning track={track} />
      </Sequence>

      <Sequence
        from={Math.round(8.57 * fps)}
        durationInFrames={Math.round((13.3 - 8.57) * fps)}
      >
        <Scene02FifteenCoursesTrap />
      </Sequence>

      <Sequence
        from={Math.round(13.3 * fps)}
        durationInFrames={Math.round((22.13 - 13.3) * fps)}
      >
        <Scene03MultipleTracksOnePercent track={track} />
      </Sequence>

      <Sequence
        from={Math.round(22.13 * fps)}
        durationInFrames={Math.round((30.1 - 22.13) * fps)}
      >
        <Scene04FakeProgressIllusion track={track} />
      </Sequence>

      <Sequence
        from={Math.round(30.1 * fps)}
        durationInFrames={Math.round((47.9 - 30.1) * fps)}
      >
        <Scene05And06PracticalSolution track={track} />
      </Sequence>

      <Sequence
        from={Math.round(47.9 * fps)}
        durationInFrames={Math.round((57.07 - 47.9) * fps)}
      >
        <Scene07NoCopyPasteTrap track={track} />
      </Sequence>

      <Sequence
        from={Math.round(57.07 * fps)}
        durationInFrames={Math.round((70.53 - 57.07) * fps)}
      >
        <Scene08FeaturesGitHubAndConfidence track={track} />
      </Sequence>

      <Sequence
        from={Math.round(70.53 * fps)}
        durationInFrames={durationInFrames - Math.round(70.53 * fps)}
      >
        <Scene09SmartProgrammerAndOutro track={track} />
      </Sequence>

      {/* 4. Word-Level Arabic & English RTL Captions inside Safe Area */}
      <EditorialSafeCaptions words={WORDS} />

      {/* 5. Multi-Layered Brand Wave Transitions on Jump Cuts */}
      <BrandWaveTransitionOverlay />

      {/* 6. Synchronized Wave Swoosh SFX on Every Jump Cut + Accent SFX */}
      {JUMP_CUT_TIMES.map((cutSec, idx) => (
        <Sequence
          key={`wave-sfx-${idx}`}
          from={Math.max(0, Math.round((cutSec - 0.22) * fps))}
          durationInFrames={20}
        >
          <Audio src={staticFile("sfx/swoosh_wave.wav")} volume={0.38} />
        </Sequence>
      ))}

      {[
        { sec: 0.1, file: "pop.wav", vol: 0.3 },
        { sec: 8.7, file: "sub_impact.wav", vol: 0.36 },
        { sec: 18.25, file: "click.wav", vol: 0.32 },
        { sec: 25.2, file: "stamp_hit.wav", vol: 0.4 },
        { sec: 36.0, file: "paper_tear.wav", vol: 0.34 },
        { sec: 41.1, file: "pop.wav", vol: 0.32 },
        { sec: 51.8, file: "record_scratch.wav", vol: 0.42 },
        { sec: 57.2, file: "ding.wav", vol: 0.34 },
        { sec: 67.7, file: "sub_impact.wav", vol: 0.35 },
        { sec: 74.1, file: "ding.wav", vol: 0.34 },
      ].map((sfx, idx) => (
        <Sequence
          key={`accent-sfx-${idx}`}
          from={Math.round(sfx.sec * fps)}
          durationInFrames={40}
        >
          <Audio src={staticFile(`sfx/${sfx.file}`)} volume={sfx.vol} />
        </Sequence>
      ))}

      {/* 7. Bottom Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          backgroundColor: "rgba(36, 21, 26, 0.2)",
          zIndex: 95,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: BRAND.burgundy,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

