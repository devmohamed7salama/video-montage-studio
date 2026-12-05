import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface WordCaption {
  text: string;
  startMs: number;
  endMs: number;
  timestampMs?: number;
  confidence?: number;
}

interface ArabicCaptionsProps {
  captions: WordCaption[];
  wordsPerPage?: number;
  bottomOffset?: number;
  accentColor?: string;
}

export const ArabicCaptions: React.FC<ArabicCaptionsProps> = ({
  captions,
  wordsPerPage = 4,
  bottomOffset = 180,
  accentColor = "#FACC15",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  if (!captions || captions.length === 0) return null;

  // Group words into pages of N words
  const pages: WordCaption[][] = [];
  for (let i = 0; i < captions.length; i += wordsPerPage) {
    pages.push(captions.slice(i, i + wordsPerPage));
  }

  const activePage = pages.find((page) => {
    const start = page[0].startMs - 150;
    const end = page[page.length - 1].endMs + 250;
    return currentTimeMs >= start && currentTimeMs <= end;
  });

  if (!activePage) return null;

  const pageStartFrame = Math.floor((activePage[0].startMs / 1000) * fps);
  const entrance = spring({
    frame: Math.max(0, frame - pageStartFrame),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.7 },
  });

  const translateY = interpolate(entrance, [0, 1], [35, 0]);

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        bottom: bottomOffset,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 48px",
        zIndex: 50,
        transform: `translateY(${translateY}px) scale(${0.92 + entrance * 0.08})`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "16px",
          background: "rgba(15, 23, 42, 0.82)",
          backdropFilter: "blur(16px)",
          padding: "20px 36px",
          borderRadius: "28px",
          border: "2px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.55)",
        }}
      >
        {activePage.map((word, idx) => {
          const isActive =
            currentTimeMs >= word.startMs - 40 && currentTimeMs <= word.endMs + 80;
          const wordStartFrame = Math.floor((word.startMs / 1000) * fps);
          const wordPop = isActive
            ? spring({
                frame: Math.max(0, frame - wordStartFrame),
                fps,
                config: { damping: 10, stiffness: 220 },
              })
            : 0;

          const scale = 1 + wordPop * 0.16;

          return (
            <span
              key={`${word.startMs}-${idx}`}
              style={{
                display: "inline-block",
                fontFamily: "'Cairo', 'Tajawal', 'Segoe UI', sans-serif",
                fontSize: "52px",
                fontWeight: 900,
                color: isActive ? "#0F172A" : "#F8FAFC",
                background: isActive ? accentColor : "transparent",
                padding: isActive ? "4px 18px" : "4px 6px",
                borderRadius: "16px",
                transform: `scale(${scale})`,
                transition: "background 0.08s ease, color 0.08s ease",
                textShadow: isActive ? "none" : "0 4px 16px rgba(0,0,0,0.8)",
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

