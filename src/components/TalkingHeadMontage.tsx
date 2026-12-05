import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ArabicCaptions, WordCaption } from "./ArabicCaptions";
import { CodeWalkthrough } from "./CodeWalkthrough";
import sampleCaptions from "../../public/captions.json";

export interface TalkingHeadProps {
  speakerName?: string;
  speakerRole?: string;
  accentColor?: string;
}

/**
 * المسار الثاني: الظهور الشخصي أمام الكاميرا (Talking Head / On-Camera Montage)
 * يدعم 3 أوضاع ديناميكية للكاميرا:
 * 1. Full-Screen Camera + Lower Thirds + Dynamic Punch-In Zoom
 * 2. Picture-in-Picture (PiP Split Screen) عند ظهور الكود البرمجي أو المرفقات
 * 3. B-Roll / Full Visual Overlay مع استمرار صوت المتحدث والكابشن
 */
export const TalkingHeadMontage: React.FC<TalkingHeadProps> = ({
  speakerName = "المهندس سلامة",
  speakerRole = "صانع محتوى تقني & مطور برمجيات",
  accentColor = "#38BDF8",
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isVertical = height > width;

  // Switch between Fullscreen Camera (0-180) and Split-Screen PiP + Code (180-540)
  const isPiPMode = frame >= 180 && frame < 420;
  const pipTransition = spring({
    frame: isPiPMode ? Math.max(0, frame - 180) : Math.max(0, 420 - frame),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  // Subtle Dynamic Punch-In Zoom to smooth Jump Cuts
  const dynamicZoom = interpolate(frame % 150, [0, 75, 150], [1.0, 1.07, 1.0]);

  // Lower Third entrance animation
  const lowerThirdSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  return (
    <AbsoluteFill
      style={{
        background: "#090D16",
        overflow: "hidden",
        fontFamily: "'Cairo', 'Tajawal', 'Segoe UI', sans-serif",
      }}
    >
      {/* Sound Design */}
      <Sequence from={15}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={180}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={420}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.5} />
      </Sequence>

      {/* Background Workspace when in PiP Split-Screen Mode */}
      {isPiPMode && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 50% 25%, #1e293b 0%, #090d16 80%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: isVertical ? "flex-start" : "center",
            alignItems: "center",
            paddingTop: isVertical ? "120px" : "0px",
          }}
        >
          <div
            dir="rtl"
            style={{
              fontSize: "42px",
              fontWeight: 900,
              color: "#FACC15",
              marginBottom: "28px",
            }}
          >
            🎥 وضع تقسيم الشاشة التلقائي (Camera PiP + Code Showcase)
          </div>
          <CodeWalkthrough
            title="TalkingHeadController.tsx"
            lines={[
              { code: "// وضع الكاميرا التفاعلي مع الكود", color: "#94A3B8" },
              {
                code: "const mode = isCodeSpeaking ? 'PIP_CORNER' : 'FULL_CAM';",
                highlight: true,
                color: "#FACC15",
              },
              {
                code: "const zoom = smoothJumpCut(currentFrame);",
                highlight: true,
                color: "#38BDF8",
              },
              {
                code: "return <CameraLayer mode={mode} zoom={zoom} />;",
                color: "#4ADE80",
              },
            ]}
          />
        </AbsoluteFill>
      )}

      {/* Camera Layer (Morphs smoothly between Fullscreen and Floating PiP Frame!) */}
      <div
        style={{
          position: "absolute",
          top: isPiPMode ? (isVertical ? "56%" : "58%") : "0%",
          right: isPiPMode ? "48px" : "0px",
          width: isPiPMode ? (isVertical ? "360px" : "440px") : "100%",
          height: isPiPMode ? (isVertical ? "360px" : "280px") : "100%",
          borderRadius: isPiPMode ? "36px" : "0px",
          border: isPiPMode ? `5px solid ${accentColor}` : "none",
          boxShadow: isPiPMode
            ? "0 24px 60px rgba(0,0,0,0.8), 0 0 35px rgba(56, 189, 248, 0.4)"
            : "none",
          overflow: "hidden",
          transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          zIndex: 20,
          background:
            "linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e1b4b 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${isPiPMode ? 1 : dynamicZoom})`,
        }}
      >
        {/* Note: When inputs/raw_cam.mp4 is placed in public/clean_video.mp4, <OffthreadVideo src={staticFile("clean_video.mp4")} /> renders here */}
        <div
          style={{
            fontSize: isPiPMode ? "72px" : "130px",
            marginBottom: "16px",
          }}
        >
          🎥
        </div>
        <div
          dir="rtl"
          style={{
            fontSize: isPiPMode ? "26px" : "46px",
            fontWeight: 900,
            color: "#FFFFFF",
            textAlign: "center",
            padding: "0 24px",
          }}
        >
          {isPiPMode
            ? "كادر الكاميرا المصغر (PiP)"
            : "كادر الكاميرا الرئيسي (Talking Head + Dynamic Zoom)"}
        </div>
        {!isPiPMode && (
          <div
            dir="rtl"
            style={{
              marginTop: "16px",
              fontSize: "28px",
              color: "#94A3B8",
              background: "rgba(15, 23, 42, 0.7)",
              padding: "10px 28px",
              borderRadius: "999px",
            }}
          >
            ضع ملفك في inputs/raw_cam.mp4 ليظهر هنا تلقائياً مع قص السكتات
          </div>
        )}
      </div>

      {/* Animated Arabic Lower Third (Speaker Identity Card) */}
      {frame >= 15 && frame < 165 && (
        <div
          dir="rtl"
          style={{
            position: "absolute",
            top: isVertical ? "120px" : "80px",
            right: "56px",
            zIndex: 35,
            background: "rgba(15, 23, 42, 0.88)",
            backdropFilter: "blur(16px)",
            borderRight: `8px solid ${accentColor}`,
            padding: "20px 36px",
            borderRadius: "20px",
            boxShadow: "0 20px 45px rgba(0,0,0,0.5)",
            transform: `translateX(${interpolate(
              lowerThirdSpring,
              [0, 1],
              [120, 0]
            )}px)`,
          }}
        >
          <div
            style={{
              fontSize: "38px",
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            {speakerName}
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: accentColor,
            }}
          >
            {speakerRole}
          </div>
        </div>
      )}

      {/* Word-by-Word Interactive Arabic Captions in Safe Zone */}
      <ArabicCaptions
        captions={sampleCaptions as WordCaption[]}
        bottomOffset={isVertical ? 220 : 85}
        accentColor="#FACC15"
      />
    </AbsoluteFill>
  );
};

