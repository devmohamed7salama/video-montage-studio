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
import captionsData from "../../public/vid9_captions.json";
import {
  BRAND,
  BrandCrownIcon,
  CaptionWord,
  FONTS,
  GlobalBrandStyles,
} from "./BurgundyEditorialSystem";

const WORDS = captionsData as CaptionWord[];

// Safe Area Padding for 9:16 Reels
const SAFE_X = 110;
const SAFE_WIDTH = 1080 - SAFE_X * 2; // 860px

// Brand Wave Transitions ONLY on major scene cuts (not every 2 seconds!)
const WAVE_TRANSITION_TIMES = [
  8.96,  // Cut into Avatar Inside Website + Social Media Click
  21.34, // Cut into Simple & Calm Philosophy (light blur)
  31.94, // Cut into Talking Portfolio Showcase
  41.66, // Cut into Final CTA (salama7.vercel.app)
];

// ============================================================================
// MINIMAL VECTOR ICONS (ZERO UNICODE EMOJIS)
// ============================================================================
const VolumeWaveVector: React.FC<{ size?: number; color?: string; active?: number }> = ({
  size = 28,
  color = "#FFFFFF",
  active = 1,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M11 5L6 9H2V15H6L11 19V5Z" fill={color} />
    {active > 0.3 && (
      <path
        d="M15.54 8.46C16.4774 9.39764 17.0039 10.6692 17.0039 11.995C17.0039 13.3208 16.4774 14.5924 15.54 15.53"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    )}
    {active > 0.65 && (
      <path
        d="M18.5 5.5C20.1569 7.15685 21.0879 9.40392 21.0879 11.7475C21.0879 14.0911 20.1569 16.3382 18.5 17.995"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    )}
  </svg>
);

const CursorPointerVector: React.FC<{ size?: number }> = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M5 3L19 12L12 14L9 21L5 3Z"
      fill="#FFFFFF"
      stroke={BRAND.inkBlack}
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const LinkIconVector: React.FC<{ size?: number; color?: string }> = ({
  size = 24,
  color = BRAND.burgundy,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// ============================================================================
// PERSISTENT TOP EDITORIAL MASTHEAD
// ============================================================================
const SafeTopEditorialMasthead: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 126,
      left: SAFE_X,
      right: SAFE_X,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      zIndex: 82,
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        backgroundColor: "rgba(255, 249, 242, 0.96)",
        border: `2.5px solid ${BRAND.inkBlack}`,
        borderRadius: 999,
        padding: "7px 16px",
        boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <span
        style={{
          backgroundColor: BRAND.burgundy,
          color: BRAND.creamSurface,
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 900,
          padding: "2px 9px",
          borderRadius: 999,
        }}
      >
        #09
      </span>
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 900,
          color: BRAND.inkBlack,
        }}
      >
        SALAMA7.VERCEL.APP
      </span>
    </div>

    <div
      style={{
        backgroundColor: "rgba(255, 249, 242, 0.96)",
        border: `2.5px solid ${BRAND.inkBlack}`,
        borderRadius: 999,
        padding: "7px 16px",
        boxShadow: `3px 3px 0px ${BRAND.inkBlack}`,
        display: "flex",
        alignItems: "center",
        gap: 7,
      }}
    >
      <BrandCrownIcon size={17} color={BRAND.burgundy} />
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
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
// NO-BACKGROUND INSTAGRAM STORY CAIRO CAPTIONS ("الكابشن بدون خلفيه")
// ============================================================================
const NoBgCairoCaptions: React.FC<{
  words: CaptionWord[];
  bottomOverride?: number;
}> = ({ words, bottomOverride = 445 }) => {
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
          backgroundColor: "transparent",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px 14px",
          maxWidth: SAFE_WIDTH,
        }}
      >
        {segWords.map((w, idx) => {
          const isCurrent = idx === localActiveIdx;
          const isPast = idx < localActiveIdx;
          const isNext = idx === localActiveIdx + 1;

          const wordOpacity = isCurrent
            ? 1.0
            : isPast
              ? 0.9
              : isNext
                ? 0.38
                : 0.2;

          const wordScale = isCurrent ? 1.14 : 1.0;
          const wordLift = isCurrent ? -4 : 0;

          return (
            <span
              key={`${w.segId}-${idx}`}
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 44,
                fontWeight: 900,
                color: isCurrent ? "#FFD166" : "#FFF9F2",
                opacity: wordOpacity,
                transform: `scale(${wordScale}) translateY(${wordLift}px)`,
                transition: "all 0.1s cubic-bezier(0.22, 1, 0.36, 1)",
                WebkitTextStroke: isCurrent
                  ? "1.5px rgba(36, 21, 26, 0.9)"
                  : "1px rgba(18, 8, 12, 0.85)",
                textShadow: isCurrent
                  ? "0 0 20px rgba(113, 13, 44, 0.95), 0 4px 12px rgba(0, 0, 0, 0.95)"
                  : "0 3px 10px rgba(0, 0, 0, 0.95), 0 0 6px rgba(0, 0, 0, 0.85)",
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
// BRAND WAVE TRANSITION OVERLAY (ONLY ON MAJOR CUTS)
// ============================================================================
const BrandWaveTransitionOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const halfWindow = 0.24;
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
// SCENE 1 (0.00s -> 8.96s): TALKING WEBSITE HOOK + SHOCK EFFECT AT 2.70s
// ("أيوه زي ما بقول لك كده ويب سايت بيتكلم" -> Shockwaves + Shake + Punch Zoom!)
// ============================================================================
const Scene1TalkingWebsiteAndShockHook: React.FC = () => {
  const frame = useCurrentFrame(); // 0..269
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const isShockPhase = t >= 2.7 && t < 5.1;
  const shockFrame = Math.max(0, frame - Math.round(2.7 * fps));

  const enter = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 155 },
  });

  const shockPop = spring({
    frame: shockFrame,
    fps,
    config: { damping: 9, stiffness: 220 },
  });

  // Expanding shockwave rings when "أيوه زي ما بقول لك كده ويب سايت بيتكلم" hits
  const ring1Scale = interpolate(shockFrame, [0, 28], [0.4, 2.3], {
    extrapolateRight: "clamp",
  });
  const ring1Opacity = interpolate(shockFrame, [0, 28], [0.9, 0], {
    extrapolateRight: "clamp",
  });

  const ring2Scale = interpolate(shockFrame, [6, 36], [0.4, 2.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring2Opacity = interpolate(shockFrame, [6, 36], [0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const avatarBob = Math.sin(frame * 0.22) * 8;
  const waveBars = [0.4, 0.85, 1.0, 0.65, 0.9, 0.5];

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      {/* Shockwave Rings on "أيوه زي ما بقول لك كده" */}
      {isShockPhase && shockFrame < 38 && (
        <div
          style={{
            position: "absolute",
            top: 310,
            left: "50%",
            width: 320,
            height: 320,
            marginLeft: -160,
            marginTop: -160,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 280,
              height: 280,
              borderRadius: "50%",
              border: "6px solid #FFD166",
              transform: `scale(${ring1Scale})`,
              opacity: ring1Opacity,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 280,
              height: 280,
              borderRadius: "50%",
              border: `5px solid ${BRAND.burgundy}`,
              transform: `scale(${ring2Scale})`,
              opacity: ring2Opacity,
            }}
          />
        </div>
      )}

      {/* Compact Top Pill Card strictly above head (top: 192..440) */}
      <div
        style={{
          position: "absolute",
          top: 194,
          left: SAFE_X,
          right: SAFE_X,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${isShockPhase ? 1 + (1 - Math.min(1, shockPop)) * 0.14 : enter})`,
        }}
      >
        <div
          dir="rtl"
          style={{
            width: "100%",
            backgroundColor: isShockPhase ? BRAND.burgundy : "#FFF9F2",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 26,
            padding: "16px 22px",
            boxShadow: isShockPhase
              ? `0 18px 40px rgba(113,13,44,0.55), 6px 6px 0px ${BRAND.inkBlack}`
              : `0 14px 30px rgba(0,0,0,0.32), 6px 6px 0px ${BRAND.inkBlack}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          {/* Pixel-Art Face Mascot Speaking */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: 20,
                backgroundColor: isShockPhase ? "#FFD166" : BRAND.warmBeige,
                border: `2.5px solid ${BRAND.inkBlack}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `translateY(${avatarBob}px) rotate(${Math.sin(frame * 0.15) * 6}deg)`,
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              <img
                src={staticFile("assets/vid9_avatar.png")}
                alt="Salama Avatar"
                style={{ width: 66, height: 66, objectFit: "contain" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: isShockPhase ? 31 : 27,
                  fontWeight: 900,
                  color: isShockPhase ? "#FFFFFF" : BRAND.inkBlack,
                }}
              >
                {isShockPhase
                  ? "أيوه.. ويب سايت بيتكلم بجد!"
                  : "تخيل موقع بيحكي عن نفسه؟"}
              </span>
              <span
                dir="ltr"
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: isShockPhase ? "#FFD166" : BRAND.burgundy,
                }}
              >
                salama7.vercel.app • VOICE ENABLED
              </span>
            </div>
          </div>

          {/* Live Voice Waveform Bars */}
          <div style={{ display: "flex", alignItems: "center", gap: 5, height: 48 }}>
            <VolumeWaveVector
              size={28}
              color={isShockPhase ? "#FFD166" : BRAND.burgundy}
              active={(Math.sin(frame * 0.3) + 1) / 2}
            />
            {waveBars.map((base, idx) => {
              const h = 14 + Math.abs(Math.sin(frame * 0.28 + idx * 0.9)) * 32 * base;
              return (
                <div
                  key={idx}
                  style={{
                    width: 6,
                    height: h,
                    borderRadius: 3,
                    backgroundColor: isShockPhase ? "#FFD166" : BRAND.burgundy,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (8.96s -> 16.10s): INTERACTIVE FACE INSIDE WEBSITE + SOCIAL CLICK
// ("حطيت وشي جوه الويب سايت وتقدر تحركه وتدوس عليه يفتح لك السوشيال ميديا")
// ============================================================================
const Scene2InteractiveAvatarWebsite: React.FC = () => {
  const frame = useCurrentFrame(); // 269..483
  const localFrame = frame - 269;
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 150 },
  });

  // Avatar moves smoothly inside mini browser then gets clicked around localFrame 95
  const avatarX = interpolate(localFrame, [15, 55, 85], [-70, 55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const avatarY = Math.sin(localFrame * 0.14) * 10;

  const isClicked = localFrame >= 98;
  const clickPop = spring({
    frame: localFrame - 98,
    fps,
    config: { damping: 10, stiffness: 200 },
  });

  // Cursor moves onto the avatar and clicks
  const cursorX = interpolate(localFrame, [50, 92], [180, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(localFrame, [50, 92], [70, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorScale = localFrame >= 92 && localFrame <= 102 ? 0.8 : 1.0;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      <div
        style={{
          position: "absolute",
          top: 192,
          left: SAFE_X,
          right: SAFE_X,
          transform: `scale(${enter})`,
        }}
      >
        <div
          style={{
            backgroundColor: "#FFF9F2",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 26,
            padding: "14px 20px",
            boxShadow: `0 16px 34px rgba(0,0,0,0.32), 6px 6px 0px ${BRAND.inkBlack}`,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {/* Top label */}
          <div
            dir="rtl"
            style={{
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
              وشي جوه الموقع: حركه ودوس عليه!
            </span>
            <span
              dir="ltr"
              style={{
                backgroundColor: BRAND.burgundy,
                color: "#FFFFFF",
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 900,
                padding: "4px 12px",
                borderRadius: 999,
              }}
            >
              DRAG & CLICK
            </span>
          </div>

          {/* Interactive Mini Stage with Pixel Face + Cursor + Social Badges */}
          <div
            style={{
              position: "relative",
              height: 165,
              backgroundColor: "#F5EDE3",
              borderRadius: 18,
              border: `2px solid ${BRAND.inkBlack}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Social Media Pills popping out after click */}
            {isClicked && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 24px",
                  transform: `scale(${clickPop})`,
                }}
              >
                {["GitHub", "LinkedIn"].map((net, i) => (
                  <div
                    key={net}
                    style={{
                      backgroundColor: i === 0 ? BRAND.inkBlack : BRAND.burgundy,
                      color: "#FFFFFF",
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 900,
                      padding: "8px 18px",
                      borderRadius: 14,
                      border: `2px solid ${BRAND.inkBlack}`,
                      boxShadow: "0 6px 14px rgba(0,0,0,0.2)",
                    }}
                  >
                    {net}
                  </div>
                ))}
              </div>
            )}

            {/* Moving Pixel-Art Face */}
            <div
              style={{
                position: "relative",
                transform: `translate(${isClicked ? 0 : avatarX}px, ${avatarY}px) scale(${
                  isClicked ? 1 + (1 - Math.min(1, clickPop)) * 0.25 : 1
                })`,
              }}
            >
              <img
                src={staticFile("assets/vid9_avatar.png")}
                alt="Interactive Salama Face"
                style={{
                  width: 112,
                  height: 112,
                  objectFit: "contain",
                  filter: "drop-shadow(0 8px 14px rgba(36,21,26,0.35))",
                }}
              />
              {/* Animated Cursor */}
              {localFrame >= 45 && localFrame <= 125 && (
                <div
                  style={{
                    position: "absolute",
                    left: "55%",
                    top: "55%",
                    transform: `translate(${cursorX}px, ${cursorY}px) scale(${cursorScale})`,
                  }}
                >
                  <CursorPointerVector size={34} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (16.10s -> 21.34s): SOCCER PLAYER KICKING HIS FACE AS A SOCCER BALL!
// ("ومش بس كده ده أنا لسه بفكر أخليه يلعب كورة كمان")
// ============================================================================
const Scene3SoccerPlayerKicksAvatar: React.FC = () => {
  const frame = useCurrentFrame(); // 483..640
  const localFrame = frame - 483;
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 155 },
  });

  // Loop kick every 68 frames (~2.26s) so it kicks twice cleanly during this 5.24s scene!
  const cycle = localFrame % 68;
  // Leg angle: winds back (-40deg) at cycle 0..14, kicks forward (+52deg) at 14..24, settles back
  const kickAngle = interpolate(
    cycle,
    [0, 12, 20, 38, 68],
    [-15, -45, 55, 10, -15],
    { extrapolateRight: "clamp" }
  );

  // Face Ball trajectory after kick impact at cycle 18!
  const ballProgress = interpolate(cycle, [18, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ballX = interpolate(ballProgress, [0, 1], [150, 660]);
  const ballArcY = -Math.sin(ballProgress * Math.PI) * 105;
  const ballSpin = ballProgress * 720;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      <div
        style={{
          position: "absolute",
          top: 192,
          left: SAFE_X,
          right: SAFE_X,
          transform: `scale(${enter})`,
        }}
      >
        <div
          style={{
            backgroundColor: "#14261C",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 26,
            padding: "12px 18px",
            boxShadow: `0 18px 36px rgba(0,0,0,0.4), 6px 6px 0px ${BRAND.inkBlack}`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            overflow: "hidden",
          }}
        >
          {/* Top Title */}
          <div
            dir="rtl"
            style={{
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
                color: "#FFFFFF",
              }}
            >
              قريباً: أفاتاري بيلعب كورة جوه الموقع!
            </span>
            <span
              dir="ltr"
              style={{
                backgroundColor: "#10B981",
                color: BRAND.inkBlack,
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 900,
                padding: "4px 12px",
                borderRadius: 999,
              }}
            >
              GOAL PHYSICS
            </span>
          </div>

          {/* Pitch Stage: Player on Left, Kicked Avatar-Ball Flying into Goal on Right */}
          <div
            style={{
              position: "relative",
              height: 180,
              backgroundColor: "#1D4D2E",
              borderRadius: 18,
              border: "2px solid #34D399",
              overflow: "hidden",
            }}
          >
            {/* Pitch Chalk Lines */}
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: 0,
                right: 0,
                height: 3,
                backgroundColor: "rgba(255,255,255,0.45)",
              }}
            />

            {/* Goal Post on the Right */}
            <div
              style={{
                position: "absolute",
                right: 26,
                bottom: 24,
                width: 78,
                height: 112,
                borderTop: "6px solid #FFFFFF",
                borderRight: "6px solid #FFFFFF",
                borderLeft: "2px dashed rgba(255,255,255,0.4)",
                borderTopRightRadius: 8,
                backgroundColor: "rgba(255,255,255,0.08)",
              }}
            />

            {/* Animated Stylized 2D/3D Soccer Player SVG on the Left */}
            <svg
              width="140"
              height="165"
              viewBox="0 0 140 165"
              style={{ position: "absolute", left: 26, bottom: 14 }}
            >
              {/* Head */}
              <circle cx="65" cy="30" r="16" fill="#F3C19D" stroke="#181014" strokeWidth="3" />
              {/* Curly Hair */}
              <path
                d="M49 26 Q55 10 68 12 Q82 14 81 26 Z"
                fill="#181014"
              />
              {/* Torso (Burgundy Jersey) */}
              <rect
                x="50"
                y="48"
                width="30"
                height="46"
                rx="10"
                fill={BRAND.burgundy}
                stroke="#181014"
                strokeWidth="3"
              />
              {/* Standing Leg */}
              <path
                d="M58 94 L52 145 L64 145"
                stroke="#FFF9F2"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Animated Kicking Leg */}
              <g transform={`rotate(${kickAngle} 70 94)`}>
                <path
                  d="M70 94 L76 142 L92 142"
                  stroke="#FFD166"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </svg>

            {/* Mohamed Salama's Pixel Face as the Soccer Ball! */}
            <div
              style={{
                position: "absolute",
                left: ballX,
                bottom: 28 - ballArcY,
                width: 68,
                height: 68,
                transform: `rotate(${ballSpin}deg)`,
                filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.45))",
              }}
            >
              <img
                src={staticFile("assets/vid9_avatar.png")}
                alt="Salama Face Soccer Ball"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (21.34s -> 31.94s): SIMPLE & CALM VS CLUTTERED (VERY LIGHT BLUR 3px)
// ============================================================================
const Scene4SimpleVsClutteredLightBlur: React.FC = () => {
  const frame = useCurrentFrame(); // 640..958
  const localFrame = frame - 640;
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 150 },
  });
  const floatY = Math.sin(localFrame * 0.08) * 5;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 35,
        backgroundColor: "rgba(20, 7, 13, 0.16)",
        backdropFilter: "blur(3px)",
        WebkitBackdropFilter: "blur(3px)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 194 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          transform: `scale(${enter})`,
        }}
      >
        <div
          dir="rtl"
          style={{
            backgroundColor: "#FFF9F2",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 24,
            padding: "16px 20px",
            boxShadow: `0 18px 36px rgba(0,0,0,0.3), 6px 6px 0px ${BRAND.inkBlack}`,
            display: "flex",
            gap: 14,
            alignItems: "center",
          }}
        >
          {/* Left: Noisy Complex Sites */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#FEF2F2",
              border: "2px solid #DC2626",
              borderRadius: 16,
              padding: "12px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 20,
                fontWeight: 900,
                color: "#991B1B",
              }}
            >
              زحمة وحركات كتير
            </span>
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 15,
                fontWeight: 700,
                color: "#7F1D1D",
              }}
            >
              العين تتوه وسط المحتوى
            </span>
          </div>

          {/* Right: Simple & Calm */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#ECFDF5",
              border: "2px solid #10B981",
              borderRadius: 16,
              padding: "12px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 20,
                fontWeight: 900,
                color: "#065F46",
              }}
            >
              بسيط + هادي + بيتكلم
            </span>
            <span
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 15,
                fontWeight: 700,
                color: "#064E3B",
              }}
            >
              يوصل الفكرة في ثواني
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (31.94s -> 41.66s): REAL WEBSITE SHOWCASE (web onscreen.png)
// ============================================================================
const Scene5WebsiteMockupShowcase: React.FC = () => {
  const frame = useCurrentFrame(); // 958..1250
  const localFrame = frame - 958;
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 145 },
  });
  const tiltY = Math.sin(localFrame * 0.05) * 4;
  const floatY = Math.cos(localFrame * 0.07) * 5;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35, perspective: 1300 }}>
      <div
        style={{
          position: "absolute",
          top: 192 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          transform: `scale(${enter}) rotateY(${tiltY}deg)`,
        }}
      >
        <div
          style={{
            backgroundColor: "#FFF9F2",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 24,
            overflow: "hidden",
            boxShadow: `0 20px 40px rgba(0,0,0,0.38), 6px 6px 0px ${BRAND.inkBlack}`,
          }}
        >
          <div style={{ position: "relative" }}>
            <img
              src={staticFile("assets/vid9_web_onscreen.png")}
              alt="Salama Portfolio Website"
              style={{
                width: "100%",
                height: 235,
                objectFit: "cover",
                display: "block",
              }}
            />
            {/* Pixel Avatar Speaking Badge on Corner */}
            <div
              dir="rtl"
              style={{
                position: "absolute",
                bottom: 10,
                right: 10,
                backgroundColor: BRAND.burgundy,
                color: "#FFFFFF",
                borderRadius: 14,
                border: `2px solid ${BRAND.inkBlack}`,
                padding: "6px 12px",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <img
                src={staticFile("assets/vid9_avatar.png")}
                alt="Avatar"
                style={{ width: 28, height: 28, objectFit: "contain" }}
              />
              <span style={{ fontFamily: FONTS.cairo, fontSize: 16, fontWeight: 900 }}>
                الموقع بيحكي لك المكتوب
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (41.66s -> 52.25s): PORTFOLIO LINK IN BIO + COMMENT CTA
// ============================================================================
const Scene6OutroCta: React.FC = () => {
  const frame = useCurrentFrame(); // 1250..1567
  const localFrame = frame - 1250;
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 150 },
  });
  const floatY = Math.sin(localFrame * 0.08) * 5;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      <div
        style={{
          position: "absolute",
          top: 194 + floatY,
          left: SAFE_X,
          right: SAFE_X,
          transform: `scale(${enter})`,
        }}
      >
        <div
          dir="rtl"
          style={{
            backgroundColor: "#FFF9F2",
            border: `3.5px solid ${BRAND.inkBlack}`,
            borderRadius: 24,
            padding: "16px 22px",
            boxShadow: `0 18px 38px rgba(0,0,0,0.35), 6px 6px 0px ${BRAND.inkBlack}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img
              src={staticFile("assets/vid9_avatar.png")}
              alt="Salama Avatar"
              style={{
                width: 64,
                height: 64,
                objectFit: "contain",
                transform: `rotate(${Math.sin(localFrame * 0.14) * 8}deg)`,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 25,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                عايز ويب سايت بيتكلم؟ سيب كومنت!
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <LinkIconVector size={18} color={BRAND.burgundy} />
                <span
                  dir="ltr"
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  https://salama7.vercel.app
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN VID9 MONTAGE COMPOSITION
// ============================================================================
export const Vid9Montage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Shock Punch Zoom + Micro Shake at 2.70s ("أيوه زي ما بقول لك كده ويب سايت بيتكلم")
  const shockFrame = frame - Math.round(2.7 * fps);
  const inShockZoom = shockFrame >= 0 && shockFrame <= 45;
  const punchScale = inShockZoom
    ? interpolate(shockFrame, [0, 5, 22, 45], [1.0, 1.12, 1.05, 1.0], {
        extrapolateRight: "clamp",
      })
    : 1.0;
  const shakeX =
    shockFrame >= 0 && shockFrame <= 14 ? Math.sin(shockFrame * 3.8) * 8 : 0;
  const shakeY =
    shockFrame >= 0 && shockFrame <= 14 ? Math.cos(shockFrame * 4.4) * 6 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", overflow: "hidden" }}>
      <GlobalBrandStyles />

      {/* 1. Speaker Video Layer (Centered, with Shock Punch Zoom + Micro Shake at 2.70s) */}
      <AbsoluteFill
        style={{
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${punchScale})`,
          transformOrigin: "540px 680px",
        }}
      >
        <OffthreadVideo
          src={staticFile("vid9_master.mp4")}
          style={{ width: 1080, height: 1920, objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* 2. Studio Audio Track */}
      <Audio src={staticFile("vid9_master.mp4")} />

      {/* 3. Synchronized Sound Effects */}
      {/* Shock Impact at 2.70s */}
      <Sequence from={Math.round(2.7 * fps)} durationInFrames={35}>
        <Audio src={staticFile("sfx/sub_impact.wav")} volume={0.75} />
      </Sequence>

      {/* Click SFX when cursor clicks avatar inside website */}
      <Sequence from={269 + 95} durationInFrames={15}>
        <Audio src={staticFile("sfx/click.wav")} volume={0.65} />
      </Sequence>

      {/* Soccer Kick Boing SFX (2 kicks inside Scene 3) */}
      <Sequence from={483 + 18} durationInFrames={24}>
        <Audio src={staticFile("sfx/funny_boing.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={483 + 86} durationInFrames={24}>
        <Audio src={staticFile("sfx/funny_boing.wav")} volume={0.55} />
      </Sequence>

      {/* Wave Transition Swooshes ONLY on actual WAVE_TRANSITION_TIMES */}
      {WAVE_TRANSITION_TIMES.map((cutSec, idx) => (
        <Sequence
          key={`wave-sfx-${idx}`}
          from={Math.max(0, Math.round((cutSec - 0.16) * fps))}
          durationInFrames={22}
        >
          <Audio src={staticFile("sfx/swoosh_wave.wav")} volume={0.5} />
        </Sequence>
      ))}

      {/* 4. Scene Overlays (Positioned cleanly above speaker's head) */}
      {t < 8.96 && <Scene1TalkingWebsiteAndShockHook />}
      {t >= 8.96 && t < 16.1 && <Scene2InteractiveAvatarWebsite />}
      {t >= 16.1 && t < 21.34 && <Scene3SoccerPlayerKicksAvatar />}
      {t >= 21.34 && t < 31.94 && <Scene4SimpleVsClutteredLightBlur />}
      {t >= 31.94 && t < 41.66 && <Scene5WebsiteMockupShowcase />}
      {t >= 41.66 && <Scene6OutroCta />}

      {/* 5. Signature Brand Wave Transitions ONLY on major cuts */}
      <BrandWaveTransitionOverlay />

      {/* 6. Persistent Top Editorial Masthead */}
      <SafeTopEditorialMasthead />

      {/* 7. Bottom Black Fade (Subtle, never covers speaker's face/chest) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 55,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.72) 14%, rgba(0,0,0,0.28) 24%, transparent 33%)",
        }}
      />

      {/* 8. No-Background Cairo Captions ("الكابشن بدون خلفيه") */}
      <NoBgCairoCaptions words={WORDS} bottomOverride={445} />
    </AbsoluteFill>
  );
};
