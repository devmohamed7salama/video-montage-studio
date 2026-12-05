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
import wordCaptionsData from "../../public/captions.json";
import { WordCaption } from "./ArabicCaptions";

const BRAND_BURGUNDY = "#6E1629";
const BRAND_BURGUNDY_LIGHT = "#8F1D36";
const BRAND_BURGUNDY_DARK = "#3D0A15";
const BRAND_BURGUNDY_DEEP = "#1D0409";
const BRAND_CREAM = "#F2EBE0";
const BRAND_CREAM_MUTED = "rgba(242, 235, 224, 0.82)";
const BRAND_CREAM_SOFT = "rgba(242, 235, 224, 0.14)";
const BRAND_CREAM_BORDER = "rgba(242, 235, 224, 0.36)";
const BRAND_GOLD = "#E5C158";
const BRAND_GREEN = "#34D399";
const BRAND_RED = "#F87171";

// ============================================================================
// Custom Vector SVG Icons (Strictly Zero Emojis - Brand Identity)
// ============================================================================
const IconGraduationCap: React.FC<{ size?: number; color?: string }> = ({
  size = 44,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const IconCpuChip: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
  </svg>
);

const IconGitBranch: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="6" y1="3" x2="6" y2="15" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 9a9 9 0 0 1-9 9" />
  </svg>
);

const IconBriefcase: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const IconCodeTerminal: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const IconCheckShield: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND_GREEN,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

const IconAlertCross: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND_RED,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="15" y1="9" x2="9" y2="15" />
    <line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);

const IconLayersStack: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const IconMessageComment: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

// ============================================================================
// Camera Zoom & Shot Choreography Keyframes (91.50s / 2745 frames @ 30fps)
// ============================================================================
interface CameraShot {
  startSec: number;
  endSec: number;
  startZoom: number;
  endZoom: number;
  originX?: number; // percentage
  originY?: number; // percentage
  flashTransition?: boolean;
  label: string;
}

const CAMERA_SHOTS: CameraShot[] = [
  // Shot 1: Hook - Fast punch-in
  { startSec: 0.0, endSec: 3.32, startZoom: 1.0, endZoom: 1.13, originX: 50, originY: 42, flashTransition: true, label: "الـ Hook: هل الكلية ملهاش لازمة؟" },
  // Shot 2: Cut to closer zoom - College alone is not enough
  { startSec: 3.32, endSec: 7.1, startZoom: 1.19, endZoom: 1.15, originX: 50, originY: 41, flashTransition: true, label: "الكلية لوحدها مش كفاية" },
  // Shot 3: Pull back - College teaches you the foundation
  { startSec: 7.1, endSec: 14.84, startZoom: 1.03, endZoom: 1.12, originX: 50, originY: 42, flashTransition: false, label: "دور الكلية: بناء الأساس الهندسي" },
  // Shot 4: Close-up cut - Not Web or Mobile Track directly
  { startSec: 14.84, endSec: 20.66, startZoom: 1.18, endZoom: 1.23, originX: 50, originY: 40, flashTransition: true, label: "الكلية ≠ كورس Web أو Mobile" },
  // Shot 5: Medium wide - CS Core Subjects (Algorithms, Arch, OS, Network)
  { startSec: 20.66, endSec: 28.1, startZoom: 1.05, endZoom: 1.11, originX: 50, originY: 44, flashTransition: true, label: "مواد الأساس الأكاديمي (CS Core)" },
  // Shot 6: Dramatic push-in - What the Job Market really wants
  { startSec: 28.1, endSec: 34.32, startZoom: 1.16, endZoom: 1.24, originX: 50, originY: 41, flashTransition: true, label: "حقيقة سوق العمل البرمجي" },
  // Shot 7: Market Assets Showcase (GitHub, CV, Portfolio)
  { startSec: 34.32, endSec: 40.86, startZoom: 1.06, endZoom: 1.14, originX: 50, originY: 43, flashTransition: true, label: "أدوات القبول: GitHub • CV • Portfolio" },
  // Shot 8: Punch-in - Not just your Algorithms exam score
  { startSec: 40.86, endSec: 43.72, startZoom: 1.22, endZoom: 1.18, originX: 50, originY: 40, flashTransition: true, label: "الدرجات لوحدها مش معيار" },
  // Shot 9: Medium shot - What can you build & deliver?
  { startSec: 43.72, endSec: 48.7, startZoom: 1.05, endZoom: 1.12, originX: 50, originY: 42, flashTransition: false, label: "سؤال الشركات: تقدر تبني إيه؟" },
  // Shot 10: Close-up - Team, Requirements, Plan, Execution
  { startSec: 48.7, endSec: 54.26, startZoom: 1.16, endZoom: 1.21, originX: 50, originY: 41, flashTransition: true, label: "مهارات المهندس في الشركات" },
  // Shot 11: Pull out to medium - Develop yourself alongside college
  { startSec: 54.26, endSec: 61.92, startZoom: 1.04, endZoom: 1.13, originX: 50, originY: 42, flashTransition: true, label: "طوّر نفسك بجانب الجامعة" },
  // Shot 12: Golden Advice - Start now, don't wait for graduation
  { startSec: 61.92, endSec: 68.16, startZoom: 1.18, endZoom: 1.24, originX: 50, originY: 40, flashTransition: true, label: "النصيحة الذهبية: ابدأ من دلوقتي" },
  // Shot 13: Balance - Don't neglect your studies either
  { startSec: 68.16, endSec: 74.1, startZoom: 1.07, endZoom: 1.14, originX: 50, originY: 42, flashTransition: true, label: "التوازن بين الدراسة والتطبيق" },
  // Shot 14: The Formula - College Foundation + Projects = Market Skill
  { startSec: 74.1, endSec: 83.04, startZoom: 1.15, endZoom: 1.05, originX: 50, originY: 42, flashTransition: true, label: "المعادلة الناجحة للمبرمج" },
  // Shot 15: Outro CTA - Leave your comment
  { startSec: 83.04, endSec: 91.5, startZoom: 1.12, endZoom: 1.2, originX: 50, originY: 41, flashTransition: true, label: "شاركنا رأيك في التعليقات" },
];

// ============================================================================
// Sound Effects Schedule (Exact Frame Triggers)
// ============================================================================
const SFX_TIMELINE: { sec: number; file: string; vol: number }[] = [
  { sec: 0.05, file: "sfx/sub_impact.wav", vol: 0.42 },
  { sec: 0.15, file: "sfx/whoosh.wav", vol: 0.35 },
  { sec: 1.4, file: "sfx/pop.wav", vol: 0.32 },
  { sec: 3.32, file: "sfx/whoosh.wav", vol: 0.38 },
  { sec: 3.55, file: "sfx/pop.wav", vol: 0.35 },
  { sec: 7.1, file: "sfx/click.wav", vol: 0.34 },
  { sec: 9.4, file: "sfx/ding.wav", vol: 0.32 },
  { sec: 10.5, file: "sfx/whoosh.wav", vol: 0.34 },
  { sec: 14.84, file: "sfx/whoosh.wav", vol: 0.38 },
  { sec: 18.38, file: "sfx/pop.wav", vol: 0.38 }, // Web Developer
  { sec: 19.42, file: "sfx/pop.wav", vol: 0.38 }, // Mobile App Developer
  { sec: 20.66, file: "sfx/click.wav", vol: 0.35 },
  { sec: 23.32, file: "sfx/pop.wav", vol: 0.36 }, // Algorithms
  { sec: 23.9, file: "sfx/pop.wav", vol: 0.36 },  // Computer Architecture
  { sec: 24.8, file: "sfx/pop.wav", vol: 0.36 },  // Operating System
  { sec: 25.9, file: "sfx/pop.wav", vol: 0.36 },  // Computer Network
  { sec: 26.8, file: "sfx/ding.wav", vol: 0.32 },
  { sec: 28.1, file: "sfx/sub_impact.wav", vol: 0.42 },
  { sec: 28.2, file: "sfx/whoosh.wav", vol: 0.38 },
  { sec: 34.32, file: "sfx/whoosh.wav", vol: 0.36 },
  { sec: 35.08, file: "sfx/pop.wav", vol: 0.4 },  // GitHub
  { sec: 35.76, file: "sfx/pop.wav", vol: 0.4 },  // CV
  { sec: 36.72, file: "sfx/pop.wav", vol: 0.4 },  // Portfolio
  { sec: 38.5, file: "sfx/ding.wav", vol: 0.34 },
  { sec: 40.86, file: "sfx/whoosh.wav", vol: 0.36 },
  { sec: 42.6, file: "sfx/click.wav", vol: 0.35 },
  { sec: 43.72, file: "sfx/pop.wav", vol: 0.34 },
  { sec: 48.7, file: "sfx/whoosh.wav", vol: 0.36 },
  { sec: 49.64, file: "sfx/pop.wav", vol: 0.36 }, // Team
  { sec: 50.48, file: "sfx/pop.wav", vol: 0.36 }, // Requirement
  { sec: 51.52, file: "sfx/pop.wav", vol: 0.36 }, // Plan
  { sec: 53.08, file: "sfx/ding.wav", vol: 0.34 }, // Project
  { sec: 54.26, file: "sfx/whoosh.wav", vol: 0.38 },
  { sec: 57.1, file: "sfx/pop.wav", vol: 0.35 },
  { sec: 61.92, file: "sfx/sub_impact.wav", vol: 0.42 },
  { sec: 62.05, file: "sfx/whoosh.wav", vol: 0.38 },
  { sec: 66.2, file: "sfx/ding.wav", vol: 0.34 },
  { sec: 68.16, file: "sfx/whoosh.wav", vol: 0.36 },
  { sec: 70.4, file: "sfx/pop.wav", vol: 0.34 },
  { sec: 74.1, file: "sfx/whoosh.wav", vol: 0.38 },
  { sec: 76.4, file: "sfx/pop.wav", vol: 0.35 },
  { sec: 77.2, file: "sfx/pop.wav", vol: 0.35 },
  { sec: 79.9, file: "sfx/ding.wav", vol: 0.38 },
  { sec: 83.04, file: "sfx/sub_impact.wav", vol: 0.4 },
  { sec: 83.15, file: "sfx/whoosh.wav", vol: 0.38 },
  { sec: 85.1, file: "sfx/pop.wav", vol: 0.38 },
  { sec: 90.4, file: "sfx/ding.wav", vol: 0.4 },
];

export const CollegeVsMarketMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;
  const currentTimeMs = currentSec * 1000;

  // Find current active camera shot
  const activeShotIndex = CAMERA_SHOTS.findIndex(
    (s) => currentSec >= s.startSec && currentSec < s.endSec
  );
  const currentShot =
    CAMERA_SHOTS[activeShotIndex >= 0 ? activeShotIndex : CAMERA_SHOTS.length - 1];

  const shotStartFrame = Math.round(currentShot.startSec * fps);
  const shotEndFrame = Math.round(currentShot.endSec * fps);
  const framesIntoShot = Math.max(0, frame - shotStartFrame);

  // Smooth spring punch at the start of each shot + linear drift
  const shotCutSpring = spring({
    frame: framesIntoShot,
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.8 },
  });

  const baseZoom = interpolate(
    frame,
    [shotStartFrame, Math.max(shotStartFrame + 1, shotEndFrame)],
    [currentShot.startZoom, currentShot.endZoom],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Add subtle punch-in kick on cut transitions
  const cutKick = currentShot.flashTransition
    ? interpolate(shotCutSpring, [0, 0.5, 1], [1.04, 1.0, 1.0])
    : 1.0;

  const totalZoom = baseZoom * cutKick;

  // Transition flash / burgundy glow overlay at shot cuts
  const flashOpacity =
    currentShot.flashTransition && framesIntoShot <= 10
      ? interpolate(framesIntoShot, [0, 2, 10], [0.45, 0.25, 0], {
          extrapolateRight: "clamp",
        })
      : 0;

  // Overall video progress bar
  const progressPct = interpolate(frame, [0, durationInFrames], [0, 100]);

  // Helper for card entrance spring
  const cardSpring = (startSec: number) =>
    spring({
      frame: Math.max(0, frame - Math.round(startSec * fps)),
      fps,
      config: { damping: 13, stiffness: 140, mass: 0.75 },
    });

  // Group word captions into pages of 5 words for the bottom interactive bar
  const captions = wordCaptionsData as WordCaption[];
  const wordsPerPage = 5;
  const pages: WordCaption[][] = [];
  for (let i = 0; i < captions.length; i += wordsPerPage) {
    pages.push(captions.slice(i, i + wordsPerPage));
  }
  const activeCaptionPage = pages.find((page) => {
    const start = page[0].startMs - 120;
    const end = page[page.length - 1].endMs + 220;
    return currentTimeMs >= start && currentTimeMs <= end;
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_BURGUNDY_DEEP,
        fontFamily: "'Cairo', 'Tajawal', 'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* ================================================================= */}
      {/* 1. STUDIO SOUND EFFECTS TRACK                                     */}
      {/* ================================================================= */}
      {SFX_TIMELINE.map((sfx, idx) => (
        <Sequence
          key={`sfx-${idx}`}
          from={Math.max(0, Math.round(sfx.sec * fps))}
          durationInFrames={90}
        >
          <Audio src={staticFile(sfx.file)} volume={sfx.vol} />
        </Sequence>
      ))}

      {/* ================================================================= */}
      {/* 2. MASTER CAMERA LAYER WITH DYNAMIC ZOOM IN/OUT & PAN             */}
      {/* ================================================================= */}
      <AbsoluteFill
        style={{
          transform: `scale(${totalZoom})`,
          transformOrigin: `${currentShot.originX ?? 50}% ${currentShot.originY ?? 42}%`,
        }}
      >
        <OffthreadVideo
          src={staticFile("college_vs_market.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* ================================================================= */}
      {/* 3. CINEMATIC COLOR GRADING & BRAND VIGNETTE OVERLAY               */}
      {/* ================================================================= */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(
            180deg,
            rgba(34, 5, 11, 0.78) 0%,
            rgba(110, 22, 41, 0.28) 22%,
            rgba(0, 0, 0, 0.0) 44%,
            rgba(0, 0, 0, 0.15) 70%,
            rgba(34, 5, 11, 0.88) 92%,
            rgba(29, 4, 9, 0.96) 100%
          )`,
          pointerEvents: "none",
        }}
      />

      {/* Subtle Architectural Grid in Upper & Lower Zones */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(242, 235, 224, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(242, 235, 224, 0.035) 1px, transparent 1px)`,
          backgroundSize: "54px 54px",
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 30%, transparent 50%, rgba(0,0,0,0.7) 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 30%, transparent 50%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Shot Cut Flash / Burgundy Light Sweep Transition */}
      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 35%, ${BRAND_CREAM} 0%, ${BRAND_BURGUNDY} 65%, transparent 100%)`,
            opacity: flashOpacity,
            mixBlendMode: "screen",
            pointerEvents: "none",
            zIndex: 45,
          }}
        />
      )}

      {/* ================================================================= */}
      {/* 4. TOP HASHTAG BADGE ONLY (#الكلية_ولا_سوق_العمل)                  */}
      {/* ================================================================= */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 46,
          right: 42,
          zIndex: 40,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 24px",
          borderRadius: 999,
          background: "rgba(29, 4, 9, 0.84)",
          backdropFilter: "blur(14px)",
          border: `2px solid ${BRAND_CREAM_BORDER}`,
          boxShadow: "0 10px 28px rgba(0, 0, 0, 0.45)",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            justifyContent: "center",
            alignItems: "center",
            width: 34,
            height: 34,
            borderRadius: "50%",
            background: BRAND_BURGUNDY,
            border: `1.5px solid ${BRAND_GOLD}`,
            color: BRAND_GOLD,
            fontSize: 22,
            fontWeight: 900,
            lineHeight: 1,
          }}
        >
          #
        </span>
        <span
          style={{
            fontSize: 22,
            fontWeight: 900,
            color: BRAND_CREAM,
          }}
        >
          الكلية_ولا_سوق_العمل
        </span>
      </div>

      {/* ================================================================= */}
      {/* 5. UPPER SAFE-ZONE DYNAMIC MOTION GRAPHICS & CALLOUT CARDS        */}
      {/*    (Positioned y: 150px -> 560px cleanly above speaker's head)     */}
      {/* ================================================================= */}

      {/* SCENE 1 (0.0s - 3.32s): Hook Question Card */}
      {currentSec >= 0.0 && currentSec < 3.32 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 165,
            left: 44,
            right: 44,
            zIndex: 35,
            transform: `translateY(${interpolate(cardSpring(0.05), [0, 1], [-50, 0])}px) scale(${0.9 + cardSpring(0.05) * 0.1})`,
            opacity: cardSpring(0.05),
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${BRAND_BURGUNDY} 0%, ${BRAND_BURGUNDY_DARK} 100%)`,
              border: `2.5px solid ${BRAND_CREAM}`,
              borderRadius: 28,
              padding: "28px 34px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-block",
                  background: BRAND_CREAM,
                  color: BRAND_BURGUNDY_DEEP,
                  fontWeight: 900,
                  fontSize: 18,
                  padding: "4px 16px",
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                تصحيح مفهوم شائع
              </div>
              <div
                style={{
                  fontSize: 42,
                  fontWeight: 900,
                  color: BRAND_CREAM,
                  lineHeight: 1.25,
                }}
              >
                هل الكلية فعلاً <span style={{ color: BRAND_GOLD }}>"ملهاش لازمة"</span>؟
              </div>
            </div>
            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 22,
                background: BRAND_CREAM_SOFT,
                border: `2px solid ${BRAND_CREAM_BORDER}`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <IconGraduationCap size={48} color={BRAND_CREAM} />
            </div>
          </div>
        </div>
      )}

      {/* SCENE 2 (3.32s - 7.10s): College Alone Is Not Enough */}
      {currentSec >= 3.32 && currentSec < 7.1 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 165,
            left: 44,
            right: 44,
            zIndex: 35,
            transform: `scale(${0.88 + cardSpring(3.32) * 0.12})`,
            opacity: cardSpring(3.32),
          }}
        >
          <div
            style={{
              background: "rgba(34, 5, 11, 0.9)",
              backdropFilter: "blur(16px)",
              border: `2.5px solid ${BRAND_GOLD}`,
              borderRadius: 28,
              padding: "26px 34px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.65)",
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: 20,
                background: "rgba(229, 193, 88, 0.16)",
                border: `2px solid ${BRAND_GOLD}`,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <IconAlertCross size={44} color={BRAND_GOLD} />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 700, color: BRAND_GOLD }}>
                الحقيقة المهمة
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, color: BRAND_CREAM, lineHeight: 1.25 }}>
                الكلية لوحدها عمرها ما هتكون كفاية!
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 3 (7.10s - 14.84s): What College Gives You -> The Foundation */}
      {currentSec >= 7.1 && currentSec < 14.84 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 160,
            left: 44,
            right: 44,
            zIndex: 35,
            transform: `translateY(${interpolate(cardSpring(7.1), [0, 1], [-40, 0])}px)`,
            opacity: cardSpring(7.1),
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${BRAND_BURGUNDY_DARK} 0%, ${BRAND_BURGUNDY} 100%)`,
              border: `2px solid ${BRAND_CREAM}`,
              borderRadius: 28,
              padding: "24px 32px",
              boxShadow: "0 22px 55px rgba(0,0,0,0.6)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 14 }}>
              <IconCheckShield size={42} color={BRAND_GREEN} />
              <div style={{ fontSize: 34, fontWeight: 900, color: BRAND_CREAM }}>
                الكلية بتعلّمك <span style={{ color: BRAND_GOLD }}>الأساس العلمي</span>
              </div>
            </div>
            {currentSec >= 10.5 && (
              <div
                style={{
                  background: "rgba(242, 235, 224, 0.12)",
                  borderRight: `5px solid ${BRAND_CREAM}`,
                  padding: "12px 20px",
                  borderRadius: 14,
                  fontSize: 26,
                  fontWeight: 700,
                  color: BRAND_CREAM,
                  transform: `scale(${0.92 + cardSpring(10.5) * 0.08})`,
                }}
              >
                تفهم إزاي الكمبيوتر والكود بيشتغلوا من الجذور
              </div>
            )}
          </div>
        </div>
      )}

      {/* SCENE 4 (14.84s - 20.66s): Not Web Developer or Mobile Developer Track */}
      {currentSec >= 14.84 && currentSec < 20.66 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 155,
            left: 44,
            right: 44,
            zIndex: 35,
            opacity: cardSpring(14.84),
          }}
        >
          <div
            style={{
              background: "rgba(29, 4, 9, 0.9)",
              border: `2px solid ${BRAND_CREAM_BORDER}`,
              borderRadius: 26,
              padding: "22px 28px",
              boxShadow: "0 22px 50px rgba(0,0,0,0.65)",
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 900, color: BRAND_CREAM, marginBottom: 16 }}>
              الكلية مش بتخرجك جاهز بمسسمى وظيفي مباشر:
            </div>
            <div style={{ display: "flex", gap: 16 }}>
              {/* Web Developer Card */}
              <div
                dir="ltr"
                style={{
                  flex: 1,
                  background: currentSec >= 18.2 ? BRAND_BURGUNDY : "rgba(242, 235, 224, 0.07)",
                  border: `2px solid ${currentSec >= 18.2 ? BRAND_CREAM : BRAND_CREAM_BORDER}`,
                  borderRadius: 18,
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  transform: `scale(${currentSec >= 18.2 ? 0.92 + cardSpring(18.2) * 0.08 : 0.95})`,
                  opacity: currentSec >= 18.2 ? 1 : 0.45,
                }}
              >
                <IconCodeTerminal size={32} color={BRAND_CREAM} />
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: BRAND_CREAM }}>
                    Web Developer
                  </div>
                  <div style={{ fontSize: 15, color: BRAND_GOLD, fontWeight: 700 }}>
                    Self-Study Track
                  </div>
                </div>
              </div>

              {/* Mobile Developer Card */}
              <div
                dir="ltr"
                style={{
                  flex: 1,
                  background: currentSec >= 19.3 ? BRAND_BURGUNDY : "rgba(242, 235, 224, 0.07)",
                  border: `2px solid ${currentSec >= 19.3 ? BRAND_CREAM : BRAND_CREAM_BORDER}`,
                  borderRadius: 18,
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  transform: `scale(${currentSec >= 19.3 ? 0.92 + cardSpring(19.3) * 0.08 : 0.95})`,
                  opacity: currentSec >= 19.3 ? 1 : 0.45,
                }}
              >
                <IconLayersStack size={32} color={BRAND_CREAM} />
                <div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: BRAND_CREAM }}>
                    Mobile App Dev
                  </div>
                  <div style={{ fontSize: 15, color: BRAND_GOLD, fontWeight: 700 }}>
                    Self-Study Track
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 5 (20.66s - 28.10s): The 4 CS Core Pillars Taught in College */}
      {currentSec >= 20.66 && currentSec < 28.1 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 150,
            left: 42,
            right: 42,
            zIndex: 35,
            opacity: cardSpring(20.66),
          }}
        >
          <div
            style={{
              background: `linear-gradient(145deg, ${BRAND_BURGUNDY_DEEP} 0%, ${BRAND_BURGUNDY_DARK} 100%)`,
              border: `2.5px solid ${BRAND_CREAM}`,
              borderRadius: 28,
              padding: "22px 28px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 30, fontWeight: 900, color: BRAND_CREAM }}>
                أساسيات علوم الحاسب في الكلية
              </div>
              <span
                dir="ltr"
                style={{
                  background: BRAND_CREAM,
                  color: BRAND_BURGUNDY_DEEP,
                  padding: "4px 14px",
                  borderRadius: 999,
                  fontSize: 17,
                  fontWeight: 900,
                }}
              >
                CS CORE
              </span>
            </div>

            <div
              dir="ltr"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
              }}
            >
              {[
                { name: "Algorithms", sec: 23.1, sub: "Problem Solving" },
                { name: "Computer Architecture", sec: 23.85, sub: "Hardware & CPU" },
                { name: "Operating Systems", sec: 24.75, sub: "Memory & Processes" },
                { name: "Computer Networks", sec: 25.85, sub: "Protocols & Layers" },
              ].map((item, i) => {
                const active = currentSec >= item.sec;
                const sp = cardSpring(item.sec);
                return (
                  <div
                    key={i}
                    style={{
                      background: active ? BRAND_BURGUNDY : "rgba(242, 235, 224, 0.06)",
                      border: `2px solid ${active ? BRAND_CREAM : "rgba(242, 235, 224, 0.18)"}`,
                      borderRadius: 18,
                      padding: "14px 18px",
                      transform: `scale(${active ? 0.92 + sp * 0.08 : 0.94})`,
                      opacity: active ? 1 : 0.38,
                      boxShadow: active ? "0 10px 24px rgba(0,0,0,0.4)" : "none",
                    }}
                  >
                    <div style={{ fontSize: 22, fontWeight: 900, color: BRAND_CREAM }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: BRAND_GOLD }}>
                      {item.sub}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SCENE 6 & 7 (28.10s - 40.86s): What the Job Market REALLY Cares About */}
      {currentSec >= 28.1 && currentSec < 40.86 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 152,
            left: 42,
            right: 42,
            zIndex: 35,
            opacity: cardSpring(28.1),
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${BRAND_BURGUNDY} 0%, ${BRAND_BURGUNDY_DEEP} 100%)`,
              border: `2.5px solid ${BRAND_CREAM}`,
              borderRadius: 28,
              padding: "24px 30px",
              boxShadow: "0 25px 60px rgba(0,0,0,0.7)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
              <IconBriefcase size={40} color={BRAND_GOLD} />
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: BRAND_CREAM }}>
                  سوق العمل بيفرّق معاه إيه فعلاً؟
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 14 }} dir="ltr">
              {[
                { title: "GitHub", desc: "مشاريعك وأكوادك", sec: 34.8 },
                { title: "Strong CV", desc: "سيرتك الذاتية", sec: 35.6 },
                { title: "Portfolio", desc: "سابقة أعمالك", sec: 36.6 },
              ].map((card, idx) => {
                const isRevealed = currentSec >= card.sec;
                const pop = cardSpring(card.sec);
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      background: isRevealed
                        ? BRAND_CREAM
                        : "rgba(242, 235, 224, 0.1)",
                      color: isRevealed ? BRAND_BURGUNDY_DEEP : BRAND_CREAM,
                      borderRadius: 20,
                      padding: "16px 14px",
                      textAlign: "center",
                      border: `2px solid ${BRAND_CREAM}`,
                      transform: `translateY(${isRevealed ? interpolate(pop, [0, 1], [20, 0]) : 0}px) scale(${isRevealed ? 0.9 + pop * 0.1 : 0.94})`,
                      opacity: isRevealed ? 1 : 0.45,
                      boxShadow: isRevealed ? "0 14px 30px rgba(0,0,0,0.45)" : "none",
                    }}
                  >
                    <div style={{ fontSize: 25, fontWeight: 900 }}>{card.title}</div>
                    <div
                      dir="rtl"
                      style={{
                        fontSize: 18,
                        fontWeight: 800,
                        marginTop: 4,
                        color: isRevealed ? BRAND_BURGUNDY : BRAND_CREAM_MUTED,
                      }}
                    >
                      {card.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SCENE 8 (40.86s - 48.70s): Exam Grades vs What Can You Build */}
      {currentSec >= 40.86 && currentSec < 48.7 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 160,
            left: 44,
            right: 44,
            zIndex: 35,
            opacity: cardSpring(40.86),
          }}
        >
          <div
            style={{
              background: "rgba(29, 4, 9, 0.92)",
              border: `2.5px solid ${BRAND_CREAM}`,
              borderRadius: 28,
              padding: "24px 30px",
              boxShadow: "0 24px 55px rgba(0,0,0,0.65)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                paddingBottom: 14,
                borderBottom: `1.5px solid ${BRAND_CREAM_BORDER}`,
              }}
            >
              <IconAlertCross size={38} color={BRAND_RED} />
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: BRAND_CREAM_MUTED,
                  textDecoration: "line-through",
                }}
              >
                جبت كام في امتحان مادة الـ Algorithms؟
              </div>
            </div>

            {currentSec >= 43.7 && (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  marginTop: 16,
                  transform: `scale(${0.9 + cardSpring(43.7) * 0.1})`,
                }}
              >
                <IconCheckShield size={42} color={BRAND_GREEN} />
                <div style={{ fontSize: 33, fontWeight: 900, color: BRAND_CREAM }}>
                  هتقدر تقدّم إيه للشركة؟ وتقدر <span style={{ color: BRAND_GOLD }}>تبني إيه</span>؟
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SCENE 9 (48.70s - 54.26s): Real Company Workflow (Team, Requirement, Plan, Project) */}
      {currentSec >= 48.7 && currentSec < 54.26 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 152,
            left: 42,
            right: 42,
            zIndex: 35,
            opacity: cardSpring(48.7),
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${BRAND_BURGUNDY_DARK} 0%, ${BRAND_BURGUNDY_DEEP} 100%)`,
              border: `2.5px solid ${BRAND_CREAM}`,
              borderRadius: 28,
              padding: "22px 28px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 900, color: BRAND_GOLD, marginBottom: 14 }}>
              مهارات المهندس الحقيقي داخل الشركة:
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { ar: "العمل مع الـ Team", sec: 49.4 },
                { ar: "فهم الـ Requirements", sec: 50.3 },
                { ar: "عمل Plan صح", sec: 51.3 },
                { ar: "إدارة المشروع للنهاية", sec: 52.5 },
              ].map((skill, idx) => {
                const on = currentSec >= skill.sec;
                return (
                  <div
                    key={idx}
                    style={{
                      background: on ? BRAND_BURGUNDY : "rgba(242, 235, 224, 0.07)",
                      border: `2px solid ${on ? BRAND_CREAM : BRAND_CREAM_BORDER}`,
                      borderRadius: 16,
                      padding: "14px 18px",
                      fontSize: 24,
                      fontWeight: 900,
                      color: BRAND_CREAM,
                      opacity: on ? 1 : 0.4,
                      transform: `scale(${on ? 1 : 0.94})`,
                    }}
                  >
                    ✓ {skill.ar}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SCENE 10 & 11 (54.26s - 68.16s): Golden Advice - Start Now Alongside College */}
      {currentSec >= 54.26 && currentSec < 68.16 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 158,
            left: 44,
            right: 44,
            zIndex: 35,
            opacity: cardSpring(54.26),
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${BRAND_BURGUNDY} 0%, ${BRAND_BURGUNDY_DARK} 100%)`,
              border: `2.5px solid ${BRAND_GOLD}`,
              borderRadius: 28,
              padding: "26px 32px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.68)",
            }}
          >
            <div
              style={{
                display: "inline-block",
                background: BRAND_GOLD,
                color: BRAND_BURGUNDY_DEEP,
                fontWeight: 900,
                fontSize: 19,
                padding: "4px 18px",
                borderRadius: 999,
                marginBottom: 12,
              }}
            >
              {currentSec >= 61.8 ? "نصيحة ذهبية لكل طالب" : "خطوة أساسية"}
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: BRAND_CREAM, lineHeight: 1.3 }}>
              {currentSec >= 61.8
                ? "متستناش الكلية تخلص.. ابدأ اتعلم من دلوقتي جنب دراستك!"
                : "طوّر نفسك جنب الكلية وخد كورسات عملية بره الجامعة"}
            </div>
          </div>
        </div>
      )}

      {/* SCENE 12 & 13 (68.16s - 83.04s): The Winning Formula (College Foundation + Projects = Job Skill) */}
      {currentSec >= 68.16 && currentSec < 83.04 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 150,
            left: 42,
            right: 42,
            zIndex: 35,
            opacity: cardSpring(68.16),
          }}
        >
          <div
            style={{
              background: "rgba(29, 4, 9, 0.92)",
              border: `2.5px solid ${BRAND_CREAM}`,
              borderRadius: 28,
              padding: "24px 28px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.7)",
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 900, color: BRAND_GOLD, marginBottom: 16 }}>
              {currentSec < 74.1
                ? "التوازن الصح: متسبش دراستك ومذاكرتك!"
                : "معادلة النجاح في هندسة البرمجيات:"}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
              }}
            >
              <div
                style={{
                  flex: 1,
                  background: BRAND_BURGUNDY,
                  border: `2px solid ${BRAND_CREAM}`,
                  borderRadius: 18,
                  padding: "16px 14px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 900, color: BRAND_CREAM }}>
                  أساس الكلية
                </div>
                <div style={{ fontSize: 16, color: BRAND_CREAM_MUTED, fontWeight: 700 }}>
                  CS Fundamentals
                </div>
              </div>

              <div style={{ fontSize: 38, fontWeight: 900, color: BRAND_GOLD }}>+</div>

              <div
                style={{
                  flex: 1,
                  background: BRAND_BURGUNDY,
                  border: `2px solid ${BRAND_CREAM}`,
                  borderRadius: 18,
                  padding: "16px 14px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 900, color: BRAND_CREAM }}>
                  مشاريع عملية
                </div>
                <div style={{ fontSize: 16, color: BRAND_CREAM_MUTED, fontWeight: 700 }}>
                  Real Projects
                </div>
              </div>

              <div style={{ fontSize: 38, fontWeight: 900, color: BRAND_GOLD }}>=</div>

              <div
                style={{
                  flex: 1.15,
                  background: BRAND_CREAM,
                  border: `2px solid ${BRAND_GOLD}`,
                  borderRadius: 18,
                  padding: "16px 14px",
                  textAlign: "center",
                  boxShadow: "0 10px 28px rgba(242, 235, 224, 0.25)",
                }}
              >
                <div style={{ fontSize: 24, fontWeight: 900, color: BRAND_BURGUNDY_DEEP }}>
                  جاهز لسوق العمل
                </div>
                <div style={{ fontSize: 16, color: BRAND_BURGUNDY, fontWeight: 800 }}>
                  Job-Ready Engineer
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCENE 14 (83.04s - 91.50s): Interactive Call-To-Action (Comment Below) */}
      {currentSec >= 83.04 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: 158,
            left: 44,
            right: 44,
            zIndex: 35,
            transform: `scale(${0.9 + cardSpring(83.04) * 0.1})`,
            opacity: cardSpring(83.04),
          }}
        >
          <div
            style={{
              background: `linear-gradient(135deg, ${BRAND_BURGUNDY} 0%, ${BRAND_BURGUNDY_DEEP} 100%)`,
              border: `3px solid ${BRAND_CREAM}`,
              borderRadius: 28,
              padding: "26px 32px",
              boxShadow: "0 26px 65px rgba(0,0,0,0.75)",
              display: "flex",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: 22,
                background: BRAND_CREAM,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <IconMessageComment size={44} color={BRAND_BURGUNDY} />
            </div>
            <div>
              <div style={{ fontSize: 22, fontWeight: 800, color: BRAND_GOLD }}>
                سؤال الحلقة — اكتب لي في الكومنتات:
              </div>
              <div style={{ fontSize: 33, fontWeight: 900, color: BRAND_CREAM, lineHeight: 1.3 }}>
                إيه أكتر حاجة الكلية مش بتقدمها ومحتاجينها جداً في سوق العمل؟
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 6. INTERACTIVE WORD-BY-WORD ARABIC & ENGLISH CAPTIONS (SAFE ZONE) */}
      {/* ================================================================= */}
      {activeCaptionPage && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            bottom: 145,
            left: 38,
            right: 38,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 50,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              background: "rgba(29, 4, 9, 0.88)",
              backdropFilter: "blur(18px)",
              padding: "22px 32px",
              borderRadius: "28px",
              border: `2.5px solid ${BRAND_CREAM_BORDER}`,
              boxShadow: "0 22px 55px rgba(0, 0, 0, 0.7)",
              maxWidth: "980px",
            }}
          >
            {activeCaptionPage.map((word, idx) => {
              const isActive =
                currentTimeMs >= word.startMs - 50 &&
                currentTimeMs <= word.endMs + 90;
              const wordStartFrame = Math.floor((word.startMs / 1000) * fps);
              const wordPop = isActive
                ? spring({
                    frame: Math.max(0, frame - wordStartFrame),
                    fps,
                    config: { damping: 11, stiffness: 220 },
                  })
                : 0;

              const scale = 1 + wordPop * 0.14;

              return (
                <span
                  key={`${word.startMs}-${idx}`}
                  style={{
                    display: "inline-block",
                    fontSize: "46px",
                    fontWeight: 900,
                    color: isActive ? BRAND_BURGUNDY_DEEP : BRAND_CREAM,
                    background: isActive ? BRAND_CREAM : "transparent",
                    padding: isActive ? "4px 18px" : "4px 6px",
                    borderRadius: "16px",
                    transform: `scale(${scale})`,
                    boxShadow: isActive
                      ? "0 8px 24px rgba(242, 235, 224, 0.35)"
                      : "none",
                    textShadow: isActive
                      ? "none"
                      : "0 4px 14px rgba(0, 0, 0, 0.85)",
                  }}
                >
                  {word.text}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* 7. BOTTOM TIMELINE PROGRESS BAR & TIME COUNTER                    */}
      {/* ================================================================= */}
      <div
        style={{
          position: "absolute",
          bottom: 48,
          left: 48,
          right: 48,
          height: 10,
          background: "rgba(242, 235, 224, 0.18)",
          borderRadius: 999,
          overflow: "hidden",
          zIndex: 55,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${BRAND_BURGUNDY_LIGHT} 0%, ${BRAND_CREAM} 100%)`,
            borderRadius: 999,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

