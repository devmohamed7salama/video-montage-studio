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
import captionsData from "../../public/vid7_captions.json";
import {
  BRAND,
  BrandCrownIcon,
  CaptionWord,
  EditorialPaperBackground,
  FONTS,
  GlobalBrandStyles,
  NeoBrutalistCard,
} from "./BurgundyEditorialSystem";

const WORDS = captionsData as CaptionWord[];

// Safe Area Padding: 115px left & right -> 850px big, bold centered content!
const SAFE_X = 115;
const SAFE_WIDTH = 1080 - SAFE_X * 2; // 850px

// Core Signature Brand Wave Transitions across all camera jump cuts & board entries/exits!
// Strictly zero wave transitions while the 3D Interactive Website Template Board (14.67s..29.67s) is active!
const WAVE_TRANSITION_TIMES = [
  4.18,  // Clause shift: "بس اوعى تفكر إن أنت كده خلصت!"
  6.17,  // Jump Cut 1 (Frame 185): Enter Frosted Glass Blur Overlay #1 (Live 3D Localhost vs Multi-Device Cloud Animation)
  14.67, // Jump Cut 2 (Frame 440): Enter Giant Live 3D Morphing Website Simulator Board
  29.67, // Jump Cut 6 (Frame 890): Return to Full-Screen Re-Centered Camera + Live Animated Glitch Widget
  34.47, // Jump Cut 7 (Frame 1034): Enter Modern Framed Speaker Board + Live Automated Test Runner Pipeline
  40.87, // Jump Cut 9 (Frame 1226): Return to Full-Screen Re-Centered Camera + Live Traffic Counter Widget
  44.10, // Jump Cut 10 (Frame 1323): Camera Jump Cut
  47.10, // Jump Cut 11 (Frame 1413): Final Jump Cut ("وبس سلام!")
];

// 3D Camera Transitions inside the active 3D Website Simulator Board & Blur Overlays
const CAMERA_3D_PAN_TIMES = [
  10.14, // 3D Flip inside Blur Overlay #1 from Live Localhost Terminal to Live Multi-Device Cloud
  19.93, // Jump Cut 3 (Frame 598): 3D Camera Pan to Giant Live Responsive Viewport Morphing (بيكبر ويصغر)
  22.30, // Jump Cut 4 (Frame 669): 3D Camera Tilt to Live Typewriter Form & Empty Form Shake
  26.33, // Jump Cut 5 (Frame 790): 3D Camera Orbit to Live Inner Page Refresh (404 Crash vs 200 OK)
  38.13, // Jump Cut 8 (Frame 1144): 3D Shift inside Modern Framed Speaker Board
];

// ============================================================================
// MINIMAL MODERN VECTOR ICONS (ZERO UNICODE EMOJIS!)
// ============================================================================
const CheckCircleVector: React.FC<{ size?: number; color?: string }> = ({
  size = 26,
  color = "#10B981",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} />
    <path
      d="M8 12.3L10.7 15L16.2 9.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const AlertTriangleVector: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = "#F59E0B",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L2 20H22L12 3Z"
      stroke={color}
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <path
      d="M12 9V13.5"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="12" cy="17" r="1.4" fill={color} />
  </svg>
);

const RefreshRouteVector: React.FC<{
  size?: number;
  color?: string;
  rotateDeg?: number;
}> = ({ size = 26, color = "#FFF9F2", rotateDeg = 0 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ transform: `rotate(${rotateDeg}deg)` }}
  >
    <path
      d="M20 11A8.1 8.1 0 0 0 4.5 9M4 5V9H8"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4 13A8.1 8.1 0 0 0 19.5 15M20 19V15H16"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CursorPointerVector: React.FC<{ size?: number; color?: string }> = ({
  size = 44,
  color = "#FFD166",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5 3L19 12L12 13.5L15 20L12.5 21L9.5 14.5L5 18V3Z"
      fill={color}
      stroke="#24151A"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

// ============================================================================
// PERSISTENT TOP EDITORIAL MASTHEAD (Lowered to top: 135 & Enlarged for Reels Safe Area!)
// ============================================================================
const SafeTopEditorialMasthead: React.FC<{
  tag?: string;
  code?: string;
}> = ({ tag = "PRODUCTION QA • WEBSITE TESTING", code = "#07" }) => (
  <div
    style={{
      position: "absolute",
      top: 135,
      left: SAFE_X,
      right: SAFE_X,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      zIndex: 60,
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        backgroundColor: "rgba(255, 249, 242, 0.96)",
        border: `2.5px solid ${BRAND.inkBlack}`,
        boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
        borderRadius: 999,
        padding: "7px 18px 7px 9px",
      }}
    >
      <div
        style={{
          backgroundColor: BRAND.burgundy,
          color: BRAND.creamSurface,
          fontFamily: FONTS.mono,
          fontSize: 18,
          fontWeight: 900,
          borderRadius: 999,
          padding: "3px 12px",
        }}
      >
        {code}
      </div>
      <span
        style={{
          fontFamily: FONTS.english,
          fontSize: 16,
          fontWeight: 900,
          color: BRAND.inkBlack,
          letterSpacing: 0.5,
        }}
      >
        {tag}
      </span>
    </div>

    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        backgroundColor: "rgba(255, 249, 242, 0.96)",
        border: `2.5px solid ${BRAND.inkBlack}`,
        boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
        borderRadius: 999,
        padding: "8px 18px",
      }}
    >
      <BrandCrownIcon size={20} color={BRAND.burgundy} />
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 16,
          fontWeight: 800,
          color: BRAND.inkBlack,
        }}
      >
        @devmohamed7salama
      </span>
    </div>
  </div>
);

// ============================================================================
// INSTAGRAM STORY LYRICS / KARAOKE STYLE CAIRO CAPTIONS
// ============================================================================
const InstaStoryCairoCaptions: React.FC<{
  words: CaptionWord[];
  bottomOverride?: number;
}> = ({ words, bottomOverride = 468 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  let activeWordIndex = -1;
  for (let i = 0; i < words.length; i++) {
    if (currentMs >= words[i].startMs && currentMs <= words[i].endMs) {
      activeWordIndex = i;
      break;
    }
    if (
      i < words.length - 1 &&
      currentMs > words[i].endMs &&
      currentMs < words[i + 1].startMs &&
      currentMs - words[i].endMs < 350
    ) {
      activeWordIndex = i;
      break;
    }
  }

  if (activeWordIndex === -1) return null;

  const activeSegId = words[activeWordIndex].segId;
  const segWords = words.filter((w) => w.segId === activeSegId);
  const localActiveIdx = segWords.findIndex(
    (w) => w.startMs === words[activeWordIndex].startMs
  );

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_X,
        right: SAFE_X,
        bottom: bottomOverride,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 88,
        pointerEvents: "none",
      }}
    >
      <div
        dir="rtl"
        style={{
          backgroundColor: "rgba(18, 8, 12, 0.82)",
          backdropFilter: "blur(8px) saturate(150%)",
          WebkitBackdropFilter: "blur(8px) saturate(150%)",
          border: "1.5px solid rgba(255, 249, 242, 0.26)",
          boxShadow: "0 16px 38px rgba(0, 0, 0, 0.44)",
          borderRadius: 26,
          padding: "16px 28px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px 12px",
          maxWidth: SAFE_WIDTH,
        }}
      >
        {segWords.map((w, idx) => {
          const isCurrent = idx === localActiveIdx;
          const isPast = idx < localActiveIdx;
          const isNext = idx === localActiveIdx + 1;
          const isFuture = idx > localActiveIdx + 1;

          const wordOpacity = isCurrent
            ? 1.0
            : isPast
              ? 0.86
              : isNext
                ? 0.35
                : isFuture
                  ? 0.16
                  : 0.25;

          const wordScale = isCurrent ? 1.09 : 1.0;
          const wordLift = isCurrent ? -3 : 0;

          return (
            <span
              key={`${w.segId}-${idx}`}
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 42,
                fontWeight: 900,
                color: isCurrent ? "#FFFFFF" : "#FFF9F2",
                opacity: wordOpacity,
                transform: `scale(${wordScale}) translateY(${wordLift}px)`,
                transition: "all 0.12s cubic-bezier(0.22, 1, 0.36, 1)",
                backgroundColor: isCurrent
                  ? "rgba(128, 0, 32, 0.94)"
                  : "transparent",
                border: isCurrent
                  ? "1.5px solid rgba(255, 249, 242, 0.78)"
                  : "1.5px solid transparent",
                boxShadow: isCurrent
                  ? "0 0 22px rgba(212, 80, 96, 0.88), 0 4px 12px rgba(0,0,0,0.35)"
                  : "none",
                textShadow: isCurrent
                  ? "0 0 18px rgba(255, 249, 242, 0.95)"
                  : "0 2px 8px rgba(0, 0, 0, 0.45)",
                borderRadius: 14,
                padding: isCurrent ? "1px 13px 3px" : "1px 4px 3px",
                lineHeight: 1.25,
                display: "inline-block",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// CORE SIGNATURE MULTI-LAYERED BRAND WAVE TRANSITION OVERLAY
// ============================================================================
const BrandWaveTransitionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const halfWindow = 0.26;
  let activeCutIndex = -1;
  let activeCutTime = 0;

  for (let i = 0; i < WAVE_TRANSITION_TIMES.length; i++) {
    if (Math.abs(t - WAVE_TRANSITION_TIMES[i]) <= halfWindow) {
      activeCutIndex = i;
      activeCutTime = WAVE_TRANSITION_TIMES[i];
      break;
    }
  }

  if (activeCutIndex === -1) return null;

  const rawProgress = (t - (activeCutTime - halfWindow)) / (halfWindow * 2);
  const progress = Math.max(0, Math.min(1, rawProgress));
  const eased =
    progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;

  const dirLeftToRight = activeCutIndex % 2 === 0;
  const xTranslate = dirLeftToRight
    ? interpolate(eased, [0, 0.5, 1], [-1700, -210, 1300])
    : interpolate(eased, [0, 0.5, 1], [1300, -210, -1700]);

  const wavePhase = frame * 0.35;
  const c1 = Math.sin(wavePhase) * 115;
  const c2 = Math.cos(wavePhase * 0.9) * 125;

  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", zIndex: 95, overflow: "hidden" }}
    >
      <svg
        width="1550"
        height="1920"
        viewBox="0 0 1550 1920"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          transform: `translateX(${xTranslate}px)`,
          filter: "drop-shadow(0px 0px 28px rgba(36,21,26,0.45))",
        }}
      >
        <path
          d={`M 180 0 Q ${80 + c1} 480 180 960 T 180 1920 L 1370 1920 Q ${1470 - c2} 1440 1370 960 T 1370 0 Z`}
          fill={BRAND.warmBeige}
          stroke={BRAND.inkBlack}
          strokeWidth="4"
        />
        <path
          d={`M 270 0 Q ${160 - c2} 480 270 960 T 270 1920 L 1280 1920 Q ${1390 + c1} 1440 1280 960 T 1280 0 Z`}
          fill={BRAND.accentRose}
          stroke={BRAND.inkBlack}
          strokeWidth="4"
        />
        <path
          d={`M 360 0 Q ${250 + c1} 480 360 960 T 360 1920 L 1190 1920 Q ${1300 - c1} 1440 1190 960 T 1190 0 Z`}
          fill={BRAND.burgundy}
          stroke={BRAND.creamSurface}
          strokeWidth="3"
        />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 1 (0.00s -> 6.17s): LIVE 3D ANIMATED BROWSER HUD ABOVE SPEAKER
// (100% Animated: Live URL typing, progress bar loading 0%->100%, and 3D tilt!)
// ============================================================================
const Scene1LiveAnimatedBrowserHook: React.FC = () => {
  const frame = useCurrentFrame(); // 0..185
  const { fps } = useVideoConfig();

  const isWarningPhase = frame >= 125; // At 4.18s: "بس اوعى تفكر إن أنت كده خلصت!"
  const pop = spring({
    frame: isWarningPhase ? frame - 125 : frame - 4,
    fps,
    config: { damping: 13, stiffness: 160 },
  });

  const loadPct = Math.min(100, Math.round((frame / 55) * 100));
  const rotY = Math.sin(frame * 0.08) * 6;
  const rotX = Math.cos(frame * 0.06) * 3;

  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", zIndex: 35, perspective: "1200px" }}
    >
      <div
        style={{
          position: "absolute",
          left: SAFE_X,
          right: SAFE_X,
          top: 235 + Math.sin(frame * 0.09) * 6,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${pop}) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          transformStyle: "preserve-3d",
          opacity: pop,
        }}
      >
        <div
          style={{
            width: SAFE_WIDTH,
            backgroundColor: isWarningPhase
              ? "rgba(113, 13, 44, 0.94)"
              : "rgba(255, 249, 242, 0.96)",
            backdropFilter: "blur(16px)",
            border: `2.5px solid ${BRAND.inkBlack}`,
            boxShadow: `0 16px 34px rgba(0,0,0,0.3), 6px 6px 0px ${BRAND.inkBlack}`,
            borderRadius: 24,
            overflow: "hidden",
          }}
        >
          {/* Top Mini Browser Bar with Animated Progress */}
          <div
            dir="ltr"
            style={{
              backgroundColor: BRAND.inkBlack,
              padding: "10px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 99,
                  backgroundColor: "#EF4444",
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 99,
                  backgroundColor: "#F59E0B",
                }}
              />
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 99,
                  backgroundColor: "#10B981",
                }}
              />
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 900,
                color: isWarningPhase ? "#FFD166" : "#10B981",
              }}
            >
              {isWarningPhase
                ? "WARNING: QA TESTING REQUIRED!"
                : `http://localhost:3000 • ${loadPct}% LOADED`}
            </span>
          </div>

          <div
            dir="rtl"
            style={{
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {isWarningPhase ? (
                <AlertTriangleVector size={32} color="#FFD166" />
              ) : (
                <CheckCircleVector size={32} color="#10B981" />
              )}
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 27,
                  fontWeight: 900,
                  color: isWarningPhase ? BRAND.creamSurface : BRAND.inkBlack,
                }}
              >
                {isWarningPhase
                  ? "اوعى تفكر إنك كده خلصت الموقع!"
                  : "الموقع فتح معاك على جهازك؟"}
              </span>
            </div>

            <span
              dir="ltr"
              style={{
                backgroundColor: isWarningPhase ? "#FFD166" : "#10B981",
                color: BRAND.inkBlack,
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 900,
                padding: "5px 14px",
                borderRadius: 999,
                border: `2px solid ${BRAND.inkBlack}`,
              }}
            >
              {isWarningPhase ? "WAIT!" : "LOCAL 200 OK"}
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (6.17s -> 14.67s): FLOATING 3D CARD - LIVE ANIMATED LOCALHOST VS MULTI-DEVICE CLOUD
// (Zero static images! Pure 3D animated Laptop Terminal vs 3 Animated Client Devices & Live User Counter!)
// ============================================================================
const Scene2Live3DLocalhostVsCloud: React.FC = () => {
  const frame = useCurrentFrame(); // 0..255 (6.17s -> 14.67s)
  const { fps } = useVideoConfig();

  const isClientPhase = frame >= 119; // 10.14s: "وبين إنك تسلمه للعميل وأنت ضامن..."
  const pop = spring({
    frame: frame - 3,
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const shift = spring({
    frame: frame - 119,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rotY = interpolate(shift, [0, 1], [10, -10]) + Math.sin(frame * 0.05) * 2.5;
  const rotX = interpolate(shift, [0, 1], [4, -4]) + Math.cos(frame * 0.05) * 2;

  const liveUsers = isClientPhase
    ? Math.min(12500, Math.round(interpolate(frame - 119, [0, 110], [120, 12500])))
    : 1;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 35,
        perspective: "1350px",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: SAFE_X,
          right: SAFE_X,
          top: 200 + Math.sin(frame * 0.08) * 6,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${pop}) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          transformStyle: "preserve-3d",
          opacity: pop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={3}
          shadowColor={BRAND.inkBlack}
          shadowOffset={8}
          borderRadius={30}
          padding="26px 26px"
        >
          {/* Top Animated Live Counter Header */}
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
              backgroundColor: isClientPhase ? "#075E54" : BRAND.burgundy,
              borderRadius: 20,
              border: `2.5px solid ${BRAND.inkBlack}`,
              padding: "16px 22px",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 29,
                fontWeight: 900,
                color: "#FFFFFF",
              }}
            >
              {isClientPhase
                ? "تسليم للعميل = يشتغل عند كل العملاء!"
                : "شغال عندك أنت بس (Localhost)"}
            </span>
            <div
              dir="ltr"
              style={{
                backgroundColor: "#FFFFFF",
                color: BRAND.inkBlack,
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 900,
                padding: "6px 16px",
                borderRadius: 999,
                border: `2px solid ${BRAND.inkBlack}`,
              }}
            >
              {liveUsers.toLocaleString()} {isClientPhase ? "USERS" : "USER"}
            </div>
          </div>

          {/* LIVE 3D ANIMATED STAGE: Morphs between Localhost Laptop and 3 Live Client Devices! */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
              alignItems: "stretch",
            }}
          >
            {/* Left Side: Animated Developer Localhost Window */}
            <div
              style={{
                backgroundColor: !isClientPhase ? "#181014" : BRAND.warmBeige,
                borderRadius: 22,
                border: `2.5px solid ${BRAND.inkBlack}`,
                padding: "18px 18px",
                transform: `scale(${!isClientPhase ? 1.03 : 0.96})`,
                transition: "all 0.25s ease",
              }}
            >
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 900,
                  color: !isClientPhase ? "#10B981" : BRAND.burgundy,
                  marginBottom: 12,
                }}
              >
                {">"} npm run dev (localhost:3000)
              </div>

              {/* Animated Code / UI Bars */}
              {[0.85, 0.65, 0.92, 0.55].map((wRatio, idx) => {
                const pulseW =
                  wRatio * 100 + Math.sin(frame * 0.15 + idx) * 6;
                return (
                  <div
                    key={idx}
                    style={{
                      width: `${Math.min(100, pulseW)}%`,
                      height: 18,
                      borderRadius: 99,
                      backgroundColor: !isClientPhase
                        ? idx === 0
                          ? "#10B981"
                          : "rgba(255,249,242,0.25)"
                        : "rgba(113,13,44,0.22)",
                      marginBottom: 10,
                    }}
                  />
                );
              })}

              <div
                dir="rtl"
                style={{
                  marginTop: 18,
                  fontFamily: FONTS.cairo,
                  fontSize: 24,
                  fontWeight: 900,
                  color: !isClientPhase ? "#FFFFFF" : BRAND.inkBlack,
                  textAlign: "center",
                }}
              >
                جهازك بس (مستخدم واحد)
              </div>
            </div>

            {/* Right Side: 3 Animated Live Client Devices (Mobile + Tablet + Desktop) */}
            <div
              style={{
                backgroundColor: isClientPhase
                  ? BRAND.burgundy
                  : BRAND.warmBeige,
                borderRadius: 22,
                border: `2.5px solid ${BRAND.inkBlack}`,
                padding: "18px 18px",
                transform: `scale(${isClientPhase ? 1.04 : 0.96})`,
                transition: "all 0.25s ease",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {/* 3 Animated Device Screens Bouncing in Stagger */}
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  gap: 10,
                  height: 125,
                }}
              >
                {[
                  { label: "MOB", w: 58, h: 95 },
                  { label: "DESK", w: 125, h: 115 },
                  { label: "TAB", w: 76, h: 102 },
                ].map((dev, dIdx) => {
                  const bounceY = Math.sin(frame * 0.14 + dIdx * 1.4) * 7;
                  return (
                    <div
                      key={dIdx}
                      style={{
                        width: dev.w,
                        height: dev.h,
                        transform: `translateY(${bounceY}px)`,
                        backgroundColor: "#FFFFFF",
                        borderRadius: 12,
                        border: `2.5px solid ${BRAND.inkBlack}`,
                        boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: 6,
                      }}
                    >
                      <CheckCircleVector
                        size={22}
                        color={isClientPhase ? "#10B981" : BRAND.burgundy}
                      />
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 12,
                          fontWeight: 900,
                          color: BRAND.inkBlack,
                          marginTop: 4,
                        }}
                      >
                        {dev.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                dir="rtl"
                style={{
                  marginTop: 14,
                  fontFamily: FONTS.cairo,
                  fontSize: 24,
                  fontWeight: 900,
                  color: isClientPhase ? "#FFFFFF" : BRAND.inkBlack,
                  textAlign: "center",
                }}
              >
                كل أجهزة العملاء
              </div>
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (14.67s -> 29.67s): GIANT LIVE 3D ANIMATED WEBSITE TEMPLATE SIMULATOR
// "وكبر المحتوي الانميشن بتاع تمثيل الموقع والريسبونسيف وزود منو علي كل حاجة مش عايز حاجة استاتيك كلو يبقي انميشن"
// ============================================================================
const Scene3GiantLive3DMorphingWebsiteSimulator: React.FC = () => {
  const frame = useCurrentFrame(); // 0..450 (14.67s -> 29.67s)
  const { fps } = useVideoConfig();

  const activeStage =
    frame < 158 ? 0 : frame < 229 ? 1 : frame < 350 ? 2 : 3;

  const pan1 = spring({
    frame: frame - 158,
    fps,
    config: { damping: 15, stiffness: 120 },
  });
  const pan2 = spring({
    frame: frame - 229,
    fps,
    config: { damping: 15, stiffness: 120 },
  });
  const pan3 = spring({
    frame: frame - 350,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const rotY =
    interpolate(pan1, [0, 1], [11, -10]) +
    interpolate(pan2, [0, 1], [0, 18]) +
    interpolate(pan3, [0, 1], [0, -16]) +
    Math.sin(frame * 0.05) * 2.5;
  const rotX =
    interpolate(pan1, [0, 1], [5, -4]) +
    interpolate(pan2, [0, 1], [0, 7]) +
    interpolate(pan3, [0, 1], [0, -5]);

  // GIANT Dynamic Responsive Width of the 3D Website Template (510px Mobile <-> 850px Full Desktop!)
  let browserWidth = 530;
  let deviceLabel = "MOBILE • 375px";
  let gridCols = "1fr";

  if (activeStage === 0) {
    // Subtle breathing mobile width
    browserWidth = Math.round(520 + Math.sin(frame * 0.08) * 18);
    deviceLabel = "MOBILE VIEW • 375px";
    gridCols = "1fr";
  } else if (activeStage === 1) {
    // Dramatic Responsive Morphing between 460px (Mobile), 680px (Tablet), and 850px (Full Desktop)!
    const morphPhase = (frame - 158) / 71; // 0..1
    const wave = Math.sin(morphPhase * Math.PI * 2.5);
    browserWidth = Math.round(interpolate(wave, [-1, 1], [460, 850]));
    if (browserWidth < 570) {
      deviceLabel = `MOBILE • ${browserWidth}px`;
      gridCols = "1fr";
    } else if (browserWidth < 730) {
      deviceLabel = `TABLET • ${browserWidth}px`;
      gridCols = "1fr 1fr";
    } else {
      deviceLabel = `DESKTOP • ${browserWidth}px`;
      gridCols = "1fr 1fr 1fr";
    }
  } else {
    browserWidth = 850;
    deviceLabel =
      activeStage === 2 ? "LIVE FORM QA" : "SPA ROUTER REFRESH QA";
    gridCols = "1fr 1fr";
  }

  // Stage 2 Empty Form Shake (at local frame >= 292, i.e., 24.4s)
  const isEmptyFormPhase = frame >= 292 && frame < 350;
  const shakeX =
    isEmptyFormPhase && frame < 328
      ? Math.sin((frame - 292) * 1.5) * 16
      : 0;

  // Live Typewriter Animation for Stage 2 Form Inputs (frames 229..291)
  const typedLen = Math.max(0, Math.floor((frame - 232) * 0.65));
  const fullName = "محمد سلامة • Eng. Mohamed";
  const fullEmail = "contact@mohamedsalama.dev";
  const typedName = isEmptyFormPhase
    ? ""
    : fullName.slice(0, Math.min(fullName.length, typedLen));
  const typedEmail = isEmptyFormPhase
    ? ""
    : fullEmail.slice(
        0,
        Math.min(fullEmail.length, Math.max(0, typedLen - 10))
      );

  // Stage 3 Refresh Spin (continuous spin during Stage 3!)
  const refreshSpin = frame >= 350 ? (frame - 350) * 14 : 0;

  const stageTitles = [
    "1. تجربة الموبايل وكل الزراير",
    "2. الـ Responsive بيكبر ويصغر لكل الشاشات",
    isEmptyFormPhase
      ? "3. تحذير: لو الفورم اتبعتت فاضية؟!"
      : "3. اختبار إرسال الفورم بشكل حي",
    "4. عمل Refresh لصفحة داخلية بدون 404!",
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden", zIndex: 10 }}>
      <EditorialPaperBackground
        sectionNumber="02"
        sectionLabel="3D LIVE WEBSITE QA SIMULATOR"
      />

      <AbsoluteFill
        style={{
          perspective: "1300px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: SAFE_X,
            right: SAFE_X,
            width: SAFE_WIDTH,
            top: 230,
            height: 1120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transformStyle: "preserve-3d",
            transform: `translateX(${shakeX}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          }}
        >
          {/* Big Floating Stage Header Pill Above the 3D Website */}
          <div
            dir="rtl"
            style={{
              marginBottom: 20,
              transform: "translateZ(42px)",
              backgroundColor:
                isEmptyFormPhase || activeStage === 3
                  ? BRAND.burgundy
                  : "#075E54",
              color: "#FFFFFF",
              border: `3px solid ${BRAND.inkBlack}`,
              boxShadow: `6px 6px 0px ${BRAND.inkBlack}`,
              borderRadius: 999,
              padding: "13px 32px",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            {isEmptyFormPhase || activeStage === 3 ? (
              <AlertTriangleVector size={32} color="#FFD166" />
            ) : (
              <CheckCircleVector size={32} color="#10B981" />
            )}
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 30,
                fontWeight: 900,
              }}
            >
              {stageTitles[activeStage]}
            </span>
          </div>

          {/* GIANT 3D MORPHING WEBSITE TEMPLATE WINDOW */}
          <div
            style={{
              width: browserWidth,
              backgroundColor: BRAND.creamSurface,
              borderRadius: 32,
              border: `3.5px solid ${BRAND.inkBlack}`,
              boxShadow: `0 28px 60px rgba(36, 21, 26, 0.30), 10px 10px 0px ${BRAND.inkBlack}`,
              overflow: "hidden",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Browser Top Chrome & URL Address Bar */}
            <div
              dir="ltr"
              style={{
                backgroundColor: BRAND.inkBlack,
                padding: "18px 22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              {/* macOS Traffic Dots */}
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <span
                  style={{
                    width: 15,
                    height: 15,
                    borderRadius: 99,
                    backgroundColor: "#EF4444",
                  }}
                />
                <span
                  style={{
                    width: 15,
                    height: 15,
                    borderRadius: 99,
                    backgroundColor: "#F59E0B",
                  }}
                />
                <span
                  style={{
                    width: 15,
                    height: 15,
                    borderRadius: 99,
                    backgroundColor: "#10B981",
                  }}
                />
              </div>

              {/* URL Bar + Animated Spinning Refresh Button */}
              <div
                style={{
                  flex: 1,
                  backgroundColor:
                    activeStage === 3 ? "#4A0A1D" : "rgba(255,249,242,0.14)",
                  border:
                    activeStage === 3
                      ? "2px solid #FFD166"
                      : "1.5px solid rgba(255,249,242,0.25)",
                  borderRadius: 12,
                  padding: "8px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                >
                  {activeStage === 3
                    ? "https://app.com/dashboard/orders"
                    : "https://app.com/store"}
                </span>
                <RefreshRouteVector
                  size={24}
                  color={activeStage === 3 ? "#FFD166" : "#10B981"}
                  rotateDeg={refreshSpin}
                />
              </div>

              {/* Live Viewport Dimension Badge */}
              <div
                style={{
                  backgroundColor: BRAND.burgundy,
                  color: "#FFFFFF",
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  fontWeight: 900,
                  padding: "6px 14px",
                  borderRadius: 999,
                  flexShrink: 0,
                }}
              >
                {deviceLabel}
              </div>
            </div>

            {/* GIANT WEBSITE TEMPLATE BODY */}
            <div style={{ padding: "28px 26px", position: "relative" }}>
              {/* STAGE 0 & STAGE 1: Interactive Hero + Morphing Responsive Product Cards + Animated Buttons */}
              {(activeStage === 0 || activeStage === 1) && (
                <div>
                  {/* Animated Website Navbar */}
                  <div
                    dir="ltr"
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 20,
                      paddingBottom: 14,
                      borderBottom: "2.5px dashed rgba(36,21,26,0.18)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.english,
                        fontSize: 24,
                        fontWeight: 900,
                        color: BRAND.burgundy,
                      }}
                    >
                      SALAMA.DEV
                    </span>
                    <div style={{ display: "flex", gap: 10 }}>
                      {["Home", "Store", "Checkout"].map((nav, nIdx) => {
                        const navActive =
                          (frame + nIdx * 12) % 36 < 18 ||
                          frame > 30 + nIdx * 28;
                        return (
                          <span
                            key={nIdx}
                            style={{
                              fontFamily: FONTS.mono,
                              fontSize: 14,
                              fontWeight: 900,
                              padding: "6px 14px",
                              borderRadius: 10,
                              backgroundColor: navActive
                                ? "#10B981"
                                : BRAND.warmBeige,
                              color: navActive ? "#FFFFFF" : BRAND.inkBlack,
                              border: `2px solid ${BRAND.inkBlack}`,
                            }}
                          >
                            {nav}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Responsive Width Ruler Bar during Stage 1 */}
                  {activeStage === 1 && (
                    <div
                      dir="ltr"
                      style={{
                        marginBottom: 18,
                        backgroundColor: BRAND.inkBlack,
                        color: "#FFD166",
                        borderRadius: 14,
                        padding: "10px 18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontFamily: FONTS.mono,
                        fontSize: 16,
                        fontWeight: 900,
                      }}
                    >
                      <span>{"<---"} AUTO-RESIZING VIEWPORT</span>
                      <span>WIDTH: {browserWidth}px</span>
                      <span>{"--->"}</span>
                    </div>
                  )}

                  {/* Responsive Grid that reflows 1 col -> 2 cols -> 3 cols as browserWidth expands & shrinks! */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: gridCols,
                      gap: 14,
                      marginBottom: 22,
                    }}
                  >
                    {[
                      {
                        title: "Responsive Hero Card",
                        tag: "FLEXBOX • 100%",
                      },
                      {
                        title: "Dynamic Grid Module",
                        tag: "CSS GRID • AUTO",
                      },
                      ...(browserWidth >= 730
                        ? [
                            {
                              title: "Desktop Sidebar UI",
                              tag: "WIDE • 1440px",
                            },
                          ]
                        : []),
                    ].map((card, cIdx) => {
                      const pulseY = Math.sin(frame * 0.12 + cIdx * 1.5) * 4;
                      return (
                        <div
                          key={cIdx}
                          style={{
                            backgroundColor: BRAND.warmBeige,
                            border: `2.5px solid ${BRAND.inkBlack}`,
                            boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
                            borderRadius: 20,
                            padding: "18px 18px",
                            transform: `translateY(${pulseY}px)`,
                          }}
                        >
                          <div
                            style={{
                              width: "100%",
                              height: 92,
                              borderRadius: 14,
                              backgroundColor:
                                cIdx % 2 === 0
                                  ? BRAND.burgundy
                                  : BRAND.deepBurgundy,
                              marginBottom: 12,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontFamily: FONTS.mono,
                              fontSize: 16,
                              fontWeight: 900,
                              color: BRAND.creamSurface,
                            }}
                          >
                            {card.tag}
                          </div>
                          <div
                            style={{
                              fontFamily: FONTS.english,
                              fontSize: 19,
                              fontWeight: 900,
                              color: BRAND.inkBlack,
                            }}
                          >
                            {card.title}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* 3 Giant Interactive CTA Buttons being clicked live */}
                  <div
                    dir="rtl"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr 1fr",
                      gap: 14,
                    }}
                  >
                    {[
                      { label: "زرار الشراء", clickFrame: 28 },
                      { label: "زرار السلة", clickFrame: 72 },
                      { label: "زرار الدفع", clickFrame: 112 },
                    ].map((btn, bIdx) => {
                      const isClicked = frame >= btn.clickFrame;
                      const clickPop = spring({
                        frame: frame - btn.clickFrame,
                        fps,
                        config: { damping: 11, stiffness: 185 },
                      });
                      return (
                        <div
                          key={bIdx}
                          style={{
                            backgroundColor: isClicked
                              ? "#10B981"
                              : BRAND.burgundy,
                            color: "#FFFFFF",
                            border: `2.5px solid ${BRAND.inkBlack}`,
                            boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
                            borderRadius: 18,
                            padding: "16px 12px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                            transform: `scale(${
                              isClicked
                                ? interpolate(
                                    clickPop,
                                    [0, 0.4, 1],
                                    [1, 0.86, 1.05]
                                  )
                                : 1
                            })`,
                          }}
                        >
                          {isClicked && (
                            <CheckCircleVector size={24} color="#075E54" />
                          )}
                          <span
                            style={{
                              fontFamily: FONTS.cairo,
                              fontSize: 22,
                              fontWeight: 900,
                            }}
                          >
                            {btn.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Animated Cursor moving across the buttons in Stage 0 */}
                  {activeStage === 0 && (
                    <div
                      style={{
                        position: "absolute",
                        bottom: 16,
                        left: interpolate(
                          frame,
                          [12, 32, 75, 118],
                          [390, 355, 225, 85],
                          { extrapolateRight: "clamp" }
                        ),
                        zIndex: 50,
                      }}
                    >
                      <CursorPointerVector size={48} color="#FFD166" />
                    </div>
                  )}
                </div>
              )}

              {/* STAGE 2 (22.30s..26.33s): Giant Live Typewriter Form & Empty Form Validation Shake */}
              {activeStage === 2 && (
                <div dir="rtl">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 18,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 30,
                        fontWeight: 900,
                        color: BRAND.inkBlack,
                      }}
                    >
                      اختبار الفورم وإرسال البيانات
                    </span>
                    <span
                      dir="ltr"
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 15,
                        fontWeight: 900,
                        padding: "6px 16px",
                        borderRadius: 999,
                        backgroundColor: isEmptyFormPhase
                          ? BRAND.burgundy
                          : "#10B981",
                        color: "#FFFFFF",
                        border: `2px solid ${BRAND.inkBlack}`,
                      }}
                    >
                      {isEmptyFormPhase
                        ? "BLOCKED: EMPTY FORM!"
                        : "POST /api/submit • 200 OK"}
                    </span>
                  </div>

                  {/* Animated Typewriter Input Fields */}
                  {[
                    {
                      label: "الاسم",
                      val: typedName,
                      err: "تحذير: لا يمكن ترك الاسم فاضياً!",
                    },
                    {
                      label: "الإيميل",
                      val: typedEmail,
                      err: "تحذير: البريد الإلكتروني مطلوب!",
                    },
                  ].map((inp, idx) => (
                    <div
                      key={idx}
                      style={{
                        marginBottom: 16,
                        backgroundColor: isEmptyFormPhase
                          ? "#FEF2F2"
                          : "#FFFFFF",
                        border: `3px solid ${
                          isEmptyFormPhase ? "#DC2626" : BRAND.inkBlack
                        }`,
                        boxShadow: `4px 4px 0px ${
                          isEmptyFormPhase ? "#DC2626" : BRAND.inkBlack
                        }`,
                        borderRadius: 18,
                        padding: "16px 20px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 23,
                          fontWeight: 900,
                          color: BRAND.inkBlack,
                        }}
                      >
                        {inp.label}:
                      </span>
                      <span
                        dir="ltr"
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 22,
                          fontWeight: 900,
                          color: isEmptyFormPhase ? "#DC2626" : "#075E54",
                        }}
                      >
                        {isEmptyFormPhase ? inp.err : `${inp.val}|`}
                      </span>
                    </div>
                  ))}

                  {/* Giant Animated Submit Button */}
                  <div
                    style={{
                      marginTop: 18,
                      backgroundColor: isEmptyFormPhase
                        ? BRAND.burgundy
                        : "#10B981",
                      color: "#FFFFFF",
                      border: `3px solid ${BRAND.inkBlack}`,
                      boxShadow: `5px 5px 0px ${BRAND.inkBlack}`,
                      borderRadius: 20,
                      padding: "18px 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 12,
                    }}
                  >
                    {isEmptyFormPhase ? (
                      <AlertTriangleVector size={30} color="#FFD166" />
                    ) : (
                      <CheckCircleVector size={30} color="#FFFFFF" />
                    )}
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 26,
                        fontWeight: 900,
                      }}
                    >
                      {isEmptyFormPhase
                        ? "منع إرسال الفورم الفاضية فوراً!"
                        : "إرسال البيانات بشكل سليم 100%"}
                    </span>
                  </div>
                </div>
              )}

              {/* STAGE 3 (26.33s..29.67s): Giant Animated Inner Page Refresh (404 Crash vs 200 OK) */}
              {activeStage === 3 && (
                <div>
                  {/* Live Animated Reload Progress Bar */}
                  <div
                    style={{
                      width: "100%",
                      height: 12,
                      backgroundColor: BRAND.warmBeige,
                      borderRadius: 99,
                      overflow: "hidden",
                      marginBottom: 20,
                      border: `1.5px solid ${BRAND.inkBlack}`,
                    }}
                  >
                    <div
                      style={{
                        width: `${Math.min(
                          100,
                          ((frame - 350) % 45) * 2.5
                        )}%`,
                        height: "100%",
                        backgroundColor: "#10B981",
                      }}
                    />
                  </div>

                  <div
                    dir="rtl"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 18,
                    }}
                  >
                    {/* Animated 404 Glitch Box */}
                    <div
                      style={{
                        backgroundColor: BRAND.burgundy,
                        borderRadius: 22,
                        border: `3px solid ${BRAND.inkBlack}`,
                        boxShadow: `5px 5px 0px ${BRAND.inkBlack}`,
                        padding: "24px 20px",
                        textAlign: "center",
                        transform: `translateY(${
                          Math.sin(frame * 0.25) * 5
                        }px)`,
                      }}
                    >
                      <div
                        dir="ltr"
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 52,
                          fontWeight: 900,
                          color: "#FFD166",
                          lineHeight: 1.0,
                        }}
                      >
                        404
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 26,
                          fontWeight: 900,
                          color: "#FFFFFF",
                          marginTop: 10,
                        }}
                      >
                        بدون ضبط الـ Refresh
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 19,
                          fontWeight: 800,
                          color: BRAND.warmBeige,
                          marginTop: 6,
                        }}
                      >
                        الصفحة الداخلية تقع فوراً!
                      </div>
                    </div>

                    {/* Animated 200 OK Live Dashboard Box */}
                    <div
                      style={{
                        backgroundColor: "#075E54",
                        borderRadius: 22,
                        border: `3px solid ${BRAND.inkBlack}`,
                        boxShadow: `5px 5px 0px ${BRAND.inkBlack}`,
                        padding: "24px 20px",
                        textAlign: "center",
                        transform: `translateY(${
                          Math.cos(frame * 0.25) * 5
                        }px)`,
                      }}
                    >
                      <div
                        dir="ltr"
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 52,
                          fontWeight: 900,
                          color: "#10B981",
                          lineHeight: 1.0,
                        }}
                      >
                        200 OK
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 26,
                          fontWeight: 900,
                          color: "#FFFFFF",
                          marginTop: 10,
                        }}
                      >
                        بعد اختبار الـ Routing
                      </div>
                      <div
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 19,
                          fontWeight: 800,
                          color: "#D1FAE5",
                          marginTop: 6,
                        }}
                      >
                        تفتح مع العميل في أي وقت!
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (29.67s -> 34.47s): LIVE 3D ANIMATED BUG RADAR HUD ABOVE SPEAKER
// ============================================================================
const Scene4LiveAnimatedBugRadarVisual: React.FC = () => {
  const frame = useCurrentFrame(); // 0..144
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - 3,
    fps,
    config: { damping: 13, stiffness: 165 },
  });
  const rotY = Math.sin(frame * 0.09) * 6;

  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", zIndex: 35, perspective: "1200px" }}
    >
      <div
        style={{
          position: "absolute",
          left: SAFE_X,
          right: SAFE_X,
          top: 235 + Math.sin(frame * 0.1) * 6,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${pop}) rotateY(${rotY}deg)`,
          opacity: pop,
        }}
      >
        <div
          dir="rtl"
          style={{
            width: SAFE_WIDTH,
            backgroundColor: "rgba(113, 13, 44, 0.94)",
            backdropFilter: "blur(16px)",
            border: `2.5px solid ${BRAND.creamSurface}`,
            boxShadow: `0 16px 34px rgba(0,0,0,0.3), 6px 6px 0px ${BRAND.inkBlack}`,
            borderRadius: 24,
            padding: "16px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <AlertTriangleVector size={34} color="#FFD166" />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 26,
                fontWeight: 900,
                color: BRAND.creamSurface,
              }}
            >
              غلطة صغيرة بدون مراجعة = الموقع يقع بالكامل!
            </span>
          </div>
          <RefreshRouteVector
            size={28}
            color="#FFD166"
            rotateDeg={frame * 6}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (34.47s -> 40.87s): MODERN FRAMED SPEAKER BOARD + LIVE AUTOMATED QA TEST RUNNER
// (Below the live framed speaker, a 100% animated automated test suite runs live progress bars 0%->100%!)
// ============================================================================
const Scene5ModernFramedSpeakerAndLiveTestRunner: React.FC = () => {
  const frame = useCurrentFrame(); // 0..192 (34.47s -> 40.87s)
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 14, stiffness: 155 },
  });

  const tests = [
    { name: "Mobile & Buttons QA", startF: 5 },
    { name: "Responsive Viewport Morph", startF: 35 },
    { name: "Empty Form Guard", startF: 68 },
    { name: "Inner Page Refresh 200 OK", startF: 100 },
  ];

  const totalPct = Math.min(100, Math.round((frame / 130) * 100));

  return (
    <AbsoluteFill style={{ overflow: "hidden", zIndex: 10 }}>
      <EditorialPaperBackground
        sectionNumber="03"
        sectionLabel="AUTOMATED QA • CORE ENGINEERING"
      />

      {/* Live Animated Test Runner Suite Below the Framed Speaker (top: 725) */}
      <div
        style={{
          position: "absolute",
          top: 725,
          left: SAFE_X,
          right: SAFE_X,
          width: SAFE_WIDTH,
          transform: `scale(${pop})`,
          opacity: pop,
          zIndex: 30,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={3}
          shadowColor={BRAND.inkBlack}
          shadowOffset={7}
          borderRadius={28}
          padding="22px 24px"
        >
          {/* Top Animated Test Suite Progress Header */}
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 28,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              الـ Testing من أساس تأسيس الموقع:
            </span>
            <span
              dir="ltr"
              style={{
                backgroundColor: totalPct === 100 ? "#10B981" : BRAND.burgundy,
                color: "#FFFFFF",
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 900,
                padding: "6px 16px",
                borderRadius: 999,
                border: `2px solid ${BRAND.inkBlack}`,
              }}
            >
              QA SUITE: {totalPct}% PASSED
            </span>
          </div>

          {/* 2x2 Live Animated Progress Cards */}
          <div
            dir="ltr"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 14,
            }}
          >
            {tests.map((tst, idx) => {
              const pct = Math.min(
                100,
                Math.max(0, Math.round(((frame - tst.startF) / 32) * 100))
              );
              const passed = pct >= 100;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: passed ? "#075E54" : BRAND.warmBeige,
                    borderRadius: 18,
                    border: `2.5px solid ${BRAND.inkBlack}`,
                    padding: "14px 16px",
                    transition: "background-color 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 10,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.english,
                        fontSize: 16,
                        fontWeight: 900,
                        color: passed ? "#FFFFFF" : BRAND.inkBlack,
                      }}
                    >
                      {tst.name}
                    </span>
                    {passed ? (
                      <CheckCircleVector size={22} color="#10B981" />
                    ) : (
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 14,
                          fontWeight: 900,
                          color: BRAND.burgundy,
                        }}
                      >
                        {pct}%
                      </span>
                    )}
                  </div>

                  {/* Animated Progress Fill Bar */}
                  <div
                    style={{
                      width: "100%",
                      height: 10,
                      borderRadius: 99,
                      backgroundColor: "rgba(36,21,26,0.18)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: "100%",
                        backgroundColor: passed ? "#10B981" : BRAND.burgundy,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (40.87s -> 48.40s): LIVE 3D ANIMATED PRODUCTION TRAFFIC WIDGET ABOVE SPEAKER
// ============================================================================
const Scene6LiveAnimatedUsersFinale: React.FC = () => {
  const frame = useCurrentFrame(); // 0..226
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - 3,
    fps,
    config: { damping: 13, stiffness: 165 },
  });
  const activeVisitors = Math.min(
    25000,
    Math.round(1200 + frame * 115)
  );
  const rotY = Math.sin(frame * 0.08) * 5;

  return (
    <AbsoluteFill
      style={{ pointerEvents: "none", zIndex: 35, perspective: "1200px" }}
    >
      <div
        style={{
          position: "absolute",
          left: SAFE_X,
          right: SAFE_X,
          top: 235 + Math.sin(frame * 0.09) * 6,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${pop}) rotateY(${rotY}deg)`,
          opacity: pop,
        }}
      >
        <div
          dir="rtl"
          style={{
            width: SAFE_WIDTH,
            backgroundColor: "rgba(255, 249, 242, 0.96)",
            backdropFilter: "blur(16px)",
            border: `2.5px solid ${BRAND.inkBlack}`,
            boxShadow: `0 16px 34px rgba(0,0,0,0.28), 6px 6px 0px ${BRAND.burgundy}`,
            borderRadius: 24,
            padding: "16px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <CheckCircleVector size={32} color="#10B981" />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 26,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              الموقع معمول عشان يشتغل عند آلاف المستخدمين!
            </span>
          </div>

          <span
            dir="ltr"
            style={{
              backgroundColor: "#075E54",
              color: "#FFFFFF",
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 900,
              padding: "6px 16px",
              borderRadius: 999,
              border: `2px solid ${BRAND.inkBlack}`,
            }}
          >
            +{activeVisitors.toLocaleString()} LIVE
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN VIDEO 7 MONTAGE COMPOSITION (1080x1920 @ 30fps, 1452 frames = 48.40s)
// ============================================================================
export const WebsiteTestingMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const isFramedInBoard = t >= 34.47 && t < 40.87;
  const isFull3DBoard = t >= 14.67 && t < 29.67;

  const camZoom = 1.135 + Math.sin(t * 1.1) * 0.015;

  return (
    <AbsoluteFill
      style={{ backgroundColor: BRAND.inkBlack, overflow: "hidden" }}
    >
      <GlobalBrandStyles />

      {/* SCENE 3 (14.67s -> 29.67s, frames 440..890): Giant Live 3D Morphing Website Simulator */}
      <Sequence from={440} durationInFrames={450}>
        <Scene3GiantLive3DMorphingWebsiteSimulator />
      </Sequence>

      {/* SCENE 5 (34.47s -> 40.87s, frames 1034..1226): Modern Framed Speaker + Live Automated Test Runner */}
      <Sequence from={1034} durationInFrames={192}>
        <Scene5ModernFramedSpeakerAndLiveTestRunner />
      </Sequence>

      {/* SINGLE CONTINUOUS MASTER VIDEO & AUDIO STREAM */}
      <div
        style={
          isFramedInBoard
            ? {
                position: "absolute",
                top: 230,
                left: SAFE_X,
                width: SAFE_WIDTH,
                height: 470,
                borderRadius: 28,
                overflow: "hidden",
                border: `3px solid ${BRAND.inkBlack}`,
                boxShadow: `0 18px 38px rgba(36, 21, 26, 0.22), 6px 6px 0px ${BRAND.burgundy}`,
                zIndex: 25,
                backgroundColor: BRAND.inkBlack,
              }
            : {
                position: "absolute",
                inset: 0,
                opacity: isFull3DBoard ? 0 : 1,
                overflow: "hidden",
                zIndex: 15,
              }
        }
      >
        <OffthreadVideo
          src={staticFile("vid7_master.mp4")}
          style={
            isFramedInBoard
              ? {
                  position: "absolute",
                  width: 1080,
                  height: 1920,
                  left: -20,
                  top: -545,
                  objectFit: "cover",
                }
              : {
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${camZoom}) translateX(64px)`,
                  transformOrigin: "540px 960px",
                }
          }
        />
      </div>

      {/* Persistent Enlarged & Lowered Top Masthead on Full-Screen Camera & Blur Overlay Shots */}
      {!isFramedInBoard && !isFull3DBoard && <SafeTopEditorialMasthead />}

      {/* SCENE 1 (0.00s -> 6.17s, frames 0..185): Live 3D Animated Browser Hook */}
      <Sequence from={0} durationInFrames={185}>
        <Scene1LiveAnimatedBrowserHook />
      </Sequence>

      {/* SCENE 2 (6.17s -> 14.67s, frames 185..440): Floating 3D Card - Localhost vs Multi-Device Cloud */}
      <Sequence from={185} durationInFrames={255}>
        <Scene2Live3DLocalhostVsCloud />
      </Sequence>

      {/* SCENE 4 (29.67s -> 34.47s, frames 890..1034): Live 3D Animated Bug Radar HUD */}
      <Sequence from={890} durationInFrames={144}>
        <Scene4LiveAnimatedBugRadarVisual />
      </Sequence>

      {/* SCENE 6 (40.87s -> 48.40s, frames 1226..1452): Live 3D Animated Users Counter Finale */}
      <Sequence from={1226} durationInFrames={226}>
        <Scene6LiveAnimatedUsersFinale />
      </Sequence>

      {/* Cinematic Bottom Black Fade & Dual Bottom-Corner Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 55,
          background: [
            "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(12,6,8,0.48) 80%, rgba(8,4,6,0.88) 100%)",
            "radial-gradient(circle at 0% 100%, rgba(8,4,6,0.82) 0%, rgba(8,4,6,0.38) 26%, rgba(0,0,0,0) 54%)",
            "radial-gradient(circle at 100% 100%, rgba(8,4,6,0.82) 0%, rgba(8,4,6,0.38) 26%, rgba(0,0,0,0) 54%)",
          ].join(", "),
        }}
      />

      {/* Core Signature Multi-Layered Brand Wave Transitions */}
      <BrandWaveTransitionOverlay />

      {/* Instagram Story Lyrics / Karaoke Style Cairo Captions */}
      <InstaStoryCairoCaptions words={WORDS} bottomOverride={468} />

      {/* ==================================================================
          STUDIO SFX LAYER (Wave Swooshes + 3D Camera Whooshes + Pops)
          ================================================================== */}
      {WAVE_TRANSITION_TIMES.map((cutSec, i) => (
        <Sequence
          key={`wave-sfx-${i}`}
          from={Math.max(0, Math.round((cutSec - 0.16) * fps))}
          durationInFrames={22}
        >
          <Audio src={staticFile("sfx/swoosh_wave.wav")} volume={0.35} />
        </Sequence>
      ))}

      {CAMERA_3D_PAN_TIMES.map((panSec, i) => (
        <Sequence
          key={`cam-pan-${i}`}
          from={Math.round(panSec * fps)}
          durationInFrames={25}
        >
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.38} />
        </Sequence>
      ))}

      {[0.2, 4.2, 6.3, 10.2, 14.8, 15.6, 17.1, 18.4, 22.4, 24.4, 26.4, 29.8, 34.6, 41.0].map(
        (popSec, i) => (
          <Sequence
            key={`pop-sfx-${i}`}
            from={Math.round(popSec * fps)}
            durationInFrames={18}
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.3} />
          </Sequence>
        )
      )}
    </AbsoluteFill>
  );
};
