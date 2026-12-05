import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import captionsData from "../../public/vid6_captions.json";
import trackingData from "../../public/vid6_tracking.json";
import {
  BRAND,
  BrandCrownIcon,
  CaptionWord,
  EditorialPaperBackground,
  EditorialSafeCaptions,
  FONTS,
  GlobalBrandStyles,
  NeoBrutalistCard,
  RubberStampBadge,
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

// Core Signature Brand Wave Transitions across ALL camera jump cuts & board/blur entries/exits!
// Strictly zero wave transitions while a 3D Board Canvas is active (13.80s..20.17s and 33.73s..39.37s use 3D Camera Transitions!).
const WAVE_TRANSITION_TIMES = [
  4.16,  // Clause transition: Full-Screen Camera -> Frosted Glass Blur Overlay 1 (Official Contract)
  9.00,  // Jump Cut 1 (Frame 270): Blur Overlay 1 -> Full-Screen Camera + Floating Scope Visuals
  13.80, // Jump Cut 2 (Frame 414): Enter 3D Board Canvas 1 (The 4 Contract Pillars)
  20.17, // Jump Cut 5 (Frame 605): Enter 3D Floating WhatsApp Smartphone UI Model
  28.10, // Jump Cut 7 (Frame 843): Exit 3D WhatsApp Model -> Full-Screen Camera + Floating "+14 Days / 2x Website" Visuals
  33.73, // Jump Cut 8 (Frame 1012): Enter 3D Board Canvas 2 (Simple Edit vs Scope Creep 2x Website)
  39.37, // Jump Cut 9 (Frame 1181): Exit 3D Board 2 -> Full-Screen Camera ("بص يا صديقي")
  40.33, // Jump Cut 10 (Frame 1210): Camera Jump Cut -> Floating Trust vs Agreement Visuals
  43.67, // Jump Cut 11 (Frame 1310): Enter Frosted Glass Blur Overlay 2 (Balanced Rights & Duties Guarantee)
  48.27, // Jump Cut 12 (Frame 1448): Exit Blur Overlay 2 -> Full-Screen Camera + Partnership Shield Visuals
  51.93, // Jump Cut 13 (Frame 1558): Final Jump Cut ("وبس سلام!")
];

// 3D Camera Pan / Tilt / Orbit transitions inside active 3D Boards & 3D WhatsApp Model
const CAMERA_3D_PAN_TIMES = [
  14.97, // Jump Cut 3 (Frame 449) inside 3D Board 1: 3D Camera Tilt/Pan from Price to Execution Timeline & Delivery Date
  18.37, // Jump Cut 4 (Frame 551) inside 3D Board 1: 3D Camera Orbit/Zoom onto Revisions Policy Pillar
  23.77, // Jump Cut 6 (Frame 713) inside 3D WhatsApp Model: 3D Smartphone Orbit from Client Question to Engineer Reply
  37.08, // Clause Shift inside 3D Board 2: 3D Camera Pan from Simple Edit (1x Project) to Half-Project Scope Creep (2x Website)
];

function getTrackedPointAtTime(t: number): TrackSample {
  if (TRACK_SAMPLES.length === 0) {
    return { t, cx: 540, cy: 1320, headY: 980, area: 0.36 };
  }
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
// CUSTOM VECTOR GRAPHIC ILLUSTRATIONS (STRICTLY ZERO UNICODE EMOJIS!)
// ============================================================================
const VerifiedCheckIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = "#25D366",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} />
    <path
      d="M8.2 12.3L10.8 14.9L16.2 9.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ContractDocVector: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="4"
      y="2"
      width="16"
      height="20"
      rx="2.5"
      stroke={color}
      strokeWidth="2.2"
    />
    <path
      d="M8 7H16M8 11H16M8 15H12"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="15.5" cy="16.5" r="2.5" fill={color} />
  </svg>
);

const BalanceScaleVector: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3V21M7 21H17M4 7H20"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M4 7L2 13H6L4 7ZM20 7L18 13H22L20 7Z"
      fill={color}
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

const ShieldCheckVector: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12.2L11 14.7L15.8 9.8"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ClockTimelineVector: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="2.2" />
    <path
      d="M12 7V12L15.5 14"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WarningAlertVector: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = "#FFD166",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 3L2 20H22L12 3Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M12 9V13.5"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="12" cy="17" r="1.3" fill={color} />
  </svg>
);

const WhatsAppVectorIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 38,
  color = "#FFFFFF",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2C6.48 2 2 6.48 2 12C2 13.85 2.5 15.58 3.38 17.07L2 22L7.07 20.65C8.52 21.48 10.2 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z"
      stroke={color}
      strokeWidth="2.1"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 8.8C8.2 9.5 8.4 10.6 9.3 11.8C10.2 13 11.5 14.1 12.8 14.7C13.6 15.1 14.4 15.1 15 14.6L15.9 13.7C16.1 13.5 16.1 13.1 15.8 12.9L14.2 12.1C14 12 13.7 12 13.5 12.2L13 12.8C12.2 12.4 11.3 11.6 10.8 10.8L11.3 10.3C11.5 10.1 11.5 9.8 11.4 9.6L10.6 8C10.4 7.7 10 7.7 9.8 7.9L8.5 8.8Z"
      fill={color}
    />
  </svg>
);

const DoubleCheckReadVector: React.FC<{ size?: number; color?: string }> = ({
  size = 22,
  color = "#34B7F1",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M2.5 13.5L6.5 17.5L15.5 7.5"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 13.5L13.5 17.5L22.5 7.5"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GearLoopVector: React.FC<{
  size?: number;
  color?: string;
  rotateDeg?: number;
}> = ({ size = 44, color = BRAND.burgundy, rotateDeg = 0 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ transform: `rotate(${rotateDeg}deg)` }}
  >
    <circle cx="12" cy="12" r="3.5" stroke={color} strokeWidth="2.2" />
    <path
      d="M12 2V5M12 19V22M2 12H5M19 12H22M4.9 4.9L7.1 7.1M16.9 16.9L19.1 19.1M19.1 4.9L16.9 7.1M7.1 16.9L4.9 19.1"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

// ============================================================================
// PERSISTENT TOP EDITORIAL MASTHEAD (Symmetric Safe Area: left 110, right 110)
// ============================================================================
const SafeTopEditorialMasthead: React.FC<{
  tag?: string;
  code?: string;
  darkMode?: boolean;
}> = ({
  tag = "CLIENT CONTRACT • SCOPE CREEP",
  code = "#06",
  darkMode = true,
}) => (
  <div
    style={{
      position: "absolute",
      top: 78,
      left: 110,
      right: 110,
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
        gap: 8,
        backgroundColor: darkMode
          ? "rgba(255, 249, 242, 0.96)"
          : BRAND.creamSurface,
        border: `2px solid ${BRAND.inkBlack}`,
        boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
        borderRadius: 999,
        padding: "5px 14px 5px 8px",
      }}
    >
      <div
        style={{
          backgroundColor: BRAND.burgundy,
          color: BRAND.creamSurface,
          fontFamily: FONTS.mono,
          fontSize: 13,
          fontWeight: 900,
          borderRadius: 999,
          padding: "2px 8px",
        }}
      >
        {code}
      </div>
      <span
        style={{
          fontFamily: FONTS.english,
          fontSize: 14,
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
        gap: 8,
        backgroundColor: darkMode
          ? "rgba(255, 249, 242, 0.96)"
          : BRAND.creamSurface,
        border: `2px solid ${BRAND.inkBlack}`,
        boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
        borderRadius: 999,
        padding: "6px 14px",
      }}
    >
      <BrandCrownIcon size={16} color={BRAND.burgundy} />
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 14,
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
// TRACKED HUD CALLOUT (Symmetric Safe Area: 110px..970px)
// ============================================================================
const TrackedHudCallout: React.FC<{
  trackX: number;
  trackY: number;
  cardSide: "left" | "right";
  label: string;
  sublabel: string;
}> = ({ trackX, trackY, cardSide, label, sublabel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });

  const anchorX =
    cardSide === "left"
      ? Math.max(260, Math.min(470, trackX - 105))
      : Math.max(570, Math.min(780, trackX + 105));
  const anchorY = Math.max(1080, Math.min(1230, trackY - 50));

  const cardX = cardSide === "left" ? 110 : 560;
  const cardY = Math.max(1030, Math.min(1160, anchorY - 60));
  const lineEndX = cardSide === "left" ? cardX + 410 : cardX;
  const lineEndY = cardY + 58;

  const dashOffset = interpolate(pop, [0, 1], [320, 0]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <circle
          cx={anchorX}
          cy={anchorY}
          r={20 * pop}
          fill="none"
          stroke={BRAND.creamSurface}
          strokeWidth="2.2"
          strokeDasharray="8 5"
        />
        <circle
          cx={anchorX}
          cy={anchorY}
          r={7 * pop}
          fill={BRAND.burgundy}
          stroke={BRAND.creamSurface}
          strokeWidth="2"
        />
        <path
          d={`M ${anchorX} ${anchorY} L ${(anchorX + lineEndX) / 2} ${lineEndY} L ${lineEndX} ${lineEndY}`}
          fill="none"
          stroke={BRAND.inkBlack}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="320"
          strokeDashoffset={dashOffset}
        />
        <path
          d={`M ${anchorX} ${anchorY} L ${(anchorX + lineEndX) / 2} ${lineEndY} L ${lineEndX} ${lineEndY}`}
          fill="none"
          stroke={BRAND.creamSurface}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="320"
          strokeDashoffset={dashOffset}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          left: cardX,
          top: cardY,
          width: 410,
          transform: `scale(${pop})`,
          opacity: pop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          borderColor={BRAND.creamSurface}
          borderWidth={2}
          shadowColor={BRAND.inkBlack}
          shadowOffset={5}
          borderRadius={16}
          padding="14px 18px"
        >
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.ruqah,
              fontSize: 32,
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
              fontSize: 19,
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
// MULTI-LAYERED BRAND WAVE TRANSITION OVERLAY (Core Signature Transition)
// Triggers on all 11 WAVE_TRANSITION_TIMES (never while a 3D Board is active!)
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
// SCENE 1 (0.00s -> 4.16s): FULL-SCREEN CAMERA + TOP FLOATING GRAPHICAL VISUALS
// "تخيل معايا كده إن أنا بقيت وحش في نظر عميل عشان كل اللي أنا عملته"
// ============================================================================
const Scene1BadGuyClientHookVisuals: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badges = [
    {
      delay: 6,
      title: "بقيت وحش في نظر العميل؟!",
      sub: "CLIENT VIEW • BAD GUY?!",
      x: 110,
      y: 215,
      rot: -3,
      bg: BRAND.burgundy,
      textColor: BRAND.creamSurface,
      icon: <WarningAlertVector size={34} color="#FFD166" />,
    },
    {
      delay: 42,
      title: "السبب: طلب اتفاق واضح!",
      sub: "CLEAR SCOPE BEFORE START",
      x: 545,
      y: 230,
      rot: 3,
      bg: BRAND.creamSurface,
      textColor: BRAND.inkBlack,
      icon: <ContractDocVector size={34} color={BRAND.burgundy} />,
    },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 32 }}>
      {/* Animated Connecting Arc Between Floating Visuals */}
      <svg
        width="1080"
        height="640"
        viewBox="0 0 1080 640"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <path
          d="M 280 290 Q 540 150 800 290"
          fill="none"
          stroke="rgba(255, 249, 242, 0.45)"
          strokeWidth="2.5"
          strokeDasharray="10 8"
        />
        <circle
          cx={540}
          cy={215 + Math.sin(frame * 0.1) * 6}
          r={26}
          fill={BRAND.deepBurgundy}
          stroke={BRAND.creamSurface}
          strokeWidth="2"
        />
      </svg>

      {badges.map((b, i) => {
        const pop = spring({
          frame: frame - b.delay,
          fps,
          config: { damping: 13, stiffness: 165 },
        });
        const floatY = Math.sin((frame + i * 22) * 0.09) * 7;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y + floatY,
              width: 425,
              transform: `scale(${pop}) rotate(${b.rot}deg)`,
              opacity: pop,
            }}
          >
            <NeoBrutalistCard
              bg={b.bg}
              borderColor={
                b.bg === BRAND.creamSurface
                  ? BRAND.inkBlack
                  : BRAND.creamSurface
              }
              borderWidth={2}
              shadowColor={BRAND.inkBlack}
              shadowOffset={4}
              borderRadius={18}
              padding="12px 16px"
            >
              <div
                dir="rtl"
                style={{ display: "flex", alignItems: "center", gap: 12 }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    backgroundColor:
                      b.bg === BRAND.creamSurface
                        ? "rgba(113, 13, 44, 0.12)"
                        : "rgba(255, 249, 242, 0.16)",
                    border: `1.5px solid ${
                      b.bg === BRAND.creamSurface
                        ? BRAND.burgundy
                        : BRAND.creamSurface
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {b.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 22,
                      fontWeight: 900,
                      color: b.textColor,
                      lineHeight: 1.2,
                    }}
                  >
                    {b.title}
                  </div>
                  <div
                    dir="ltr"
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      color:
                        b.bg === BRAND.creamSurface
                          ? BRAND.burgundy
                          : BRAND.warmBeige,
                      marginTop: 3,
                    }}
                  >
                    {b.sub}
                  </div>
                </div>
              </div>
            </NeoBrutalistCard>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (4.16s -> 9.00s): FROSTED GLASS BLUR OVERLAY #1 — OFFICIAL CONTRACT REVEAL
// "إن أنا طلبت منه قبل ما نبدأ شغل إن إحنا نتفق على كل التفاصيل ونعمل عقد باللي إحنا هنعمله"
// ============================================================================
const Scene2BlurOverlayContractReveal: React.FC = () => {
  const frame = useCurrentFrame(); // 0..145
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const rotY = Math.sin(frame * 0.06) * 4;
  const rotX = Math.cos(frame * 0.05) * 2.5;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(26, 8, 16, 0.62)",
        backdropFilter: "blur(22px) saturate(145%)",
        WebkitBackdropFilter: "blur(22px) saturate(145%)",
        zIndex: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "1400px",
      }}
    >
      <div
        style={{
          width: 860,
          marginTop: -120,
          transform: `scale(${cardPop}) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          transformStyle: "preserve-3d",
          opacity: cardPop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2.5}
          shadowColor={BRAND.inkBlack}
          shadowOffset={6}
          borderRadius={24}
          padding="24px 26px"
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 22,
            }}
          >
            {/* Real Photographic 3D Render of Software Contract */}
            <div
              style={{
                width: 245,
                height: 245,
                borderRadius: 18,
                overflow: "hidden",
                border: `2px solid ${BRAND.inkBlack}`,
                boxShadow: `4px 4px 0px ${BRAND.burgundy}`,
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile("assets/client_contract_agreement.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <div
                dir="ltr"
                style={{
                  display: "inline-block",
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  fontWeight: 900,
                  padding: "4px 12px",
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                PRE-PROJECT AGREEMENT • SLA
              </div>

              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 34,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                  lineHeight: 1.15,
                }}
              >
                اتفاق كامل وعقد رسمي
              </div>

              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 21,
                  fontWeight: 800,
                  color: BRAND.burgundy,
                  marginTop: 8,
                  lineHeight: 1.35,
                }}
              >
                توثيق كل تفاصيل المشروع والالتزامات قبل كتابة سطر كود واحد!
              </div>

              {/* 3 Pill Checkmarks */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  marginTop: 14,
                }}
              >
                {[
                  "تحديد التفاصيل",
                  "توثيق البنود",
                  "عقد يحمي الطرفين",
                ].map((tag, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      backgroundColor: BRAND.warmBeige,
                      border: `1.5px solid ${BRAND.inkBlack}`,
                      borderRadius: 999,
                      padding: "4px 12px",
                    }}
                  >
                    <VerifiedCheckIcon size={18} color={BRAND.burgundy} />
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 16,
                        fontWeight: 900,
                        color: BRAND.inkBlack,
                      }}
                    >
                      {tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Burgundy Strip */}
          <div
            dir="rtl"
            style={{
              marginTop: 18,
              backgroundColor: BRAND.burgundy,
              borderRadius: 16,
              border: `2px solid ${BRAND.inkBlack}`,
              padding: "12px 18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <ShieldCheckVector size={28} color={BRAND.creamSurface} />
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                القاعدة رقم #1 في الفريلانسر والبرمجة: لا شغل بدون عقد!
              </span>
            </div>
            <RubberStampBadge
              text="عقد ملزم"
              color={BRAND.creamSurface}
              rotate={-6}
            />
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (9.00s -> 13.80s): FULL-SCREEN CAMERA + TOP FLOATING GRAPHICAL SCOPE NODES
// "يعني يا جماعة كل اللي أنا عملته إن أنا طلبت منه إن إحنا نتفق على هنعمل إيه طول فترة الشغل"
// ============================================================================
const Scene3ScopeTimelineFloatingVisuals: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame(); // 0..144
  const { fps } = useVideoConfig();

  const steps = [
    {
      delay: 5,
      code: "STEP 01",
      title: "هنعمل إيه بالظبط؟",
      sub: "نطاق المشروع (Scope)",
      x: 110,
      y: 215,
      bg: BRAND.creamSurface,
      fg: BRAND.inkBlack,
    },
    {
      delay: 32,
      code: "STEP 02",
      title: "خطة فترة الشغل",
      sub: "مراحل التنفيذ الواضحة",
      x: 555,
      y: 215,
      bg: BRAND.burgundy,
      fg: BRAND.creamSurface,
    },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 32 }}>
      {/* Animated Rotating Gear + Progress Bridge in Center */}
      <div
        style={{
          position: "absolute",
          top: 228,
          left: 506,
          width: 68,
          height: 68,
          borderRadius: 999,
          backgroundColor: BRAND.deepBurgundy,
          border: `2px solid ${BRAND.creamSurface}`,
          boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 36,
        }}
      >
        <GearLoopVector
          size={40}
          color={BRAND.creamSurface}
          rotateDeg={frame * 3}
        />
      </div>

      {steps.map((s, i) => {
        const pop = spring({
          frame: frame - s.delay,
          fps,
          config: { damping: 14, stiffness: 165 },
        });
        const floatY = Math.sin((frame + i * 18) * 0.08) * 6;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y + floatY,
              width: 415,
              transform: `scale(${pop})`,
              opacity: pop,
            }}
          >
            <NeoBrutalistCard
              bg={s.bg}
              borderColor={
                s.bg === BRAND.creamSurface
                  ? BRAND.inkBlack
                  : BRAND.creamSurface
              }
              borderWidth={2}
              shadowColor={BRAND.inkBlack}
              shadowOffset={4}
              borderRadius={18}
              padding="12px 16px"
            >
              <div dir="rtl">
                <div
                  dir="ltr"
                  style={{
                    display: "inline-block",
                    fontFamily: FONTS.mono,
                    fontSize: 12,
                    fontWeight: 900,
                    color:
                      s.bg === BRAND.creamSurface
                        ? BRAND.creamSurface
                        : BRAND.inkBlack,
                    backgroundColor:
                      s.bg === BRAND.creamSurface
                        ? BRAND.burgundy
                        : BRAND.warmBeige,
                    padding: "2px 10px",
                    borderRadius: 999,
                    marginBottom: 6,
                  }}
                >
                  {s.code}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 23,
                    fontWeight: 900,
                    color: s.fg,
                    lineHeight: 1.2,
                  }}
                >
                  {s.title}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 16,
                    fontWeight: 800,
                    color:
                      s.bg === BRAND.creamSurface
                        ? BRAND.burgundy
                        : BRAND.warmBeige,
                    marginTop: 2,
                  }}
                >
                  {s.sub}
                </div>
              </div>
            </NeoBrutalistCard>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (13.80s -> 20.17s): 3D VIRTUAL CAMERA BOARD CANVAS #1 — THE 4 CONTRACT PILLARS
// "والسعر هيبقى كام ومدة التنفيذ وهسلمه إمتى هتبقى خلال قد إيه والتعديلات هتبقى عاملة إزاي"
// Uses pure 3D Camera Transitions at jump cuts 14.97s (Frame 35) and 18.37s (Frame 137)!
// ============================================================================
const Scene4ContractFourPillars3DBoard: React.FC = () => {
  const frame = useCurrentFrame(); // 0..191 (13.80s -> 20.17s)
  const { fps } = useVideoConfig();

  // 3D Camera Jump Cut 1 at local frame 35 (14.97s)
  const pan1 = spring({
    frame: frame - 35,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  // 3D Camera Jump Cut 2 at local frame 137 (18.37s)
  const pan2 = spring({
    frame: frame - 137,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const rotY =
    interpolate(pan1, [0, 1], [8, -9]) + interpolate(pan2, [0, 1], [0, 17]);
  const rotX =
    interpolate(pan1, [0, 1], [5, -4]) + interpolate(pan2, [0, 1], [0, 8]);
  const rotZ =
    interpolate(pan1, [0, 1], [-1, 1.2]) +
    interpolate(pan2, [0, 1], [0, -1.8]);
  const camScale =
    interpolate(pan1, [0, 1], [1.0, 1.03]) +
    interpolate(pan2, [0, 1], [0, 0.02]);

  const pillars = [
    {
      num: "01",
      tag: "PRICING & BUDGET",
      title: "السعر والتكلفة النهائية",
      desc: "السعر هيبقى كام بالظبط وطريقة الدفعات",
      activeFrame: 0,
      highlight: frame < 35,
    },
    {
      num: "02",
      tag: "EXECUTION DURATION",
      title: "مدة التنفيذ الفعلية",
      desc: "المشروع هياخد كام يوم أو أسبوع شغل",
      activeFrame: 32,
      highlight: frame >= 35 && frame < 85,
    },
    {
      num: "03",
      tag: "DELIVERY DEADLINE",
      title: "موعد التسليم النهائي",
      desc: "هتستلم المشروع كامل وشغال إمتى",
      activeFrame: 66,
      highlight: frame >= 85 && frame < 137,
    },
    {
      num: "04",
      tag: "REVISIONS POLICY",
      title: "سياسة وعدد التعديلات",
      desc: "التعديلات المسموحة هتبقى عاملة إزاي وحدودها إيه",
      activeFrame: 135,
      highlight: frame >= 137,
    },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <EditorialPaperBackground
        sectionNumber="01"
        sectionLabel="SOFTWARE CONTRACT • 4 PILLARS"
      />

      <AbsoluteFill
        style={{
          perspective: "1400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 110,
            right: 110,
            width: 860,
            top: 240,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            transformStyle: "preserve-3d",
            transform: `scale(${camScale}) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
          }}
        >
          {/* Top Header Banner */}
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.inkBlack}
            borderWidth={2.5}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={20}
            padding="18px 24px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <ContractDocVector size={38} color={BRAND.creamSurface} />
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 30,
                      fontWeight: 900,
                      color: BRAND.creamSurface,
                    }}
                  >
                    البنود الأربعة الأساسية في أي عقد برمجي
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 18,
                      fontWeight: 700,
                      color: BRAND.warmBeige,
                    }}
                  >
                    لازم نتفق عليها بوضوح قبل ما نبدأ تنفيذ المشروع
                  </div>
                </div>
              </div>
              <div
                dir="ltr"
                style={{
                  backgroundColor: BRAND.creamSurface,
                  color: BRAND.burgundy,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 900,
                  padding: "6px 14px",
                  borderRadius: 999,
                  border: `2px solid ${BRAND.inkBlack}`,
                }}
              >
                4 / 4 SLA
              </div>
            </div>
          </NeoBrutalistCard>

          {/* 2x2 Grid of 3D Extruded Pillar Cards */}
          <div
            dir="rtl"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 18,
              marginTop: 22,
            }}
          >
            {pillars.map((p, idx) => {
              const pop = spring({
                frame: frame - p.activeFrame * 0.4,
                fps,
                config: { damping: 14, stiffness: 160 },
              });
              const isFocused = p.highlight;

              return (
                <div
                  key={idx}
                  style={{
                    transform: `scale(${
                      pop * (isFocused ? 1.03 : 0.98)
                    }) translateZ(${isFocused ? 28 : 0}px)`,
                    transition: "transform 0.2s ease",
                  }}
                >
                  <NeoBrutalistCard
                    bg={isFocused ? BRAND.burgundy : BRAND.creamSurface}
                    borderColor={BRAND.inkBlack}
                    borderWidth={2.5}
                    shadowColor={BRAND.inkBlack}
                    shadowOffset={isFocused ? 6 : 4}
                    borderRadius={20}
                    padding="20px 20px"
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 10,
                      }}
                    >
                      <span
                        dir="ltr"
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 13,
                          fontWeight: 900,
                          color: isFocused
                            ? BRAND.creamSurface
                            : BRAND.burgundy,
                          backgroundColor: isFocused
                            ? "rgba(255,249,242,0.18)"
                            : BRAND.warmBeige,
                          padding: "3px 10px",
                          borderRadius: 999,
                        }}
                      >
                        {p.tag}
                      </span>
                      <div
                        style={{
                          width: 42,
                          height: 42,
                          borderRadius: 12,
                          backgroundColor: isFocused
                            ? BRAND.creamSurface
                            : BRAND.burgundy,
                          color: isFocused
                            ? BRAND.burgundy
                            : BRAND.creamSurface,
                          fontFamily: FONTS.mono,
                          fontSize: 20,
                          fontWeight: 900,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          border: `2px solid ${BRAND.inkBlack}`,
                        }}
                      >
                        {p.num}
                      </div>
                    </div>

                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 27,
                        fontWeight: 900,
                        color: isFocused
                          ? BRAND.creamSurface
                          : BRAND.inkBlack,
                        lineHeight: 1.2,
                      }}
                    >
                      {p.title}
                    </div>

                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 19,
                        fontWeight: 800,
                        color: isFocused
                          ? BRAND.warmBeige
                          : BRAND.burgundy,
                        marginTop: 8,
                        lineHeight: 1.35,
                      }}
                    >
                      {p.desc}
                    </div>
                  </NeoBrutalistCard>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (20.17s -> 28.10s): 3D FLOATING WHATSAPP SMARTPHONE & CHAT UI MODEL
// "لقيته بيقول لي: إيه ده يا هندسة هو إحنا مش واثقين في بعض ولا إيه؟!"
// -> Jump Cut at 23.77s (local frame 108):
// "لأ أنت فاهم غلط يا عم والله أنا واثق فيك، واثق فيك ثقة عمياء كمان!"
// ============================================================================
const Scene5ThreeDWhatsAppChatModel: React.FC = () => {
  const frame = useCurrentFrame(); // 0..238 (20.17s -> 28.10s)
  const { fps } = useVideoConfig();

  const phoneEnter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  // At local frame 108 (23.77s jump cut), the 3D smartphone orbits from Client view to Engineer reply view!
  const replyOrbit = spring({
    frame: frame - 108,
    fps,
    config: { damping: 15, stiffness: 115 },
  });

  const rotY =
    interpolate(replyOrbit, [0, 1], [12, -11]) +
    Math.sin(frame * 0.05) * 2.2;
  const rotX =
    interpolate(replyOrbit, [0, 1], [6, -4]) +
    Math.cos(frame * 0.05) * 1.8;
  const rotZ = interpolate(replyOrbit, [0, 1], [-1.5, 1.3]);
  const phoneScale =
    phoneEnter * interpolate(replyOrbit, [0, 0.5, 1], [1.0, 1.045, 1.02]);

  const msg1Pop = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const msg2Pop = spring({
    frame: frame - 110,
    fps,
    config: { damping: 13, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <EditorialPaperBackground
        sectionNumber="02"
        sectionLabel="3D WHATSAPP CHAT • CLIENT VS ENGINEER"
      />

      <AbsoluteFill
        style={{
          perspective: "1350px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 110,
            right: 110,
            width: 860,
            top: 230,
            height: 1120,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            transformStyle: "preserve-3d",
            transform: `scale(${phoneScale}) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
          }}
        >
          {/* Floating 3D Status Pill Above Phone */}
          <div
            dir="rtl"
            style={{
              alignSelf: "center",
              marginBottom: 16,
              transform: "translateZ(35px)",
              backgroundColor: frame < 108 ? BRAND.burgundy : "#075E54",
              color: BRAND.creamSurface,
              border: `2px solid ${BRAND.inkBlack}`,
              boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
              borderRadius: 999,
              padding: "8px 24px",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <WhatsAppVectorIcon size={24} color="#25D366" />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 22,
                fontWeight: 900,
              }}
            >
              {frame < 108
                ? "رد فعل العميل أول ما تطلب كتابة عقد:"
                : "رد المهندس محمد سلامة: الثقة موجودة بس العقد أمان!"}
            </span>
          </div>

          {/* 3D WhatsApp Smartphone Bezel Container */}
          <NeoBrutalistCard
            bg="#ECE5DD"
            borderColor={BRAND.inkBlack}
            borderWidth={3}
            shadowColor={BRAND.inkBlack}
            shadowOffset={8}
            borderRadius={28}
            padding="0px"
          >
            <div style={{ overflow: "hidden", borderRadius: 25 }}>
              {/* WhatsApp Authentic Dark Teal Header (#075E54) */}
              <div
                dir="rtl"
                style={{
                  backgroundColor: "#075E54",
                  padding: "18px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: `2.5px solid ${BRAND.inkBlack}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 999,
                      backgroundColor: BRAND.creamSurface,
                      border: `2px solid ${BRAND.inkBlack}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ContractDocVector size={30} color="#075E54" />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 26,
                        fontWeight: 900,
                        color: "#FFFFFF",
                      }}
                    >
                      عميل المشروع الجديد • WhatsApp
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        fontFamily: FONTS.cairo,
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#B2DFDB",
                      }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 99,
                          backgroundColor: "#25D366",
                          display: "inline-block",
                        }}
                      />
                      متصل الآن • مناقشة عقد وبنود المشروع
                    </div>
                  </div>
                </div>

                <WhatsAppVectorIcon size={36} color="#25D366" />
              </div>

              {/* Chat Wallpaper Body */}
              <div
                style={{
                  padding: "24px 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  background:
                    "radial-gradient(circle at 20% 20%, rgba(7,94,84,0.06) 0%, rgba(236,229,221,1) 70%)",
                }}
              >
                {/* Bubble 1: Client Message (White Incoming Bubble on Right) */}
                <div
                  dir="rtl"
                  style={{
                    alignSelf: "flex-start",
                    width: "88%",
                    transform: `scale(${msg1Pop}) translateZ(20px)`,
                    opacity: msg1Pop,
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${BRAND.inkBlack}`,
                    boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
                    borderRadius: "20px 4px 20px 20px",
                    padding: "16px 20px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 17,
                        fontWeight: 900,
                        color: BRAND.burgundy,
                      }}
                    >
                      العميل (رسالة واردة):
                    </span>
                    <span
                      dir="ltr"
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: "#78909C",
                      }}
                    >
                      10:42 AM
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 28,
                      fontWeight: 900,
                      color: BRAND.inkBlack,
                      lineHeight: 1.3,
                    }}
                  >
                    «إيه ده يا هندسة.. هو إحنا مش واثقين في بعض ولا إيه؟!»
                  </div>

                  {/* Animated Voice Waveform Inside Client Bubble */}
                  <div
                    dir="ltr"
                    style={{
                      marginTop: 12,
                      backgroundColor: "#F5F7F8",
                      borderRadius: 12,
                      padding: "8px 14px",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      border: "1.5px solid #CFD8DC",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        fontWeight: 900,
                        color: BRAND.burgundy,
                        marginRight: 6,
                      }}
                    >
                      VOICE 0:04
                    </span>
                    {Array.from({ length: 24 }).map((_, idx) => {
                      const barH =
                        10 +
                        Math.abs(Math.sin((frame * 0.22 + idx * 0.7))) * 18;
                      return (
                        <div
                          key={idx}
                          style={{
                            width: 4,
                            height: barH,
                            borderRadius: 99,
                            backgroundColor:
                              idx < 16 ? BRAND.burgundy : "#B0BEC5",
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Bubble 2: Engineer Reply (Green Outgoing Bubble #DCF8C6 on Left, pops at 23.77s!) */}
                <div
                  dir="rtl"
                  style={{
                    alignSelf: "flex-end",
                    width: "90%",
                    transform: `scale(${msg2Pop}) translateZ(32px)`,
                    opacity: msg2Pop,
                    backgroundColor: "#DCF8C6",
                    border: `2.5px solid ${BRAND.inkBlack}`,
                    boxShadow: `5px 5px 0px ${BRAND.inkBlack}`,
                    borderRadius: "4px 20px 20px 20px",
                    padding: "16px 20px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 17,
                        fontWeight: 900,
                        color: "#075E54",
                      }}
                    >
                      أنت (المهندس محمد سلامة):
                    </span>
                    <div
                      dir="ltr"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 13,
                          fontWeight: 800,
                          color: "#546E7A",
                        }}
                      >
                        10:43 AM
                      </span>
                      <DoubleCheckReadVector size={20} color="#34B7F1" />
                    </div>
                  </div>

                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 27,
                      fontWeight: 900,
                      color: BRAND.inkBlack,
                      lineHeight: 1.3,
                    }}
                  >
                    «لأ أنت فاهم غلط يا عم والله! أنا واثق فيك ثقة عمياء كمان.. بس الاتفاق بيحمي شغلنا!»
                  </div>

                  <div
                    style={{
                      marginTop: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      backgroundColor: "rgba(7, 94, 84, 0.12)",
                      borderRadius: 12,
                      padding: "6px 14px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 17,
                        fontWeight: 900,
                        color: "#075E54",
                      }}
                    >
                      الثقة 100% + عقد رسمي = شغل احترافي بدون خلافات
                    </span>
                    <VerifiedCheckIcon size={22} color="#075E54" />
                  </div>
                </div>
              </div>
            </div>
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (28.10s -> 33.73s): FULL-SCREEN CAMERA + TOP FLOATING "+14 DAYS / 2x WEBSITE" VISUALS
// "يعني كل اللي أنا عايزه إن أنا ماجيش بعد أسبوعين ألاقي نفسي بسلمك موقع جديد تاني خالص بنفس السعر!"
// ============================================================================
const Scene6TwoWeeksSecondWebsiteVisuals: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame(); // 0..169
  const { fps } = useVideoConfig();

  const pop1 = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 165 },
  });
  const pop2 = spring({
    frame: frame - 48,
    fps,
    config: { damping: 13, stiffness: 160 },
  });

  const dayCount = Math.min(14, Math.max(1, Math.floor(frame / 4)));

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 32 }}>
      {/* Left Floating Card: +14 Days Counter */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 215 + Math.sin(frame * 0.09) * 6,
          width: 390,
          transform: `scale(${pop1}) rotate(-2.5deg)`,
          opacity: pop1,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2}
          shadowColor={BRAND.inkBlack}
          shadowOffset={4}
          borderRadius={18}
          padding="12px 16px"
        >
          <div
            dir="rtl"
            style={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 14,
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 900,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `2px solid ${BRAND.inkBlack}`,
                flexShrink: 0,
              }}
            >
              +{dayCount}d
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                بعد أسبوعين شغل
              </div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 16,
                  fontWeight: 800,
                  color: BRAND.burgundy,
                }}
              >
                بدون عقد يحدد نطاق المشروع!
              </div>
            </div>
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Right Floating Card: 2x Website for 1x Price Warning */}
      <div
        style={{
          position: "absolute",
          left: 520,
          top: 215 + Math.cos(frame * 0.09) * 6,
          width: 450,
          transform: `scale(${pop2}) rotate(2.5deg)`,
          opacity: pop2,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          borderColor={BRAND.creamSurface}
          borderWidth={2}
          shadowColor={BRAND.inkBlack}
          shadowOffset={4}
          borderRadius={18}
          padding="12px 16px"
        >
          <div
            dir="rtl"
            style={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <WarningAlertVector size={38} color="#FFD166" />
            <div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                موقع جديد تاني بنفس السعر؟!
              </div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  fontWeight: 900,
                  color: "#FFD166",
                }}
              >
                2x FULL WEBSITES = 1x BUDGET!
              </div>
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 7 (33.73s -> 39.37s): 3D VIRTUAL CAMERA BOARD CANVAS #2 — SIMPLE EDIT VS SCOPE CREEP
// "ما هو في فرق كبير بين إنك تطلب مني إن أنا أعمل لك تعديل بسيط، وإن أنا أضيف لك نص المشروع تاني من الأول!"
// Pure 3D Camera Pan/Tilt at 37.08s (local frame 100)!
// ============================================================================
const Scene7SimpleEditVsScopeCreep3DBoard: React.FC = () => {
  const frame = useCurrentFrame(); // 0..169 (33.73s -> 39.37s)
  const { fps } = useVideoConfig();

  const shift3D = spring({
    frame: frame - 100,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const rotY = interpolate(shift3D, [0, 1], [10, -12]);
  const rotX = interpolate(shift3D, [0, 1], [4, -5]);
  const camScale = interpolate(shift3D, [0, 0.5, 1], [1.0, 1.04, 1.02]);

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <EditorialPaperBackground
        sectionNumber="03"
        sectionLabel="SIMPLE EDIT VS. SCOPE CREEP"
      />

      <AbsoluteFill
        style={{
          perspective: "1400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 110,
            right: 110,
            width: 860,
            top: 235,
            height: 1110,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            transformStyle: "preserve-3d",
            transform: `scale(${camScale}) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2.5}
            shadowColor={BRAND.inkBlack}
            shadowOffset={6}
            borderRadius={24}
            padding="22px 24px"
          >
            {/* Real 3D Comparative Illustration Asset */}
            <div
              style={{
                width: "100%",
                height: 360,
                borderRadius: 18,
                overflow: "hidden",
                border: `2.5px solid ${BRAND.inkBlack}`,
                boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
                marginBottom: 20,
              }}
            >
              <Img
                src={staticFile("assets/scope_creep_website_overload.jpg")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>

            {/* 2 Side-by-Side 3D Comparison Cards */}
            <div
              dir="rtl"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 18,
              }}
            >
              {/* Card A: Simple Edit */}
              <div
                style={{
                  transform: `scale(${frame < 100 ? 1.02 : 0.97}) translateZ(${
                    frame < 100 ? 22 : 0
                  }px)`,
                }}
              >
                <NeoBrutalistCard
                  bg="#E8F5E9"
                  borderColor={BRAND.inkBlack}
                  borderWidth={2}
                  shadowColor={BRAND.inkBlack}
                  shadowOffset={4}
                  borderRadius={18}
                  padding="16px 18px"
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 24,
                        fontWeight: 900,
                        color: "#1B5E20",
                      }}
                    >
                      تعديل بسيط ومحدد
                    </span>
                    <VerifiedCheckIcon size={26} color="#2E7D32" />
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 18,
                      fontWeight: 800,
                      color: BRAND.inkBlack,
                      lineHeight: 1.35,
                    }}
                  >
                    تغيير لون، تعديل نص، أو ضبط تفصيلة ضمن المتفق عليه في العقد
                  </div>
                </NeoBrutalistCard>
              </div>

              {/* Card B: Adding Half the Project Again */}
              <div
                style={{
                  transform: `scale(${frame >= 100 ? 1.04 : 0.97}) translateZ(${
                    frame >= 100 ? 28 : 0
                  }px)`,
                }}
              >
                <NeoBrutalistCard
                  bg={BRAND.burgundy}
                  borderColor={BRAND.inkBlack}
                  borderWidth={2}
                  shadowColor={BRAND.inkBlack}
                  shadowOffset={5}
                  borderRadius={18}
                  padding="16px 18px"
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 24,
                        fontWeight: 900,
                        color: BRAND.creamSurface,
                      }}
                    >
                      إضافة نص المشروع تاني!
                    </span>
                    <WarningAlertVector size={26} color="#FFD166" />
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 18,
                      fontWeight: 800,
                      color: BRAND.warmBeige,
                      lineHeight: 1.35,
                    }}
                  >
                    تغيير الفكرة أو بناء صفحات وأنظمة جديدة من الصفر خارج الاتفاق!
                  </div>
                </NeoBrutalistCard>
              </div>
            </div>
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 8 (39.37s -> 43.67s): FULL-SCREEN CAMERA + TOP FLOATING TRUST VS AGREEMENT VISUALS
// "بص يا صديقي، الاتفاق ما بينا من الأول مش معناه إن إحنا مش واثقين في بعض"
// ============================================================================
const Scene8TrustPlusAgreementVisuals: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame(); // 0..129
  const { fps } = useVideoConfig();

  const pop1 = spring({
    frame: frame - 4,
    fps,
    config: { damping: 14, stiffness: 165 },
  });
  const pop2 = spring({
    frame: frame - 32,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 32 }}>
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 215 + Math.sin(frame * 0.08) * 6,
          width: 415,
          transform: `scale(${pop1})`,
          opacity: pop1,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          borderColor={BRAND.creamSurface}
          borderWidth={2}
          shadowColor={BRAND.inkBlack}
          shadowOffset={4}
          borderRadius={18}
          padding="14px 18px"
        >
          <div
            dir="rtl"
            style={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <ShieldCheckVector size={36} color={BRAND.creamSurface} />
            <div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                الاتفاق ≠ انعدام الثقة
              </div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 16,
                  fontWeight: 800,
                  color: BRAND.warmBeige,
                }}
              >
                الثقة أساس التعامل، والعقد أساس الوضوح
              </div>
            </div>
          </div>
        </NeoBrutalistCard>
      </div>

      <div
        style={{
          position: "absolute",
          left: 545,
          top: 215 + Math.cos(frame * 0.08) * 6,
          width: 425,
          transform: `scale(${pop2})`,
          opacity: pop2,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2}
          shadowColor={BRAND.inkBlack}
          shadowOffset={4}
          borderRadius={18}
          padding="14px 18px"
        >
          <div
            dir="rtl"
            style={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <BalanceScaleVector size={36} color={BRAND.burgundy} />
            <div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                وضوح كامل من اليوم الأول
              </div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                100% MUTUAL TRUST & CLARITY
              </div>
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 9 (43.67s -> 48.27s): FROSTED GLASS BLUR OVERLAY #2 — RIGHTS & DUTIES GUARANTEE
// "وده معناه إن كل واحد بيبقى عارف إيه اللي ليه وإيه اللي عليه، يعني بنضمن حقوق بعض"
// ============================================================================
const Scene9BlurOverlayRightsAndDuties: React.FC = () => {
  const frame = useCurrentFrame(); // 0..138
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: frame - 3,
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const tiltY = Math.sin(frame * 0.06) * 4.5;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(26, 8, 16, 0.64)",
        backdropFilter: "blur(22px) saturate(145%)",
        WebkitBackdropFilter: "blur(22px) saturate(145%)",
        zIndex: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "1400px",
      }}
    >
      <div
        style={{
          width: 860,
          marginTop: -120,
          transform: `scale(${cardPop}) rotateY(${tiltY}deg)`,
          transformStyle: "preserve-3d",
          opacity: cardPop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2.5}
          shadowColor={BRAND.inkBlack}
          shadowOffset={6}
          borderRadius={24}
          padding="24px 26px"
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  backgroundColor: BRAND.burgundy,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `2px solid ${BRAND.inkBlack}`,
                }}
              >
                <BalanceScaleVector size={34} color={BRAND.creamSurface} />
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
                  ميزان الحقوق والالتزامات
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 19,
                    fontWeight: 800,
                    color: BRAND.burgundy,
                  }}
                >
                  كل طرف عارف إيه اللي ليه وإيه اللي عليه بالظبط!
                </div>
              </div>
            </div>

            <RubberStampBadge
              text="ضمان الحقوق"
              color={BRAND.burgundy}
              rotate={-6}
            />
          </div>

          <div
            dir="rtl"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.warmBeige}
              borderColor={BRAND.inkBlack}
              borderWidth={2}
              shadowColor={BRAND.inkBlack}
              shadowOffset={4}
              borderRadius={18}
              padding="16px 18px"
            >
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 24,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                  marginBottom: 6,
                }}
              >
                حقوق العميل كاملة:
              </div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 18,
                  fontWeight: 800,
                  color: BRAND.inkBlack,
                  lineHeight: 1.4,
                }}
              >
                استلام المشروع بالجودة والمواصفات وفي الموعد المتفق عليه في العقد
              </div>
            </NeoBrutalistCard>

            <NeoBrutalistCard
              bg={BRAND.burgundy}
              borderColor={BRAND.inkBlack}
              borderWidth={2}
              shadowColor={BRAND.inkBlack}
              shadowOffset={4}
              borderRadius={18}
              padding="16px 18px"
            >
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 24,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                  marginBottom: 6,
                }}
              >
                حقوق المهندس كاملة:
              </div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 18,
                  fontWeight: 800,
                  color: BRAND.warmBeige,
                  lineHeight: 1.4,
                }}
              >
                نطاق عمل واضح، دفعات محددة، وحماية من إضافة مشروع جديد خارج الاتفاق
              </div>
            </NeoBrutalistCard>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 10 (48.27s -> 52.93s): FULL-SCREEN CAMERA FINALE + PARTNERSHIP VISUALS
// "وده كله عشان محدش في الآخر يزعل من التاني ونفضل كلنا حبايب، وبس سلام!"
// ============================================================================
const Scene10OutroStayFriendsVisuals: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame(); // 0..140
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 32 }}>
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          width: 860,
          top: 215 + Math.sin(frame * 0.08) * 5,
          transform: `scale(${pop})`,
          opacity: pop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          borderColor={BRAND.creamSurface}
          borderWidth={2}
          shadowColor={BRAND.inkBlack}
          shadowOffset={5}
          borderRadius={20}
          padding="14px 22px"
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <ShieldCheckVector size={38} color="#25D366" />
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 26,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  اتفاق واضح من البداية = محدش يزعل ونفضل حبايب!
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 17,
                    fontWeight: 800,
                    color: BRAND.warmBeige,
                  }}
                >
                  الاحترافية في التعاقد هي سر نجاح أي مشروع برمجي
                </div>
              </div>
            </div>

            <div
              dir="ltr"
              style={{
                backgroundColor: BRAND.creamSurface,
                color: BRAND.burgundy,
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 900,
                padding: "6px 14px",
                borderRadius: 999,
                border: `2px solid ${BRAND.inkBlack}`,
              }}
            >
              WIN-WIN 100%
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// VIDEO 6 REELS THUMBNAIL COMPOSITION (1080x1920)
// ============================================================================
export const ClientContractReelsThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F3E6D5",
        overflow: "hidden",
      }}
    >
      <GlobalBrandStyles />

      {/* Background Grid & Signature Elements */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern
            id="vid6Grid"
            width="54"
            height="54"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 54 0 L 0 0 0 54"
              fill="none"
              stroke="rgba(113, 13, 44, 0.10)"
              strokeWidth="1.5"
            />
          </pattern>
        </defs>
        <rect x="85" y="210" width="910" height="1490" fill="url(#vid6Grid)" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <circle
              key={`${r}-${c}`}
              cx={58 + c * 34}
              cy={65 + r * 34}
              r={10}
              fill="#6B1028"
            />
          ))
        )}
        <path
          d="M 780 0 C 795 125, 920 220, 1080 235 L 1080 0 Z"
          fill="#C28291"
          opacity={0.78}
        />
        <path
          d="M 0 1580 C 145 1620, 235 1745, 255 1920 L 0 1920 Z"
          fill="#51091F"
        />
      </svg>

      {/* Top 3-Tier Headline */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 65,
          right: 65,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 20,
        }}
      >
        <div
          dir="rtl"
          style={{
            width: 880,
            backgroundColor: "#600B24",
            borderRadius: "28px 34px 22px 30px",
            padding: "20px 34px 24px",
            transform: "rotate(-2.2deg)",
            boxShadow: "0 12px 26px rgba(36, 21, 26, 0.25)",
            border: "3px solid #24151A",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 64,
              fontWeight: 900,
              color: "#FFF9F2",
              lineHeight: 1.15,
            }}
          >
            طلبت من العميل نكتب عقد...
          </span>
        </div>

        <div
          dir="rtl"
          style={{
            width: 920,
            backgroundColor: "#FFF9F2",
            borderRadius: 16,
            padding: "20px 30px 24px",
            marginTop: -8,
            transform: "rotate(-1.5deg)",
            boxShadow: "0 14px 28px rgba(36, 21, 26, 0.18)",
            border: "3px solid #24151A",
            textAlign: "center",
            zIndex: 22,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 58,
              fontWeight: 900,
              color: "#600B24",
              lineHeight: 1.15,
            }}
          >
            قالي هو إحنا مش واثقين في بعض؟!
          </span>
        </div>

        <div
          dir="rtl"
          style={{
            width: 850,
            backgroundColor: "#710D2C",
            borderRadius: "20px 26px 24px 18px",
            padding: "14px 28px 18px",
            marginTop: -6,
            transform: "rotate(-2deg)",
            boxShadow: "0 10px 22px rgba(36, 21, 26, 0.25)",
            border: "2.5px solid #24151A",
            textAlign: "center",
            zIndex: 21,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 44,
              fontWeight: 900,
              color: "#FFF9F2",
              lineHeight: 1.15,
            }}
          >
            تعديل بسيط ولا موقع جديد بنفس السعر؟!
          </span>
        </div>
      </div>

      {/* Left Cascading 3D Visual Cards */}
      <div
        style={{
          position: "absolute",
          top: 790,
          left: 55,
          width: 530,
          zIndex: 18,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* 3D WhatsApp Client Quote Card */}
        <div
          style={{
            transform: "rotate(-3.5deg)",
            backgroundColor: "#FFFFFF",
            border: "3px solid #24151A",
            boxShadow: "7px 7px 0px #075E54",
            borderRadius: 24,
            padding: "16px 20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                backgroundColor: "#25D366",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <WhatsAppVectorIcon size={32} color="#FFFFFF" />
            </div>
            <span
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 22,
                fontWeight: 900,
                color: "#075E54",
              }}
            >
              رسالة العميل على واتساب:
            </span>
          </div>
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 28,
              fontWeight: 900,
              color: "#24151A",
              lineHeight: 1.25,
            }}
          >
            «إيه ده يا هندسة.. مش واثقين في بعض ولا إيه؟!»
          </div>
        </div>

        {/* Real 3D Contract Card */}
        <div
          style={{
            transform: "rotate(-2.5deg)",
            backgroundColor: "#FFF9F2",
            border: "3px solid #24151A",
            boxShadow: "8px 8px 0px #51091F",
            borderRadius: 24,
            padding: "14px 18px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 125,
              height: 125,
              borderRadius: 16,
              overflow: "hidden",
              border: "2px solid #24151A",
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile("assets/client_contract_agreement.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div dir="rtl" style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 28,
                fontWeight: 900,
                color: "#710D2C",
              }}
            >
              عقد واتفاق رسمي
            </div>
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 20,
                fontWeight: 800,
                color: "#24151A",
                marginTop: 4,
              }}
            >
              تحديد السعر + المدة + التعديلات = حماية حقوق الطرفين!
            </div>
          </div>
        </div>
      </div>

      {/* Lower-Right Foreground: Real Cutout of Mohamed Salama from Video 6 */}
      <div
        style={{
          position: "absolute",
          bottom: -35,
          right: -95,
          width: 820,
          height: 1220,
          zIndex: 30,
          filter: "drop-shadow(-10px 12px 24px rgba(36, 21, 26, 0.25))",
        }}
      >
        <Img
          src={staticFile("assets/vid6_real_mohamed_cutout.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "bottom right",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN VIDEO 6 MONTAGE COMPOSITION (1080x1920 @ 30fps, 1588 frames = 52.93s)
// ============================================================================
export const ClientContractMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const track = getTrackedPointAtTime(t);

  // Full-Screen 3D Board & 3D Model Canvases (where background camera is hidden, opacity 0):
  // - Scene 4 (13.80s -> 20.17s): 3D Board Canvas #1 (4 Contract Pillars)
  // - Scene 5 (20.17s -> 28.10s): 3D Floating WhatsApp Smartphone & Chat UI Model
  // - Scene 7 (33.73s -> 39.37s): 3D Board Canvas #2 (Simple Edit vs Scope Creep)
  // Note: During Frosted Glass Blur Overlays (4.16s..9.00s and 43.67s..48.27s), the live camera stays visible (opacity: 1) so backdrop-filter blurs the live creator background!
  const isFullMotionCanvas =
    (t >= 13.8 && t < 28.1) || (t >= 33.73 && t < 39.37);

  // Always >= 1.00 (1.00 to 1.032) so camera never zooms out below 1.0
  const camZoom = 1.016 + Math.sin(t * 1.1) * 0.016;

  return (
    <AbsoluteFill
      style={{ backgroundColor: BRAND.inkBlack, overflow: "hidden" }}
    >
      <GlobalBrandStyles />

      {/* Master Synced Video & Audio Track */}
      <AbsoluteFill
        style={{
          opacity: isFullMotionCanvas ? 0 : 1,
          transform: `scale(${camZoom})`,
          transformOrigin: "540px 960px",
        }}
      >
        <OffthreadVideo
          src={staticFile("vid6_master.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Persistent Top Masthead inside Symmetric Safe Area (on full-screen camera & blur overlay shots) */}
      {!isFullMotionCanvas && <SafeTopEditorialMasthead />}

      {/* SCENE 1 (0.00s -> 4.16s, frames 0..125): Full-Screen Camera + Floating Bad Guy vs Contract Visuals */}
      <Sequence from={0} durationInFrames={125}>
        <Scene1BadGuyClientHookVisuals track={track} />
      </Sequence>

      {/* SCENE 2 (4.16s -> 9.00s, frames 125..270): Frosted Glass Blur Overlay #1 — Official Contract Reveal */}
      <Sequence from={125} durationInFrames={145}>
        <Scene2BlurOverlayContractReveal />
      </Sequence>

      {/* SCENE 3 (9.00s -> 13.80s, frames 270..414): Full-Screen Camera + Floating Scope Timeline Visuals */}
      <Sequence from={270} durationInFrames={144}>
        <Scene3ScopeTimelineFloatingVisuals track={track} />
      </Sequence>

      {/* SCENE 4 (13.80s -> 20.17s, frames 414..605): 3D Virtual Camera Board Canvas #1 — 4 Contract Pillars */}
      <Sequence from={414} durationInFrames={191}>
        <Scene4ContractFourPillars3DBoard />
      </Sequence>

      {/* SCENE 5 (20.17s -> 28.10s, frames 605..843): 3D Floating WhatsApp Smartphone & Chat UI Model */}
      <Sequence from={605} durationInFrames={238}>
        <Scene5ThreeDWhatsAppChatModel />
      </Sequence>

      {/* SCENE 6 (28.10s -> 33.73s, frames 843..1012): Full-Screen Camera + "+14 Days / 2x Website" Visuals */}
      <Sequence from={843} durationInFrames={169}>
        <Scene6TwoWeeksSecondWebsiteVisuals track={track} />
      </Sequence>

      {/* SCENE 7 (33.73s -> 39.37s, frames 1012..1181): 3D Virtual Camera Board Canvas #2 — Simple Edit vs Scope Creep */}
      <Sequence from={1012} durationInFrames={169}>
        <Scene7SimpleEditVsScopeCreep3DBoard />
      </Sequence>

      {/* SCENE 8 (39.37s -> 43.67s, frames 1181..1310): Full-Screen Camera + Trust vs Agreement Visuals */}
      <Sequence from={1181} durationInFrames={129}>
        <Scene8TrustPlusAgreementVisuals track={track} />
      </Sequence>

      {/* SCENE 9 (43.67s -> 48.27s, frames 1310..1448): Frosted Glass Blur Overlay #2 — Rights & Duties Balance */}
      <Sequence from={1310} durationInFrames={138}>
        <Scene9BlurOverlayRightsAndDuties />
      </Sequence>

      {/* SCENE 10 (48.27s -> 52.93s, frames 1448..1588): Full-Screen Camera Finale + Partnership Shield Visuals */}
      <Sequence from={1448} durationInFrames={140}>
        <Scene10OutroStayFriendsVisuals track={track} />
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

      {/* Core Signature Multi-Layered Brand Wave Transitions across all 11 camera cuts & board entries/exits */}
      <BrandWaveTransitionOverlay />

      {/* Horizontally Centered Safe-Area Word-Level RTL Captions */}
      <EditorialSafeCaptions
        words={WORDS}
        compactMode={isFullMotionCanvas}
        bottomOverride={465}
        safeLeft={110}
        safeRight={110}
      />

      {/* ==================================================================
          STUDIO SFX LAYER (11 Wave Swooshes + 4 3D Camera Whooshes + Pops + Stamps)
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

      {[0.3, 1.5, 4.3, 9.2, 10.4, 20.5, 24.0, 28.3, 29.8, 39.5, 43.8, 48.5].map(
        (popSec, i) => (
          <Sequence
            key={`pop-sfx-${i}`}
            from={Math.round(popSec * fps)}
            durationInFrames={18}
          >
            <Audio src={staticFile("sfx/pop.wav")} volume={0.32} />
          </Sequence>
        )
      )}

      {[7.9, 13.9, 31.8, 46.8].map((stampSec, i) => (
        <Sequence
          key={`stamp-sfx-${i}`}
          from={Math.round(stampSec * fps)}
          durationInFrames={24}
        >
          <Audio src={staticFile("sfx/stamp_hit.wav")} volume={0.36} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

