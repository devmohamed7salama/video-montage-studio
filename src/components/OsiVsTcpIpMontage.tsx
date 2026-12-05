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

const BRAND_BURGUNDY = "#6E1629";
const BRAND_BURGUNDY_DARK = "#3D0A15";
const BRAND_BURGUNDY_DEEP = "#22050B";
const BRAND_CREAM = "#F2EBE0";
const BRAND_CREAM_MUTED = "rgba(242, 235, 224, 0.78)";
const BRAND_CREAM_SOFT = "rgba(242, 235, 224, 0.14)";
const BRAND_CREAM_BORDER = "rgba(242, 235, 224, 0.32)";

const OSI_LAYERS = [
  { num: 7, name: "Application", group: "app" },
  { num: 6, name: "Presentation", group: "app" },
  { num: 5, name: "Session", group: "app" },
  { num: 4, name: "Transport", group: "transport" },
  { num: 3, name: "Network", group: "internet" },
  { num: 2, name: "Data Link", group: "access" },
  { num: 1, name: "Physical", group: "access" },
];

const TCPIP_LAYERS = [
  { num: 4, name: "Application", mapsTo: "7, 6, 5", span: 3 },
  { num: 3, name: "Transport", mapsTo: "4", span: 1 },
  { num: 2, name: "Internet", mapsTo: "3", span: 1 },
  { num: 1, name: "Network Access", mapsTo: "2, 1", span: 2 },
];

interface ScriptSegment {
  startSec: number;
  endSec: number;
  text: string;
}

const SCRIPT_TIMELINE: ScriptSegment[] = [
  {
    startSec: 0,
    endSec: 6,
    text: "عمرك سألت نفسك إيه الفرق بين OSI Model و TCP/IP Model؟",
  },
  {
    startSec: 6,
    endSec: 12,
    text: "بص يا سيدي، الاتنين Models بنستخدمهم عشان نفهم إزاي الداتا بتتنقل بين الأجهزة في الشبكة.",
  },
  {
    startSec: 12,
    endSec: 18,
    text: "أول فرق: عدد الـ Layers — الـ OSI Model بيتكون من 7 Layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.",
  },
  {
    startSec: 18,
    endSec: 23,
    text: "أما TCP/IP Model فبيتكون من 4 Layers: Network Access, Internet, Transport, Application.",
  },
  {
    startSec: 23,
    endSec: 28,
    text: "يعني ببساطة OSI مقسم عملية الاتصال لتفاصيل أكتر، إنما TCP/IP بيجمع شوية Layers مع بعض.",
  },
  {
    startSec: 28,
    endSec: 33,
    text: "طب بنستخدم مين في إيه؟ الـ OSI بنستخدمه غالبًا في التعليم وفهم وتحليل مشاكل الشبكات لأنه بيوضح كل مرحلة بالتفصيل.",
  },
  {
    startSec: 33,
    endSec: 38,
    text: "أما TCP/IP فهو النموذج العملي اللي الإنترنت والشبكات الحديثة مبنية على أساسه.",
  },
  {
    startSec: 38,
    endSec: 47,
    text: "مثال بسيط: لما تفتح YouTube وتشغل فيديو، الداتا بتتنقل باستخدام بروتوكولات زي TCP أو UDP في الـ Transport Layer، و IP في الـ Internet Layer.",
  },
  {
    startSec: 47,
    endSec: 52,
    text: "فالخلاصة: OSI بيساعدك تفهم الشبكة بالتفصيل، وTCP/IP بيوضحلك إزاي الاتصال بيحصل عمليًا.",
  },
  {
    startSec: 52,
    endSec: 56,
    text: "وخلي بالك، الاتنين مش منافسين لبعض، دول Models بيكملوا فهمك للشبكات.",
  },
];

// Custom Vector SVG Icons (Strictly Zero Emojis!)
const IconLayers: React.FC<{ size?: number; color?: string }> = ({
  size = 48,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const IconNetworkNodes: React.FC<{ size?: number; color?: string }> = ({
  size = 48,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="6" height="6" rx="1.5" />
    <rect x="16" y="2" width="6" height="6" rx="1.5" />
    <rect x="9" y="16" width="6" height="6" rx="1.5" />
    <path d="M5 8v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
    <line x1="12" y1="13" x2="12" y2="16" />
  </svg>
);

const IconServer: React.FC<{ size?: number; color?: string }> = ({
  size = 56,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </svg>
);

const IconSearchDiagnostic: React.FC<{ size?: number; color?: string }> = ({
  size = 52,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <polyline points="8 11 10 13 14 9" />
  </svg>
);

const IconGlobeInternet: React.FC<{ size?: number; color?: string }> = ({
  size = 52,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const IconPlayVideo: React.FC<{ size?: number; color?: string }> = ({
  size = 56,
  color = BRAND_CREAM,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="4" />
    <polygon points="10 9 15 12 10 15 10 9" fill={color} />
  </svg>
);

export const OsiVsTcpIpMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const isVertical = height > width;
  const currentSec = frame / fps;
  const s = (sec: number) => Math.round(sec * fps);

  const activeSegment =
    SCRIPT_TIMELINE.find(
      (seg) => currentSec >= seg.startSec && currentSec < seg.endSec
    ) || SCRIPT_TIMELINE[SCRIPT_TIMELINE.length - 1];

  const progressPct = interpolate(frame, [0, durationInFrames], [0, 100]);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 18%, ${BRAND_BURGUNDY} 0%, ${BRAND_BURGUNDY_DARK} 62%, ${BRAND_BURGUNDY_DEEP} 100%)`,
        color: BRAND_CREAM,
        fontFamily: "'Cairo', 'Tajawal', 'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Subtle Architectural Blueprint Grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(rgba(242, 235, 224, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(242, 235, 224, 0.05) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          transform: `translateY(${(currentSec * 27) % 60}px)`,
        }}
      />

      {/* Decorative Geometric Corner Accents */}
      <div
        style={{
          position: "absolute",
          top: -120,
          left: -120,
          width: 380,
          height: 380,
          borderRadius: "50%",
          border: `2px solid rgba(242, 235, 224, 0.08)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -160,
          right: -160,
          width: 460,
          height: 460,
          borderRadius: "50%",
          border: `2px solid rgba(242, 235, 224, 0.08)`,
        }}
      />

      {/* Top Header Identity Bar: مهندس محمد سلامة */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: isVertical ? 54 : 36,
          left: isVertical ? 44 : 64,
          right: isVertical ? 44 : 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 40,
          paddingBottom: 18,
          borderBottom: `1.5px solid rgba(242, 235, 224, 0.18)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: BRAND_CREAM,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            }}
          >
            <IconLayers size={28} color={BRAND_BURGUNDY} />
          </div>
          <div>
            <div
              style={{
                fontSize: isVertical ? 28 : 26,
                fontWeight: 900,
                color: BRAND_CREAM,
                letterSpacing: 0.3,
              }}
            >
              مهندس محمد سلامة
            </div>
            <div
              style={{
                fontSize: isVertical ? 18 : 16,
                fontWeight: 600,
                color: BRAND_CREAM_MUTED,
              }}
            >
              هندسة الشبكات والأنظمة • Network Architecture
            </div>
          </div>
        </div>

        <div
          dir="ltr"
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            background: BRAND_CREAM_SOFT,
            border: `1.5px solid ${BRAND_CREAM_BORDER}`,
            fontSize: 18,
            fontWeight: 800,
            color: BRAND_CREAM,
            letterSpacing: 1,
          }}
        >
          OSI vs TCP/IP
        </div>
      </div>

      {/* ==================== SOUND EFFECTS TIMELINE ==================== */}
      <Sequence from={s(0.1)}>
        <Audio src={staticFile("sfx/sub_impact.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={s(0.4)}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={s(0.9)}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.55} />
      </Sequence>

      {/* Scene 2 Transition & Packet SFX */}
      <Sequence from={s(6.0)}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={s(7.0)}>
        <Audio src={staticFile("sfx/click.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={s(8.0)}>
        <Audio src={staticFile("sfx/click.wav")} volume={0.5} />
      </Sequence>

      {/* Scene 3 Layers Reveal SFX */}
      <Sequence from={s(12.0)}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.65} />
      </Sequence>
      {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
        <Sequence key={`osi-sfx-${idx}`} from={s(12.6 + idx * 0.3)}>
          <Audio src={staticFile("sfx/click.wav")} volume={0.45} />
        </Sequence>
      ))}
      {[0, 1, 2, 3].map((idx) => (
        <Sequence key={`tcp-sfx-${idx}`} from={s(18.1 + idx * 0.4)}>
          <Audio src={staticFile("sfx/pop.wav")} volume={0.5} />
        </Sequence>
      ))}
      <Sequence from={s(23.0)}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.45} />
      </Sequence>

      {/* Scene 4 Use Cases SFX */}
      <Sequence from={s(28.0)}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={s(28.6)}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={s(33.0)}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.55} />
      </Sequence>

      {/* Scene 5 YouTube Practical Example SFX */}
      <Sequence from={s(38.0)}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={s(39.1)}>
        <Audio src={staticFile("sfx/typing.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={s(41.0)}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.45} />
      </Sequence>

      {/* Scene 6 Summary SFX */}
      <Sequence from={s(47.0)}>
        <Audio src={staticFile("sfx/whoosh.wav")} volume={0.65} />
      </Sequence>
      <Sequence from={s(47.5)}>
        <Audio src={staticFile("sfx/sub_impact.wav")} volume={0.45} />
      </Sequence>
      <Sequence from={s(52.0)}>
        <Audio src={staticFile("sfx/ding.wav")} volume={0.55} />
      </Sequence>

      {/* ==================== SCENE 1: HOOK (0s - 6s) ==================== */}
      {currentSec < 6 && (
        <AbsoluteFill
          dir="rtl"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: isVertical ? "0 54px" : "0 100px",
            opacity: interpolate(currentSec, [5.6, 5.98], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {(() => {
            const titleSpring = spring({
              frame,
              fps,
              config: { damping: 13, stiffness: 130 },
            });
            const leftCardSpring = spring({
              frame: Math.max(0, frame - s(0.35)),
              fps,
              config: { damping: 12, stiffness: 150 },
            });
            const rightCardSpring = spring({
              frame: Math.max(0, frame - s(0.85)),
              fps,
              config: { damping: 12, stiffness: 150 },
            });

            return (
              <>
                <div
                  style={{
                    fontSize: isVertical ? 40 : 34,
                    fontWeight: 700,
                    color: BRAND_CREAM_MUTED,
                    marginBottom: 18,
                    transform: `translateY(${interpolate(
                      titleSpring,
                      [0, 1],
                      [30, 0]
                    )}px)`,
                  }}
                >
                  سؤال أساسي في عالم الشبكات
                </div>

                <h1
                  style={{
                    fontSize: isVertical ? 74 : 68,
                    fontWeight: 900,
                    textAlign: "center",
                    lineHeight: 1.25,
                    margin: "0 0 56px 0",
                    color: BRAND_CREAM,
                    transform: `scale(${interpolate(
                      titleSpring,
                      [0, 1],
                      [0.85, 1]
                    )})`,
                  }}
                >
                  إيه الفرق بين{" "}
                  <span
                    style={{
                      background: BRAND_CREAM,
                      color: BRAND_BURGUNDY,
                      padding: "4px 22px",
                      borderRadius: 18,
                      display: "inline-block",
                    }}
                  >
                    OSI Model
                  </span>{" "}
                  و{" "}
                  <span
                    style={{
                      border: `3px solid ${BRAND_CREAM}`,
                      padding: "2px 22px",
                      borderRadius: 18,
                      display: "inline-block",
                    }}
                  >
                    TCP/IP Model
                  </span>{" "}
                  ؟
                </h1>

                <div
                  dir="ltr"
                  style={{
                    display: "flex",
                    flexDirection: isVertical ? "column" : "row",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: isVertical ? 28 : 48,
                    width: "100%",
                  }}
                >
                  <div
                    style={{
                      width: isVertical ? "100%" : 420,
                      padding: "36px 32px",
                      borderRadius: 28,
                      background: BRAND_CREAM,
                      color: BRAND_BURGUNDY,
                      boxShadow: "0 28px 60px rgba(0,0,0,0.45)",
                      transform: `scale(${leftCardSpring})`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <IconLayers size={60} color={BRAND_BURGUNDY} />
                    <div
                      style={{
                        fontSize: 44,
                        fontWeight: 900,
                        marginTop: 14,
                      }}
                    >
                      OSI Model
                    </div>
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        opacity: 0.85,
                        marginTop: 6,
                      }}
                    >
                      7 Architectural Layers
                    </div>
                  </div>

                  <div
                    style={{
                      width: 78,
                      height: 78,
                      borderRadius: "50%",
                      border: `3px solid ${BRAND_CREAM}`,
                      background: BRAND_BURGUNDY_DARK,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: 28,
                      fontWeight: 900,
                      color: BRAND_CREAM,
                    }}
                  >
                    VS
                  </div>

                  <div
                    style={{
                      width: isVertical ? "100%" : 420,
                      padding: "36px 32px",
                      borderRadius: 28,
                      background: "rgba(242, 235, 224, 0.1)",
                      border: `3px solid ${BRAND_CREAM}`,
                      color: BRAND_CREAM,
                      boxShadow: "0 28px 60px rgba(0,0,0,0.45)",
                      transform: `scale(${rightCardSpring})`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <IconNetworkNodes size={60} color={BRAND_CREAM} />
                    <div
                      style={{
                        fontSize: 44,
                        fontWeight: 900,
                        marginTop: 14,
                      }}
                    >
                      TCP/IP Model
                    </div>
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 700,
                        color: BRAND_CREAM_MUTED,
                        marginTop: 6,
                      }}
                    >
                      4 Practical Layers
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ==================== SCENE 2: DATA TRANSFER CONCEPT (6s - 12s) ==================== */}
      {currentSec >= 6 && currentSec < 12 && (
        <AbsoluteFill
          dir="rtl"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: isVertical ? "0 54px" : "0 100px",
            opacity: interpolate(currentSec, [11.6, 11.98], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {(() => {
            const localFrame = frame - s(6);
            const enter = spring({
              frame: localFrame,
              fps,
              config: { damping: 14, stiffness: 120 },
            });
            const packetProgress = ((currentSec - 6) * 130) % 100;

            return (
              <>
                <h2
                  style={{
                    fontSize: isVertical ? 60 : 56,
                    fontWeight: 900,
                    textAlign: "center",
                    marginBottom: 24,
                    transform: `translateY(${interpolate(
                      enter,
                      [0, 1],
                      [40, 0]
                    )}px)`,
                  }}
                >
                  الهدف المشترك للنموذجين
                </h2>
                <p
                  style={{
                    fontSize: isVertical ? 38 : 34,
                    fontWeight: 700,
                    color: BRAND_CREAM_MUTED,
                    textAlign: "center",
                    maxWidth: 920,
                    lineHeight: 1.45,
                    marginBottom: 64,
                  }}
                >
                  الاتنين Models بنستخدمهم عشان نفهم إزاي{" "}
                  <span style={{ color: BRAND_CREAM, fontWeight: 900 }}>
                    الداتا بتتنقل بين الأجهزة
                  </span>{" "}
                  في الشبكة خطوة بخطوة
                </p>

                <div
                  dir="ltr"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    maxWidth: 960,
                    padding: "44px 48px",
                    borderRadius: 32,
                    background: "rgba(242, 235, 224, 0.08)",
                    border: `2px solid ${BRAND_CREAM_BORDER}`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 116,
                        height: 116,
                        borderRadius: 28,
                        background: BRAND_CREAM,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <IconServer size={62} color={BRAND_BURGUNDY} />
                    </div>
                    <span style={{ fontSize: 24, fontWeight: 800 }}>
                      Sender Device
                    </span>
                  </div>

                  <div
                    style={{
                      flex: 1,
                      margin: "0 32px",
                      position: "relative",
                      height: 80,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: 6,
                        background: "rgba(242, 235, 224, 0.22)",
                        borderRadius: 999,
                      }}
                    />
                    {[0, 33, 66].map((offset, idx) => {
                      const pos = (packetProgress + offset) % 100;
                      return (
                        <div
                          key={idx}
                          style={{
                            position: "absolute",
                            left: `${pos}%`,
                            transform: "translateX(-50%)",
                            padding: "8px 18px",
                            borderRadius: 12,
                            background: BRAND_CREAM,
                            color: BRAND_BURGUNDY,
                            fontWeight: 900,
                            fontSize: 18,
                            boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
                          }}
                        >
                          DATA
                        </div>
                      );
                    })}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 116,
                        height: 116,
                        borderRadius: 28,
                        background: BRAND_CREAM,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <IconServer size={62} color={BRAND_BURGUNDY} />
                    </div>
                    <span style={{ fontSize: 24, fontWeight: 800 }}>
                      Receiver Device
                    </span>
                  </div>
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ==================== SCENE 3: 7 LAYERS VS 4 LAYERS & MAPPING (12s - 28s) ==================== */}
      {currentSec >= 12 && currentSec < 28 && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: isVertical ? "110px 44px 190px 44px" : "90px 80px 150px 80px",
            opacity: interpolate(currentSec, [27.6, 27.98], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {(() => {
            const localFrame = frame - s(12);
            const showMergeNote = currentSec >= 23;
            const mergeSpring = spring({
              frame: Math.max(0, frame - s(23)),
              fps,
              config: { damping: 13, stiffness: 140 },
            });

            return (
              <>
                <div
                  dir="rtl"
                  style={{
                    textAlign: "center",
                    marginBottom: isVertical ? 28 : 22,
                  }}
                >
                  <div
                    style={{
                      fontSize: isVertical ? 48 : 44,
                      fontWeight: 900,
                      color: BRAND_CREAM,
                    }}
                  >
                    أول فرق: عدد الـ Layers وتقسيم المهام
                  </div>
                  <div
                    style={{
                      fontSize: isVertical ? 28 : 24,
                      fontWeight: 700,
                      color: BRAND_CREAM_MUTED,
                      marginTop: 6,
                    }}
                  >
                    {showMergeNote
                      ? "OSI يفصّل كل خطوة (7 طبقات) بينما TCP/IP يدمج الطبقات المتقاربة (4 طبقات)"
                      : "مقارنة معمارية مباشرة بين طبقات النموذجين"}
                  </div>
                </div>

                <div
                  dir="ltr"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: isVertical ? 28 : 56,
                    width: "100%",
                    maxWidth: 1180,
                    alignItems: "stretch",
                  }}
                >
                  {/* Left Column: OSI 7 Layers */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        textAlign: "center",
                        fontSize: isVertical ? 32 : 30,
                        fontWeight: 900,
                        padding: "12px",
                        borderRadius: 16,
                        background: BRAND_CREAM,
                        color: BRAND_BURGUNDY,
                        marginBottom: 8,
                      }}
                    >
                      OSI Model (7 Layers)
                    </div>

                    {OSI_LAYERS.map((layer, idx) => {
                      const orderFromBottom = 6 - idx;
                      const appearFrame = s(0.5 + orderFromBottom * 0.3);
                      const itemSpring = spring({
                        frame: Math.max(0, localFrame - appearFrame),
                        fps,
                        config: { damping: 14, stiffness: 160 },
                      });

                      const isMergedGroup =
                        showMergeNote &&
                        (layer.group === "app" || layer.group === "access");

                      return (
                        <div
                          key={layer.num}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: isVertical ? "14px 20px" : "11px 22px",
                            borderRadius: 14,
                            background: isMergedGroup
                              ? "rgba(242, 235, 224, 0.24)"
                              : "rgba(242, 235, 224, 0.11)",
                            border: `2px solid ${
                              isMergedGroup
                                ? BRAND_CREAM
                                : "rgba(242, 235, 224, 0.28)"
                            }`,
                            opacity: itemSpring,
                            transform: `translateX(${interpolate(
                              itemSpring,
                              [0, 1],
                              [-40, 0]
                            )}px)`,
                          }}
                        >
                          <span
                            style={{
                              fontSize: isVertical ? 24 : 22,
                              fontWeight: 900,
                              background: BRAND_CREAM,
                              color: BRAND_BURGUNDY,
                              width: 36,
                              height: 36,
                              borderRadius: 10,
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            {layer.num}
                          </span>
                          <span
                            style={{
                              fontSize: isVertical ? 26 : 24,
                              fontWeight: 800,
                              color: BRAND_CREAM,
                            }}
                          >
                            {layer.name}
                          </span>
                          <span
                            style={{
                              fontSize: 15,
                              fontWeight: 700,
                              color: BRAND_CREAM_MUTED,
                            }}
                          >
                            Layer {layer.num}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right Column: TCP/IP 4 Layers */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        textAlign: "center",
                        fontSize: isVertical ? 32 : 30,
                        fontWeight: 900,
                        padding: "12px",
                        borderRadius: 16,
                        background: "rgba(242, 235, 224, 0.16)",
                        border: `2px solid ${BRAND_CREAM}`,
                        color: BRAND_CREAM,
                        marginBottom: 8,
                      }}
                    >
                      TCP/IP Model (4 Layers)
                    </div>

                    {TCPIP_LAYERS.map((layer, idx) => {
                      const orderFromBottom = 3 - idx;
                      const appearFrame = s(6.0 + orderFromBottom * 0.4);
                      const itemSpring = spring({
                        frame: Math.max(0, localFrame - appearFrame),
                        fps,
                        config: { damping: 14, stiffness: 150 },
                      });

                      const heightMultiplier =
                        layer.span === 3 ? 3.15 : layer.span === 2 ? 2.05 : 1;

                      return (
                        <div
                          key={layer.num}
                          style={{
                            flex: heightMultiplier,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            padding: "12px 22px",
                            borderRadius: 16,
                            background: BRAND_CREAM,
                            color: BRAND_BURGUNDY,
                            opacity: itemSpring,
                            transform: `translateX(${interpolate(
                              itemSpring,
                              [0, 1],
                              [40, 0]
                            )}px)`,
                            boxShadow: "0 14px 32px rgba(0,0,0,0.35)",
                          }}
                        >
                          <div
                            style={{
                              fontSize: isVertical ? 28 : 26,
                              fontWeight: 900,
                            }}
                          >
                            {layer.num}. {layer.name}
                          </div>
                          {showMergeNote && (
                            <div
                              style={{
                                marginTop: 6,
                                fontSize: 17,
                                fontWeight: 800,
                                padding: "3px 12px",
                                borderRadius: 999,
                                background: BRAND_BURGUNDY,
                                color: BRAND_CREAM,
                                transform: `scale(${mergeSpring})`,
                              }}
                            >
                              يعادل طبقات OSI ({layer.mapsTo})
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ==================== SCENE 4: WHEN DO WE USE EACH? (28s - 38s) ==================== */}
      {currentSec >= 28 && currentSec < 38 && (
        <AbsoluteFill
          dir="rtl"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: isVertical ? "0 50px" : "0 90px",
            opacity: interpolate(currentSec, [37.6, 37.98], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {(() => {
            const localFrame = frame - s(28);
            const card1Spring = spring({
              frame: Math.max(0, localFrame - s(0.35)),
              fps,
              config: { damping: 14, stiffness: 130 },
            });
            const card2Spring = spring({
              frame: Math.max(0, localFrame - s(4.7)),
              fps,
              config: { damping: 14, stiffness: 130 },
            });

            return (
              <>
                <h2
                  style={{
                    fontSize: isVertical ? 60 : 54,
                    fontWeight: 900,
                    marginBottom: 44,
                    textAlign: "center",
                  }}
                >
                  طب بنستخدم مين في إيه؟
                </h2>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isVertical ? "1fr" : "1fr 1fr",
                    gap: 36,
                    width: "100%",
                    maxWidth: 1160,
                  }}
                >
                  <div
                    style={{
                      background: BRAND_CREAM,
                      color: BRAND_BURGUNDY,
                      borderRadius: 32,
                      padding: "42px 38px",
                      boxShadow: "0 28px 65px rgba(0,0,0,0.45)",
                      transform: `scale(${card1Spring})`,
                      opacity: card1Spring,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        marginBottom: 22,
                      }}
                    >
                      <div
                        style={{
                          width: 72,
                          height: 72,
                          borderRadius: 20,
                          background: BRAND_BURGUNDY,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <IconSearchDiagnostic size={40} color={BRAND_CREAM} />
                      </div>
                      <div>
                        <div style={{ fontSize: 38, fontWeight: 900 }}>
                          OSI Model
                        </div>
                        <div
                          style={{
                            fontSize: 22,
                            fontWeight: 800,
                            opacity: 0.8,
                          }}
                        >
                          النموذج المرجعي والتشخيصي
                        </div>
                      </div>
                    </div>

                    <ul
                      style={{
                        fontSize: 28,
                        fontWeight: 800,
                        lineHeight: 1.65,
                        paddingRight: 26,
                        margin: 0,
                      }}
                    >
                      <li>التعليم الأكاديمي وفهم الشبكات بعمق</li>
                      <li>تحليل وتتبع مشاكل الشبكة (Troubleshooting)</li>
                      <li>يوضح كل مرحلة من الـ 7 مراحل بالتفصيل</li>
                    </ul>
                  </div>

                  <div
                    style={{
                      background: "rgba(242, 235, 224, 0.1)",
                      border: `3px solid ${BRAND_CREAM}`,
                      color: BRAND_CREAM,
                      borderRadius: 32,
                      padding: "42px 38px",
                      boxShadow: "0 28px 65px rgba(0,0,0,0.45)",
                      transform: `scale(${card2Spring})`,
                      opacity: card2Spring,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        marginBottom: 22,
                      }}
                    >
                      <div
                        style={{
                          width: 72,
                          height: 72,
                          borderRadius: 20,
                          background: BRAND_CREAM,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <IconGlobeInternet size={40} color={BRAND_BURGUNDY} />
                      </div>
                      <div>
                        <div style={{ fontSize: 38, fontWeight: 900 }}>
                          TCP/IP Model
                        </div>
                        <div
                          style={{
                            fontSize: 22,
                            fontWeight: 700,
                            color: BRAND_CREAM_MUTED,
                          }}
                        >
                          النموذج التطبيقي العملي
                        </div>
                      </div>
                    </div>

                    <ul
                      style={{
                        fontSize: 28,
                        fontWeight: 700,
                        lineHeight: 1.65,
                        paddingRight: 26,
                        margin: 0,
                      }}
                    >
                      <li>الأساس العملي للإنترنت الحديث</li>
                      <li>تعتمد عليه جميع الشبكات والسيرفرات فعلياً</li>
                      <li>يدمج البروتوكولات الحقيقية في 4 طبقات مباشرة</li>
                    </ul>
                  </div>
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ==================== SCENE 5: YOUTUBE PRACTICAL EXAMPLE (38s - 47s) ==================== */}
      {currentSec >= 38 && currentSec < 47 && (
        <AbsoluteFill
          dir="rtl"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: isVertical ? "0 50px" : "0 90px",
            opacity: interpolate(currentSec, [46.6, 46.98], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {(() => {
            const localFrame = frame - s(38);
            const playerSpring = spring({
              frame: localFrame,
              fps,
              config: { damping: 14, stiffness: 130 },
            });
            const tcpSpring = spring({
              frame: Math.max(0, localFrame - s(1.1)),
              fps,
              config: { damping: 13, stiffness: 140 },
            });
            const ipSpring = spring({
              frame: Math.max(0, localFrame - s(2.7)),
              fps,
              config: { damping: 13, stiffness: 140 },
            });

            return (
              <>
                <div
                  style={{
                    padding: "10px 28px",
                    borderRadius: 999,
                    background: BRAND_CREAM,
                    color: BRAND_BURGUNDY,
                    fontSize: 26,
                    fontWeight: 900,
                    marginBottom: 20,
                  }}
                >
                  مثال عملي من حياتك اليومية
                </div>

                <h2
                  style={{
                    fontSize: isVertical ? 54 : 48,
                    fontWeight: 900,
                    textAlign: "center",
                    marginBottom: 42,
                  }}
                >
                  ماذا يحدث عندما تفتح YouTube وتشغل فيديو؟
                </h2>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 24,
                    width: "100%",
                    maxWidth: 980,
                  }}
                >
                  <div
                    dir="ltr"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "26px 34px",
                      borderRadius: 24,
                      background: "rgba(242, 235, 224, 0.1)",
                      border: `2px solid ${BRAND_CREAM_BORDER}`,
                      transform: `scale(${playerSpring})`,
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 20 }}
                    >
                      <IconPlayVideo size={52} color={BRAND_CREAM} />
                      <div>
                        <div style={{ fontSize: 30, fontWeight: 900 }}>
                          YouTube Video Stream
                        </div>
                        <div
                          style={{
                            fontSize: 20,
                            color: BRAND_CREAM_MUTED,
                            fontWeight: 600,
                          }}
                        >
                          Application Layer (HTTPS / QUIC)
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        padding: "8px 18px",
                        borderRadius: 12,
                        background: BRAND_CREAM,
                        color: BRAND_BURGUNDY,
                        fontWeight: 900,
                        fontSize: 20,
                      }}
                    >
                      STREAMING
                    </div>
                  </div>

                  <div
                    dir="ltr"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "28px 34px",
                      borderRadius: 24,
                      background: BRAND_CREAM,
                      color: BRAND_BURGUNDY,
                      transform: `scale(${tcpSpring})`,
                      opacity: tcpSpring,
                      boxShadow: "0 20px 45px rgba(0,0,0,0.4)",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 32, fontWeight: 900 }}>
                        Transport Layer
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 800,
                          opacity: 0.85,
                        }}
                      >
                        تنظيم تدفق أجزاء الفيديو وضمان وصولها
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 14 }}>
                      <span
                        style={{
                          padding: "10px 24px",
                          borderRadius: 14,
                          background: BRAND_BURGUNDY,
                          color: BRAND_CREAM,
                          fontSize: 26,
                          fontWeight: 900,
                        }}
                      >
                        TCP
                      </span>
                      <span
                        style={{
                          padding: "10px 24px",
                          borderRadius: 14,
                          background: BRAND_BURGUNDY,
                          color: BRAND_CREAM,
                          fontSize: 26,
                          fontWeight: 900,
                        }}
                      >
                        UDP
                      </span>
                    </div>
                  </div>

                  <div
                    dir="ltr"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "28px 34px",
                      borderRadius: 24,
                      background: "rgba(242, 235, 224, 0.14)",
                      border: `3px solid ${BRAND_CREAM}`,
                      color: BRAND_CREAM,
                      transform: `scale(${ipSpring})`,
                      opacity: ipSpring,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 32, fontWeight: 900 }}>
                        Internet Layer
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          fontWeight: 700,
                          color: BRAND_CREAM_MUTED,
                        }}
                      >
                        توجيه الحزم وعنونة الأجهزة عبر الروترات
                      </div>
                    </div>
                    <span
                      style={{
                        padding: "10px 30px",
                        borderRadius: 14,
                        background: BRAND_CREAM,
                        color: BRAND_BURGUNDY,
                        fontSize: 28,
                        fontWeight: 900,
                      }}
                    >
                      IP Protocol
                    </span>
                  </div>
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ==================== SCENE 6: SUMMARY & CONCLUSION (47s - 56s) ==================== */}
      {currentSec >= 47 && (
        <AbsoluteFill
          dir="rtl"
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: isVertical ? "0 50px" : "0 100px",
          }}
        >
          {(() => {
            const localFrame = frame - s(47);
            const summarySpring = spring({
              frame: localFrame,
              fps,
              config: { damping: 13, stiffness: 130 },
            });
            const complementSpring = spring({
              frame: Math.max(0, localFrame - s(3.7)),
              fps,
              config: { damping: 12, stiffness: 150 },
            });

            return (
              <>
                <div
                  style={{
                    fontSize: isVertical ? 56 : 52,
                    fontWeight: 900,
                    marginBottom: 38,
                    transform: `scale(${summarySpring})`,
                  }}
                >
                  الخلاصة في جملتين
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isVertical ? "1fr" : "1fr 1fr",
                    gap: 28,
                    width: "100%",
                    maxWidth: 1080,
                    marginBottom: 42,
                  }}
                >
                  <div
                    style={{
                      padding: "34px 32px",
                      borderRadius: 28,
                      background: BRAND_CREAM,
                      color: BRAND_BURGUNDY,
                      textAlign: "center",
                      transform: `scale(${summarySpring})`,
                    }}
                  >
                    <div style={{ fontSize: 40, fontWeight: 900 }}>
                      OSI Model
                    </div>
                    <div
                      style={{
                        fontSize: 28,
                        fontWeight: 800,
                        marginTop: 12,
                      }}
                    >
                      يساعدك تفهم الشبكة بالتفصيل
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "34px 32px",
                      borderRadius: 28,
                      background: "rgba(242, 235, 224, 0.12)",
                      border: `3px solid ${BRAND_CREAM}`,
                      color: BRAND_CREAM,
                      textAlign: "center",
                      transform: `scale(${summarySpring})`,
                    }}
                  >
                    <div style={{ fontSize: 40, fontWeight: 900 }}>
                      TCP/IP Model
                    </div>
                    <div
                      style={{
                        fontSize: 28,
                        fontWeight: 800,
                        marginTop: 12,
                      }}
                    >
                      يوضحلك إزاي الاتصال بيحصل عملياً
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    padding: "28px 46px",
                    borderRadius: 26,
                    background: BRAND_CREAM,
                    color: BRAND_BURGUNDY,
                    fontSize: isVertical ? 36 : 34,
                    fontWeight: 900,
                    textAlign: "center",
                    boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
                    transform: `scale(${complementSpring})`,
                    opacity: complementSpring,
                  }}
                >
                  الاتنين مش منافسين لبعض — دول Models بيكملوا فهمك للشبكات
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* ==================== TELEPROMPTER / SCRIPT PACING BAR AT BOTTOM ==================== */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          bottom: isVertical ? 48 : 34,
          left: isVertical ? 40 : 80,
          right: isVertical ? 40 : 80,
          zIndex: 45,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "rgba(34, 5, 11, 0.88)",
            border: `2px solid ${BRAND_CREAM_BORDER}`,
            padding: isVertical ? "18px 28px" : "14px 34px",
            borderRadius: 22,
            fontSize: isVertical ? 28 : 25,
            fontWeight: 800,
            color: BRAND_CREAM,
            textAlign: "center",
            lineHeight: 1.45,
            boxShadow: "0 14px 40px rgba(0,0,0,0.55)",
            maxWidth: 1120,
          }}
        >
          {activeSegment.text}
        </div>
      </div>

      {/* Bottom Progress Timeline Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 10,
          width: `${progressPct}%`,
          background: BRAND_CREAM,
        }}
      />
    </AbsoluteFill>
  );
};
