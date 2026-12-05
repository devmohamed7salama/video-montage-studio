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
import captionsData from "../../public/vid4_captions.json";
import trackingData from "../../public/vid4_tracking.json";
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

// ONLY trigger Brand Wave Transitions when switching to/from full-screen camera or on camera jump cuts!
// ZERO wave transitions while a 3D Board Canvas is active!
// Board canvases rely 100% on 3D Virtual Camera Movements (Pan, Tilt, Orbit, Zoom).
const WAVE_TRANSITION_TIMES = [
  5.7,   // Enter Board Canvas 1 (FB Post & CPA)
  25.5,  // Return to Full-Screen Camera (25.5s -> 31.07s)
  28.33, // Jump cut while on Full-Screen Camera
  31.07, // Enter Board Canvas 2 (Messenger Chat Flood)
  44.07, // Return to Full-Screen Camera (44.07s -> 55.90s)
  45.83, // Jump cut while on Full-Screen Camera
  51.87, // Jump cut while on Full-Screen Camera
  55.88, // Enter Board Canvas 3 (Website Storefront & Admin Dashboard)
  81.3,  // Return to Full-Screen Camera (81.3s -> 94.7s)
  89.03, // Jump cut while on Full-Screen Camera
];

// All 3D Camera Move timestamps inside the Board Canvases (for Whoosh SFX)
const CAMERA_3D_PAN_TIMES = [
  10.7,  // 3D Camera Tilt/Zoom to Illusion Verdict on Board 1
  12.4,  // 3D Camera Whip-Pan from Board 1 (FB Comment) to Board 2 (CPA Official Post)
  19.5,  // 3D Camera Push-In & Angle Shift on Legal Violation Box inside Board 2
  21.3,  // 3D Camera Pan from Board 2 (CPA Post) to Board 3 (500,000 EGP Penalty Meter)
  38.05, // 3D Camera Whip-Pan from Board A (Customer Questions) to Board B (Team Burnout)
  61.0,  // 3D Camera Pan from Board 1A (Link & Goodbye Chat) to Board 1B (Live Storefront UI)
  66.15, // 3D Camera Close-Up Orbit on Direct Website Checkout Button
  67.95, // 3D Camera Whip-Pan to Board 2 (Admin Dashboard Overview)
  73.68, // 3D Camera Pan to Board 3 (Products CRUD: Add / Edit / Delete)
  77.75, // 3D Camera Pan to Board 4 (Live Orders Manager: Confirm / Cancel)
];

// ============================================================================
// SMOOTH INTERPOLATED CAMERA TRACKER (After Effects 2D/3D Null Object Tracker)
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
// REAL VECTOR SOCIAL, E-COMMERCE & LEGAL ICONS (ZERO EMOJIS)
// ============================================================================
const VerifiedCheckIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = "#1877F2",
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

const FacebookLogoVector: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <circle cx="18" cy="18" r="18" fill="#1877F2" />
    <path
      d="M23.5 23.2L24.3 18H19.4V14.6C19.4 13.2 20.1 11.8 22.3 11.8H24.5V7.4C24.5 7.4 22.5 7 20.6 7C16.6 7 14 9.4 14 13.8V18H9.6V23.2H14V35.8C14.9 35.9 15.8 36 16.7 36C17.6 36 18.5 35.9 19.4 35.8V23.2H23.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

const MessengerIconVector: React.FC<{ size?: number; color?: string }> = ({
  size = 34,
  color = "#0084FF",
}) => (
  <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
    <circle
      cx="18"
      cy="18"
      r="16.5"
      fill={color === "#FFFFFF" ? "#1877F2" : color}
    />
    <path
      d="M18 8C12.2 8 7.5 12.3 7.5 17.6C7.5 20.6 9 23.3 11.4 25V29L15.1 27C16 27.2 17 27.3 18 27.3C23.8 27.3 28.5 23 28.5 17.7C28.5 12.3 23.8 8 18 8ZM19.1 20.9L16.4 18L11.2 20.9L16.9 14.8L19.7 17.7L24.8 14.8L19.1 20.9Z"
      fill="#FFFFFF"
    />
  </svg>
);

const GlobeIconVector: React.FC<{ size?: number; color?: string }> = ({
  size = 26,
  color = "#65676B",
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
    <ellipse cx="12" cy="12" rx="4.2" ry="9" stroke={color} strokeWidth="2" />
    <line x1="3.5" y1="9" x2="20.5" y2="9" stroke={color} strokeWidth="2" />
    <line x1="3.5" y1="15" x2="20.5" y2="15" stroke={color} strokeWidth="2" />
  </svg>
);

const GavelLegalVector: React.FC<{ size?: number; color?: string }> = ({
  size = 38,
  color = BRAND.burgundy,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M14 4L20 10M11.5 6.5L17.5 12.5M6 12L12 18M3 21L10 14M2 22H12"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ShoppingBagVector: React.FC<{ size?: number; color?: string }> = ({
  size = 32,
  color = BRAND.creamSurface,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M6 2L3 6V20C3 21.1 3.9 22 5 22H19C20.1 22 21 21.1 21 20V6L18 2H6Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M3 6H21" stroke={color} strokeWidth="2.2" />
    <path
      d="M16 10C16 12.2 14.2 14 12 14C9.8 14 8 12.2 8 10"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

// ============================================================================
// SLEEK REFINED TRACKED HUD CALLOUT (Thin 2px border, 4px shadow offset)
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
// MULTI-LAYERED BRAND WAVE TRANSITION OVERLAY (After Effects Liquid Wave Wipe)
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
// SCENE 1 (0.0s -> 5.7s): FULL-SCREEN HOOK — 500,000 EGP ONLINE SELLING MISTAKE
// ============================================================================
const SceneHookHalfMillionOverlay: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({
    frame: frame - 3,
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const counterSpring = spring({
    frame: Math.max(0, frame - 85),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const fineValue = Math.round(
    interpolate(frame, [85, 145], [0, 500000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 110,
          right: 110,
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-80, 0])}px) scale(${interpolate(headerSpring, [0, 1], [0.92, 1])})`,
          opacity: headerSpring,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2}
          shadowColor={BRAND.deepBurgundy}
          shadowOffset={5}
          borderRadius={18}
          padding="18px 22px"
          tapeTop
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <GavelLegalVector size={28} color={BRAND.burgundy} />
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 20,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                تحذير قانوني للتجارة الإلكترونية
              </span>
            </div>
            <span
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 800,
                color: BRAND.creamSurface,
                backgroundColor: BRAND.burgundy,
                padding: "3px 10px",
                borderRadius: 999,
              }}
            >
              LAW 181/2018
            </span>
          </div>

          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 32,
              fontWeight: 900,
              color: BRAND.inkBlack,
              lineHeight: 1.25,
            }}
          >
            بتبيع أونلاين؟ غلطة صغيرة تكلفك{" "}
            <span
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 40,
                color: BRAND.creamSurface,
                backgroundColor: BRAND.burgundy,
                padding: "2px 14px",
                borderRadius: 10,
                display: "inline-block",
              }}
            >
              نص مليون جنيه!
            </span>
          </div>
        </NeoBrutalistCard>
      </div>

      {frame >= 82 && (
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 110,
            right: 110,
            transform: `scale(${counterSpring})`,
            opacity: counterSpring,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.creamSurface}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={16}
            padding="14px 20px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 18,
                    fontWeight: 800,
                    color: BRAND.warmBeige,
                  }}
                >
                  الحد الأقصى للغرامة القانونية:
                </div>
                <div
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 36,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  {fineValue.toLocaleString("en-US")} EGP
                </div>
              </div>
              <Img
                src={staticFile("assets/cpa_logo_real.png")}
                style={{
                  height: 62,
                  width: 138,
                  objectFit: "contain",
                  backgroundColor: "#FFFFFF",
                  padding: "6px 10px",
                  borderRadius: 10,
                  border: `1.5px solid ${BRAND.inkBlack}`,
                }}
              />
            </div>
          </NeoBrutalistCard>
        </div>
      )}

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="left"
        label="فخ البيع أونلاين"
        sublabel="قانون حماية المستهلك المصري"
        codeTag="E-COMMERCE // ALERT"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (5.7s -> 25.5s): 3D VIRTUAL CAMERA CANVAS PANNING ACROSS 3 BOARDS!
// ZERO Wave transitions here! Pure 3D After-Effects Camera Transitions:
// - 5.7s -> 10.7s (frame 0..150): Board 1 (Facebook Post & Comment Reply "السعر على الخاص")
// - 10.7s -> 12.4s (frame 150..201): 3D Camera Tilt & Zoom-In to Bottom Verdict Card ("يبقى أنت كده بتزود المبيعات!")
// - 12.4s -> 19.5s (frame 201..414): 3D Camera Whip-Pan to Board 2 (CPA Logo & Official Facebook Warning Post)
// - 19.5s -> 21.3s (frame 414..468): 3D Camera Push-In & 3D Orbit on "مخالفة قانونية صريحة" inside Board 2
// - 21.3s -> 25.5s (frame 468..594): 3D Camera Pan to Board 3 (500,000 EGP Penalty Meter & Legal Comparison)
// ============================================================================
const SceneVirtualCameraFacebookToCpaBoards: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 594 (5.7s -> 25.5s = 19.8s)
  const { fps } = useVideoConfig();

  // 1) At 10.7s (frame 150): 3D Camera Focus & Tilt onto the Sales Illusion Verdict Card at the bottom of Board 1
  const camFocusIllusion = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // 2) At 12.4s (frame 201): 3D Camera Whip-Pan from Board 1 (0,0) to Board 2 (-2200, 0)
  const panToBoard2 = spring({
    frame: Math.max(0, frame - 200),
    fps,
    config: { damping: 15, stiffness: 110, mass: 1.05 },
  });

  // 3) At 19.5s (frame 414): 3D Camera Close-Up Orbit on "والسعر على الخاص مخالفة قانونية" inside Board 2
  const camFocusViolation = spring({
    frame: Math.max(0, frame - 412),
    fps,
    config: { damping: 14, stiffness: 125 },
  });

  // 4) At 21.3s (frame 468): 3D Camera Pan from Board 2 (-2200, 0) to Board 3 (-2200, -2400)
  const panToBoard3 = spring({
    frame: Math.max(0, frame - 466),
    fps,
    config: { damping: 15, stiffness: 115, mass: 1.05 },
  });

  const pan1Blur = Math.sin(panToBoard2 * Math.PI);
  const pan2Blur = Math.sin(panToBoard3 * Math.PI);

  // Subtle 3D zoom-in during 10.7s..12.4s and 19.5s..21.3s, and zoom-out arc during board-to-board whip pans
  const illusionZoomBoost =
    interpolate(camFocusIllusion, [0, 1], [0, 0.08]) * (1 - panToBoard2);
  const violationZoomBoost =
    interpolate(camFocusViolation, [0, 1], [0, 0.09]) * (1 - panToBoard3);

  const camScale =
    1 -
    0.11 * pan1Blur -
    0.11 * pan2Blur +
    illusionZoomBoost +
    violationZoomBoost;

  const illusionOffsetY =
    interpolate(camFocusIllusion, [0, 1], [0, -110]) * (1 - panToBoard2);
  const violationOffsetY =
    interpolate(camFocusViolation, [0, 1], [0, -75]) * (1 - panToBoard3);

  const camX = interpolate(panToBoard2, [0, 1], [0, -2200]);
  const camY =
    interpolate(panToBoard3, [0, 1], [0, -2400]) +
    illusionOffsetY +
    violationOffsetY;

  // True 3D perspective rotations (rotateX, rotateY, rotateZ) during camera transitions!
  const camRotateZ =
    interpolate(panToBoard2, [0, 0.5, 1], [0, -2.5, 0]) +
    interpolate(panToBoard3, [0, 0.5, 1], [0, 2.5, 0]) +
    interpolate(camFocusIllusion, [0, 1], [0, -1.2]) * (1 - panToBoard2) +
    interpolate(camFocusViolation, [0, 1], [0, 1.4]) * (1 - panToBoard3);

  const camRotateY =
    interpolate(panToBoard2, [0, 0.5, 1], [0, 14, 0]) +
    interpolate(camFocusViolation, [0, 1], [0, -6]) * (1 - panToBoard3);

  const camRotateX =
    interpolate(panToBoard3, [0, 0.5, 1], [0, -12, 0]) +
    interpolate(camFocusIllusion, [0, 1], [0, 5]) * (1 - panToBoard2);

  const commentReplyPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const illusionCardPop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 13, stiffness: 185 },
  });

  const postHighlightPop = spring({
    frame: Math.max(0, frame - 295),
    fps,
    config: { damping: 13, stiffness: 180 },
  });

  const fineGaugeProgress = interpolate(frame, [478, 540], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", perspective: "1400px" }}>
      <EditorialPaperBackground
        variant="beige"
        sectionNumber="01"
        sectionLabel="CONSUMER PROTECTION LAW • E-COMMERCE"
      />

      {/* LARGE VIRTUAL 3D CAMERA WORLD CANVAS */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `translate3d(${camX}px, ${camY}px, 0px) scale(${camScale}) rotateX(${camRotateX}deg) rotateY(${camRotateY}deg) rotateZ(${camRotateZ}deg)`,
          transformOrigin: "540px 820px",
        }}
      >
        {/* ================================================================
            BOARD 1 (Origin 0, 0): Centered Vertically y: 240..1345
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
            padding="14px 20px"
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
                1. أشهر غلطة في بوستات البيع على فيسبوك
              </span>
              <FacebookLogoVector size={32} />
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
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1.5px solid #E4E6EB",
                paddingBottom: 14,
                marginBottom: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    backgroundColor: BRAND.burgundy,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `1.5px solid ${BRAND.inkBlack}`,
                  }}
                >
                  <ShoppingBagVector size={26} color={BRAND.creamSurface} />
                </div>
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontFamily: FONTS.cairo,
                      fontSize: 22,
                      fontWeight: 900,
                      color: "#050505",
                    }}
                  >
                    <span>Cairo Streetwear Store • براند ملابس</span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontFamily: FONTS.cairo,
                      fontSize: 15,
                      color: "#65676B",
                      fontWeight: 700,
                    }}
                  >
                    <span>ممول • منذ ساعتين</span>
                    <GlobeIconVector size={15} color="#65676B" />
                  </div>
                </div>
              </div>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#1877F2",
                  backgroundColor: "#E7F3FF",
                  padding: "4px 12px",
                  borderRadius: 8,
                }}
              >
                FB POST
              </span>
            </div>

            <div
              dir="rtl"
              style={{
                display: "flex",
                gap: 18,
                alignItems: "center",
                backgroundColor: "#F7F8FA",
                padding: "16px 18px",
                borderRadius: 14,
                border: "1.5px solid #E4E6EB",
                marginBottom: 18,
              }}
            >
              <Img
                src={staticFile("assets/streetwear_product.jpg")}
                style={{
                  width: 165,
                  height: 165,
                  borderRadius: 12,
                  objectFit: "cover",
                  border: `1.5px solid ${BRAND.inkBlack}`,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#050505",
                    marginBottom: 10,
                    lineHeight: 1.3,
                  }}
                >
                  كوليكشن الشتاء الجديد وصل! هودي أوفر سايز خامة قطن 100%
                </div>
                <div
                  style={{
                    display: "inline-block",
                    backgroundColor: "#FFE8EC",
                    border: `1.5px dashed ${BRAND.burgundy}`,
                    color: BRAND.burgundy,
                    fontFamily: FONTS.cairo,
                    fontSize: 18,
                    fontWeight: 900,
                    padding: "6px 14px",
                    borderRadius: 8,
                  }}
                >
                  السعر: مخفي في البوست (اسأل في الكومنتات)
                </div>
              </div>
            </div>

            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "50%",
                  backgroundColor: "#E4E6EB",
                  border: "1.5px solid #BCC0C4",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.cairo,
                  fontWeight: 900,
                  fontSize: 17,
                  color: "#050505",
                  flexShrink: 0,
                }}
              >
                أح
              </div>
              <div
                style={{
                  backgroundColor: "#F0F2F5",
                  borderRadius: 16,
                  padding: "12px 18px",
                  flex: 1,
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 17,
                    fontWeight: 900,
                    color: "#050505",
                    marginBottom: 2,
                  }}
                >
                  أحمد محمود (عميل)
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#050505",
                  }}
                >
                  لو سمحت بكام الهودي الأسود؟ والمقاسات المتاحة إيه؟
                </div>
              </div>
            </div>

            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                marginRight: 38,
                transform: `scale(${interpolate(commentReplyPop, [0, 1], [0.88, 1])})`,
                opacity: commentReplyPop,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  backgroundColor: BRAND.burgundy,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ShoppingBagVector size={20} color={BRAND.creamSurface} />
              </div>
              <div
                style={{
                  backgroundColor: "#FFF5F6",
                  border: `2px solid ${BRAND.burgundy}`,
                  boxShadow: `4px 4px 0px ${BRAND.deepBurgundy}`,
                  borderRadius: 16,
                  padding: "14px 18px",
                  flex: 1,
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
                      fontSize: 16,
                      fontWeight: 900,
                      color: BRAND.burgundy,
                    }}
                  >
                    رد الصفحة (المؤلف)
                  </span>
                  <span
                    style={{
                      backgroundColor: BRAND.burgundy,
                      color: BRAND.creamSurface,
                      fontFamily: FONTS.cairo,
                      fontSize: 14,
                      fontWeight: 900,
                      padding: "2px 10px",
                      borderRadius: 6,
                    }}
                  >
                    مخالفة قانونية
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 25,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                  }}
                >
                  «تم الرد، بعتنالك{" "}
                  <span
                    style={{
                      backgroundColor: BRAND.burgundy,
                      color: BRAND.creamSurface,
                      padding: "2px 12px",
                      borderRadius: 8,
                    }}
                  >
                    السعر على الخاص
                  </span>{" "}
                  يا فندم!»
                </div>
              </div>
            </div>
          </NeoBrutalistCard>

          {/* Bottom Comparison Card (Highlighted at 10.7s when 3D Camera tilts & zooms onto it!) */}
          <NeoBrutalistCard
            bg={frame >= 148 ? BRAND.burgundy : BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={16}
            padding="18px 22px"
            style={{
              transform: `scale(${interpolate(illusionCardPop, [0, 1], [0.96, 1.03])})`,
            }}
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 18,
                    fontWeight: 800,
                    color:
                      frame >= 148 ? BRAND.warmBeige : BRAND.burgundy,
                  }}
                >
                  اعتقاد التاجر الخاطئ:
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 23,
                    fontWeight: 900,
                    color:
                      frame >= 148 ? BRAND.creamSurface : BRAND.inkBlack,
                  }}
                >
                  «لما أكتب السعر خاص هزود الريتش والمبيعات!»
                </div>
              </div>
              <RubberStampBadge
                text="وهم وخسارة!"
                color={
                  frame >= 148 ? BRAND.burgundy : BRAND.creamSurface
                }
                bg={
                  frame >= 148 ? BRAND.creamSurface : BRAND.burgundy
                }
              />
            </div>
          </NeoBrutalistCard>
        </div>

        {/* ================================================================
            BOARD 2 (Origin +2200, 0): Centered Vertically y: 240..1345
            OFFICIAL CPA LOGO & FACEBOOK WARNING POST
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
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={4}
            borderRadius={16}
            padding="16px 20px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Img
                  src={staticFile("assets/cpa_logo_real.png")}
                  style={{
                    width: 155,
                    height: 68,
                    objectFit: "contain",
                    backgroundColor: "#FFFFFF",
                    padding: "4px 8px",
                    borderRadius: 10,
                    border: `1.5px solid ${BRAND.inkBlack}`,
                  }}
                />
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontFamily: FONTS.cairo,
                      fontSize: 24,
                      fontWeight: 900,
                      color: BRAND.inkBlack,
                    }}
                  >
                    <span>جهاز حماية المستهلك المصري</span>
                    <VerifiedCheckIcon size={22} color="#1877F2" />
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 16,
                      fontWeight: 800,
                      color: BRAND.burgundy,
                    }}
                  >
                    بيان رسمي وتحذير للمتاجر والصفحات الإلكترونية
                  </div>
                </div>
              </div>
            </div>
          </NeoBrutalistCard>

          <NeoBrutalistCard
            bg="#FFFFFF"
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={18}
            padding="18px 20px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
                paddingBottom: 10,
                borderBottom: "1.5px solid #E4E6EB",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <FacebookLogoVector size={28} />
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 19,
                    fontWeight: 900,
                    color: "#050505",
                  }}
                >
                  الصفحة الرسمية لجهاز حماية المستهلك - مصر
                </span>
                <VerifiedCheckIcon size={18} color="#1877F2" />
              </div>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 800,
                  color: "#65676B",
                }}
              >
                OFFICIAL POST
              </span>
            </div>

            <div
              style={{
                position: "relative",
                borderRadius: 14,
                overflow: "hidden",
                border: `2px solid ${BRAND.inkBlack}`,
                backgroundColor: "#041028",
              }}
            >
              <Img
                src={staticFile("assets/cpa_official_fb_post.jpg")}
                style={{
                  width: "100%",
                  height: 520,
                  objectFit: "contain",
                  display: "block",
                }}
              />

              {frame >= 290 && (
                <div
                  style={{
                    position: "absolute",
                    top: 192,
                    left: 55,
                    right: 55,
                    height: 76,
                    border: "3px solid #FF3B5C",
                    borderRadius: 12,
                    boxShadow: "0 0 24px rgba(255, 59, 92, 0.65)",
                    backgroundColor: "rgba(255, 59, 92, 0.08)",
                    transform: `scale(${postHighlightPop})`,
                    opacity: postHighlightPop,
                  }}
                />
              )}
            </div>

            <div
              dir="rtl"
              style={{
                marginTop: 14,
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                borderRadius: 12,
                padding: "12px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${interpolate(camFocusViolation, [0, 1], [1, 1.03])})`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 21,
                  fontWeight: 900,
                }}
              >
                استبدال السعر بجملة «السعر على الخاص» =
              </span>
              <span
                style={{
                  fontFamily: FONTS.ruqah,
                  fontSize: 27,
                  fontWeight: 700,
                  backgroundColor: BRAND.creamSurface,
                  color: BRAND.burgundy,
                  padding: "2px 14px",
                  borderRadius: 8,
                }}
              >
                مخالفة قانونية صريحة!
              </span>
            </div>
          </NeoBrutalistCard>
        </div>

        {/* ================================================================
            BOARD 3 (Origin +2200, +2400): Centered Vertically y: 240..1345
            500,000 EGP FINE & LAW PENALTY BOARD
            ================================================================ */}
        <div
          style={{
            position: "absolute",
            top: 2640,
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
            padding="26px 26px"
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
                <Img
                  src={staticFile("assets/cpa_logo_real.png")}
                  style={{
                    width: 135,
                    height: 58,
                    objectFit: "contain",
                    backgroundColor: "#FFFFFF",
                    padding: "4px 8px",
                    borderRadius: 8,
                    border: `1.5px solid ${BRAND.inkBlack}`,
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 26,
                      fontWeight: 900,
                      color: BRAND.burgundy,
                    }}
                  >
                    قيمة الغرامة والعقوبة القانونية
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 16,
                      fontWeight: 800,
                      color: BRAND.inkBlack,
                    }}
                  >
                    قانون حماية المستهلك المصري رقم 181 لسنة 2018
                  </div>
                </div>
              </div>
              <RubberStampBadge
                text="عقوبة رادعة"
                color={BRAND.creamSurface}
                bg={BRAND.burgundy}
              />
            </div>

            <NeoBrutalistCard
              bg={BRAND.burgundy}
              borderColor={BRAND.inkBlack}
              borderWidth={2}
              shadowColor={BRAND.inkBlack}
              shadowOffset={4}
              borderRadius={16}
              padding="24px 26px"
              style={{ marginBottom: 20 }}
            >
              <div
                dir="rtl"
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 800,
                  color: BRAND.warmBeige,
                  marginBottom: 8,
                }}
              >
                غرامة إخفاء السعر على المنصات الرقمية تصل إلى:
              </div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 60,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                  letterSpacing: 1,
                }}
              >
                {Math.round(fineGaugeProgress * 500000).toLocaleString("en-US")}{" "}
                EGP
              </div>
              <div
                style={{
                  width: "100%",
                  height: 16,
                  backgroundColor: "rgba(255,249,242,0.22)",
                  borderRadius: 999,
                  marginTop: 14,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${fineGaugeProgress * 100}%`,
                    height: "100%",
                    backgroundColor: BRAND.creamSurface,
                    borderRadius: 999,
                  }}
                />
              </div>
            </NeoBrutalistCard>

            <div
              dir="rtl"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 18,
              }}
            >
              <NeoBrutalistCard
                bg={BRAND.warmBeige}
                borderColor={BRAND.inkBlack}
                borderWidth={1.8}
                shadowColor={BRAND.inkBlack}
                shadowOffset={3}
                borderRadius={14}
                padding="18px 18px"
              >
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 18,
                    fontWeight: 800,
                    color: BRAND.burgundy,
                  }}
                >
                  البند الأول للعقوبة:
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 25,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    marginTop: 6,
                  }}
                >
                  لحد نص مليون جنيه
                </div>
              </NeoBrutalistCard>

              <NeoBrutalistCard
                bg={BRAND.warmBeige}
                borderColor={BRAND.inkBlack}
                borderWidth={1.8}
                shadowColor={BRAND.inkBlack}
                shadowOffset={3}
                borderRadius={14}
                padding="18px 18px"
              >
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 18,
                    fontWeight: 800,
                    color: BRAND.burgundy,
                  }}
                >
                  البند الثاني (الأكبر):
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 25,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    marginTop: 6,
                  }}
                >
                  أو ضعف سعر المنتج لو أكتر!
                </div>
              </NeoBrutalistCard>
            </div>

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
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <GavelLegalVector size={30} color={BRAND.burgundy} />
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 21,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                  }}
                >
                  إعلان السعر للعميل إلزامي قانونياً في أي متجر أونلاين
                </span>
              </div>
            </div>
          </NeoBrutalistCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (25.5s -> 31.1s): FULL-SCREEN CAMERA — "ليه مخلي البيزنس معتمد على شات فيسبوك؟"
// ============================================================================
const SceneWhyRelyOnFacebookChatOverlay: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 165 } });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Since captions are placed above the head in this scene (top: 235), place the scene card cleanly below the caption at top: 410 */}
      <div
        style={{
          position: "absolute",
          top: 410,
          left: 110,
          right: 110,
          transform: `translateY(${interpolate(pop, [0, 1], [-40, 0])}px)`,
          opacity: pop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2}
          shadowColor={BRAND.deepBurgundy}
          shadowOffset={5}
          borderRadius={18}
          padding="16px 22px"
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 6,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <MessengerIconVector size={28} color={BRAND.burgundy} />
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 19,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                بعيداً عن المخالفة والغرامة...
              </span>
            </div>
            <span
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: BRAND.inkBlack,
                backgroundColor: BRAND.warmBeige,
                padding: "3px 10px",
                borderRadius: 999,
                border: `1.5px solid ${BRAND.inkBlack}`,
              }}
            >
              CHAT BOTTLENECK
            </span>
          </div>

          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 28,
              fontWeight: 900,
              color: BRAND.inkBlack,
              lineHeight: 1.25,
            }}
          >
            ليه مخلي البيزنس بتاعك معتمد على{" "}
            <span
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 34,
                color: BRAND.creamSurface,
                backgroundColor: BRAND.burgundy,
                padding: "2px 12px",
                borderRadius: 10,
                display: "inline-block",
              }}
            >
              شات فيسبوك؟
            </span>
          </div>
        </NeoBrutalistCard>
      </div>

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="right"
        label="إدارة يدوية مرهقة"
        sublabel="الاعتماد الكامل على رسائل الشات"
        codeTag="CHAT // OVERLOAD"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (31.1s -> 44.1s): 3D VIRTUAL CAMERA PANNING — MESSENGER INBOX FLOOD
// ZERO Wave transitions here! Pure 3D Camera Pan at 38.05s from Board A to Board B.
// ============================================================================
const SceneVirtualCameraChatChaosBoards: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 390 (13.0s)
  const { fps } = useVideoConfig();

  const panToEmployeeBoard = spring({
    frame: Math.max(0, frame - 208),
    fps,
    config: { damping: 15, stiffness: 115, mass: 1.05 },
  });

  const panBlur = Math.sin(panToEmployeeBoard * Math.PI);
  const camScale = 1 - 0.11 * panBlur;
  const camX = interpolate(panToEmployeeBoard, [0, 1], [0, -2200]);
  const camRotateZ = interpolate(panToEmployeeBoard, [0, 0.5, 1], [0, -2.5, 0]);
  const camRotateY = interpolate(panToEmployeeBoard, [0, 0.5, 1], [0, 14, 0]);

  const chatQuestions = [
    {
      delay: 6,
      sender: "عميل #1 • محمد طارق",
      question: "لو سمحت السعر كام؟ وبكام التوصيل؟",
      tag: "سؤال عن السعر",
      color: BRAND.burgundy,
    },
    {
      delay: 44,
      sender: "عميل #2 • سارة أحمد",
      question: "متاح مقاس XL و XXL؟ وتلبيسه مظبوط؟",
      tag: "سؤال عن المقاس",
      color: "#1877F2",
    },
    {
      delay: 86,
      sender: "عميل #3 • كريم عادل",
      question: "إيه الألوان المتاحة غير الأسود؟ فيه بيج؟",
      tag: "سؤال عن اللون",
      color: BRAND.deepBurgundy,
    },
    {
      delay: 132,
      sender: "عميل #4 • مروان حسن",
      question: "الموديل ده موجود دلوقتي ولا خلصان؟",
      tag: "متاح ولا لأ؟",
      color: BRAND.accentRose,
    },
  ];

  const unreadCount = Math.round(
    interpolate(frame, [210, 370], [48, 342], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill style={{ overflow: "hidden", perspective: "1400px" }}>
      <EditorialPaperBackground
        variant="cream"
        sectionNumber="02"
        sectionLabel="MANUAL CHAT CHAOS • DAILY BURNOUT"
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
        {/* BOARD A (Origin 0,0) */}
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
                نفس الـ 4 أسئلة بتتكرر 500 مرة يومياً!
              </span>
              <MessengerIconVector size={34} color="#1877F2" />
            </div>
          </NeoBrutalistCard>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {chatQuestions.map((item, idx) => {
              const p = spring({
                frame: Math.max(0, frame - item.delay),
                fps,
                config: { damping: 14, stiffness: 170 },
              });
              return (
                <div
                  key={idx}
                  style={{
                    transform: `translateX(${interpolate(p, [0, 1], [80, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
                    opacity: p,
                  }}
                >
                  <NeoBrutalistCard
                    bg="#FFFFFF"
                    borderColor={BRAND.inkBlack}
                    borderWidth={2}
                    shadowColor={BRAND.deepBurgundy}
                    shadowOffset={4}
                    borderRadius={16}
                    padding="20px 22px"
                  >
                    <div
                      dir="rtl"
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
                          fontSize: 17,
                          fontWeight: 800,
                          color: "#65676B",
                        }}
                      >
                        {item.sender}
                      </span>
                      <span
                        style={{
                          backgroundColor: item.color,
                          color: BRAND.creamSurface,
                          fontFamily: FONTS.cairo,
                          fontSize: 15,
                          fontWeight: 900,
                          padding: "3px 14px",
                          borderRadius: 999,
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <div
                      dir="rtl"
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 25,
                        fontWeight: 900,
                        color: BRAND.inkBlack,
                      }}
                    >
                      «{item.question}»
                    </div>
                  </NeoBrutalistCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOARD B (Origin +2200, 0) */}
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
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={18}
            padding="26px 26px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 20,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 29,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  أنت والموظف الغلبان طول اليوم!
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 19,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                  }}
                >
                  استنزاف وقت ومجهود في الرد اليدوي على الرسايل
                </div>
              </div>
              <RubberStampBadge
                text="إهدار وقت"
                color={BRAND.creamSurface}
                bg={BRAND.burgundy}
              />
            </div>

            <div
              dir="rtl"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 20,
              }}
            >
              <NeoBrutalistCard
                bg={BRAND.warmBeige}
                borderColor={BRAND.inkBlack}
                borderWidth={1.8}
                shadowColor={BRAND.inkBlack}
                shadowOffset={3}
                borderRadius={14}
                padding="20px"
              >
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 19,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                    marginBottom: 6,
                  }}
                >
                  صاحب البراند
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 23,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    lineHeight: 1.3,
                  }}
                >
                  مش فاضي يطور البيزنس بسبب الرد على الشات
                </div>
              </NeoBrutalistCard>

              <NeoBrutalistCard
                bg={BRAND.warmBeige}
                borderColor={BRAND.inkBlack}
                borderWidth={1.8}
                shadowColor={BRAND.inkBlack}
                shadowOffset={3}
                borderRadius={14}
                padding="20px"
              >
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 19,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                    marginBottom: 6,
                  }}
                >
                  موظف المبيعات (الغلبان)
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 23,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    lineHeight: 1.3,
                  }}
                >
                  بيرد من 9 الصبح لـ 12 بالليل Copy-Paste
                </div>
              </NeoBrutalistCard>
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
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  رسايل زباين منتظرة الرد في الشات:
                </span>
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 38,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  +{unreadCount} MSGs
                </span>
              </div>
              <div
                dir="rtl"
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 20,
                  fontWeight: 800,
                  color: BRAND.warmBeige,
                }}
              >
                النتيجة: تأخير في الرد = ضياع العميل قبل ما يشتري!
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
                  fontSize: 20,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                نسبة العملاء اللي بتزهق وتخرج بسبب تأخير الشات:
              </span>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 24,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                68% LOST
              </span>
            </div>
          </NeoBrutalistCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (44.1s -> 55.9s): FULL-SCREEN CAMERA — THE SOLUTION: E-COMMERCE WEBSITE
// ============================================================================
const SceneSolutionWebsiteIntroOverlay: React.FC<{ track: TrackSample }> = ({
  track,
}) => {
  const frame = useCurrentFrame(); // 0 to 354 (44.1s -> 55.9s)
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: Math.max(0, frame - 3),
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const websiteBannerPop = spring({
    frame: Math.max(0, frame - 228),
    fps,
    config: { damping: 13, stiffness: 175 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 110,
          right: 110,
          transform: `translateY(${interpolate(cardPop, [0, 1], [-70, 0])}px)`,
          opacity: cardPop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2}
          shadowColor={BRAND.deepBurgundy}
          shadowOffset={5}
          borderRadius={18}
          padding="18px 22px"
          tapeTop
        >
          <div
            dir="rtl"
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
                fontSize: 20,
                fontWeight: 900,
                color: BRAND.burgundy,
              }}
            >
              {frame < 228 ? "ليه الحيرة دي كلها؟" : "الحل الاحترافي النهائي"}
            </span>
            <span
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: BRAND.creamSurface,
                backgroundColor: BRAND.burgundy,
                padding: "3px 10px",
                borderRadius: 999,
              }}
            >
              SMART AUTOMATION
            </span>
          </div>

          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 31,
              fontWeight: 900,
              color: BRAND.inkBlack,
              lineHeight: 1.28,
            }}
          >
            {frame < 228 ? (
              <>
                هترتاح من{" "}
                <span style={{ color: BRAND.burgundy }}>رسايل طول اليوم</span>{" "}
                ومن حوار{" "}
                <span style={{ color: BRAND.burgundy }}>الغرامة القانونية</span>{" "}
                كمان!
              </>
            ) : (
              <>
                نعمل لك{" "}
                <span
                  style={{
                    fontFamily: FONTS.english,
                    color: BRAND.creamSurface,
                    backgroundColor: BRAND.burgundy,
                    padding: "2px 12px",
                    borderRadius: 10,
                    display: "inline-block",
                  }}
                >
                  Website
                </span>{" "}
                متكامل يبقى هو واجهة البيع بتاعتك!
              </>
            )}
          </div>
        </NeoBrutalistCard>
      </div>

      {frame >= 225 && (
        <div
          style={{
            position: "absolute",
            top: 465,
            left: 110,
            right: 110,
            transform: `scale(${websiteBannerPop})`,
            opacity: websiteBannerPop,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.creamSurface}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={4}
            borderRadius={14}
            padding="12px 18px"
          >
            <div
              dir="ltr"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 800,
                color: BRAND.creamSurface,
              }}
            >
              <span>https://your-brand-store.com</span>
              <span
                style={{
                  backgroundColor: BRAND.creamSurface,
                  color: BRAND.burgundy,
                  fontSize: 13,
                  padding: "3px 10px",
                  borderRadius: 999,
                }}
              >
                24/7 AUTO-STORE
              </span>
            </div>
          </NeoBrutalistCard>
        </div>
      )}

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="left"
        label={frame < 228 ? "وداعاً لفوضى الشات" : "واجهة بيع أوتوماتيك"}
        sublabel="متجرك الإلكتروني شغال 24 ساعة"
        codeTag="WEB // STOREFRONT"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (55.9s -> 81.4s): 3D VIRTUAL CAMERA PANNING — 4 CONNECTED BOARDS!
// ZERO Wave transitions here! Every cut from 1:00 onwards uses a 3D Camera Effect:
// - 55.9s -> 61.0s (frame 0..153): Board 1 (Chat vs Website Storefront Comparison)
// - 61.0s -> 67.97s (frame 153..362): 3D Camera Pan to Board 2 (Interactive Product Storefront: Price, Color, Size, Photos, Order Now with 3D Close-Up at 66.2s)
// - 67.97s -> 77.75s (frame 362..655): 3D Camera Pan to Board 3 (Admin Dashboard & Products CRUD with 3D Tilt at 73.7s)
// - 77.75s -> 81.35s (frame 655..764): 3D Camera Pan to Board 4 (Live Orders Manager: Confirm / Cancel Order)
// ============================================================================
const SceneVirtualCameraWebsiteToDashboardBoards: React.FC = () => {
  const frame = useCurrentFrame(); // 0 to 764 (55.9s -> 81.35s = 25.45s)
  const { fps } = useVideoConfig();

  // 1) At 61.03s (frame 154): 3D Camera Pan from Board 1 (0,0) to Board 2 (-2200, 0)
  const panToStorefront = spring({
    frame: Math.max(0, frame - 152),
    fps,
    config: { damping: 15, stiffness: 115, mass: 1.05 },
  });

  // 2) At 66.2s (frame 309): 3D Camera Close-Up Orbit on Direct Website Order Button inside Board 2
  const camFocusOrderBtn = spring({
    frame: Math.max(0, frame - 307),
    fps,
    config: { damping: 14, stiffness: 125 },
  });

  // 3) At 67.97s (frame 362): 3D Camera Pan from Board 2 (-2200, 0) to Board 3 (-2200, -2400)
  const panToDashboard = spring({
    frame: Math.max(0, frame - 360),
    fps,
    config: { damping: 15, stiffness: 115, mass: 1.05 },
  });

  // 4) At 73.7s (frame 534): 3D Camera Tilt & Push-In onto Products CRUD Table inside Board 3
  const camFocusCrud = spring({
    frame: Math.max(0, frame - 532),
    fps,
    config: { damping: 14, stiffness: 125 },
  });

  // 5) At 77.77s (frame 656): 3D Camera Pan from Board 3 (-2200, -2400) to Board 4 (-4400, -2400)
  const panToOrders = spring({
    frame: Math.max(0, frame - 654),
    fps,
    config: { damping: 15, stiffness: 115, mass: 1.05 },
  });

  const panBlur1 = Math.sin(panToStorefront * Math.PI);
  const panBlur2 = Math.sin(panToDashboard * Math.PI);
  const panBlur3 = Math.sin(panToOrders * Math.PI);

  const orderZoomBoost =
    interpolate(camFocusOrderBtn, [0, 1], [0, 0.085]) * (1 - panToDashboard);
  const crudZoomBoost =
    interpolate(camFocusCrud, [0, 1], [0, 0.08]) * (1 - panToOrders);

  const camScale =
    1 -
    0.11 * panBlur1 -
    0.11 * panBlur2 -
    0.11 * panBlur3 +
    orderZoomBoost +
    crudZoomBoost;

  const orderOffsetY =
    interpolate(camFocusOrderBtn, [0, 1], [0, -85]) * (1 - panToDashboard);
  const crudOffsetY =
    interpolate(camFocusCrud, [0, 1], [0, -70]) * (1 - panToOrders);

  const camX =
    interpolate(panToStorefront, [0, 1], [0, -2200]) +
    interpolate(panToOrders, [0, 1], [0, -2200]);
  const camY =
    interpolate(panToDashboard, [0, 1], [0, -2400]) +
    orderOffsetY +
    crudOffsetY;

  // True 3D perspective rotations during every camera transition
  const camRotateZ =
    interpolate(panToStorefront, [0, 0.5, 1], [0, -2.5, 0]) +
    interpolate(panToDashboard, [0, 0.5, 1], [0, 2.5, 0]) +
    interpolate(panToOrders, [0, 0.5, 1], [0, -2.5, 0]) +
    interpolate(camFocusOrderBtn, [0, 1], [0, 1.3]) * (1 - panToDashboard) +
    interpolate(camFocusCrud, [0, 1], [0, -1.3]) * (1 - panToOrders);

  const camRotateY =
    interpolate(panToStorefront, [0, 0.5, 1], [0, 14, 0]) +
    interpolate(panToOrders, [0, 0.5, 1], [0, 14, 0]) +
    interpolate(camFocusOrderBtn, [0, 1], [0, -6]) * (1 - panToDashboard);

  const camRotateX =
    interpolate(panToDashboard, [0, 0.5, 1], [0, -13, 0]) +
    interpolate(camFocusCrud, [0, 1], [0, 5]) * (1 - panToOrders);

  const priceHighlight = frame >= 225;
  const colorHighlight = frame >= 248;
  const sizeHighlight = frame >= 265;
  const orderBtnPop = spring({
    frame: Math.max(0, frame - 308),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  return (
    <AbsoluteFill style={{ overflow: "hidden", perspective: "1400px" }}>
      <EditorialPaperBackground
        variant="beige"
        sectionNumber="03"
        sectionLabel="FULL E-COMMERCE PLATFORM & ADMIN DASHBOARD"
      />

      {/* LARGE VIRTUAL 3D CAMERA WORLD CANVAS */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transformStyle: "preserve-3d",
          transform: `translate3d(${camX}px, ${camY}px, 0px) scale(${camScale}) rotateX(${camRotateX}deg) rotateY(${camRotateY}deg) rotateZ(${camRotateZ}deg)`,
          transformOrigin: "540px 820px",
        }}
      >
        {/* ================================================================
            BOARD 1 (Origin 0,0): 55.9s -> 61.0s
            "يعني العميل بدل ما يدخل يسألك عن منتج وسعره ولونه ونوعه وموجود ولا لأ"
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
                  fontSize: 26,
                  fontWeight: 900,
                  color: BRAND.creamSurface,
                }}
              >
                إلغاء الأسئلة المتكررة للعميل نهائياً
              </span>
              <RubberStampBadge
                text="وداعاً للشات"
                color={BRAND.burgundy}
                bg={BRAND.creamSurface}
              />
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
                fontFamily: FONTS.cairo,
                fontSize: 22,
                fontWeight: 900,
                color: BRAND.burgundy,
                marginBottom: 16,
              }}
            >
              العميل مش هيحتاج يدخل يسألك في الرسايل عن:
            </div>

            <div
              dir="rtl"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                marginBottom: 20,
              }}
            >
              {[
                { title: "1. اسم ونوع المنتج", status: "معروض بالكامل" },
                { title: "2. سعر المنتج", status: "معلن قانونياً" },
                { title: "3. الألوان والمقاسات", status: "محددة بالصور" },
                { title: "4. موجود ولا خلصان؟", status: "تحديث تلقائي للمخزن" },
              ].map((item, idx) => (
                <NeoBrutalistCard
                  key={idx}
                  bg="#FFFFFF"
                  borderColor={BRAND.inkBlack}
                  borderWidth={1.8}
                  shadowColor={BRAND.inkBlack}
                  shadowOffset={3}
                  borderRadius={14}
                  padding="16px 18px"
                >
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 21,
                      fontWeight: 900,
                      color: BRAND.inkBlack,
                      marginBottom: 6,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      display: "inline-block",
                      backgroundColor: BRAND.burgundy,
                      color: BRAND.creamSurface,
                      fontFamily: FONTS.cairo,
                      fontSize: 15,
                      fontWeight: 800,
                      padding: "3px 12px",
                      borderRadius: 999,
                    }}
                  >
                    {item.status}
                  </div>
                </NeoBrutalistCard>
              ))}
            </div>

            <NeoBrutalistCard
              bg={BRAND.inkBlack}
              borderColor={BRAND.inkBlack}
              borderWidth={2}
              shadowColor={BRAND.burgundy}
              shadowOffset={4}
              borderRadius={14}
              padding="16px 20px"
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
                    fontSize: 21,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  بدل 10 رسايل لكل عميل ⬅ لينك واحد بس يخلص البيعة!
                </span>
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    backgroundColor: BRAND.creamSurface,
                    padding: "4px 12px",
                    borderRadius: 8,
                  }}
                >
                  1-CLICK LINK
                </span>
              </div>
            </NeoBrutalistCard>
          </NeoBrutalistCard>
        </div>

        {/* ================================================================
            BOARD 2 (Origin +2200, 0): 61.0s -> 68.0s
            CUSTOMER E-COMMERCE STOREFRONT UI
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
            bg="#FFFFFF"
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={18}
            padding="0px"
            style={{ overflow: "hidden" }}
          >
            <div
              dir="ltr"
              style={{
                backgroundColor: BRAND.inkBlack,
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: 8 }}>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "#FF5F56",
                  }}
                />
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "#FFBD2E",
                  }}
                />
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "#27C93F",
                  }}
                />
              </div>
              <div
                style={{
                  backgroundColor: "rgba(255,249,242,0.14)",
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  padding: "5px 20px",
                  borderRadius: 999,
                }}
              >
                https://yourbrand.store/products/winter-hoodie
              </div>
              <ShoppingBagVector size={22} color={BRAND.creamSurface} />
            </div>

            <div style={{ padding: "24px 24px" }} dir="rtl">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "300px 1fr",
                  gap: 22,
                  alignItems: "center",
                }}
              >
                <div style={{ position: "relative" }}>
                  <Img
                    src={staticFile("assets/streetwear_product.jpg")}
                    style={{
                      width: 300,
                      height: 300,
                      objectFit: "cover",
                      borderRadius: 14,
                      border: `2px solid ${BRAND.inkBlack}`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      backgroundColor: "#146C43",
                      color: "#FFFFFF",
                      fontFamily: FONTS.cairo,
                      fontSize: 15,
                      fontWeight: 900,
                      padding: "4px 12px",
                      borderRadius: 8,
                    }}
                  >
                    متوفر في المخزن (In Stock)
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 27,
                      fontWeight: 900,
                      color: BRAND.inkBlack,
                      marginBottom: 12,
                    }}
                  >
                    هودي شتوي أوفر سايز بريميوم
                  </div>

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      backgroundColor: priceHighlight
                        ? BRAND.burgundy
                        : BRAND.warmBeige,
                      color: priceHighlight
                        ? BRAND.creamSurface
                        : BRAND.inkBlack,
                      padding: "8px 18px",
                      borderRadius: 12,
                      border: `2px solid ${BRAND.inkBlack}`,
                      marginBottom: 16,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 19,
                        fontWeight: 800,
                      }}
                    >
                      السعر المعلن رسمياً:
                    </span>
                    <span
                      dir="ltr"
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 30,
                        fontWeight: 900,
                      }}
                    >
                      950 EGP
                    </span>
                  </div>

                  <div style={{ marginBottom: 14 }}>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 17,
                        fontWeight: 900,
                        color: colorHighlight ? BRAND.burgundy : "#555",
                        marginBottom: 8,
                      }}
                    >
                      اختر اللون المتاح:
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      {[
                        { name: "أسود", hex: "#1C1C1E" },
                        { name: "عنابي", hex: BRAND.burgundy },
                        { name: "بيج", hex: "#D8C3A5" },
                      ].map((c, i) => (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            padding: "5px 14px",
                            borderRadius: 8,
                            border:
                              i === 0
                                ? `2px solid ${BRAND.burgundy}`
                                : "1.5px solid #CCC",
                            backgroundColor:
                              i === 0 ? "#FFF5F6" : "transparent",
                          }}
                        >
                          <span
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: "50%",
                              backgroundColor: c.hex,
                              border: "1px solid #333",
                            }}
                          />
                          <span
                            style={{
                              fontFamily: FONTS.cairo,
                              fontSize: 16,
                              fontWeight: 800,
                              color: BRAND.inkBlack,
                            }}
                          >
                            {c.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 17,
                        fontWeight: 900,
                        color: sizeHighlight ? BRAND.burgundy : "#555",
                        marginBottom: 8,
                      }}
                    >
                      اختر المقاس:
                    </div>
                    <div dir="ltr" style={{ display: "flex", gap: 10 }}>
                      {["M", "L", "XL", "XXL"].map((sz, i) => (
                        <div
                          key={sz}
                          style={{
                            fontFamily: FONTS.mono,
                            fontSize: 17,
                            fontWeight: 900,
                            padding: "6px 16px",
                            borderRadius: 8,
                            backgroundColor:
                              i === 1 ? BRAND.inkBlack : BRAND.warmBeige,
                            color:
                              i === 1 ? BRAND.creamSurface : BRAND.inkBlack,
                            border: `1.5px solid ${BRAND.inkBlack}`,
                          }}
                        >
                          {sz}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Checkout Button (3D Camera zooms onto it at 66.2s!) */}
              <div
                style={{
                  marginTop: 22,
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  border: `2px solid ${BRAND.inkBlack}`,
                  boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
                  borderRadius: 14,
                  padding: "16px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transform: `scale(${interpolate(orderBtnPop, [0, 1], [0.97, 1.03])})`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 24,
                    fontWeight: 900,
                  }}
                >
                  اطلب الأوردر الآن مباشرة من الـ Website (بدون شات!)
                </span>
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 17,
                    fontWeight: 900,
                    backgroundColor: BRAND.creamSurface,
                    color: BRAND.burgundy,
                    padding: "6px 16px",
                    borderRadius: 8,
                  }}
                >
                  ORDER NOW
                </span>
              </div>
            </div>
          </NeoBrutalistCard>

          <NeoBrutalistCard
            bg={BRAND.creamSurface}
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
                fontFamily: FONTS.cairo,
                fontSize: 20,
                fontWeight: 900,
                color: BRAND.inkBlack,
              }}
            >
              <span>• السعر واضح قانونياً</span>
              <span>• المخزون بيتحدث تلقائياً</span>
              <span style={{ color: BRAND.burgundy }}>• طلب فوري 24/7</span>
            </div>
          </NeoBrutalistCard>
        </div>

        {/* ================================================================
            BOARD 3 (Origin +2200, +2400): 68.0s -> 77.75s
            ADMIN DASHBOARD — PRODUCTS CRUD (إضافة / تعديل / حذف)
            ================================================================ */}
        <div
          style={{
            position: "absolute",
            top: 2640,
            left: 2310,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={18}
            padding="26px 26px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 18,
                paddingBottom: 14,
                borderBottom: `1.5px solid ${BRAND.inkBlack}`,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 28,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  لوحة تحكم المتجر (Admin Dashboard)
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 18,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                  }}
                >
                  تحكم كامل في منتجاتك وأسعارك ومخزونك بضغطة زر
                </div>
              </div>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  fontWeight: 900,
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  padding: "6px 14px",
                  borderRadius: 8,
                }}
              >
                ADMIN PANEL
              </span>
            </div>

            <div
              dir="rtl"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 14,
                marginBottom: 20,
                transform: `scale(${interpolate(camFocusCrud, [0, 1], [1, 1.03])})`,
              }}
            >
              {[
                {
                  label: "+ إضافة منتج",
                  sub: "Add Product",
                  bg: "#146C43",
                  fg: "#FFFFFF",
                },
                {
                  label: "تعديل السعر/المقاس",
                  sub: "Edit Details",
                  bg: BRAND.burgundy,
                  fg: BRAND.creamSurface,
                },
                {
                  label: "حذف منتج نافد",
                  sub: "Delete Item",
                  bg: BRAND.inkBlack,
                  fg: BRAND.creamSurface,
                },
              ].map((btn, i) => (
                <NeoBrutalistCard
                  key={i}
                  bg={btn.bg}
                  borderColor={BRAND.inkBlack}
                  borderWidth={1.8}
                  shadowColor={BRAND.inkBlack}
                  shadowOffset={3}
                  borderRadius={12}
                  padding="16px 16px"
                >
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 20,
                      fontWeight: 900,
                      color: btn.fg,
                    }}
                  >
                    {btn.label}
                  </div>
                  <div
                    dir="ltr"
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      color: btn.fg,
                      opacity: 0.85,
                      marginTop: 4,
                    }}
                  >
                    {btn.sub}
                  </div>
                </NeoBrutalistCard>
              ))}
            </div>

            <div
              dir="rtl"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {[
                {
                  name: "هودي شتوي أوفر سايز - أسود",
                  price: "950 EGP",
                  stock: "42 قطعة",
                },
                {
                  name: "سويت بانتس قطن بريميوم - بيج",
                  price: "720 EGP",
                  stock: "28 قطعة",
                },
                {
                  name: "جاكيت بامب ضد المياه - عنابي",
                  price: "1,450 EGP",
                  stock: "15 قطعة",
                },
                {
                  name: "تيشيرت بيزك قطن مصري - أبيض",
                  price: "450 EGP",
                  stock: "64 قطعة",
                },
              ].map((prod, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `1.8px solid ${BRAND.inkBlack}`,
                    borderRadius: 12,
                    padding: "16px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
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
                    {prod.name}
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span
                      dir="ltr"
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        fontWeight: 900,
                        color: BRAND.burgundy,
                      }}
                    >
                      {prod.price}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 15,
                        fontWeight: 800,
                        backgroundColor: BRAND.warmBeige,
                        padding: "4px 12px",
                        borderRadius: 6,
                      }}
                    >
                      {prod.stock}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </NeoBrutalistCard>
        </div>

        {/* ================================================================
            BOARD 4 (Origin +4400, +2400): 77.75s -> 81.35s
            ORDERS MANAGEMENT (تأكيد أوردر / إلغاء أوردر)
            ================================================================ */}
        <div
          style={{
            position: "absolute",
            top: 2640,
            left: 4510,
            width: 860,
            height: 1100,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.creamSurface}
            borderColor={BRAND.inkBlack}
            borderWidth={2}
            shadowColor={BRAND.deepBurgundy}
            shadowOffset={5}
            borderRadius={18}
            padding="26px 26px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 20,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 28,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  إدارة الأوردرات الفورية (Orders Manager)
                </div>
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 18,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                  }}
                >
                  تقدر تأكد الأوردر للشحن أو تلغيه بضغطة واحدة
                </div>
              </div>
              <RubberStampBadge
                text="تحكم فوري"
                color={BRAND.creamSurface}
                bg={BRAND.burgundy}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                {
                  id: "ORD-8941",
                  client: "أحمد طارق • القاهرة",
                  item: "هودي أوفر سايز (XL) — 950 EGP",
                  action: "تم تأكيد الأوردر للشحن",
                  actionBg: "#146C43",
                },
                {
                  id: "ORD-8942",
                  client: "سارة محمود • الإسكندرية",
                  item: "جاكيت بامب عنابي (L) — 1,450 EGP",
                  action: "تم تأكيد الأوردر للشحن",
                  actionBg: "#146C43",
                },
                {
                  id: "ORD-8943",
                  client: "كريم عادل • المنصورة",
                  item: "سويت بانتس بريميوم (L) — 720 EGP",
                  action: "تم تأكيد الأوردر للشحن",
                  actionBg: "#146C43",
                },
                {
                  id: "ORD-8944",
                  client: "عمرو خالد • الجيزة",
                  item: "طلب مكرر بالخطأ من العميل",
                  action: "تم إلغاء الأوردر",
                  actionBg: BRAND.burgundy,
                },
              ].map((ord, idx) => (
                <div
                  key={idx}
                  dir="rtl"
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: `2px solid ${BRAND.inkBlack}`,
                    boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
                    borderRadius: 14,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <span
                        dir="ltr"
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 15,
                          fontWeight: 900,
                          color: BRAND.burgundy,
                        }}
                      >
                        #{ord.id}
                      </span>
                      <span
                        style={{
                          fontFamily: FONTS.cairo,
                          fontSize: 20,
                          fontWeight: 900,
                          color: BRAND.inkBlack,
                        }}
                      >
                        {ord.client}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 17,
                        fontWeight: 800,
                        color: "#555",
                      }}
                    >
                      {ord.item}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: ord.actionBg,
                      color: "#FFFFFF",
                      fontFamily: FONTS.cairo,
                      fontSize: 16,
                      fontWeight: 900,
                      padding: "8px 16px",
                      borderRadius: 10,
                    }}
                  >
                    {ord.action}
                  </div>
                </div>
              ))}
            </div>
          </NeoBrutalistCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 7 (81.4s -> 94.7s): FULL-SCREEN CAMERA OUTRO & CTA ("اكتب كلمة ويب سايت")
// ============================================================================
const SceneOutroCtaOverlay: React.FC<{ track: TrackSample }> = ({ track }) => {
  const frame = useCurrentFrame(); // 0 to 399 (81.4s -> 94.7s)
  const { fps } = useVideoConfig();

  const topPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  const commentCtaPop = spring({
    frame: Math.max(0, frame - 225),
    fps,
    config: { damping: 13, stiffness: 185 },
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 235,
          left: 110,
          right: 110,
          transform: `translateY(${interpolate(topPop, [0, 1], [-70, 0])}px)`,
          opacity: topPop,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          borderColor={BRAND.inkBlack}
          borderWidth={2}
          shadowColor={BRAND.deepBurgundy}
          shadowOffset={5}
          borderRadius={18}
          padding="18px 22px"
          tapeTop
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <BrandCrownIcon size={24} color={BRAND.burgundy} />
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 20,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                عندك Brand أو بيزنس أونلاين؟
              </span>
            </div>
            <span
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 800,
                color: BRAND.creamSurface,
                backgroundColor: BRAND.burgundy,
                padding: "3px 10px",
                borderRadius: 999,
              }}
            >
              @devmohamed7salama
            </span>
          </div>

          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 30,
              fontWeight: 900,
              color: BRAND.inkBlack,
              lineHeight: 1.28,
            }}
          >
            ده الوقت المناسب عشان أنفذ لك{" "}
            <span
              style={{
                fontFamily: FONTS.english,
                color: BRAND.creamSurface,
                backgroundColor: BRAND.burgundy,
                padding: "2px 12px",
                borderRadius: 10,
                display: "inline-block",
              }}
            >
              Website
            </span>{" "}
            يليق بالبراند بتاعك!
          </div>
        </NeoBrutalistCard>
      </div>

      {frame >= 222 && (
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 110,
            right: 110,
            transform: `scale(${commentCtaPop})`,
            opacity: commentCtaPop,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.creamSurface}
            borderWidth={2}
            shadowColor={BRAND.inkBlack}
            shadowOffset={5}
            borderRadius={16}
            padding="16px 20px"
          >
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 19,
                fontWeight: 800,
                color: BRAND.warmBeige,
                marginBottom: 8,
              }}
            >
              اكتب في الكومنتات وهبعت لك كل التفاصيل فوراً:
            </div>
            <div
              dir="rtl"
              style={{
                backgroundColor: BRAND.creamSurface,
                border: `2px solid ${BRAND.inkBlack}`,
                borderRadius: 12,
                padding: "10px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 28,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                « ويب سايت »
              </span>
              <span
                style={{
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.cairo,
                  fontSize: 16,
                  fontWeight: 900,
                  padding: "5px 16px",
                  borderRadius: 8,
                }}
              >
                إرسال تعليق
              </span>
            </div>
          </NeoBrutalistCard>
        </div>
      )}

      <TrackedHudCallout
        trackX={track.cx}
        trackY={track.cy}
        cardSide="right"
        label="اكتب «ويب سايت»"
        sublabel="هبعت لك كل التفاصيل في الرسائل"
        codeTag="CTA // COMMENT"
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// PERSISTENT TOP EDITORIAL MASTHEAD IN EXPANDED SAFE AREA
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
          #04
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
// MASTER COMPOSITION: VID 4 (500,000 EGP FINE vs E-COMMERCE WEBSITE)
// Duration: 94.70s (2841 frames @ 30fps, 1080x1920)
// ============================================================================
export const OnlineFineWebsiteMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const track = getTrackedPointAtTime(t);

  const isFullMotionCanvas =
    (t >= 5.7 && t < 25.5) ||
    (t >= 31.07 && t < 44.07) ||
    (t >= 55.9 && t < 81.35);

  // Always >= 1.00 (1.00 to 1.032) so the video NEVER zooms out below 1.0 and NEVER shows white/beige borders!
  const camZoom = 1.016 + Math.sin(t * 1.1) * 0.016;

  // User rule for Caption Placement:
  // - During Scene 3 (23s..31.07s full-screen camera shot): place caption above creator's head (topOverride = 235) where there is empty space so it doesn't cover his body.
  // - From 44s onwards (t >= 44.0): keep caption in its standard lower safe-area position (topOverride = undefined, bottomOverride = 465).
  const captionTopOverride =
    t >= 25.5 && t < 31.07 ? 235 : undefined;

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.inkBlack, overflow: "hidden" }}>
      <GlobalBrandStyles />

      {/* Master Synced Video & Audio Track (Always >= 1.0 scale, edge-to-edge 1080x1920) */}
      <AbsoluteFill
        style={{
          opacity: isFullMotionCanvas ? 0 : 1,
          transform: `scale(${camZoom})`,
          transformOrigin: "540px 960px",
        }}
      >
        <OffthreadVideo
          src={staticFile("vid4_master.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/*Persistent Top Masthead inside Expanded Safe Area (on full-screen camera shots) */}
      {!isFullMotionCanvas && <SafeTopEditorialMasthead />}

      {/* SCENE 1 (0.0s -> 5.7s): Hook — 500,000 EGP Online Selling Mistake */}
      <Sequence from={0} durationInFrames={171}>
        <SceneHookHalfMillionOverlay track={track} />
      </Sequence>

      {/* SCENE 2 (5.7s -> 25.5s): 3D Virtual Camera Board-to-Board Pan (FB Comment -> CPA Official Post -> 500k Fine) */}
      <Sequence from={171} durationInFrames={594}>
        <SceneVirtualCameraFacebookToCpaBoards />
      </Sequence>

      {/* SCENE 3 (25.5s -> 31.07s): Full-Screen Camera — Why Rely on Facebook Chat? */}
      <Sequence from={765} durationInFrames={167}>
        <SceneWhyRelyOnFacebookChatOverlay track={track} />
      </Sequence>

      {/* SCENE 4 (31.07s -> 44.07s): 3D Virtual Camera Board-to-Board Pan (Customer DMs Flood -> Team Burnout) */}
      <Sequence from={932} durationInFrames={390}>
        <SceneVirtualCameraChatChaosBoards />
      </Sequence>

      {/* SCENE 5 (44.07s -> 55.90s): Full-Screen Camera — The Solution: E-Commerce Website */}
      <Sequence from={1322} durationInFrames={355}>
        <SceneSolutionWebsiteIntroOverlay track={track} />
      </Sequence>

      {/* SCENE 6 (55.90s -> 81.35s): 3D Virtual Camera Board-to-Board Pan (4 Connected Boards: No More Chat -> Storefront -> Admin CRUD -> Orders) */}
      <Sequence from={1677} durationInFrames={764}>
        <SceneVirtualCameraWebsiteToDashboardBoards />
      </Sequence>

      {/* SCENE 7 (81.35s -> 94.70s): Full-Screen Camera Outro & CTA ("اكتب كلمة ويب سايت") */}
      <Sequence from={2441} durationInFrames={400}>
        <SceneOutroCtaOverlay track={track} />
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

      {/* Optimal Expanded Safe-Area Word-Level RTL Captions */}
      <EditorialSafeCaptions
        words={WORDS}
        compactMode={isFullMotionCanvas}
        topOverride={captionTopOverride}
        bottomOverride={465}
        safeLeft={110}
        safeRight={110}
      />

      {/* ==================================================================
          STUDIO SFX LAYER (Swoosh Waves ONLY on Wave Transitions + 3D Camera Whooshes)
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

      {/* 3D Camera Move Whoosh SFX inside Virtual Board Canvases */}
      {CAMERA_3D_PAN_TIMES.map((panSec, i) => (
        <Sequence
          key={`cam-pan-${i}`}
          from={Math.round(panSec * fps)}
          durationInFrames={25}
        >
          <Audio src={staticFile("sfx/whoosh.wav")} volume={0.38} />
        </Sequence>
      ))}

      {/* Pop & Click SFX for UI Cards & Comment Replies */}
      {[0.2, 2.8, 7.1, 13.5, 31.3, 32.6, 34.0, 35.5, 51.8, 56.2, 63.7, 66.8, 89.0].map(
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

      {/* Stamp Hit SFX for Penalty & Warnings */}
      {[10.6, 15.4, 21.5, 38.5, 78.0].map((stampSec, i) => (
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
