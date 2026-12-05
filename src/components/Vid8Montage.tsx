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
import captionsData from "../../public/vid8_captions.json";
import {
  BRAND,
  BrandCrownIcon,
  CaptionWord,
  FONTS,
  GlobalBrandStyles,
} from "./BurgundyEditorialSystem";

const WORDS = captionsData as CaptionWord[];

// Safe Area Padding: 115px left & right -> 850px big, bold centered content!
const SAFE_X = 115;
const SAFE_WIDTH = 1080 - SAFE_X * 2; // 850px

// Core Signature Brand Wave Transitions across scene changes
const WAVE_TRANSITION_TIMES = [
  4.35,  // Hook exit -> Solution pivot ("فأنا المرة دي جايب لك حل")
  17.25, // GitHub overview -> Security & Open Source ("طيب إيه اللي بيميز الأداة دي")
  29.25, // Security arena -> UI match ("وتاني ميزة معانا وهي إن واجهتها شبه IDM")
  37.25, // UI match -> Browser extension & Multipart ("وكمان تقدر تضيفه للمتصفح")
  48.05, // Multipart -> Torrent engine ("ومش بس كده دي كمان بتدعم تحميل التورنت")
  54.10, // Torrent engine -> Outro CTA ("يعني زي ما قلت لك كده ده بديل")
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

const CrossCircleVector: React.FC<{ size?: number; color?: string }> = ({
  size = 26,
  color = "#EF4444",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} />
    <path
      d="M8.5 8.5L15.5 15.5M15.5 8.5L8.5 15.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

const WarningTriangleVector: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = "#EF4444",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L2 21H22L12 3Z"
      fill={color}
      stroke="#24151A"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 9V14"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="12" cy="17.5" r="1.3" fill="#FFFFFF" />
  </svg>
);

const GitHubOctocatVector: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = "#24151A",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const StarFilledVector: React.FC<{ size?: number; color?: string }> = ({
  size = 22,
  color = "#F59E0B",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

const DownloadCloudVector: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = "#24151A",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3V15M12 15L7.5 10.5M12 15L16.5 10.5M4 17V19C4 20.1 4.9 21 6 21H18C19.1 21 20 20.1 20 19V17"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MagnetVector: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = "#800020",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 4V11C4 15.4183 7.58172 19 12 19C16.4183 19 20 15.4183 20 11V4M4 8H9M15 8H20M4 4H9M15 4H20"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ShieldLockVector: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = "#10B981",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L20 7V12C20 16.97 16.59 20.89 12 22C7.41 20.89 4 16.97 4 12V7L12 3Z"
      fill={`${color}22`}
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 12L11 14L15 10"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ============================================================================
// PERSISTENT TOP EDITORIAL MASTHEAD (Safe Area: top: 135px, left/right: 115px)
// ============================================================================
const SafeTopEditorialMasthead: React.FC<{
  tag?: string;
  code?: string;
}> = ({ tag = "OPEN-SOURCE TOOL • MDM VS IDM", code = "#08" }) => (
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
          backgroundColor: "rgba(18, 8, 12, 0.90)",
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
// CORE SIGNATURE BRAND WAVE TRANSITION OVERLAY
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
// SCENE 1: THE DRAMATIC HOOK (0.00s -> 4.35s / Frame 0 -> 130)
// With Real IDM Fake Serial Message + Rapid Double Red Flash + Error SFX!
// ============================================================================
const Scene1ActivationErrorHook: React.FC = () => {
  const frame = useCurrentFrame(); // 0..130
  const { fps } = useVideoConfig();

  // Modal Spring Pop-in at frame 14
  const cardSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 11, stiffness: 180 },
  });

  // Rapid Double Red Flash:
  // Flash 1: Frame 16 to 22 (peaks at 19)
  // Flash 2: Frame 26 to 32 (peaks at 29)
  const isFlash1 = frame >= 16 && frame <= 22;
  const isFlash2 = frame >= 26 && frame <= 32;

  const flashOpacity = isFlash1
    ? interpolate(frame, [16, 19, 22], [0, 0.72, 0])
    : isFlash2
      ? interpolate(frame, [26, 29, 32], [0, 0.78, 0])
      : 0;

  // Glitch shake during flashes
  const shakeX = isFlash1 || isFlash2 ? Math.sin(frame * 4.5) * 16 : 0;
  const shakeY = isFlash1 || isFlash2 ? Math.cos(frame * 5.2) * 12 : 0;

  // Floating red alert particles
  const pulse = Math.sin(frame * 0.2) * 0.04;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30 }}>
      {/* Rapid Red Flash Full-Screen Screen Overlay */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(220, 38, 38, ${flashOpacity})`,
            mixBlendMode: "screen",
            zIndex: 45,
          }}
        />
      )}

      {/* Activation Error Modal Board */}
      {frame >= 12 && (
        <div
          style={{
            position: "absolute",
            top: 192,
            left: SAFE_X,
            right: SAFE_X,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `translate(${shakeX}px, ${shakeY}px) scale(${cardSpring * (1 + pulse)})`,
            opacity: interpolate(frame, [12, 16], [0, 1]),
            zIndex: 40,
          }}
        >
          {/* Top Warning Alert Banner */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "#DC2626",
              color: "#FFFFFF",
              border: `3px solid ${BRAND.inkBlack}`,
              borderRadius: 18,
              padding: "8px 20px",
              boxShadow: `0 8px 24px rgba(220, 38, 38, 0.6), 4px 4px 0px ${BRAND.inkBlack}`,
              marginBottom: -14,
              zIndex: 42,
            }}
          >
            <WarningTriangleVector size={26} color="#FACC15" />
            <span
              style={{
                fontFamily: FONTS.english,
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: 1,
              }}
            >
              CRITICAL LICENSE ERROR • FAKE SERIAL
            </span>
          </div>

          {/* Authentic Real Activation Message Screenshot Card */}
          <div
            style={{
              width: "100%",
              backgroundColor: "#FFF9F2",
              border: `3.5px solid ${BRAND.inkBlack}`,
              borderRadius: 28,
              padding: "24px 20px 16px",
              boxShadow: `0 24px 48px rgba(0, 0, 0, 0.45), 8px 8px 0px ${BRAND.inkBlack}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* The Real Image from inputs/vid8 */}
            <div
              style={{
                position: "relative",
                borderRadius: 14,
                overflow: "hidden",
                border: "2px solid #E5E7EB",
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                width: "100%",
                maxWidth: 660,
                backgroundColor: "#FFFFFF",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "8px 12px",
              }}
            >
              <img
                src={staticFile("assets/idm_activation_msg.png")}
                alt="IDM Activation Message"
                style={{
                  width: "auto",
                  maxWidth: "100%",
                  maxHeight: 220,
                  objectFit: "contain",
                  display: "block",
                }}
              />
              {/* Scanline Glitch Bar across the popup */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 4,
                  backgroundColor: "rgba(220, 38, 38, 0.8)",
                  boxShadow: "0 0 12px #DC2626",
                  top: `${((frame * 4) % 100)}%`,
                }}
              />
            </div>

            {/* Explanatory Warning Pills */}
            <div
              style={{
                display: "flex",
                gap: 14,
                width: "100%",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "rgba(220, 38, 38, 0.12)",
                  border: "2px solid #DC2626",
                  borderRadius: 14,
                  padding: "8px 16px",
                  color: "#991B1B",
                  fontFamily: FONTS.cairo,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                <CrossCircleVector size={20} color="#DC2626" />
                <span>اشتراك إجباري وتفعيل مزيف</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "rgba(220, 38, 38, 0.12)",
                  border: "2px solid #DC2626",
                  borderRadius: 14,
                  padding: "8px 16px",
                  color: "#991B1B",
                  fontFamily: FONTS.cairo,
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                <CrossCircleVector size={20} color="#DC2626" />
                <span>كراكات وفيروسات خطيرة</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2: GITHUB UI & TOOL REVEAL (4.35s -> 17.25s / Frame 130 -> 518)
// Live 3D GitHub Mockup + 19.5k Stars + Pure Rust + Official MDM Screenshot
// Positioned cleanly above speaker's head with zero blur overlay!
// ============================================================================
const Scene2GitHubToolReveal: React.FC = () => {
  const frame = useCurrentFrame(); // 130..518
  const localFrame = frame - 130;
  const { fps } = useVideoConfig();

  // Entry Spring
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  // 3D Camera Pan, Tilt & Subtle Float
  const tiltX = Math.sin(localFrame * 0.04) * 3.5;
  const tiltY = Math.cos(localFrame * 0.035) * 4.5;
  const floatY = Math.sin(localFrame * 0.07) * 5;

  // Star Counter Count-up Animation from 0 to 19,498
  const starCount = Math.floor(
    interpolate(localFrame, [15, 60], [0, 19498], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30 }}>
      {/* GitHub Repository 3D Window Container */}
      <div
        style={{
          position: "absolute",
          top: 192 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          perspective: 1400,
          transform: `scale(${enterSpring}) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        }}
      >
        {/* GitHub Masthead Bar */}
        <div
          style={{
            backgroundColor: "#0D1117",
            border: `3px solid ${BRAND.inkBlack}`,
            borderRadius: 24,
            boxShadow: `0 20px 42px rgba(0, 0, 0, 0.5), 6px 6px 0px ${BRAND.inkBlack}`,
            overflow: "hidden",
            color: "#C9D1D9",
          }}
        >
          {/* GitHub Window Top Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 18px",
              borderBottom: "1.5px solid #30363D",
              backgroundColor: "#161B22",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <GitHubOctocatVector size={26} color="#F0F6FC" />
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontFamily: FONTS.mono, fontSize: 18, color: "#58A6FF", fontWeight: 700 }}>
                  anefzaoui
                </span>
                <span style={{ color: "#8B949E", fontSize: 18 }}>/</span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 19, color: "#FFFFFF", fontWeight: 900 }}>
                  misterdownloadmanager
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                backgroundColor: "rgba(56, 139, 253, 0.15)",
                border: "1px solid #388BFD",
                borderRadius: 20,
                padding: "3px 12px",
                color: "#58A6FF",
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              Public
            </div>
          </div>

          {/* GitHub Live Badges Bar */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              padding: "9px 18px",
              backgroundColor: "#0D1117",
              borderBottom: "1px solid #21262D",
            }}
          >
            {/* 19.5k Stars Badge with Gold Star Pulse */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                backgroundColor: "#21262D",
                border: "1.5px solid #F59E0B",
                borderRadius: 10,
                padding: "4px 12px",
                color: "#FFFFFF",
                boxShadow: "0 0 14px rgba(245, 158, 11, 0.35)",
              }}
            >
              <StarFilledVector size={17} color="#F59E0B" />
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 900 }}>
                {starCount.toLocaleString()} Stars
              </span>
            </div>

            {/* Pure Rust Badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                backgroundColor: "#21262D",
                border: "1px solid #30363D",
                borderRadius: 10,
                padding: "4px 12px",
                color: "#F0F6FC",
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              <span style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: "#DEA584" }} />
              Rust 100%
            </div>

            {/* License GPL-3.0 Badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                backgroundColor: "rgba(16, 185, 129, 0.15)",
                border: "1.5px solid #10B981",
                borderRadius: 10,
                padding: "4px 12px",
                color: "#10B981",
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              <CheckCircleVector size={16} color="#10B981" />
              GPL-3.0 Free Forever
            </div>
          </div>

          {/* Tool Logo & Real UI Screenshot inside GitHub Body */}
          <div
            style={{
              padding: "12px 18px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              backgroundColor: "#0D1117",
            }}
          >
            {/* Header with MDM Logo & Title */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <img
                src={staticFile("assets/mdm_logo.png")}
                alt="MDM Logo"
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  border: "2px solid #30363D",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#FFFFFF",
                  }}
                >
                  Mister Download Manager (MDM)
                </span>
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#8B949E",
                  }}
                >
                  البديل المفتوح المصدر والمجاني لبرنامج Internet Download Manager
                </span>
              </div>
            </div>

            {/* Real Screenshot Preview Container with live scanning glow */}
            <div
              style={{
                position: "relative",
                borderRadius: 14,
                overflow: "hidden",
                border: "2px solid #30363D",
                boxShadow: "0 10px 26px rgba(0,0,0,0.5)",
              }}
            >
              <img
                src={staticFile("assets/mdm_ui.png")}
                alt="MDM Real UI"
                style={{
                  width: "100%",
                  height: 205,
                  objectFit: "cover",
                  display: "block",
                }}
              />
              {/* Highlight Overlay Ribbon */}
              <div
                style={{
                  position: "absolute",
                  bottom: 10,
                  right: 10,
                  backgroundColor: "rgba(18, 8, 12, 0.92)",
                  border: "1.5px solid #58A6FF",
                  borderRadius: 12,
                  padding: "6px 14px",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: FONTS.cairo,
                  fontSize: 16,
                  fontWeight: 900,
                }}
              >
                <CheckCircleVector size={18} color="#58A6FF" />
                <span>واجهة حديثة شبيهة بـ IDM بنسبة 100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3: SECURITY & OPEN SOURCE ARENA (17.25s -> 29.25s / Frame 518 -> 878)
// 100% Free vs Cracked & Viruses - Compact above speaker's head
// ============================================================================
const Scene3SecurityComparison: React.FC = () => {
  const frame = useCurrentFrame(); // 518..878
  const localFrame = frame - 518;
  const { fps } = useVideoConfig();

  // Entry spring
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });
  const tiltY = Math.sin(localFrame * 0.05) * 4;
  const floatY = Math.cos(localFrame * 0.07) * 5;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30, perspective: 1300 }}>
      {/* Main Dual Comparison Board */}
      <div
        style={{
          position: "absolute",
          top: 192 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          transform: `scale(${enterSpring}) rotateY(${tiltY}deg)`,
        }}
      >
        {/* Top Header Card */}
        <div
          style={{
            backgroundColor: "#FFF9F2",
            border: `3px solid ${BRAND.inkBlack}`,
            borderRadius: 20,
            padding: "10px 18px",
            boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShieldLockVector size={28} color={BRAND.burgundy} />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 24,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              أول ميزة: مفتوح المصدر ومجاني 100%
            </span>
          </div>
          <div
            style={{
              backgroundColor: BRAND.burgundy,
              color: "#FFFFFF",
              fontFamily: FONTS.mono,
              fontSize: 15,
              fontWeight: 900,
              padding: "5px 12px",
              borderRadius: 10,
            }}
          >
            0% VIRUSES
          </div>
        </div>

        {/* Dual Cards Comparison Container */}
        <div style={{ display: "flex", gap: 14, width: "100%" }}>
          {/* Left: IDM Cracked (DANGER) */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FEF2F2",
              border: "3px solid #DC2626",
              borderRadius: 22,
              padding: "14px 14px",
              boxShadow: "0 14px 28px rgba(220, 38, 38, 0.2)",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <CrossCircleVector size={22} color="#DC2626" />
              <span
                style={{
                  fontFamily: FONTS.english,
                  fontSize: 18,
                  fontWeight: 900,
                  color: "#991B1B",
                }}
              >
                IDM Cracks / Keygens
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #FCA5A5",
                  borderRadius: 12,
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#7F1D1D",
                  fontFamily: FONTS.cairo,
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                <CrossCircleVector size={16} color="#DC2626" />
                <span>ملغم بفيروسات وتروجان</span>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #FCA5A5",
                  borderRadius: 12,
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#7F1D1D",
                  fontFamily: FONTS.cairo,
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                <CrossCircleVector size={16} color="#DC2626" />
                <span>توقف مفاجئ لرسالة التفعيل</span>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #FCA5A5",
                  borderRadius: 12,
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#7F1D1D",
                  fontFamily: FONTS.cairo,
                  fontSize: 15,
                  fontWeight: 800,
                }}
              >
                <CrossCircleVector size={16} color="#DC2626" />
                <span>شبهة الحرمانية والقرصنة</span>
              </div>
            </div>
          </div>

          {/* Right: MDM Open Source (CLEAN & SAFE) */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#ECFDF5",
              border: "3px solid #10B981",
              borderRadius: 22,
              padding: "14px 14px",
              boxShadow: "0 14px 28px rgba(16, 185, 129, 0.25)",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <CheckCircleVector size={22} color="#10B981" />
              <span
                style={{
                  fontFamily: FONTS.english,
                  fontSize: 18,
                  fontWeight: 900,
                  color: "#065F46",
                }}
              >
                MDM Official (Rust)
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #6EE7B7",
                  borderRadius: 12,
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#064E3B",
                  fontFamily: FONTS.cairo,
                  fontSize: 15,
                  fontWeight: 900,
                }}
              >
                <CheckCircleVector size={16} color="#10B981" />
                <span>كود نظيف 100% مفتوح المصدر</span>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #6EE7B7",
                  borderRadius: 12,
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#064E3B",
                  fontFamily: FONTS.cairo,
                  fontSize: 15,
                  fontWeight: 900,
                }}
              >
                <CheckCircleVector size={16} color="#10B981" />
                <span>بدون اشتراك أو سيريال نهائياً</span>
              </div>

              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #6EE7B7",
                  borderRadius: 12,
                  padding: "8px 10px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "#064E3B",
                  fontFamily: FONTS.cairo,
                  fontSize: 15,
                  fontWeight: 900,
                }}
              >
                <CheckCircleVector size={16} color="#10B981" />
                <span>حلال وقانوني 100% مدى الحياة</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4: IDM-LIKE UI SIMULATOR (29.25s -> 37.25s / Frame 878 -> 1118)
// Zero Learning Curve & Live Downloading Progress Bars - Above speaker's head
// ============================================================================
const Scene4IdmLikeUiSimulator: React.FC = () => {
  const frame = useCurrentFrame(); // 878..1118
  const localFrame = frame - 878;
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const tiltY = Math.sin(localFrame * 0.05) * 4;
  const floatY = Math.sin(localFrame * 0.07) * 5;

  // Animated progress bar
  const progress1 = Math.min(
    92,
    Math.floor(interpolate(localFrame, [10, 180], [28, 92]))
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30, perspective: 1300 }}>
      <div
        style={{
          position: "absolute",
          top: 192 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          transform: `scale(${enterSpring}) rotateY(${tiltY}deg)`,
        }}
      >
        {/* Top Feature Pill */}
        <div
          style={{
            backgroundColor: "#FFF9F2",
            border: `3px solid ${BRAND.inkBlack}`,
            borderRadius: 20,
            padding: "10px 18px",
            boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <DownloadCloudVector size={26} color={BRAND.burgundy} />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 23,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              الميزة الثانية: واجهة متطابقة مع IDM بدون تعلم جديد!
            </span>
          </div>
          <div
            style={{
              backgroundColor: "#10B981",
              color: "#FFFFFF",
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 900,
              padding: "5px 12px",
              borderRadius: 10,
            }}
          >
            ZERO LEARNING
          </div>
        </div>

        {/* Real MDM Desktop Window Simulator */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 24,
            boxShadow: `0 20px 42px rgba(0, 0, 0, 0.45), 6px 6px 0px ${BRAND.inkBlack}`,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Real UI Header Snapshot */}
          <div style={{ position: "relative" }}>
            <img
              src={staticFile("assets/mdm_ui.png")}
              alt="MDM Familiar UI"
              style={{
                width: "100%",
                height: 220,
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          {/* Live Interactive Task Simulator Bar */}
          <div
            style={{
              padding: "12px 20px",
              backgroundColor: "#F9FAFB",
              borderTop: `2px solid ${BRAND.inkBlack}`,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: 6,
                    backgroundColor: "#10B981",
                    boxShadow: "0 0 10px #10B981",
                  }}
                />
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                  }}
                >
                  Ubuntu_24.04_LTS_Desktop.iso
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                {progress1}% • 48.6 MB/s
              </span>
            </div>

            {/* Live Progress Bar with Stripes */}
            <div
              style={{
                width: "100%",
                height: 18,
                backgroundColor: "#E5E7EB",
                borderRadius: 9,
                overflow: "hidden",
                border: "1.5px solid #D1D5DB",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${progress1}%`,
                  height: "100%",
                  backgroundColor: BRAND.burgundy,
                  borderRadius: 9,
                  boxShadow: "0 0 14px rgba(128, 0, 32, 0.5)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5: BROWSER EXTENSION & MULTIPART ACCELERATION (37.25s -> 48.05s / Frame 1118 -> 1442)
// Live 8-part Parallel Segmented Download & Crash-Safe Resume - Above speaker's head
// ============================================================================
const Scene5BrowserMultipartEngine: React.FC = () => {
  const frame = useCurrentFrame(); // 1118..1442
  const localFrame = frame - 1118;
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const tiltY = Math.sin(localFrame * 0.05) * 4;
  const floatY = Math.cos(localFrame * 0.07) * 5;

  // Animated 8-segment parallel chunk progress
  const chunkParts = [
    Math.min(100, Math.floor(localFrame * 1.8 + 25)),
    Math.min(100, Math.floor(localFrame * 1.7 + 22)),
    Math.min(100, Math.floor(localFrame * 1.9 + 20)),
    Math.min(100, Math.floor(localFrame * 1.6 + 18)),
    Math.min(100, Math.floor(localFrame * 1.85 + 15)),
    Math.min(100, Math.floor(localFrame * 1.75 + 12)),
    Math.min(100, Math.floor(localFrame * 1.65 + 10)),
    Math.min(100, Math.floor(localFrame * 1.95 + 8)),
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30, perspective: 1300 }}>
      <div
        style={{
          position: "absolute",
          top: 192 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          transform: `scale(${enterSpring}) rotateY(${tiltY}deg)`,
        }}
      >
        {/* Browser Extension Banner */}
        <div
          style={{
            backgroundColor: "#FFF9F2",
            border: `3px solid ${BRAND.inkBlack}`,
            borderRadius: 20,
            padding: "10px 18px",
            boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <CheckCircleVector size={26} color="#3B82F6" />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 23,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              إضافة المتصفح + تقسيم التحميل لأجزاء متوازية!
            </span>
          </div>
          <div
            style={{
              backgroundColor: "#3B82F6",
              color: "#FFFFFF",
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 900,
              padding: "5px 12px",
              borderRadius: 10,
            }}
          >
            AUTO-RESUME
          </div>
        </div>

        {/* 8-Part Parallel Chunk Visualizer Card */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 24,
            padding: "16px 18px",
            boxShadow: `0 20px 42px rgba(0, 0, 0, 0.45), 6px 6px 0px ${BRAND.inkBlack}`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: FONTS.english, fontSize: 18, fontWeight: 900, color: BRAND.inkBlack }}>
              Multi-Connection Engine: 8 Active Streams
            </span>
            <span style={{ fontFamily: FONTS.cairo, fontSize: 16, fontWeight: 900, color: "#10B981" }}>
              استكمال فوري بعد انقطاع النت
            </span>
          </div>

          {/* 8 Chunks Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px" }}>
            {chunkParts.map((pct, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#F3F4F6",
                  border: "1.5px solid #E5E7EB",
                  borderRadius: 10,
                  padding: "6px 10px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontFamily: FONTS.mono, fontWeight: 700 }}>
                  <span style={{ color: "#4B5563" }}>Part {idx + 1}</span>
                  <span style={{ color: BRAND.burgundy }}>{pct}%</span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 10,
                    backgroundColor: "#E5E7EB",
                    borderRadius: 5,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      height: "100%",
                      backgroundColor: idx % 2 === 0 ? BRAND.burgundy : "#2563EB",
                      borderRadius: 5,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6: BITTORRENT & MAGNET ENGINE (48.05s -> 54.10s / Frame 1442 -> 1623)
// Games, 4K Movies, Large Files Support - Above speaker's head
// ============================================================================
const Scene6TorrentMagnetEngine: React.FC = () => {
  const frame = useCurrentFrame(); // 1442..1623
  const localFrame = frame - 1442;
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const tiltY = Math.sin(localFrame * 0.05) * 4;
  const floatY = Math.sin(localFrame * 0.07) * 5;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30, perspective: 1300 }}>
      <div
        style={{
          position: "absolute",
          top: 195 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          transform: `scale(${enterSpring}) rotateY(${tiltY}deg)`,
        }}
      >
        {/* Torrent Banner */}
        <div
          style={{
            backgroundColor: "#FFF9F2",
            border: `3px solid ${BRAND.inkBlack}`,
            borderRadius: 24,
            padding: "14px 24px",
            boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <MagnetVector size={32} color={BRAND.burgundy} />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 26,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              دعم التورنت كامل: ألعاب ومسلسلات ضخمة!
            </span>
          </div>
          <div
            style={{
              backgroundColor: BRAND.burgundy,
              color: "#FFFFFF",
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 900,
              padding: "6px 14px",
              borderRadius: 12,
            }}
          >
            TORRENT // MAGNET
          </div>
        </div>

        {/* Categories Showcase Card */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 28,
            padding: "24px",
            boxShadow: `0 24px 50px rgba(0, 0, 0, 0.45), 6px 6px 0px ${BRAND.inkBlack}`,
            display: "flex",
            gap: 16,
          }}
        >
          {/* Card 1: PC Games */}
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(128, 0, 32, 0.06)",
              border: `2px solid ${BRAND.burgundy}`,
              borderRadius: 20,
              padding: "18px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#10B981" }} />
            <span style={{ fontFamily: FONTS.cairo, fontSize: 22, fontWeight: 900, color: BRAND.inkBlack }}>
              ألعاب PC ضخمة
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: "#6B7280" }}>
              70GB+ High Speed
            </span>
          </div>

          {/* Card 2: 4K Movies & Series */}
          <div
            style={{
              flex: 1,
              backgroundColor: "rgba(59, 130, 246, 0.06)",
              border: "2px solid #3B82F6",
              borderRadius: 20,
              padding: "18px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: "#3B82F6" }} />
            <span style={{ fontFamily: FONTS.cairo, fontSize: 22, fontWeight: 900, color: BRAND.inkBlack }}>
              أفلام ومسلسلات 4K
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: "#6B7280" }}>
              Direct Magnet Link
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 7: OUTRO CTA (54.10s -> 61.20s / Frame 1623 -> 1836)
// Interactive Comment CTA: Comment "MDM"
// ============================================================================
const Scene7OutroCta: React.FC = () => {
  const frame = useCurrentFrame(); // 1623..1836
  const localFrame = frame - 1623;
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const tiltY = Math.sin(localFrame * 0.05) * 4;
  const floatY = Math.sin(localFrame * 0.07) * 5;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30, perspective: 1300 }}>
      <div
        style={{
          position: "absolute",
          top: 195 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          alignItems: "center",
          transform: `scale(${enterSpring}) rotateY(${tiltY}deg)`,
        }}
      >
        {/* Comment Prompt Box */}
        <div
          style={{
            width: "100%",
            backgroundColor: "#FFF9F2",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 32,
            padding: "24px 28px",
            boxShadow: `0 24px 50px rgba(0, 0, 0, 0.45), 6px 6px 0px ${BRAND.inkBlack}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BrandCrownIcon size={34} color={BRAND.burgundy} />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 28,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              اكتب في كومنت "MDM"
            </span>
          </div>

          <div
            style={{
              backgroundColor: BRAND.burgundy,
              color: "#FFFFFF",
              borderRadius: 20,
              padding: "12px 32px",
              fontFamily: FONTS.mono,
              fontSize: 32,
              fontWeight: 900,
              letterSpacing: 2,
              boxShadow: "0 8px 24px rgba(128, 0, 32, 0.5)",
            }}
          >
            MDM
          </div>

          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 20,
              fontWeight: 800,
              color: "#4B5563",
            }}
          >
            وهيوصلك رابط الأداة وكامل التفاصيل في رسالة خاصة فورا!
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN VID8 MONTAGE COMPOSITION
// ============================================================================
export const Vid8Montage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Re-center speaker offset: shifts camera horizontally by +35px to center him perfectly
  const speakerShiftX = 35;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <GlobalBrandStyles />

      {/* 1. Underlying Re-centered Speaker Video Layer (Active throughout the video) */}
      <AbsoluteFill style={{ transform: `translateX(${speakerShiftX}px)` }}>
        <OffthreadVideo
          src={staticFile("vid8_master.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* 2. Audio Track from Muxed Master */}
      <Audio src={staticFile("vid8_master.mp4")} />

      {/* 3. Sound Effects Synchronization */}
      {/* Rapid Double Red Flash Error SFX at Hook */}
      <Sequence from={16} durationInFrames={20}>
        <Audio src={staticFile("sfx/error_buzz.wav")} volume={0.85} />
      </Sequence>
      <Sequence from={26} durationInFrames={20}>
        <Audio src={staticFile("sfx/error_buzz.wav")} volume={0.85} />
      </Sequence>

      {/* Signature Brand Wave Transition Swooshes (Strictly synchronized 1:1 with Visual Waves) */}
      {WAVE_TRANSITION_TIMES.map((cutSec, idx) => {
        const cutFrame = Math.round(cutSec * fps);
        return (
          <Sequence
            key={`wave-sfx-${idx}`}
            from={Math.max(0, cutFrame - 7)}
            durationInFrames={24}
          >
            <Audio src={staticFile("sfx/swoosh_wave.wav")} volume={0.55} />
          </Sequence>
        );
      })}

      {/* 4. Dynamic Scenes based on Timeline */}
      {t < 4.35 && <Scene1ActivationErrorHook />}
      {t >= 4.35 && t < 17.25 && <Scene2GitHubToolReveal />}
      {t >= 17.25 && t < 29.25 && <Scene3SecurityComparison />}
      {t >= 29.25 && t < 37.25 && <Scene4IdmLikeUiSimulator />}
      {t >= 37.25 && t < 48.05 && <Scene5BrowserMultipartEngine />}
      {t >= 48.05 && t < 54.10 && <Scene6TorrentMagnetEngine />}
      {t >= 54.10 && <Scene7OutroCta />}

      {/* 5. Signature Brand Wave Transitions on Scene Cuts */}
      <BrandWaveTransitionOverlay />

      {/* 6. Persistent Top Safe Editorial Masthead */}
      <SafeTopEditorialMasthead />

      {/* 7. Instagram Story Lyrics / Karaoke Style Cairo Captions */}
      <InstaStoryCairoCaptions words={WORDS} bottomOverride={468} />

      {/* 8. Cinematic Bottom Gradient & Corner Vignette (Covers bottom desk cleanly without covering speaker) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 55,
          background: [
            "linear-gradient(to top, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.94) 14%, rgba(0,0,0,0.72) 22%, rgba(0,0,0,0.32) 30%, transparent 38%)",
            "radial-gradient(circle at 0% 100%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.42) 22%, transparent 44%)",
            "radial-gradient(circle at 100% 100%, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.42) 22%, transparent 44%)",
          ].join(", "),
        }}
      />
    </AbsoluteFill>
  );
};
