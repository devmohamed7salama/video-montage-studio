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

export interface VoiceOverProps {
  title?: string;
  subtitle?: string;
  accentColor?: string;
}

export const VoiceOverMontage: React.FC<VoiceOverProps> = ({
  title = "استوديو المونتاج البرمجي الذكي",
  subtitle = "أنميشن • ترانزيشن • كابشن عربي • تحويل الكود لفيديو 60FPS",
  accentColor = "#FACC15",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const isVertical = height > width;

  // Hook Scene (0s -> 3.5s = frames 0 -> 210)
  const hookSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  // Transition wipe between Scene 1 (Hook) and Scene 2 (Code Walkthrough) around frame 195
  const scene2Progress = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Scene 3 (Pipeline Architecture Summary) around frame 380
  const scene3Progress = spring({
    frame: Math.max(0, frame - 375),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Progress bar at bottom
  const progressWidth = interpolate(frame, [0, durationInFrames], [0, 100]);

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 20%, #1e293b 0%, #090d16 70%, #020617 100%)",
        overflow: "hidden",
        fontFamily: "'Cairo', 'Tajawal', 'Segoe UI', sans-serif",
      }}
    >
      {/* Animated Grid Background */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(56, 189, 248, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          transform: `translateY(${(frame * 0.6) % 64}px)`,
        }}
      />

      {/* Built-in Studio Sound Effects synced to transitions */}
      <Sequence from={5}>
        <Audio src={staticFile("sfx/sub_impact.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={18}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={188}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={230}>
        <Audio src={staticFile("sfx/typing.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={373}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={400}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.5} />
      </Sequence>

      {/* SCENE 1: High-Retention Arabic Hook (Frames 0 - 200) */}
      {frame < 210 && (
        <AbsoluteFill
          dir="rtl"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "60px",
            opacity: interpolate(frame, [185, 205], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `scale(${interpolate(hookSpring, [0, 1], [0.7, 1])})`,
          }}
        >
          <div
            style={{
              background: "rgba(56, 189, 248, 0.14)",
              border: "2px solid rgba(56, 189, 248, 0.4)",
              color: "#38BDF8",
              padding: "12px 32px",
              borderRadius: "999px",
              fontSize: isVertical ? "34px" : "28px",
              fontWeight: 800,
              marginBottom: "32px",
              boxShadow: "0 0 35px rgba(56, 189, 248, 0.25)",
            }}
          >
            ⚡ المسار الأول: فويس أوفر + موشن جرافيك كامل
          </div>

          <h1
            style={{
              fontSize: isVertical ? "82px" : "76px",
              fontWeight: 900,
              color: "#FFFFFF",
              textAlign: "center",
              lineHeight: 1.25,
              margin: "0 0 28px 0",
              textShadow: "0 12px 40px rgba(0, 0, 0, 0.7)",
            }}
          >
            {title}
          </h1>

          <p
            style={{
              fontSize: isVertical ? "40px" : "34px",
              fontWeight: 700,
              color: accentColor,
              textAlign: "center",
              maxWidth: "900px",
            }}
          >
            {subtitle}
          </p>
        </AbsoluteFill>
      )}

      {/* SCENE 2: Animated 3D Code Walkthrough (Frames 190 - 390) */}
      {frame >= 188 && frame < 395 && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "48px",
            opacity: interpolate(frame, [370, 390], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(scene2Progress, [0, 1], [120, 0])}px)`,
          }}
        >
          <div
            dir="rtl"
            style={{
              fontSize: isVertical ? "48px" : "42px",
              fontWeight: 900,
              color: "#F8FAFC",
              marginBottom: "36px",
              textAlign: "center",
            }}
          >
            💻 تحويل الكود البرمجي إلى مشاهد متحركة تلقائياً
          </div>
          <CodeWalkthrough
            title="video-montage-studio / Root.tsx"
            lines={[
              {
                code: 'import { Composition } from "remotion";',
                color: "#7DD3FC",
              },
              {
                code: 'import { cleanAudio, whisperCaptions } from "./pipeline";',
                color: "#C084FC",
              },
              { code: "", color: "#94A3B8" },
              {
                code: "export const RenderStudio = async (voiceover) => {",
                color: "#F8FAFC",
              },
              {
                code: '  const mastered = await cleanAudio(voiceover, "-14LUFS");',
                highlight: true,
                color: "#FACC15",
              },
              {
                code: "  const words = await whisperCaptions(mastered);",
                highlight: true,
                color: "#4ADE80",
              },
              {
                code: '  return renderVideo({ fps: 60, crf: 17, words });',
                color: "#38BDF8",
              },
              { code: "};", color: "#F8FAFC" },
            ]}
          />
        </AbsoluteFill>
      )}

      {/* SCENE 3: Pipeline Cards & Deliverables (Frames 375 - End) */}
      {frame >= 373 && (
        <AbsoluteFill
          dir="rtl"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "56px",
            transform: `scale(${interpolate(scene3Progress, [0, 1], [0.85, 1])})`,
          }}
        >
          <h2
            style={{
              fontSize: isVertical ? "60px" : "54px",
              fontWeight: 900,
              color: "#FFFFFF",
              marginBottom: "40px",
              textAlign: "center",
            }}
          >
            🚀 جاهز لاستلام ملفاتك وإخراج 4K / 60FPS
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isVertical ? "1fr" : "1fr 1fr",
              gap: "24px",
              width: "90%",
              maxWidth: "1000px",
            }}
          >
            {[
              { icon: "🎙️", label: "هندسة صوتية وقص السكتات آلياً (FFmpeg)" },
              { icon: "📝", label: "كابشن عربي/إنجليزي كلمة بكلمة (Whisper)" },
              { icon: "🎨", label: "توليد صور ومرفقات بالذكاء الاصطناعي" },
              { icon: "⚡", label: "أنميشن وترانزيشن 60 إطار في الثانية" },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(30, 41, 59, 0.78)",
                  border: "2px solid rgba(250, 204, 21, 0.35)",
                  borderRadius: "24px",
                  padding: "28px 32px",
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  fontSize: "34px",
                  fontWeight: 800,
                  color: "#F8FAFC",
                  boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
                }}
              >
                <span style={{ fontSize: "48px" }}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* Word-by-Word Interactive Arabic Captions */}
      <ArabicCaptions
        captions={sampleCaptions as WordCaption[]}
        bottomOffset={isVertical ? 220 : 95}
        accentColor={accentColor}
      />

      {/* Sleek Bottom Retention Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: "12px",
          width: `${progressWidth}%`,
          background: `linear-gradient(90deg, #38BDF8 0%, ${accentColor} 100%)`,
          boxShadow: "0 0 20px rgba(250, 204, 21, 0.8)",
        }}
      />
    </AbsoluteFill>
  );
};

