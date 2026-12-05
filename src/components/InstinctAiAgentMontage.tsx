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
import captionsData from "../../public/vid5_captions.json";
import trackingData from "../../public/vid5_tracking.json";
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

// Brand Wave Transitions ONLY when switching between Full-Screen Camera / Blur Overlay / 3D Board Canvases or on camera jump cuts!
// ZERO wave transitions while a 3D Board Canvas is active!
const WAVE_TRANSITION_TIMES = [
  10.07, // Jump cut into Scene 2 (Full-Screen Camera + Floating Graphics)
  13.9,  // Jump cut into Blur Overlay Reveal of Instinct AI
  18.33, // Enter 3D Board Canvas 1 (Instinct Personal AI Agent vs Traditional AI)
  29.27, // Enter Live Animated WhatsApp UI Experience
  39.47, // Return to Full-Screen Camera + Orbiting Clock Graphics
  42.17, // Enter 3D Board Canvas 2 (Daily Repetitive Tasks & Time Saved)
  53.07, // Enter Blur Overlay Scene (Official Website & Invitation Access)
  60.87, // Enter 3D Board Canvas 3 (Security & Data Access Warning)
  69.7,  // Final Camera / Split Verdict Scene
];

const CAMERA_3D_PAN_TIMES = [
  22.43, // 3D Camera Pan from Board 1 (Personal AI Agent Hub) to Board 2 (Steps vs Autonomous Execution)
  32.9,  // 3D Camera Pan from WhatsApp UI Phone to Connected Ecosystem Board (Gmail + Calendar)
  48.33, // 3D Camera Pan from Repetitive Tasks Loop Board to Time-Saved Meter Board
  56.7,  // 3D Camera Tilt from Official Website Card to VIP Invitation Ticket
  66.4,  // 3D Camera Zoom/Orbit onto Permission Review Toggle Matrix
];

// ============================================================================
// SMOOTH INTERPOLATED CAMERA TRACKER
// ============================================================================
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
// CUSTOM VECTOR GRAPHIC ILLUSTRATIONS (ZERO EMOJIS!)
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

const AirplaneTicketVector: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z"
      fill={color}
    />
  </svg>
);

const EmailSparkVector: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="2"
      y="4"
      width="20"
      height="16"
      rx="3"
      stroke={color}
      strokeWidth="2.2"
    />
    <path
      d="M2.5 6.5L12 13L21.5 6.5"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const RestaurantPlateVector: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M7 2V11C7 12.66 8.34 14 10 14V22H12V14C13.66 14 15 12.66 15 11V2H13V8H11V2H9V8H7V2Z"
      fill={color}
    />
    <path
      d="M19 2C17.34 2 16 3.34 16 5V13H18V22H20V2H19Z"
      fill={color}
    />
  </svg>
);

const HomeCartVector: React.FC<{ size?: number; color?: string }> = ({
  size = 40,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V10.5Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M9 21V14H15V21"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

const WhatsAppLogoVector: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="18" fill="#25D366" />
    <path
      d="M25.6 10.3C23.6 8.3 20.9 7.2 18 7.2C12.1 7.2 7.3 12 7.3 17.9C7.3 19.8 7.8 21.6 8.7 23.2L7.2 28.8L12.9 27.3C14.5 28.1 16.2 28.6 18 28.6C23.9 28.6 28.7 23.8 28.7 17.9C28.7 15 27.6 12.3 25.6 10.3ZM23.2 21.5C23 22.1 21.9 22.7 21.3 22.8C20.8 22.9 20.1 23 19.4 22.7C18.9 22.5 18.3 22.3 17.5 21.9C15.1 20.9 13.5 18.5 13.4 18.3C13.3 18.1 12.4 17 12.4 15.8C12.4 14.6 13 14 13.3 13.7C13.5 13.5 13.8 13.4 14 13.4H14.5C14.7 13.4 14.9 13.4 15.1 13.9C15.3 14.4 15.8 15.6 15.9 15.7C16 15.8 16 16 15.9 16.2C15.8 16.4 15.7 16.5 15.6 16.7C15.4 16.9 15.3 17.1 15.1 17.2C15 17.3 14.8 17.5 15 17.8C15.2 18.1 15.8 19.1 16.7 19.9C17.9 21 18.9 21.3 19.2 21.4C19.5 21.5 19.7 21.5 19.9 21.3C20.1 21.1 20.7 20.4 20.9 20.1C21.1 19.8 21.3 19.9 21.6 20C21.9 20.1 23.1 20.7 23.3 20.8C23.5 20.9 23.4 21.2 23.2 21.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

const DoubleCheckReadVector: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = "#34B7F1",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M1.5 12.5L5.5 16.5L14.5 7.5"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12.5L12.5 16.5L21.5 7.5"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RobotNeuralVector: React.FC<{ size?: number; color?: string }> = ({
  size = 44,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="4"
      y="7"
      width="16"
      height="13"
      rx="3"
      stroke={color}
      strokeWidth="2.2"
    />
    <circle cx="9" cy="13" r="1.8" fill={color} />
    <circle cx="15" cy="13" r="1.8" fill={color} />
    <path d="M9 17H15" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <path d="M12 3V7" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="12" cy="2.5" r="1.5" fill={color} />
  </svg>
);

const ShieldLockVector: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND.burgundy,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <rect
      x="9"
      y="11"
      width="6"
      height="5"
      rx="1"
      stroke={color}
      strokeWidth="2"
    />
    <path
      d="M10 11V9C10 7.9 10.9 7 12 7C13.1 7 14 7.9 14 9V11"
      stroke={color}
      strokeWidth="2"
    />
  </svg>
);

const CalendarVector: React.FC<{ size?: number; color?: string }> = ({
  size = 38,
  color = BRAND.burgundy,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect
      x="3"
      y="5"
      width="18"
      height="16"
      rx="2.5"
      stroke={color}
      strokeWidth="2.2"
    />
    <path d="M3 10H21" stroke={color} strokeWidth="2.2" />
    <path d="M8 3V7M16 3V7" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="8.5" cy="14.5" r="1.5" fill={color} />
    <circle cx="12" cy="14.5" r="1.5" fill={color} />
    <circle cx="15.5" cy="14.5" r="1.5" fill={color} />
  </svg>
);

const GearLoopVector: React.FC<{ size?: number; color?: string; rotateDeg?: number }> = ({
  size = 44,
  color = BRAND.burgundy,
  rotateDeg = 0,
}) => (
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
// SLEEK REFINED TRACKED HUD CALLOUT (Thin 2px border, zero tech debug text)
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
// MULTI-LAYERED BRAND WAVE TRANSITION OVERLAY
// Strictly triggers ONLY on WAVE_TRANSITION_TIMES (never while a 3D Board Canvas is active!)
// ============================================================================
const BrandWaveTransitionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const halfWindow = 0.27;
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
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 95, overflow: "hidden" }}>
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
// SCENE 1 (0.0s -> 10.1s): FULL-SCREEN CAMERA + ORBITING GRAPHIC VISUALS (NO TOP BOX!)
// Instead of a heavy top text card, 4 animated graphical task badges orbit above his head
// synchronized with his speech ("احجز لي تذكرة سفر، نظف الإيميلات، احجز مطعم، طلبات البيت")
// + at 7.6s ("وتصحى من النوم تلاقي كل ده اتعمل") a floating real photo card pops in!
// ============================================================================
const Scene1HookOrbitingVisuals: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame(); // 0 to 303 (0.0s -> 10.1s)
  const { fps } = useVideoConfig();

  const tasks = [
    {
      delay: 75, // 2.5s: "احجز لي تذكرة سفر"
      label: "حجز تذكرة طيران",
      sub: "FLIGHT CONFIRMED",
      x: 110,
      y: 235,
      rot: -3,
      bg: BRAND.burgundy,
      icon: <AirplaneTicketVector size={34} color={BRAND.creamSurface} />,
    },
    {
      delay: 120, // 4.0s: "ونظف لي الإيميلات"
      label: "تنظيف الإيميلات",
      sub: "INBOX ZERO • 100%",
      x: 560,
      y: 235,
      rot: 3,
      bg: BRAND.inkBlack,
      icon: <EmailSparkVector size={32} color={BRAND.creamSurface} />,
    },
    {
      delay: 162, // 5.4s: "واحجز لي في مطعم"
      label: "حجز طاولة مطعم",
      sub: "TABLE FOR 2 • 8 PM",
      x: 110,
      y: 390,
      rot: 2.5,
      bg: "#146C43",
      icon: <RestaurantPlateVector size={32} color={BRAND.creamSurface} />,
    },
    {
      delay: 202, // 6.7s: "وهات لي طلبات البيت"
      label: "شراء طلبات البيت",
      sub: "DELIVERED TO DOOR",
      x: 560,
      y: 390,
      rot: -2.5,
      bg: BRAND.deepBurgundy,
      icon: <HomeCartVector size={32} color={BRAND.creamSurface} />,
    },
  ];

  const morningCardPop = spring({
    frame: Math.max(0, frame - 234), // 7.8s: "وتصحى من النوم تلاقي كل ده اتعمل!"
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Animated Connecting Neural Arc SVG behind the 4 orbiting graphical pills */}
      <svg
        width="1080"
        height="700"
        viewBox="0 0 1080 700"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        {frame >= 75 && (
          <path
            d="M 315 300 Q 540 180 765 300 Q 540 480 315 450"
            fill="none"
            stroke="rgba(255, 249, 242, 0.35)"
            strokeWidth="2.5"
            strokeDasharray="10 8"
          />
        )}
      </svg>

      {/* 4 Orbiting Graphical Task Badges (Visible from 2.5s -> 7.8s, then morph into the real photo card) */}
      {frame < 240 &&
        tasks.map((item, idx) => {
          if (frame < item.delay) return null;
          const p = spring({
            frame: frame - item.delay,
            fps,
            config: { damping: 13, stiffness: 185 },
          });
          const floatY = Math.sin((frame + idx * 18) * 0.08) * 6;
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: item.x,
                top: item.y + floatY,
                width: 410,
                transform: `scale(${p}) rotate(${item.rot}deg)`,
                opacity: p,
              }}
            >
              <NeoBrutalistCard
                bg={item.bg}
                borderColor={BRAND.creamSurface}
                borderWidth={2}
                shadowColor={BRAND.inkBlack}
                shadowOffset={5}
                borderRadius={18}
                padding="14px 18px"
              >
                <div
                  dir="rtl"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 14,
                      backgroundColor: "rgba(255,249,242,0.14)",
                      border: `1.5px solid ${BRAND.creamSurface}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 23,
                        fontWeight: 900,
                        color: BRAND.creamSurface,
                        lineHeight: 1.2,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      dir="ltr"
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 12,
                        fontWeight: 800,
                        color: BRAND.warmBeige,
                        marginTop: 3,
                      }}
                    >
                      {item.sub}
                    </div>
                  </div>
                </div>
              </NeoBrutalistCard>
            </div>
          );
        })}

      {/* At 7.8s ("وتصحى من النوم تلاقي كل ده اتعمل"): Real Photographic Morning Desk Proof Card */}
      {frame >= 234 && (
        <div
          style={{
            position: "absolute",
            top: 225,
            left: 110,
            right: 110,
            transform: `scale(${morningCardPop})`,
            opacity: morningCardPop,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={18}
            padding="12px"
          >
            <div style={{ position: "relative", borderRadius: 12, overflow: "hidden" }}>
              <Img
                src={staticFile("assets/instinct_real_tasks.jpg")}
                style={{
                  width: "100%",
                  height: 255,
                  objectFit: "cover",
                  display: "block",
                  border: `1.5px solid ${BRAND.inkBlack}`,
                  borderRadius: 12,
                }}
              />
              <div
                dir="rtl"
                style={{
                  position: "absolute",
                  bottom: 12,
                  right: 12,
                  left: 12,
                  backgroundColor: "rgba(36, 21, 26, 0.88)",
                  backdropFilter: "blur(10px)",
                  border: `1.5px solid ${BRAND.creamSurface}`,
                  borderRadius: 10,
                  padding: "8px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 21,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  تصحى من النوم تلاقي كل المهام اتنفذت!
                </span>
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    fontWeight: 900,
                    backgroundColor: "#146C43",
                    color: "#FFFFFF",
                    padding: "3px 10px",
                    borderRadius: 999,
                  }}
                >
                  4/4 COMPLETED
                </span>
              </div>
            </div>
          </NeoBrutalistCard>
        </div>
      )}

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="left"
        label="تنفيذ أوتوماتيك 100%"
        sublabel="برسالة واحدة للـ AI Agent"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (10.1s -> 13.9s): FULL-SCREEN CAMERA + GRAPHICAL "24/7 WORKER vs AI TOOL" VISUAL
// Replaces bulky top text box with two floating graphical comparison badges!
// ============================================================================
const Scene2WorkerVsToolVisuals: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame(); // 0 to 114 (10.1s -> 13.9s)
  const { fps } = useVideoConfig();

  const leftPop = spring({
    frame: frame - 3,
    fps,
    config: { damping: 13, stiffness: 180 },
  });
  const rightPop = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 13, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Graphical Visual Comparison instead of a text box */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 250,
          left: 110,
          right: 110,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
        }}
      >
        <div
          style={{
            transform: `scale(${leftPop}) rotate(-2deg)`,
            opacity: leftPop,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.creamSurface}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={18}
            padding="18px 18px"
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <GearLoopVector
                size={38}
                color={BRAND.creamSurface}
                rotateDeg={frame * 3}
              />
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  fontWeight: 900,
                  color: BRAND.warmBeige,
                }}
              >
                24/7 EXECUTOR
              </span>
            </div>
            <div
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 34,
                fontWeight: 700,
                color: BRAND.creamSurface,
                lineHeight: 1.15,
              }}
            >
              مساعد شخصي شغال عندك!
            </div>
          </NeoBrutalistCard>
        </div>

        {frame >= 52 && (
          <div
            style={{
              transform: `scale(${rightPop}) rotate(2deg)`,
              opacity: rightPop,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.creamSurface}
              borderColor={BRAND.inkBlack}
              borderWidth={2}
              shadowColor={BRAND.deepBurgundy}
              shadowOffset={5}
              borderRadius={18}
              padding="18px 18px"
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <RobotNeuralVector size={36} color={BRAND.burgundy} />
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  NOT JUST CHAT
                </span>
              </div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 25,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                  lineHeight: 1.25,
                }}
              >
                مش مجرد <span style={{ color: BRAND.burgundy }}>AI Tool</span> عادية!
              </div>
            </NeoBrutalistCard>
          </div>
        )}
      </div>

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="right"
        label="بيشتغل مكانك فعلياً"
        sublabel="بينفذ المهام من الألف للياء"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (13.9s -> 18.33s): BLUR OVERLAY SCENE #1 — INSTINCT AI BRAND REVEAL
// Creator video continues playing behind a rich frosted glass blur overlay (`backdropFilter: blur(22px)`),
// with the real Instinct AI 3D Neural Core Emblem & security teaser centered in the middle!
// ============================================================================
const Scene3BlurOverlayInstinctReveal: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 133 (13.9s -> 18.33s)
  const { fps } = useVideoConfig();

  const blurOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardPop = spring({
    frame: frame - 4,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  const warningPop = spring({
    frame: Math.max(0, frame - 82), // 16.6s: "وخلي بالك من آخر الفيديو!"
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(26, 8, 16, 0.62)",
        backdropFilter: "blur(22px) saturate(145%)",
        WebkitBackdropFilter: "blur(22px) saturate(145%)",
        opacity: blurOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 860,
          marginTop: -120,
          transform: `scale(${cardPop})`,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2}
          shadowColor={BRAND.deepBurgundy}
          shadowOffset={6}
          borderRadius={22}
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
            <Img
              src={staticFile("assets/instinct_ai_logo.jpg")}
              style={{
                width: 240,
                height: 240,
                borderRadius: 18,
                objectFit: "cover",
                border: `2px solid ${BRAND.inkBlack}`,
                flexShrink: 0,
              }}
            />

            <div style={{ flex: 1 }}>
              <div
                dir="ltr"
                style={{
                  display: "inline-block",
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  fontWeight: 900,
                  padding: "4px 12px",
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                NEW AI AGENT RELEASE
              </div>

              <div
                style={{
                  fontFamily: FONTS.english,
                  fontSize: 48,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                  lineHeight: 1.05,
                  marginBottom: 8,
                }}
              >
                Instinct AI
              </div>

              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 23,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                  lineHeight: 1.3,
                }}
              >
                أحدث أداة ذكاء اصطناعي بتشتغل كـ Personal Agent ينفذ مهامك اليومية!
              </div>
            </div>
          </div>

          {/* At 16.6s ("وخلي بالك من آخر الفيديو!"): Important Security Hook Banner */}
          {frame >= 80 && (
            <div
              dir="rtl"
              style={{
                marginTop: 18,
                backgroundColor: BRAND.burgundy,
                border: `2px solid ${BRAND.inkBlack}`,
                borderRadius: 14,
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${warningPop})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <ShieldLockVector size={32} color={BRAND.creamSurface} />
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 23,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  خلي بالك من تحذير مهم جداً في آخر الفيديو!
                </span>
              </div>
              <RubberStampBadge
                text="تنبيه هام"
                color={BRAND.burgundy}
                bg={BRAND.creamSurface}
              />
            </div>
          )}
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (18.33s -> 29.27s): 3D VIRTUAL CAMERA BOARD CANVAS #1
// Board 1 (18.33s - 22.43s): Instinct = Your Personal AI Agent Hub
// Board 2 (22.43s - 29.27s): Traditional AI (Gives Steps) vs Instinct Agent (Executes For You)
// ============================================================================
const Scene4VirtualCameraAgentVsChatBoards: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 328 (18.33s -> 29.27s = 10.94s)
  const { fps } = useVideoConfig();

  // At 22.43s (frame 123): 3D Camera Whip-Pan from Board 1 (0,0) to Board 2 (-2200, 0)
  const panToBoard2 = spring({
    frame: Math.max(0, frame - 122),
    fps,
    config: { damping: 15, stiffness: 115, mass: 1.05 },
  });

  const panBlur = Math.sin(panToBoard2 * Math.PI);
  const camScale = 1 - 0.11 * panBlur;
  const camX = interpolate(panToBoard2, [0, 1], [0, -2200]);
  const camRotateY = interpolate(panToBoard2, [0, 0.5, 1], [0, 14, 0]);
  const camRotateZ = interpolate(panToBoard2, [0, 0.5, 1], [0, -2.2, 0]);

  const agentSidePop = spring({
    frame: Math.max(0, frame - 220), // at 25.7s ("لأ، هو يقدر ينفذ كل ده مكانك")
    fps,
    config: { damping: 13, stiffness: 180 },
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", perspective: "1400px" }}>
      <EditorialPaperBackground
        variant="beige"
        sectionNumber="01"
        sectionLabel="INSTINCT • PERSONAL AI AGENT"
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `translate3d(${camX}px, 0px, 0px) scale(${camScale}) rotateY(${camRotateY}deg) rotateZ(${camRotateZ}deg)`,
          transformOrigin: "540px 820px",
        }}
      >
        {/* BOARD 1 (Origin 0,0): INSTINCT PERSONAL AI AGENT HUB */}
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 110,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 18,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={4}
            borderRadius={16}
            padding="16px 22px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 27,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                يعني إيه Personal AI Agent خاص بيك؟
              </span>
              <RobotNeuralVector size={36} color={BRAND.creamSurface} />
            </div>
          </NeoBrutalistCard>

          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={18}
            padding="24px 26px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                marginBottom: 20,
              }}
            >
              <Img
                src={staticFile("assets/instinct_ai_logo.jpg")}
                style={{
                  width: 170,
                  height: 170,
                  borderRadius: 16,
                  objectFit: "cover",
                  border: `2px solid ${BRAND.inkBlack}`,
                  flexShrink: 0,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 26,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    marginBottom: 8,
                  }}
                >
                  وكيل ذكي متكامل باسم{" "}
                  <span
                    style={{
                      fontFamily: FONTS.english,
                      color: BRAND.creamSurface,
                      backgroundColor: BRAND.burgundy,
                      padding: "2px 12px",
                      borderRadius: 8,
                    }}
                  >
                    Instinct
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#444",
                    lineHeight: 1.35,
                  }}
                >
                  بياخد الأمر منك بصوتك أو برسالة ويفتح المتصفح والتطبيقات وينفذ المهمة بالكامل!
                </div>
              </div>
            </div>

            <div
              dir="rtl"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 14,
              }}
            >
              {[
                { title: "يفهم هدفك", sub: "Goal Planning", bg: BRAND.warmBeige },
                { title: "يتصل بخدماتك", sub: "API & Apps", bg: BRAND.warmBeige },
                { title: "ينفذ فعلياً", sub: "Full Action", bg: "#FFE8EC" },
              ].map((step, i) => (
                <NeoBrutalistCard
                  key={i}
                  bg={step.bg}
                  borderColor={BRAND.inkBlack}
                  borderWidth={1.8}
                  shadowColor={BRAND.inkBlack}
                  shadowOffset={3}
                  borderRadius={14}
                  padding="16px"
                >
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 21,
                      fontWeight: 900,
                      color: BRAND.burgundy,
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    dir="ltr"
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      color: BRAND.inkBlack,
                      marginTop: 4,
                    }}
                  >
                    {step.sub}
                  </div>
                </NeoBrutalistCard>
              ))}
            </div>
          </NeoBrutalistCard>
        </div>

        {/* BOARD 2 (Origin +2200, 0): TRADITIONAL AI STEPS vs INSTINCT EXECUTION */}
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 2310,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 18,
          }}
        >
          {/* Traditional Chatbot Card ("بدل ما يديك خطوات تمشي عليها وتنفذها") */}
          <NeoBrutalistCard
            bg="#FFFFFF"
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={4}
            borderRadius={18}
            padding="22px 24px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 23,
                  fontWeight: 900,
                  color: "#555",
                }}
              >
                الذكاء الاصطناعي العادي (Chatbot):
              </span>
              <span
                style={{
                  backgroundColor: "#E4E6EB",
                  color: BRAND.inkBlack,
                  fontFamily: FONTS.cairo,
                  fontSize: 15,
                  fontWeight: 900,
                  padding: "3px 12px",
                  borderRadius: 999,
                }}
              >
                كلام وخطوات بس
              </span>
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 20,
                fontWeight: 800,
                color: "#444",
                backgroundColor: "#F7F8FA",
                padding: "14px 18px",
                borderRadius: 12,
                border: "1.5px dashed #BBB",
              }}
            >
              «عشان تحجز تذكرة: 1. افتح موقع الطيران 2. قارن الأسعار 3. اكتب بياناتك وادفع بنفسك...»
            </div>
          </NeoBrutalistCard>

          {/* Instinct Autonomous Execution Card ("لأ، هو يقدر ينفذ كل ده مكانك") */}
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={18}
            padding="24px 26px"
            style={{
              transform: `scale(${interpolate(agentSidePop, [0, 1], [0.96, 1.02])})`,
            }}
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 26,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                وكيل Instinct AI Agent:
              </span>
              <RubberStampBadge
                text="ينفذ مكانك!"
                color={BRAND.burgundy}
                bg={BRAND.creamSurface}
              />
            </div>

            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 23,
                fontWeight: 900,
                color: BRAND.warmBeige,
                marginBottom: 16,
              }}
            >
              يدخل بنفسه يختار الميعاد، يحجز التذكرة والمطعم، ويبعت لك التأكيد الجاهز من غير ما تتعب نفسك!
            </div>

            <div
              dir="rtl"
              style={{
                backgroundColor: BRAND.creamSurface,
                borderRadius: 14,
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: `1.8px solid ${BRAND.inkBlack}`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 20,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                مجهودك اليدوي في التنفيذ:
              </span>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 24,
                  fontWeight: 900,
                  color: "#146C43",
                }}
              >
                0% EFFORT • 100% DONE
              </span>
            </div>
          </NeoBrutalistCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (29.27s -> 39.47s): LIVE ANIMATED WHATSAPP UI EXPERIENCE + CONNECTED SERVICES
// Board 1 (29.27s - 33.2s): Authentic Animated WhatsApp Chat UI with Instinct AI Agent
//   - User sends voice note / text message on WhatsApp
//   - Typing indicator -> Live execution checklist bubbles with blue double checkmarks!
// Board 2 (33.2s - 39.47s): 3D Camera Pan to Connected Services Hub (Gmail + Google Calendar)
// ============================================================================
const Scene5AnimatedWhatsAppAndServicesBoards: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 306 (29.27s -> 39.47s = 10.2s)
  const { fps } = useVideoConfig();

  // At 33.4s (frame 124): 3D Camera Pan from WhatsApp Phone UI (0,0) to Connected Ecosystem Board (-2200, 0)
  const panToServices = spring({
    frame: Math.max(0, frame - 124),
    fps,
    config: { damping: 15, stiffness: 115, mass: 1.05 },
  });

  const panBlur = Math.sin(panToServices * Math.PI);
  const camScale = 1 - 0.1 * panBlur;
  const camX = interpolate(panToServices, [0, 1], [0, -2200]);
  const camRotateY = interpolate(panToServices, [0, 0.5, 1], [0, 14, 0]);

  // WhatsApp chat bubble animations
  const userMsgPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const voiceCallBadgePop = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const agentReply1Pop = spring({
    frame: Math.max(0, frame - 46),
    fps,
    config: { damping: 14, stiffness: 175 },
  });
  const agentReply2Pop = spring({
    frame: Math.max(0, frame - 76),
    fps,
    config: { damping: 14, stiffness: 175 },
  });

  // Connected services animations on Board 2
  const emailCleanProgress = interpolate(frame, [145, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", perspective: "1400px" }}>
      <EditorialPaperBackground
        variant="cream"
        sectionNumber="02"
        sectionLabel="WHATSAPP AI AGENT • LIVE EXPERIENCE"
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `translate3d(${camX}px, 0px, 0px) scale(${camScale}) rotateY(${camRotateY}deg)`,
          transformOrigin: "540px 820px",
        }}
      >
        {/* ================================================================
            BOARD 1 (Origin 0,0): AUTHENTIC ANIMATED WHATSAPP UI MOCKUP
            ================================================================ */}
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 110,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <NeoBrutalistCard
            bg="#EFEAE2"
            borderColor={BRAND.inkBlack}
            borderWidth={2.2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={6}
            borderRadius={24}
            padding="0px"
            style={{ overflow: "hidden" }}
          >
            {/* Official WhatsApp Dark Teal Header */}
            <div
              dir="rtl"
              style={{
                backgroundColor: "#075E54",
                padding: "16px 22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: `2px solid ${BRAND.inkBlack}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Img
                  src={staticFile("assets/instinct_ai_logo.jpg")}
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid #25D366",
                  }}
                />
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontFamily: FONTS.english,
                      fontSize: 23,
                      fontWeight: 900,
                      color: "#FFFFFF",
                    }}
                  >
                    <span>Instinct AI Agent</span>
                    <VerifiedCheckIcon size={20} color="#25D366" />
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 15,
                      fontWeight: 800,
                      color: "#A8F0C6",
                    }}
                  >
                    متصل الآن • يرد وينفذ عبر واتساب أو مكالمة صوتية
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <WhatsAppLogoVector size={38} />
              </div>
            </div>

            {/* WhatsApp Chat Wallpaper Area */}
            <div
              style={{
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                backgroundImage:
                  "radial-gradient(rgba(7, 94, 84, 0.07) 1.5px, transparent 1.5px)",
                backgroundSize: "22px 22px",
              }}
            >
              {/* Outgoing User Command Bubble (Light Green #DCF8C6) */}
              <div
                dir="rtl"
                style={{
                  alignSelf: "flex-start",
                  maxWidth: "86%",
                  backgroundColor: "#DCF8C6",
                  border: `1.8px solid ${BRAND.inkBlack}`,
                  boxShadow: "3px 3px 0px rgba(36,21,26,0.18)",
                  borderRadius: "18px 4px 18px 18px",
                  padding: "14px 18px",
                  transform: `scale(${userMsgPop})`,
                  opacity: userMsgPop,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 15,
                    fontWeight: 900,
                    color: "#075E54",
                    marginBottom: 4,
                  }}
                >
                  أنت (رسالة واتساب):
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#111B21",
                    lineHeight: 1.3,
                  }}
                >
                  «يا Instinct احجز لي تذكرة سفر لطوكيو، ونظف الإيميلات، واحجز طاولة العشاء الساعة 8!»
                </div>
                <div
                  dir="ltr"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 4,
                    marginTop: 6,
                    fontFamily: FONTS.mono,
                    fontSize: 12,
                    color: "#667781",
                  }}
                >
                  <span>09:14 AM</span>
                  <DoubleCheckReadVector size={16} color="#34B7F1" />
                </div>
              </div>

              {/* Voice Note / Call Waveform Pill */}
              {frame >= 24 && (
                <div
                  dir="rtl"
                  style={{
                    alignSelf: "flex-start",
                    backgroundColor: "#DCF8C6",
                    border: `1.8px solid ${BRAND.inkBlack}`,
                    borderRadius: 16,
                    padding: "10px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    transform: `scale(${voiceCallBadgePop})`,
                    opacity: voiceCallBadgePop,
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      backgroundColor: "#25D366",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFF",
                      fontFamily: FONTS.mono,
                      fontWeight: 900,
                      fontSize: 13,
                    }}
                  >
                    REC
                  </div>
                  {/* Animated Audio Waveform Bars */}
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    {[14, 24, 18, 28, 16, 26, 20, 12, 24, 18, 26, 15].map(
                      (h, idx) => {
                        const animH =
                          h + Math.sin(frame * 0.35 + idx * 0.9) * 6;
                        return (
                          <div
                            key={idx}
                            style={{
                              width: 4,
                              height: Math.max(6, animH),
                              backgroundColor: "#075E54",
                              borderRadius: 99,
                            }}
                          />
                        );
                      }
                    )}
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 17,
                      fontWeight: 900,
                      color: "#075E54",
                    }}
                  >
                    أمر صوتي / مكالمة مباشرة (0:12)
                  </span>
                </div>
              )}

              {/* Incoming Instinct AI Execution Bubble #1 */}
              {frame >= 44 && (
                <div
                  dir="rtl"
                  style={{
                    alignSelf: "flex-end",
                    width: "90%",
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${BRAND.inkBlack}`,
                    boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
                    borderRadius: "4px 18px 18px 18px",
                    padding: "14px 18px",
                    transform: `scale(${agentReply1Pop})`,
                    opacity: agentReply1Pop,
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
                    <span
                      style={{
                        fontFamily: FONTS.english,
                        fontSize: 16,
                        fontWeight: 900,
                        color: BRAND.burgundy,
                      }}
                    >
                      Instinct AI Agent • Auto-Executor
                    </span>
                    <span
                      dir="ltr"
                      style={{
                        backgroundColor: "#E8F8F0",
                        color: "#146C43",
                        fontFamily: FONTS.mono,
                        fontSize: 12,
                        fontWeight: 900,
                        padding: "2px 10px",
                        borderRadius: 999,
                      }}
                    >
                      EXECUTING LIVE
                    </span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        backgroundColor: "#F7F8FA",
                        border: "1.5px solid #DCDFE6",
                        borderRadius: 10,
                        padding: "10px 12px",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 17,
                          fontWeight: 900,
                          color: "#146C43",
                        }}
                      >
                        تم حجز تذكرة الطيران
                      </div>
                      <div
                        dir="ltr"
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 13,
                          fontWeight: 800,
                          color: "#555",
                        }}
                      >
                        FLIGHT JL001 • SEAT 2K
                      </div>
                    </div>

                    <div
                      style={{
                        backgroundColor: "#F7F8FA",
                        border: "1.5px solid #DCDFE6",
                        borderRadius: 10,
                        padding: "10px 12px",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 17,
                          fontWeight: 900,
                          color: "#146C43",
                        }}
                      >
                        تم حجز طاولة العشاء
                      </div>
                      <div
                        dir="ltr"
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 13,
                          fontWeight: 800,
                          color: "#555",
                        }}
                      >
                        CONFIRMED • 08:00 PM
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Incoming Instinct AI Execution Bubble #2 */}
              {frame >= 74 && (
                <div
                  dir="rtl"
                  style={{
                    alignSelf: "flex-end",
                    width: "90%",
                    backgroundColor: BRAND.burgundy,
                    border: `2px solid ${BRAND.inkBlack}`,
                    boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
                    borderRadius: "4px 18px 18px 18px",
                    padding: "12px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transform: `scale(${agentReply2Pop})`,
                    opacity: agentReply2Pop,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 20,
                      fontWeight: 900,
                      color: BRAND.creamSurface,
                    }}
                  >
                    تم أرشفة 142 إيميل مزعج وطلب مقاضي البيت!
                  </span>
                  <span
                    dir="ltr"
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 900,
                      backgroundColor: BRAND.creamSurface,
                      color: BRAND.burgundy,
                      padding: "4px 10px",
                      borderRadius: 8,
                    }}
                  >
                    ALL DONE
                  </span>
                </div>
              )}
            </div>
          </NeoBrutalistCard>
        </div>

        {/* ================================================================
            BOARD 2 (Origin +2200, 0): CONNECTED SERVICES (EMAIL & CALENDAR)
            "وكمان تقدر توصله بالخدمات زي الإيميل والـ Calendar عشان يرتب لك مواعيدك وينظم لك إيميلاتك"
            ================================================================ */}
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 2310,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={4}
            borderRadius={16}
            padding="16px 22px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 26,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                ربط مباشر مع خدماتك (Email & Calendar)
              </span>
              <CalendarVector size={34} color={BRAND.creamSurface} />
            </div>
          </NeoBrutalistCard>

          {/* Split Interactive Cards: Email Organizer + Calendar Scheduler */}
          <div
            dir="rtl"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {/* Email Inbox Zero Card */}
            <NeoBrutalistCard
              bg="#FFFFFF"
              borderColor={BRAND.inkBlack}
              borderWidth={2}
              shadowColor={BRAND.deepBurgundy}
              shadowOffset={5}
              borderRadius={18}
              padding="20px"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  تنظيم الإيميلات
                </span>
                <EmailSparkVector size={30} color={BRAND.burgundy} />
              </div>

              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 32,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                  marginBottom: 8,
                }}
              >
                {Math.round(emailCleanProgress * 100)}% CLEANED
              </div>

              <div
                style={{
                  width: "100%",
                  height: 12,
                  backgroundColor: "#EFEAE2",
                  borderRadius: 999,
                  overflow: "hidden",
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    width: `${emailCleanProgress * 100}%`,
                    height: "100%",
                    backgroundColor: "#146C43",
                  }}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {[
                  "فلترة رسائل السبام والإعلانات",
                  "تلخيص الإيميلات المهمة",
                  "الرد التلقائي على العملاء",
                ].map((txt, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: BRAND.warmBeige,
                      padding: "8px 12px",
                      borderRadius: 8,
                      fontFamily: FONTS.cairo,
                      fontSize: 16,
                      fontWeight: 800,
                      color: BRAND.inkBlack,
                    }}
                  >
                    • {txt}
                  </div>
                ))}
              </div>
            </NeoBrutalistCard>

            {/* Smart Calendar Card */}
            <NeoBrutalistCard
              bg="#FFFFFF"
              borderColor={BRAND.inkBlack}
              borderWidth={2}
              shadowColor={BRAND.deepBurgundy}
              shadowOffset={5}
              borderRadius={18}
              padding="20px"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  ترتيب الـ Calendar
                </span>
                <CalendarVector size={30} color={BRAND.burgundy} />
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {[
                  { time: "10:00 AM", title: "اجتماع الفريق التقني", bg: "#E8F8F0", fg: "#146C43" },
                  { time: "01:30 PM", title: "مراجعة الكود والمشاريع", bg: "#FFF5F6", fg: BRAND.burgundy },
                  { time: "05:00 PM", title: "رحلة الطيران المحجوزة", bg: BRAND.inkBlack, fg: BRAND.creamSurface },
                  { time: "08:00 PM", title: "حجز العشاء المؤكد", bg: BRAND.warmBeige, fg: BRAND.inkBlack },
                ].map((ev, i) => (
                  <div
                    key={i}
                    style={{
                      backgroundColor: ev.bg,
                      color: ev.fg,
                      border: `1.5px solid ${BRAND.inkBlack}`,
                      borderRadius: 10,
                      padding: "10px 12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 16,
                        fontWeight: 900,
                      }}
                    >
                      {ev.title}
                    </span>
                    <span
                      dir="ltr"
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 12,
                        fontWeight: 900,
                      }}
                    >
                      {ev.time}
                    </span>
                  </div>
                ))}
              </div>
            </NeoBrutalistCard>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (39.47s -> 42.17s): FULL-SCREEN CAMERA + ANIMATED QUESTION DIAL GRAPHIC
// "طيب إمتى تقول إنك فعلاً محتاج تستعمل الـ Agent ده؟"
// ============================================================================
const Scene6WhenDoYouNeedItVisual: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 180 } });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 110,
          right: 110,
          display: "flex",
          justifyContent: "center",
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
          borderRadius={999}
          padding="16px 32px"
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <GearLoopVector
              size={38}
              color={BRAND.creamSurface}
              rotateDeg={frame * 4}
            />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 28,
                fontWeight: 900,
                color: BRAND.creamSurface,
              }}
            >
              إمتى تحتاج تستعمل الـ AI Agent فعلياً؟
            </span>
          </div>
        </NeoBrutalistCard>
      </div>

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="left"
        label="هل هو مناسب ليومك؟"
        sublabel="المعيار الحقيقي لاستخدام الـ Agent"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 7 (42.17s -> 53.07s): 3D VIRTUAL CAMERA BOARD CANVAS #2 — REPETITIVE TASKS & TIME SAVED
// Board 1 (42.17s - 48.33s): Daily Repetitive Tasks Automation Loop
// Board 2 (48.33s - 53.07s): Manual Step-by-Step Grind vs Instant Agent Time-Saving Meter
// ============================================================================
const Scene7RepetitiveTasksToTimeSavedBoards: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 327 (42.17s -> 53.07s = 10.9s)
  const { fps } = useVideoConfig();

  const panToTimeSaved = spring({
    frame: Math.max(0, frame - 184), // at 48.3s
    fps,
    config: { damping: 15, stiffness: 115, mass: 1.05 },
  });

  const panBlur = Math.sin(panToTimeSaved * Math.PI);
  const camScale = 1 - 0.1 * panBlur;
  const camX = interpolate(panToTimeSaved, [0, 1], [0, -2200]);
  const camRotateY = interpolate(panToTimeSaved, [0, 0.5, 1], [0, 14, 0]);

  const savedHours = interpolate(frame, [195, 275], [0, 4.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", perspective: "1400px" }}>
      <EditorialPaperBackground
        variant="beige"
        sectionNumber="03"
        sectionLabel="REPETITIVE TASKS • TIME AUTOMATION"
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `translate3d(${camX}px, 0px, 0px) scale(${camScale}) rotateY(${camRotateY}deg)`,
          transformOrigin: "540px 820px",
        }}
      >
        {/* BOARD 1 (Origin 0,0): DAILY REPETITIVE TASKS */}
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 110,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={4}
            borderRadius={16}
            padding="16px 22px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 26,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                لو يومك مليان مهام متكررة (Repetitive Tasks)
              </span>
              <GearLoopVector
                size={34}
                color={BRAND.creamSurface}
                rotateDeg={frame * 3}
              />
            </div>
          </NeoBrutalistCard>

          <div
            dir="rtl"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {[
              { title: "فرز والرد على الإيميلات", status: "يتكرر كل صباح", tag: "AUTO" },
              { title: "جدولة الاجتماعات والمواعيد", status: "يتكرر يومياً", tag: "AUTO" },
              { title: "حجوزات السفر والمطاعم", status: "خطوات روتينية", tag: "AUTO" },
              { title: "تجميع التقارير والملفات", status: "استنزاف وقت", tag: "AUTO" },
            ].map((task, i) => (
              <NeoBrutalistCard
                key={i}
                bg="#FFFFFF"
                borderColor={BRAND.inkBlack}
                borderWidth={2}
                shadowColor={BRAND.deepBurgundy}
                shadowOffset={4}
                borderRadius={16}
                padding="20px"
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
                      fontSize: 15,
                      fontWeight: 800,
                      color: "#666",
                    }}
                  >
                    {task.status}
                  </span>
                  <span
                    dir="ltr"
                    style={{
                      backgroundColor: "#146C43",
                      color: "#FFF",
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 900,
                      padding: "2px 10px",
                      borderRadius: 999,
                    }}
                  >
                    {task.tag}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                  }}
                >
                  {task.title}
                </div>
              </NeoBrutalistCard>
            ))}
          </div>

          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={4}
            borderRadius={16}
            padding="18px 22px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                الـ AI Agent بيشيل عنك الروتين اليومي عشان توفر وقتك!
              </span>
              <RubberStampBadge
                text="توفير وقت"
                color={BRAND.creamSurface}
                bg={BRAND.burgundy}
              />
            </div>
          </NeoBrutalistCard>
        </div>

        {/* BOARD 2 (Origin +2200, 0): MANUAL GRIND vs TIME SAVED METER */}
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 2310,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={18}
            padding="26px"
          >
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 27,
                fontWeight: 900,
                color: BRAND.burgundy,
                marginBottom: 16,
              }}
            >
              لو بتقعد تعمل كل خطوة بإيدك كل يوم...
            </div>

            <NeoBrutalistCard
              bg={BRAND.burgundy}
              borderColor={BRAND.inkBlack}
              borderWidth={2}
              shadowColor={BRAND.inkBlack}
              shadowOffset={4}
              borderRadius={16}
              padding="22px 24px"
              style={{ marginBottom: 18 }}
            >
              <div
                dir="rtl"
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 20,
                  fontWeight: 800,
                  color: BRAND.warmBeige,
                  marginBottom: 6,
                }}
              >
                متوسط الوقت اللي بيوفره الـ AI Agent يومياً:
              </div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 56,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                +{savedHours.toFixed(1)} HOURS / DAY
              </div>
            </NeoBrutalistCard>

            <div
              dir="rtl"
              style={{
                backgroundColor: "#FFFFFF",
                border: `1.8px solid ${BRAND.inkBlack}`,
                borderRadius: 14,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                تحويل 25 خطوة يدوية يومية ⬅ إلى رسالة واحدة!
              </span>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 900,
                  backgroundColor: "#146C43",
                  color: "#FFF",
                  padding: "4px 12px",
                  borderRadius: 8,
                }}
              >
                MUST HAVE
              </span>
            </div>
          </NeoBrutalistCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 8 (53.07s -> 60.87s): BLUR OVERLAY SCENE #2 — OFFICIAL WEBSITE & INVITATION ACCESS
// Creator video continues behind a frosted glass blur overlay (`backdropFilter: blur(22px)`),
// displaying the two ways to join: 1. Official Website 2. VIP Invitation Code Ticket!
// ============================================================================
const Scene8BlurOverlaySubscriptionAndInvite: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 234 (53.07s -> 60.87s = 7.8s)
  const { fps } = useVideoConfig();

  const webCardPop = spring({
    frame: frame - 3,
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const inviteCardPop = spring({
    frame: Math.max(0, frame - 110), // at 56.75s ("أو عن طريق إن يجيلك Invitation")
    fps,
    config: { damping: 13, stiffness: 180 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(26, 8, 16, 0.58)",
        backdropFilter: "blur(22px) saturate(145%)",
        WebkitBackdropFilter: "blur(22px) saturate(145%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: 860,
          marginTop: -120,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {/* Way 1: Official Website Subscription */}
        <div
          style={{
            transform: `scale(${webCardPop})`,
            opacity: webCardPop,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={20}
            padding="22px 24px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 25,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                طريقة الاشتراك #1: الـ Website الرسمي
              </span>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  fontWeight: 900,
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  padding: "4px 12px",
                  borderRadius: 999,
                }}
              >
                OFFICIAL PORTAL
              </span>
            </div>

            <div
              dir="ltr"
              style={{
                backgroundColor: BRAND.inkBlack,
                color: BRAND.creamSurface,
                borderRadius: 12,
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 900,
              }}
            >
              <span>https://instinct.ai/agent-access</span>
              <span
                style={{
                  backgroundColor: "#146C43",
                  color: "#FFF",
                  fontSize: 13,
                  padding: "4px 10px",
                  borderRadius: 6,
                }}
              >
                JOIN WAITLIST
              </span>
            </div>
          </NeoBrutalistCard>
        </div>

        {/* Way 2: VIP Invitation Ticket (appears at 56.75s) */}
        {frame >= 108 && (
          <div
            style={{
              transform: `scale(${inviteCardPop})`,
              opacity: inviteCardPop,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.burgundy}
              borderColor={BRAND.creamSurface}
              borderWidth={2}
              shadowColor={BRAND.inkBlack}
              shadowOffset={6}
              borderRadius={20}
              padding="22px 24px"
            >
              <div
                dir="rtl"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 25,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  طريقة الاشتراك #2: كود دعوة (Invitation)
                </span>
                <RubberStampBadge
                  text="دخول فوري"
                  color={BRAND.burgundy}
                  bg={BRAND.creamSurface}
                />
              </div>

              <div
                dir="rtl"
                style={{
                  backgroundColor: "rgba(255,249,242,0.12)",
                  border: `1.8px dashed ${BRAND.creamSurface}`,
                  borderRadius: 14,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 21,
                    fontWeight: 800,
                    color: BRAND.warmBeige,
                  }}
                >
                  دعوة خاصة لتفعيل الـ Personal AI Agent
                </span>
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  INVITE-KEY // VIP
                </span>
              </div>
            </NeoBrutalistCard>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 9 (60.87s -> 69.70s): 3D VIRTUAL CAMERA BOARD CANVAS #3 — SECURITY & ACCESS PERMISSIONS WARNING
// "بس وأنت بتستعمله عايزك تخلي بالك إنك بتدي له Access على كل البيانات الشخصية بتاعتك والأكونتات بتاعتك ولازم تراجع كل Access بتديه ليه قبل ما توافق عليه!"
// ============================================================================
const Scene9SecurityPermissionsWarningBoard: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 265 (60.87s -> 69.70s = 8.83s)
  const { fps } = useVideoConfig();

  // At 66.4s (frame 166): 3D Camera Push-In & Tilt onto the Permission Review Toggles
  const camFocusReview = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 14, stiffness: 125 },
  });

  const camScale = 1 + interpolate(camFocusReview, [0, 1], [0, 0.06]);
  const camY = interpolate(camFocusReview, [0, 1], [0, -55]);
  const camRotateX = interpolate(camFocusReview, [0, 1], [0, 4]);

  const permissions = [
    {
      name: "قراءة وإرسال الإيميلات الشخصية (Full Email Access)",
      risk: "صلاحية حساسة",
      approved: true,
    },
    {
      name: "تعديل جدول المواعيد وجهات الاتصال (Calendar & Contacts)",
      risk: "صلاحية متوسطة",
      approved: true,
    },
    {
      name: "الدخول للحسابات البنكية وكروت الدفع (Payment Cards)",
      risk: "خطر عالي - راجع قبل الموافقة!",
      approved: false,
    },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden", perspective: "1400px" }}>
      <EditorialPaperBackground
        variant="cream"
        sectionNumber="04"
        sectionLabel="DATA PRIVACY • ACCESS PERMISSIONS WARNING"
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `translate3d(0px, ${camY}px, 0px) scale(${camScale}) rotateX(${camRotateX}deg)`,
          transformOrigin: "540px 820px",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 110,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={18}
            padding="18px 22px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <ShieldLockVector size={38} color={BRAND.creamSurface} />
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 26,
                      fontWeight: 900,
                      color: BRAND.creamSurface,
                    }}
                  >
                    تحذير أمني خطير قبل التفعيل!
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 17,
                      fontWeight: 800,
                      color: BRAND.warmBeige,
                    }}
                  >
                    الـ Agent بيطلب Access على بياناتك وأكونتاتك الشخصية
                  </div>
                </div>
              </div>
              <RubberStampBadge
                text="راجع الصلاحيات"
                color={BRAND.burgundy}
                bg={BRAND.creamSurface}
              />
            </div>
          </NeoBrutalistCard>

          <NeoBrutalistCard
            bg="#FFFFFF"
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={18}
            padding="22px 24px"
          >
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 21,
                fontWeight: 900,
                color: BRAND.inkBlack,
                marginBottom: 14,
              }}
            >
              نافذة مراجعة الصلاحيات (Access Permissions Matrix):
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {permissions.map((perm, i) => (
                <div
                  key={i}
                  dir="rtl"
                  style={{
                    backgroundColor: perm.approved ? "#F7F8FA" : "#FFF5F6",
                    border: `2px solid ${
                      perm.approved ? BRAND.inkBlack : BRAND.burgundy
                    }`,
                    borderRadius: 14,
                    padding: "14px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 19,
                        fontWeight: 900,
                        color: BRAND.inkBlack,
                      }}
                    >
                      {perm.name}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 15,
                        fontWeight: 800,
                        color: perm.approved ? "#666" : BRAND.burgundy,
                        marginTop: 2,
                      }}
                    >
                      {perm.risk}
                    </div>
                  </div>

                  <div
                    dir="ltr"
                    style={{
                      backgroundColor: perm.approved
                        ? "#146C43"
                        : BRAND.burgundy,
                      color: "#FFFFFF",
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 900,
                      padding: "6px 14px",
                      borderRadius: 999,
                    }}
                  >
                    {perm.approved ? "ALLOW" : "BLOCK / REVIEW"}
                  </div>
                </div>
              ))}
            </div>

            <div
              dir="rtl"
              style={{
                marginTop: 16,
                backgroundColor: BRAND.warmBeige,
                border: `1.8px solid ${BRAND.inkBlack}`,
                borderRadius: 12,
                padding: "12px 18px",
                fontFamily: FONTS.cairo,
                fontSize: 20,
                fontWeight: 900,
                color: BRAND.burgundy,
                textAlign: "center",
              }}
            >
              القاعدة الذهبية: راجع كل Access بتديه للـ Agent قبل ما تدوس موافق!
            </div>
          </NeoBrutalistCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 10 (69.70s -> 75.40s): FULL-SCREEN CAMERA OUTRO + GRAPHICAL SPLIT VERDICT
// "وده الفرق ما بين AI بيجاوب على الأسئلتك و Agent بيشتغل مكانك، وبس سلام!"
// ============================================================================
const Scene10OutroVerdictOverlay: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame(); // 0 to 171 (69.7s -> 75.4s)
  const { fps } = useVideoConfig();

  const leftPop = spring({
    frame: frame - 2,
    fps,
    config: { damping: 14, stiffness: 175 },
  });
  const rightPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 175 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 245,
          left: 110,
          right: 110,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
        }}
      >
        <div
          style={{
            transform: `scale(${leftPop}) rotate(-1.5deg)`,
            opacity: leftPop,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={4}
            borderRadius={18}
            padding="18px"
          >
            <div
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 900,
                color: "#666",
                marginBottom: 4,
              }}
            >
              STANDARD AI CHATBOT
            </div>
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 25,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              AI بيجاوب على أسئلتك
            </div>
          </NeoBrutalistCard>
        </div>

        <div
          style={{
            transform: `scale(${rightPop}) rotate(1.5deg)`,
            opacity: rightPop,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.creamSurface}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={18}
            padding="18px"
          >
            <div
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 900,
                color: BRAND.warmBeige,
                marginBottom: 4,
              }}
            >
              AUTONOMOUS AI AGENT
            </div>
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 25,
                fontWeight: 900,
                color: BRAND.creamSurface,
              }}
            >
              Agent بيشتغل مكانك!
            </div>
          </NeoBrutalistCard>
        </div>
      </div>

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="right"
        label="محمد سلامة"
        sublabel="@devmohamed7salama"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// PERSISTENT TOP EDITORIAL MASTHEAD (Horizontally Centered left: 110, right: 110)
// ============================================================================
const SafeTopEditorialMasthead: React.FC = () => {
  return (
    <div
      dir="ltr"
      style={{
        position: "absolute",
        top: 150,
        left: 110,
        right: 110,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 75,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          backgroundColor: BRAND.creamSurface,
          padding: "4px 12px 4px 6px",
          borderRadius: 999,
          border: `1.8px solid ${BRAND.inkBlack}`,
          boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
        }}
      >
        <span
          style={{
            backgroundColor: BRAND.burgundy,
            color: BRAND.creamSurface,
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 900,
            padding: "2px 9px",
            borderRadius: 999,
          }}
        >
          #05
        </span>
        <span
          style={{
            fontFamily: FONTS.english,
            fontSize: 14,
            fontWeight: 800,
            color: BRAND.burgundy,
          }}
        >
          MOHAMED SALAMA
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          backgroundColor: BRAND.creamSurface,
          padding: "4px 12px",
          borderRadius: 999,
          border: `1.8px solid ${BRAND.inkBlack}`,
          boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
        }}
      >
        <BrandCrownIcon size={17} color={BRAND.burgundy} />
        <span
          style={{
            fontFamily: FONTS.english,
            fontSize: 14,
            fontWeight: 800,
            color: BRAND.burgundy,
          }}
        >
          @devmohamed7salama
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// MASTER COMPOSITION: VID 5 (INSTINCT PERSONAL AI AGENT & WHATSAPP AUTOMATION)
// Duration: 75.40s (2262 frames @ 30fps, 1080x1920)
// ============================================================================
// ============================================================================
// VID 5 REELS THUMBNAIL (1080x1920): 100% REAL FACE CUTOUT + REAL INSTINCT LOGO
// ============================================================================
export const InstinctReelsThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F3E6D5",
        overflow: "hidden",
      }}
    >
      <GlobalBrandStyles />

      {/* 1. Signature Editorial Grid Background (Matching Profile Reels Grid) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(128, 0, 32, 0.055) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, rgba(128, 0, 32, 0.055) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "54px 54px",
        }}
      />

      {/* Top-Left 3x3 Burgundy Dots */}
      <div
        style={{
          position: "absolute",
          top: 56,
          left: 44,
          display: "grid",
          gridTemplateColumns: "repeat(3, 18px)",
          gap: 14,
        }}
      >
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 18,
              height: 18,
              borderRadius: "50%",
              backgroundColor: "#6B1028",
            }}
          />
        ))}
      </div>

      {/* Top-Right Dusty Rose Quarter Circle & Outline */}
      <svg
        width="340"
        height="260"
        viewBox="0 0 340 260"
        style={{ position: "absolute", top: 0, right: 0 }}
      >
        <path
          d="M 85 0 C 95 130, 200 220, 340 230 L 340 0 Z"
          fill="#D4A6AA"
          opacity="0.72"
        />
        <path
          d="M 65 0 C 78 145, 195 240, 340 250"
          fill="none"
          stroke="#6B1028"
          strokeWidth="3.5"
        />
      </svg>

      {/* Bottom-Left Deep Burgundy Quarter Circle & Dotted Arc */}
      <svg
        width="320"
        height="360"
        viewBox="0 0 320 360"
        style={{ position: "absolute", bottom: 0, left: 0 }}
      >
        <path
          d="M 0 90 C 145 105, 240 215, 255 360 L 0 360 Z"
          fill="#6B1028"
        />
        <path
          d="M 0 55 C 165 72, 275 200, 290 360"
          fill="none"
          stroke="#6B1028"
          strokeWidth="3"
        />
      </svg>

      {/* Subtle Floating Code Brackets </> */}
      {[
        { top: 365, right: 32, size: 32 },
        { top: 775, left: 42, size: 34 },
        { top: 1295, left: 72, size: 36 },
      ].map((b, idx) => (
        <div
          key={idx}
          dir="ltr"
          style={{
            position: "absolute",
            top: b.top,
            left: b.left,
            right: b.right,
            fontFamily: FONTS.mono,
            fontSize: b.size,
            fontWeight: 900,
            color: "rgba(128, 0, 32, 0.25)",
          }}
        >
          {"</>"}
        </div>
      ))}

      {/* ====================================================================
          2. TOP 3-TIER BRUSH & TORN-PAPER ARABIC HEADLINE
          ==================================================================== */}
      <div
        style={{
          position: "absolute",
          top: 265,
          left: 85,
          right: 85,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: "rotate(-3.2deg)",
          zIndex: 20,
        }}
      >
        {/* Top Burgundy Brush Strip */}
        <div
          dir="rtl"
          style={{
            backgroundColor: "#6B1028",
            padding: "18px 46px 26px 46px",
            borderRadius: "28px 24px 18px 22px",
            boxShadow: "0 10px 24px rgba(36, 21, 26, 0.18)",
            width: "92%",
            textAlign: "center",
            border: "2.5px solid #24151A",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 66,
              fontWeight: 900,
              color: "#FFF9F2",
              lineHeight: 1.15,
            }}
          >
            ابعتله رسالة واتساب...
          </span>
        </div>

        {/* Middle Cream Torn-Paper Strip with Masking Tape */}
        <div
          dir="rtl"
          style={{
            position: "relative",
            backgroundColor: "#FFF9F2",
            padding: "18px 36px 22px 36px",
            borderRadius: 16,
            boxShadow: "0 12px 28px rgba(36, 21, 26, 0.18)",
            width: "98%",
            textAlign: "center",
            marginTop: -12,
            border: "2.5px solid #24151A",
            zIndex: 3,
          }}
        >
          {/* Masking Tape Accents */}
          <div
            style={{
              position: "absolute",
              top: -14,
              right: 22,
              width: 72,
              height: 28,
              backgroundColor: "rgba(231, 201, 185, 0.82)",
              transform: "rotate(6deg)",
              border: "1.5px solid rgba(36,21,26,0.25)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -12,
              left: 18,
              width: 68,
              height: 26,
              backgroundColor: "rgba(231, 201, 185, 0.82)",
              transform: "rotate(-8deg)",
              border: "1.5px solid rgba(36,21,26,0.25)",
            }}
          />

          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 52,
              fontWeight: 900,
              color: "#6B1028",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
            }}
          >
            وهو ينفذ كل مهامك مكانك؟!
          </span>

          {/* Hand-drawn Burgundy Underline */}
          <div
            style={{
              width: "72%",
              height: 7,
              backgroundColor: "#6B1028",
              borderRadius: 99,
              margin: "8px auto 0 auto",
            }}
          />
        </div>

        {/* Bottom Burgundy Brush Strip */}
        <div
          dir="rtl"
          style={{
            backgroundColor: "#6B1028",
            padding: "16px 38px 18px 38px",
            borderRadius: "16px 18px 26px 24px",
            boxShadow: "0 10px 24px rgba(36, 21, 26, 0.2)",
            width: "88%",
            textAlign: "center",
            marginTop: -8,
            border: "2.5px solid #24151A",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 44,
              fontWeight: 900,
              color: "#FFF9F2",
            }}
          >
            أقوى{" "}
            <span style={{ fontFamily: FONTS.english, fontWeight: 900 }}>
              Personal AI Agent
            </span>{" "}
            نزل!
          </span>
        </div>
      </div>

      {/* ====================================================================
          3. LEFT SIDE: CASCADING 3D UI STACK (WHATSAPP + REAL INSTINCT LOGO + TASKS)
          ==================================================================== */}
      <div
        style={{
          position: "absolute",
          top: 785,
          left: 44,
          width: 495,
          display: "flex",
          flexDirection: "column",
          gap: 15,
          zIndex: 35,
        }}
      >
        {/* Card 1: Animated WhatsApp Voice Command Card */}
        <div
          style={{
            transform: "rotate(-4.5deg)",
            backgroundColor: "#FFFFFF",
            border: "3px solid #24151A",
            boxShadow: "7px 7px 0px #24151A",
            borderRadius: 22,
            padding: "16px 20px",
          }}
        >
          <div
            dir="ltr"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <WhatsAppLogoVector size={52} />
            {/* Voice Waveform Bars */}
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              {[16, 28, 38, 22, 42, 30, 18, 36, 44, 24, 34, 20, 38, 26, 16].map(
                (h, i) => (
                  <div
                    key={i}
                    style={{
                      width: 5,
                      height: h,
                      borderRadius: 99,
                      backgroundColor: i < 11 ? "#1877F2" : "#B0BEC5",
                    }}
                  />
                )
              )}
            </div>
            <DoubleCheckReadVector size={28} color="#1877F2" />
          </div>
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 25,
              fontWeight: 900,
              color: "#24151A",
              textAlign: "center",
            }}
          >
            «احجز طيران + مطعم + نظف الإيميل»
          </div>
        </div>

        {/* Card 2: REAL OFFICIAL INSTINCT LOGO & BRAND CARD (from instinct.com!) */}
        <div
          style={{
            transform: "rotate(-3.5deg)",
            backgroundColor: "#F4F0EA",
            border: "3.5px solid #24151A",
            boxShadow: "8px 8px 0px #51091F",
            borderRadius: 24,
            padding: "16px 22px",
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 115,
              height: 135,
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              border: "2px solid #24151A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 8,
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile("assets/instinct_stickman.png")}
              style={{
                height: "100%",
                width: "100%",
                objectFit: "contain",
              }}
            />
          </div>

          <div style={{ flex: 1 }}>
            <div
              dir="ltr"
              style={{
                display: "inline-block",
                backgroundColor: "#6B1028",
                color: "#FFF9F2",
                fontFamily: FONTS.mono,
                fontSize: 12,
                fontWeight: 900,
                padding: "3px 10px",
                borderRadius: 999,
                marginBottom: 6,
              }}
            >
              OFFICIAL AI AGENT
            </div>
            <div
              dir="ltr"
              style={{
                fontFamily: "Georgia, serif",
                fontSize: 54,
                fontWeight: 700,
                color: "#141413",
                lineHeight: 1.0,
                letterSpacing: -1,
              }}
            >
              Instinct
            </div>
            <div
              dir="ltr"
              style={{
                fontFamily: FONTS.english,
                fontSize: 16,
                fontWeight: 700,
                color: "#4A4845",
                marginTop: 4,
              }}
            >
              A Personal Assistant for everyday life.
            </div>
          </div>
        </div>

        {/* 3 Completed Task Pills + Security Warning Pill */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 11,
            paddingLeft: 18,
          }}
        >
          {[
            {
              text: "حجز تذكرة السفر",
              bg: "#1B3B2B",
              border: "#25D366",
              icon: <AirplaneTicketVector size={24} color="#FFF" />,
            },
            {
              text: "تنظيف الـ Inbox والـ Calendar",
              bg: "#1F242D",
              border: "#FFF9F2",
              icon: <EmailSparkVector size={24} color="#FFF" />,
            },
            {
              text: "حجز المطعم وطلبات البيت",
              bg: "#1B3B2B",
              border: "#25D366",
              icon: <RestaurantPlateVector size={24} color="#FFF" />,
            },
          ].map((pill, i) => (
            <div
              key={i}
              dir="rtl"
              style={{
                alignSelf: "flex-start",
                transform: "rotate(-3.5deg)",
                backgroundColor: pill.bg,
                border: `2.5px solid ${pill.border}`,
                boxShadow: "4px 4px 0px #24151A",
                borderRadius: 999,
                padding: "8px 20px",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {pill.icon}
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 23,
                  fontWeight: 900,
                  color: "#FFFFFF",
                }}
              >
                {pill.text}
              </span>
            </div>
          ))}

          {/* Security Warning Pill */}
          <div
            dir="rtl"
            style={{
              alignSelf: "flex-start",
              transform: "rotate(-3.5deg)",
              backgroundColor: "#6B1028",
              border: "2.5px solid #FFF9F2",
              boxShadow: "5px 5px 0px #24151A",
              borderRadius: 999,
              padding: "10px 22px",
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginTop: 4,
            }}
          >
            <ShieldLockVector size={26} color="#FFD166" />
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 24,
                fontWeight: 900,
                color: "#FFF9F2",
              }}
            >
              بس خلي بالك من الـ Access!
            </span>
          </div>
        </div>
      </div>

      {/* ====================================================================
          4. LOWER-RIGHT FOREGROUND: 100% REAL PHOTO CUTOUT OF MOHAMED SALAMA
          ==================================================================== */}
      <div
        style={{
          position: "absolute",
          bottom: -55,
          right: -135,
          width: 920,
          height: 1360,
          zIndex: 30,
          filter: "drop-shadow(-10px 12px 24px rgba(36, 21, 26, 0.25))",
        }}
      >
        <Img
          src={staticFile("assets/vid5_real_mohamed_cutout.png")}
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

export const InstinctAiAgentMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const track = getTrackedPointAtTime(t);

  // Full-Screen 3D Board Canvases (where camera video is hidden, opacity 0):
  // - Scene 4: 18.33s -> 29.27s (Personal AI Agent vs Traditional AI Steps)
  // - Scene 5: 29.27s -> 39.47s (Live Animated WhatsApp UI + Connected Email & Calendar)
  // - Scene 7: 42.17s -> 53.07s (Daily Repetitive Tasks Loop + Time Saved Meter)
  // - Scene 9: 60.87s -> 69.70s (Security & Access Permissions Matrix)
  // Note: During Blur Overlay Scenes (13.9s..18.33s and 53.07s..60.87s), the camera video stays visible (opacity: 1) so the frosted glass backdrop-filter blurs the live creator footage!
  const isFullMotionCanvas =
    (t >= 18.33 && t < 39.47) ||
    (t >= 42.17 && t < 53.07) ||
    (t >= 60.87 && t < 69.7);

  // Always >= 1.00 (1.00 to 1.032) so the video NEVER zooms out below 1.0 and NEVER shows white/beige borders!
  const camZoom = 1.016 + Math.sin(t * 1.1) * 0.016;

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.inkBlack, overflow: "hidden" }}>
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
          src={staticFile("vid5_master.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Persistent Top Masthead inside Symmetric Safe Area (on full-screen camera & blur overlay shots) */}
      {!isFullMotionCanvas && <SafeTopEditorialMasthead />}

      {/* SCENE 1 (0.0s -> 10.07s): Hook — 4 Orbiting Graphical Task Badges + Real Morning Desk Proof Photo */}
      <Sequence from={0} durationInFrames={302}>
        <Scene1HookOrbitingVisuals track={track} />
      </Sequence>

      {/* SCENE 2 (10.07s -> 13.90s): Graphical Comparison Badges (24/7 Executor vs AI Tool) */}
      <Sequence from={302} durationInFrames={115}>
        <Scene2WorkerVsToolVisuals track={track} />
      </Sequence>

      {/* SCENE 3 (13.90s -> 18.33s): Frosted Glass Blur Overlay #1 — Instinct AI 3D Neural Core Reveal */}
      <Sequence from={417} durationInFrames={133}>
        <Scene3BlurOverlayInstinctReveal />
      </Sequence>

      {/* SCENE 4 (18.33s -> 29.27s): 3D Camera Board Canvas #1 (Personal AI Agent Hub -> Steps vs Execution) */}
      <Sequence from={550} durationInFrames={328}>
        <Scene4VirtualCameraAgentVsChatBoards />
      </Sequence>

      {/* SCENE 5 (29.27s -> 39.47s): Live Animated WhatsApp UI Experience -> 3D Pan to Email & Calendar */}
      <Sequence from={878} durationInFrames={306}>
        <Scene5AnimatedWhatsAppAndServicesBoards />
      </Sequence>

      {/* SCENE 6 (39.47s -> 42.17s): Full-Screen Camera + Animated Gear Pill ("إمتى تحتاج تستعمله؟") */}
      <Sequence from={1184} durationInFrames={81}>
        <Scene6WhenDoYouNeedItVisual track={track} />
      </Sequence>

      {/* SCENE 7 (42.17s -> 53.07s): 3D Camera Board Canvas #2 (Repetitive Tasks -> +4.5 Hours Saved Meter) */}
      <Sequence from={1265} durationInFrames={327}>
        <Scene7RepetitiveTasksToTimeSavedBoards />
      </Sequence>

      {/* SCENE 8 (53.07s -> 60.87s): Frosted Glass Blur Overlay #2 — Official Website & VIP Invitation Access */}
      <Sequence from={1592} durationInFrames={234}>
        <Scene8BlurOverlaySubscriptionAndInvite />
      </Sequence>

      {/* SCENE 9 (60.87s -> 69.70s): 3D Camera Board Canvas #3 — Security & Data Access Permissions Matrix */}
      <Sequence from={1826} durationInFrames={265}>
        <Scene9SecurityPermissionsWarningBoard />
      </Sequence>

      {/* SCENE 10 (69.70s -> 75.40s): Full-Screen Camera Outro + Split Verdict Badges */}
      <Sequence from={2091} durationInFrames={171}>
        <Scene10OutroVerdictOverlay track={track} />
      </Sequence>

      {/* Cinematic Bottom Black Fade & Bottom-Left / Bottom-Right Corner Vignette */}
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

      {/* Multi-Layered Brand Wave Transitions ONLY when entering/exiting board canvases or on camera jump cuts */}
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
          STUDIO SFX LAYER (Swoosh Waves + 3D Camera Whooshes + WhatsApp Pops + Stamps)
          ================================================================== */}
      {WAVE_TRANSITION_TIMES.map((cutSec, i) => (
        <Sequence
          key={`wave-sfx-${i}`}
          from={Math.max(0, Math.round((cutSec - 0.16) * fps))}
          durationInFrames={22}
        >
          <Audio src={staticFile("sfx/swoosh_wave.wav")} volume={0.34} />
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

      {[2.5, 4.0, 5.4, 6.7, 7.8, 10.2, 12.0, 14.0, 29.5, 30.2, 30.8, 31.8, 39.6, 53.2, 56.8, 69.8].map(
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

      {[16.6, 25.8, 46.5, 56.9, 61.2].map((stampSec, i) => (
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
