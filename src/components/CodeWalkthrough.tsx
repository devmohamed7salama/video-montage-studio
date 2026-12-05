import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface CodeLine {
  code: string;
  highlight?: boolean;
  color?: string;
}

interface CodeWalkthroughProps {
  title?: string;
  lines: CodeLine[];
  activeHighlightStep?: number;
}

export const CodeWalkthrough: React.FC<CodeWalkthroughProps> = ({
  title = "MontagePipeline.tsx",
  lines,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const rotateX = interpolate(cardSpring, [0, 1], [18, 2]);
  const rotateY = interpolate(frame, [0, 240], [-4, 4], {
    extrapolateRight: "clamp",
  });
  const scale = interpolate(cardSpring, [0, 1], [0.85, 1]);

  return (
    <div
      dir="ltr"
      style={{
        perspective: "1400px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
      }}
    >
      <div
        style={{
          width: "90%",
          maxWidth: "960px",
          background: "linear-gradient(145deg, #1a1b26 0%, #11121d 100%)",
          borderRadius: "28px",
          border: "2px solid rgba(56, 189, 248, 0.28)",
          boxShadow:
            "0 35px 80px rgba(0, 0, 0, 0.7), 0 0 60px rgba(56, 189, 248, 0.16)",
          overflow: "hidden",
          transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
      >
        {/* macOS Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 26px",
            background: "rgba(255, 255, 255, 0.05)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            <div
              style={{
                width: 15,
                height: 15,
                borderRadius: "50%",
                background: "#FF5F56",
              }}
            />
            <div
              style={{
                width: 15,
                height: 15,
                borderRadius: "50%",
                background: "#FFBD2E",
              }}
            />
            <div
              style={{
                width: 15,
                height: 15,
                borderRadius: "50%",
                background: "#27C93F",
              }}
            />
          </div>
          <div
            style={{
              fontFamily: "Consolas, 'JetBrains Mono', monospace",
              fontSize: "20px",
              fontWeight: 700,
              color: "#94A3B8",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "14px",
              padding: "4px 12px",
              borderRadius: "999px",
              background: "rgba(56, 189, 248, 0.15)",
              color: "#38BDF8",
              fontFamily: "Consolas, monospace",
              fontWeight: 700,
            }}
          >
            TSX • 60FPS
          </div>
        </div>

        {/* Code Lines */}
        <div style={{ padding: "28px 32px", fontFamily: "Consolas, monospace" }}>
          {lines.map((line, index) => {
            const lineDelay = index * 8;
            const lineProgress = spring({
              frame: Math.max(0, frame - lineDelay),
              fps,
              config: { damping: 15, stiffness: 150 },
            });

            const isHighlighted = line.highlight && frame > lineDelay + 15;

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 16px",
                  margin: "4px 0",
                  borderRadius: "12px",
                  opacity: lineProgress,
                  transform: `translateX(${interpolate(lineProgress, [0, 1], [-24, 0])}px) scale(${
                    isHighlighted ? 1.02 : 1
                  })`,
                  background: isHighlighted
                    ? "linear-gradient(90deg, rgba(250, 204, 21, 0.22) 0%, rgba(56, 189, 248, 0.08) 100%)"
                    : "transparent",
                  borderLeft: isHighlighted
                    ? "4px solid #FACC15"
                    : "4px solid transparent",
                }}
              >
                <span
                  style={{
                    width: "42px",
                    color: "#475569",
                    fontSize: "22px",
                    userSelect: "none",
                  }}
                >
                  {index + 1}
                </span>
                <span
                  style={{
                    fontSize: "25px",
                    fontWeight: 600,
                    color: line.color || "#E2E8F0",
                    whiteSpace: "pre",
                  }}
                >
                  {line.code}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

