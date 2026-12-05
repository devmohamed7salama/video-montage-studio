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
import captionsData from "../../public/vid2_v2_captions.json";
import {
  BRAND,
  BrandCodeBrackets,
  BrandCrownIcon,
  CaptionWord,
  EditorialPaperBackground,
  EditorialSafeCaptions,
  FONTS,
  GlobalBrandStyles,
  LiquidGlassPanel,
  NeoBrutalistCard,
  OfficialTechIcon,
  RubberStampBadge,
  TypographicFusionHeadline,
} from "./BurgundyEditorialSystem";

const WORDS = captionsData as CaptionWord[];
const SHIFT = 3.66; // 18.38s -> 22.04s ("سامع الطرب") removed

// ============================================================================
// DYNAMIC CREATOR STAGE CONTROLLER
// Alternates between:
// 1. FULL-SCREEN CAMERA (1080x1920, creator fills entire screen naturally)
// 2. FULL-SCREEN MOTION GRAPHICS WITH MOVING CAMERA (creator off-screen, opacity 0)
// 3. EDITORIAL SPLIT CARD (creator in large card while cards fill 100% of screen)
// ============================================================================
interface CreatorLayoutState {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
  borderWidth: number;
  shadowOffset: number;
  opacity: number;
  innerScale: number;
  innerY: number;
  tagText?: string;
  isFullBleed?: boolean;
}

function getCreatorLayoutForTime(t: number): CreatorLayoutState {
  // 1. Opening Hook (0.00s - 8.26s): FULL-SCREEN CAMERA (1080x1920)
  if (t < 8.26) {
    const zoom =
      t >= 6.8
        ? interpolate(t, [6.8, 7.2], [1.04, 1.16], {
            extrapolateRight: "clamp",
          })
        : interpolate(t, [0, 6.8], [1.0, 1.04], {
            extrapolateRight: "clamp",
          });
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: zoom,
      innerY: 0,
      isFullBleed: true,
    };
  }

  // 2. Cyber Cafe Scene (8.26s - 11.10s): FULL-SCREEN MOVING-CAMERA MOTION GRAPHICS (Creator Off-Screen)
  if (t < 11.1) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerY: 0,
    };
  }

  // 3. Showing the Battered HP Laptop (11.10s - 18.38s): FULL-SCREEN CAMERA (1080x1920)
  // So the silver HP laptop at y=1380..1860 is 100% visible in full!
  if (t < 18.38) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: 1.0,
      innerY: 0,
      isFullBleed: true,
    };
  }

  // 4A. "ونفس اللاب ده هو اللي أنا بدأت أول فترة في الجامعة بيه" (18.38s - 21.64s): FULL-SCREEN CAMERA
  if (t < 25.3 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: 1.04,
      innerY: 0,
      isFullBleed: true,
    };
  }

  // 4B. "وهو اللي أنا كتبت أول سطر كود عليه عادي جداً واشتغل" (21.64s - 25.22s): FULL-SCREEN MOVING-CAMERA CODE MOTION GRAPHICS
  if (t < 28.88 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerY: 0,
    };
  }

  // 4C. "بس جيت في وقت من الأوقات واضطريت إن أنا أغيره... احتياجاتي بقت أعلى" (25.22s - 31.72s): Editorial Split Card
  if (t < 35.38 - SHIFT) {
    return {
      x: 64,
      y: 140,
      width: 440,
      height: 510,
      borderRadius: 24,
      borderWidth: 4,
      shadowOffset: 9,
      opacity: 1,
      innerScale: 1.18,
      innerY: 25,
      tagText: "تطور الاحتياجات",
    };
  }

  // 5 & 6A. ASUS TUF Full-Screen Reveal + Blurred Pause Scene (31.72s - 45.49s): Creator Off-Screen (Full-Screen Motion Graphics)
  if (t < 49.15 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerY: 0,
    };
  }

  // 6B. "بعيداً عن اللعب! عشان بناءً على إحنا هنتعلم إيه..." (45.49s - 50.42s): FULL-SCREEN CAMERA
  if (t < 54.08 - SHIFT) {
    const zoom = interpolate(
      t,
      [49.15 - SHIFT, 54.08 - SHIFT],
      [1.05, 1.14],
      { extrapolateRight: "clamp" }
    );
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: zoom,
      innerY: 0,
      isFullBleed: true,
    };
  }

  // 7A. Track 01 Intro (50.42s - 54.00s): FULL-SCREEN MOVING-CAMERA TECH SHOWCASE
  if (t < 57.66 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerY: 0,
    };
  }

  // 7B. Track 01 Specs (54.00s - 59.90s): Editorial Split Card Top-Right
  if (t < 63.56 - SHIFT) {
    return {
      x: 616,
      y: 140,
      width: 400,
      height: 470,
      borderRadius: 22,
      borderWidth: 4,
      shadowOffset: 8,
      opacity: 1,
      innerScale: 1.2,
      innerY: 25,
      tagText: "TRACK 01 • FRONT-END",
    };
  }

  // 8A. Track 02 Intro (59.90s - 64.34s): FULL-SCREEN MOVING-CAMERA TECH SHOWCASE
  if (t < 68.0 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerY: 0,
    };
  }

  // 8B. Track 02 Specs (64.34s - 70.84s): Editorial Split Card Top-Left
  if (t < 74.5 - SHIFT) {
    return {
      x: 64,
      y: 140,
      width: 400,
      height: 470,
      borderRadius: 22,
      borderWidth: 4,
      shadowOffset: 8,
      opacity: 1,
      innerScale: 1.2,
      innerY: 25,
      tagText: "TRACK 02 • BACK-END",
    };
  }

  // 9A. Track 03 Intro (70.84s - 74.84s): FULL-SCREEN MOVING-CAMERA TECH SHOWCASE
  if (t < 78.5 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerY: 0,
    };
  }

  // 9B. Track 03 GPU Specs (74.84s - 80.49s): Editorial Split Card Top-Right
  if (t < 84.15 - SHIFT) {
    return {
      x: 616,
      y: 140,
      width: 400,
      height: 470,
      borderRadius: 22,
      borderWidth: 4,
      shadowOffset: 8,
      opacity: 1,
      innerScale: 1.2,
      innerY: 25,
      tagText: "TRACK 03 • AI & GAME DEV",
    };
  }

  // 10. "وبرضه بعد كل الكلام ده عارف إن أنت هتروح تجيب اللابتوب الجيمنج عشان المشاريع!" (80.49s - 85.40s): FULL-SCREEN CAMERA
  if (t < 89.06 - SHIFT) {
    const zoom = interpolate(
      t,
      [84.15 - SHIFT, 89.06 - SHIFT],
      [1.04, 1.15],
      { extrapolateRight: "clamp" }
    );
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: zoom,
      innerY: 0,
      isFullBleed: true,
    };
  }

  // 11A. "يعني عايزك تعرف إن مش معنى إن الجهاز إمكانياته أعلى معناه إن هو ده الاختيار الصح" (85.40s - 90.22s): FULL-SCREEN CAMERA
  if (t < 93.88 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 1,
      innerScale: 1.04,
      innerY: 0,
      isFullBleed: true,
    };
  }

  // 11B. "ممكن يبقى أنت رميت فلوسك في الأرض... مواصفات عالية في الفاضي" (90.22s - 96.34s): FULL-SCREEN MOVING-CAMERA INFOGRAPHIC
  if (t < 100.0 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerY: 0,
    };
  }

  // 12. Cartoon Semi-Truck vs Bicycle (96.34s - 101.08s): FULL-SCREEN CARTOON MOTION GRAPHICS
  if (t < 104.74 - SHIFT) {
    return {
      x: 0,
      y: 0,
      width: 1080,
      height: 1920,
      borderRadius: 0,
      borderWidth: 0,
      shadowOffset: 0,
      opacity: 0,
      innerScale: 1,
      innerY: 0,
    };
  }

  // 13A. Summary Checklist (101.08s - 106.50s): Editorial Split Card Top-Right
  if (t < 110.16 - SHIFT) {
    return {
      x: 590,
      y: 140,
      width: 426,
      height: 485,
      borderRadius: 24,
      borderWidth: 4,
      shadowOffset: 9,
      opacity: 1,
      innerScale: 1.18,
      innerY: 25,
      tagText: "الخلاصة يا هندسة",
    };
  }

  // 13B. Final Outro Statement (106.50s - 110.42s): FULL-SCREEN CAMERA
  return {
    x: 0,
    y: 0,
    width: 1080,
    height: 1920,
    borderRadius: 0,
    borderWidth: 0,
    shadowOffset: 0,
    opacity: 1,
    innerScale: 1.04,
    innerY: 0,
    isFullBleed: true,
  };
}

// ============================================================================
// SCENE 01 & 02 (0.00s - 11.10s): FULL-SCREEN CAMERA HOOK -> FULL-SCREEN MOVING CAMERA CYBER CAFE
// ============================================================================
const Scene01And02HookAndCyber: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Virtual 2D Camera movement for Scene 02B (8.26s - 11.10s)
  const camLocalFrame = Math.max(0, Math.round((t - 8.26) * fps));
  const camIn = spring({
    frame: camLocalFrame,
    fps,
    config: { damping: 14, stiffness: 130 },
  });
  const camScale = interpolate(t, [8.26, 11.1], [0.94, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camY = interpolate(t, [8.26, 11.1], [35, -20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camRotate = interpolate(t, [8.26, 11.1], [-1.2, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Part A (0.00s - 8.26s): Full-Screen Camera with Floating Header in Upper Negative Space (above y=750) */}
      {t < 8.26 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 145,
              left: 64,
              right: 64,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.creamSurface}
              padding="20px 26px"
              tornBottom
            >
              <TypographicFusionHeadline
                cairoPrefix="شايفك يا هندسة.. طالب"
                ruqahWord="اللابتوب التنين؟!"
                subtitle={
                  t < 5.38
                    ? "أول يوم في حاسبات ومعلومات"
                    : "عشان رايح تتعلم برمجة.. صح؟"
                }
                fontSize={40}
                ruqahSize={46}
              />
            </NeoBrutalistCard>
          </div>

          {/* At 6.80s - 8.26s: Comedic Stamp in Upper-Left Wall Space (Above his shoulder, never touching face!) */}
          {t >= 6.8 && (
            <div
              style={{
                position: "absolute",
                top: 460,
                left: 72,
              }}
            >
              <RubberStampBadge
                text="آه.. برمجة طبعاً!"
                subtext="نسبة المصداقية: 0.01%"
                bg={BRAND.burgundy}
                color={BRAND.creamSurface}
                rotate={-7}
              />
            </div>
          )}
        </>
      )}

      {/* Part B (8.26s - 11.10s): FULL-SCREEN MOVING-CAMERA MOTION GRAPHICS (Creator Off-Screen, 100% Vertical Screen Utilized!) */}
      {t >= 8.26 && (
        <AbsoluteFill
          style={{
            transform: `scale(${camScale * interpolate(camIn, [0, 1], [0.88, 1])}) translateY(${camY}px) rotate(${camRotate}deg)`,
            transformOrigin: "50% 50%",
          }}
        >
          {/* 1. Giant Kinetic Headline Banner (y: 145..410) */}
          <div
            style={{
              position: "absolute",
              top: 145,
              left: 60,
              right: 60,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.burgundy}
              borderColor={BRAND.inkBlack}
              shadowColor={BRAND.inkBlack}
              shadowOffset={12}
              padding="28px 30px"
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
                      fontFamily: FONTS.ruqah,
                      fontSize: 60,
                      fontWeight: 700,
                      color: BRAND.creamSurface,
                      lineHeight: 1.15,
                    }}
                  >
                    أنت كده رايح تفتح سايبر!
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 32,
                      fontWeight: 900,
                      color: BRAND.warmBeige,
                      marginTop: 10,
                    }}
                  >
                    مش رايح تتعلم برمجة على فكرة!
                  </div>
                </div>
                <div
                  style={{
                    width: 108,
                    height: 108,
                    borderRadius: 24,
                    backgroundColor: BRAND.creamSurface,
                    border: `4px solid ${BRAND.inkBlack}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <OfficialTechIcon name="gamepad" size={72} />
                </div>
              </div>
            </NeoBrutalistCard>
          </div>

          {/* 2. Center Full-Width Cyber Cafe Scoreboard Card (y: 445..950) */}
          <div
            style={{
              position: "absolute",
              top: 445,
              left: 60,
              right: 60,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.creamSurface}
              padding="30px 32px"
              tapeTop
              tornBottom
            >
              <div
                dir="rtl"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 22,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 40,
                      fontWeight: 900,
                      color: BRAND.burgundy,
                    }}
                  >
                    سايبر الباشمهندس للجيمنج
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 25,
                      fontWeight: 800,
                      color: BRAND.inkBlack,
                      marginTop: 4,
                    }}
                  >
                    كارت شاشة خارق • إضاءة RGB تنور الشارع • شاشة 240Hz
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: BRAND.burgundy,
                    color: BRAND.creamSurface,
                    fontFamily: FONTS.ruqah,
                    fontSize: 38,
                    padding: "10px 24px",
                    borderRadius: 14,
                    border: `3.5px solid ${BRAND.inkBlack}`,
                    boxShadow: `5px 5px 0px ${BRAND.inkBlack}`,
                    transform: "rotate(-5deg)",
                  }}
                >
                  الهدف الحقيقي
                </div>
              </div>

              {/* 3 Pillar Boxes Inside Cyber Card */}
              <div dir="rtl" style={{ display: "flex", gap: 16 }}>
                {[
                  { title: "GTA VI & FIFA", sub: "أعلى إعدادات Ultra" },
                  { title: "Cyberpunk 2077", sub: "تتبع أشعة Ray Tracing" },
                  { title: "سعر الساعة", sub: "25 جنيه للصحاب" },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      backgroundColor: BRAND.warmBeige,
                      border: `3px solid ${BRAND.inkBlack}`,
                      borderRadius: 16,
                      padding: "18px 16px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 26,
                        fontWeight: 900,
                        color: BRAND.burgundy,
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 20,
                        fontWeight: 700,
                        color: BRAND.inkBlack,
                        marginTop: 6,
                      }}
                    >
                      {item.sub}
                    </div>
                  </div>
                ))}
              </div>
            </NeoBrutalistCard>
          </div>

          {/* 3. Bottom Full-Width Comparison Card (y: 990..1360 — Fills Lower Half Completely!) */}
          <div
            style={{
              position: "absolute",
              top: 995,
              left: 60,
              right: 60,
            }}
          >
            <NeoBrutalistCard bg={BRAND.palePink} padding="28px 32px">
              <div
                dir="rtl"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 18,
                      backgroundColor: BRAND.creamSurface,
                      border: `3px solid ${BRAND.inkBlack}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <BrandCodeBrackets size={48} color={BRAND.burgundy} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 34,
                        fontWeight: 900,
                        color: BRAND.inkBlack,
                        textDecoration: "line-through",
                        textDecorationColor: BRAND.burgundy,
                        textDecorationThickness: 5,
                      }}
                    >
                      محاضرات البرمجة وكتابة الكود
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 24,
                        fontWeight: 800,
                        color: BRAND.burgundy,
                        marginTop: 6,
                      }}
                    >
                      مش محتاجة تشتري جهاز ألعاب خارق في سنة أولى!
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: BRAND.inkBlack,
                    color: BRAND.creamSurface,
                    fontFamily: FONTS.cairo,
                    fontSize: 26,
                    fontWeight: 900,
                    padding: "12px 24px",
                    borderRadius: 14,
                  }}
                >
                  حجة للبيت بس
                </div>
              </div>
            </NeoBrutalistCard>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 03 (11.10s - 18.38s): FULL-SCREEN CAMERA SHOWING THE SILVER HP LAPTOP
// ============================================================================
const Scene03HpLaptopFullCamera: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 11.1 + frame / fps;
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 160 } });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Top Header in Open Wall Space (y: 145..360 — well above his head at y=760!) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 64,
          right: 64,
          transform: `translateY(${interpolate(pop, [0, 1], [-30, 0])}px)`,
          opacity: pop,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="18px 26px">
          {t < 13.5 ? (
            <TypographicFusionHeadline
              cairoPrefix="اسمع مني.. أنا كنت"
              ruqahWord="زيك بالظبط!"
              subtitle="قصة حقيقية من أول يوم دخلت فيه حاسبات"
              fontSize={38}
              ruqahSize={44}
            />
          ) : (
            <TypographicFusionHeadline
              cairoPrefix="وده اللابتوب الجيمنج"
              ruqahWord="التنين بتاعي!"
              subtitle="لاب HP غلبان طالع عين أمه وصوته بيشخر"
              fontSize={38}
              ruqahSize={44}
            />
          )}
        </NeoBrutalistCard>
      </div>

      {/* When he holds up the silver HP laptop (13.4s - 18.38s):
          In Full-Screen 1080x1920, the HP laptop is at x: 60..680, y: 1380..1860 (center of HP logo is x=375, y=1600).
          His head is at x: 470..760, y: 760..1120.
          We place the callout card on the LOWER-RIGHT (x: 540..1025, y: 1170..1340) and draw the arrow pointing LEFT-DOWN directly onto the HP laptop at (x: 380, y: 1540)! */}
      {t >= 13.4 && (
        <>
          <div
            style={{
              position: "absolute",
              top: 1175,
              right: 52,
              width: 470,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.burgundy}
              borderColor={BRAND.creamSurface}
              shadowColor={BRAND.inkBlack}
              padding="16px 22px"
            >
              <div
                dir="rtl"
                style={{
                  fontFamily: FONTS.ruqah,
                  fontSize: 38,
                  color: BRAND.creamSurface,
                  fontWeight: 700,
                }}
              >
                تنين الغلابة (HP الفضي)
              </div>
              <div
                dir="rtl"
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 21,
                  color: BRAND.warmBeige,
                  fontWeight: 800,
                  marginTop: 4,
                }}
              >
                طالع عين أمه • المروحة صوتها بيشخر
              </div>
            </NeoBrutalistCard>
          </div>

          {/* Bold SVG Arrow from Card (x=560, y=1320) pointing directly DOWN-LEFT to the HP Laptop Lid (x=390, y=1545) */}
          <svg
            width="1080"
            height="1920"
            viewBox="0 0 1080 1920"
            style={{ position: "absolute", inset: 0 }}
          >
            <path
              d="M 565 1310 C 480 1350, 430 1430, 395 1535"
              fill="none"
              stroke={BRAND.inkBlack}
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 565 1310 C 480 1350, 430 1430, 395 1535"
              fill="none"
              stroke={BRAND.creamSurface}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M 372 1495 L 395 1540 L 435 1510"
              fill="none"
              stroke={BRAND.inkBlack}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 372 1495 L 395 1540 L 435 1510"
              fill="none"
              stroke={BRAND.creamSurface}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 04 (18.38s - 31.72s): FIRST LINE OF CODE (MOVING CAMERA) & GROWING NEEDS
// ============================================================================
const Scene04FirstCodeAndNeeds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 18.38 + frame / fps;

  // Virtual camera pan/zoom for Full-Screen Code Scene (21.64s - 25.22s)
  const camScale = interpolate(
    t,
    [25.3 - SHIFT, 28.88 - SHIFT],
    [0.95, 1.04],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const camY = interpolate(t, [25.3 - SHIFT, 28.88 - SHIFT], [25, -20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Part A (18.38s - 21.64s): Full-Screen Camera with Top Floating Banner */}
      {t < 25.3 - SHIFT && (
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 64,
            right: 64,
          }}
        >
          <NeoBrutalistCard bg={BRAND.creamSurface} padding="20px 26px">
            <TypographicFusionHeadline
              cairoPrefix="نفس اللاب ده هو اللي بدأت بيه"
              ruqahWord="أول فترة في الجامعة!"
              subtitle="من غير ما أستنى لابتوب جيمنج خارق"
              fontSize={38}
              ruqahSize={44}
            />
          </NeoBrutalistCard>
        </div>
      )}

      {/* Part B (21.64s - 25.22s): FULL-SCREEN MOVING-CAMERA CODE MOTION GRAPHICS (Creator Off-Screen, 100% Screen Utilized!) */}
      {t >= 25.3 - SHIFT && t < 28.88 - SHIFT && (
        <AbsoluteFill
          style={{
            transform: `scale(${camScale}) translateY(${camY}px)`,
            transformOrigin: "50% 50%",
          }}
        >
          {/* Top Kinetic Header (y: 145..390) */}
          <div
            style={{
              position: "absolute",
              top: 145,
              left: 60,
              right: 60,
            }}
          >
            <NeoBrutalistCard bg={BRAND.creamSurface} padding="24px 28px">
              <TypographicFusionHeadline
                cairoPrefix="وهو اللي كتبت عليه"
                ruqahWord="أول سطر كود!"
                cairoSuffix="واشتغل عادي جداً"
                fontSize={40}
                ruqahSize={48}
                align="center"
              />
            </NeoBrutalistCard>
          </div>

          {/* Center Massive IDE Window (y: 415..1010) */}
          <div
            style={{
              position: "absolute",
              top: 415,
              left: 60,
              right: 60,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.inkBlack}
              borderColor={BRAND.inkBlack}
              shadowColor={BRAND.burgundy}
              shadowOffset={12}
              padding="0px"
            >
              <div
                dir="ltr"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 24px",
                  backgroundColor: BRAND.deepBurgundy,
                  borderBottom: `3px solid rgba(255,249,242,0.18)`,
                  borderTopLeftRadius: 16,
                  borderTopRightRadius: 16,
                }}
              >
                <div style={{ display: "flex", gap: 10 }}>
                  <span
                    style={{
                      width: 15,
                      height: 15,
                      borderRadius: "50%",
                      backgroundColor: BRAND.accentRose,
                    }}
                  />
                  <span
                    style={{
                      width: 15,
                      height: 15,
                      borderRadius: "50%",
                      backgroundColor: BRAND.warmBeige,
                    }}
                  />
                  <span
                    style={{
                      width: 15,
                      height: 15,
                      borderRadius: "50%",
                      backgroundColor: "#4ADE80",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 20,
                    color: BRAND.warmBeige,
                    fontWeight: 700,
                  }}
                >
                  first_university_code.cpp — HP Notebook
                </span>
              </div>

              <div
                dir="ltr"
                style={{
                  padding: "30px 32px",
                  fontFamily: FONTS.mono,
                  fontSize: 28,
                  color: BRAND.creamSurface,
                  lineHeight: 1.7,
                }}
              >
                <div>
                  <span style={{ color: BRAND.accentRose }}>#include</span>{" "}
                  <span style={{ color: BRAND.warmBeige }}>
                    &lt;iostream&gt;
                  </span>
                </div>
                <div>
                  <span style={{ color: BRAND.accentRose }}>int</span>{" "}
                  <span style={{ color: "#FFF" }}>main() {"{"}</span>
                </div>
                <div style={{ paddingLeft: 28 }}>
                  <span style={{ color: BRAND.dustyRose }}>std::cout &lt;&lt; </span>
                  <span
                    dir="rtl"
                    style={{
                      fontFamily: FONTS.cairo,
                      fontWeight: 900,
                      color: "#4ADE80",
                    }}
                  >
                    &quot;Hello World! أول كود في الجامعة اشتغل&quot;
                  </span>
                  <span>;</span>
                </div>
                <div style={{ paddingLeft: 28 }}>
                  <span style={{ color: BRAND.accentRose }}>return</span> 0;
                </div>
                <div>{"}"}</div>

                {/* Terminal Output Box */}
                <div
                  dir="rtl"
                  style={{
                    marginTop: 22,
                    padding: "16px 22px",
                    backgroundColor: "rgba(255,249,242,0.08)",
                    borderRadius: 14,
                    border: `2px solid ${BRAND.accentRose}`,
                    fontFamily: FONTS.cairo,
                    fontSize: 26,
                    fontWeight: 900,
                    color: BRAND.warmBeige,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>النتيجة: الكود اشتغل بسرعة ومن غير أي مشكلة</span>
                  <span
                    dir="ltr"
                    style={{
                      backgroundColor: BRAND.burgundy,
                      color: BRAND.creamSurface,
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      padding: "6px 16px",
                      borderRadius: 10,
                    }}
                  >
                    BUILD SUCCESS
                  </span>
                </div>
              </div>
            </NeoBrutalistCard>
          </div>

          {/* Bottom Full-Width Takeaway Card (y: 1045..1370 — Zero Wasted Bottom Space!) */}
          <div
            style={{
              position: "absolute",
              top: 1045,
              left: 60,
              right: 60,
            }}
          >
            <NeoBrutalistCard bg={BRAND.burgundy} padding="26px 30px">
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
                      fontFamily: FONTS.ruqah,
                      fontSize: 44,
                      color: BRAND.creamSurface,
                      fontWeight: 700,
                    }}
                  >
                    البداية مش محتاجة جهاز خارق!
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 25,
                      color: BRAND.warmBeige,
                      fontWeight: 800,
                      marginTop: 6,
                    }}
                  >
                    أي لابتوب اقتصادي يشغل أساسيات البرمجة في أول الجامعة
                  </div>
                </div>
                <div
                  style={{
                    width: 86,
                    height: 86,
                    borderRadius: 18,
                    backgroundColor: BRAND.creamSurface,
                    border: `3px solid ${BRAND.inkBlack}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <BrandCodeBrackets size={50} color={BRAND.burgundy} />
                </div>
              </div>
            </NeoBrutalistCard>
          </div>
        </AbsoluteFill>
      )}

      {/* Part C (25.22s - 31.72s): Editorial Split Card + Full-Height 3-Stage Needs Growth Board (Fills y=140..1375!) */}
      {t >= 28.88 - SHIFT && (
        <>
          <div
            style={{
              position: "absolute",
              top: 140,
              right: 64,
              width: 485,
              height: 510,
            }}
          >
            <NeoBrutalistCard
              bg={BRAND.creamSurface}
              padding="28px 26px"
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <div
                dir="rtl"
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 36,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                  lineHeight: 1.35,
                }}
              >
                طب ليه اضطريت أغيره بعد فترة؟
              </div>
              <div
                dir="rtl"
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 27,
                  fontWeight: 800,
                  color: BRAND.burgundy,
                  marginTop: 14,
                  lineHeight: 1.4,
                }}
              >
                مش عشان هو مش كافي للبداية.. بس عشان:
              </div>
              <div
                dir="rtl"
                style={{
                  marginTop: 18,
                  display: "inline-block",
                  alignSelf: "flex-start",
                  fontFamily: FONTS.ruqah,
                  fontSize: 42,
                  color: BRAND.creamSurface,
                  backgroundColor: BRAND.burgundy,
                  padding: "8px 24px 12px 24px",
                  borderRadius: 14,
                  border: `3px solid ${BRAND.inkBlack}`,
                  boxShadow: `5px 5px 0px ${BRAND.inkBlack}`,
                }}
              >
                احتياجاتي بقت أعلى!
              </div>
            </NeoBrutalistCard>
          </div>

          {/* Full Bottom Half (y: 680..1375) Filled with 3-Stage Growth Infographic */}
          <div
            style={{
              position: "absolute",
              top: 680,
              left: 64,
              right: 64,
            }}
          >
            <NeoBrutalistCard bg={BRAND.creamSurface} padding="28px 30px">
              <div
                dir="rtl"
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 32,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                  marginBottom: 20,
                }}
              >
                تدرّج احتياجاتك الفعلية خلال الدراسة والشغل:
              </div>

              {[
                {
                  stage: "المرحلة 01: سنة أولى وثانية (تعلّم الأساسيات)",
                  pct: 30,
                  badge: "جهاز عادي يكفي جداً",
                  bg: BRAND.dustyRose,
                },
                {
                  stage: "المرحلة 02: بناء مشاريع كاملة وتعدد مهام",
                  pct: 65,
                  badge: "تحتاج ترقية متوسطة",
                  bg: BRAND.accentRose,
                },
                {
                  stage: "المرحلة 03: ضغط شغل ثقيل + مونتاج ومحاكيات",
                  pct: Math.round(
                    interpolate(
                      t,
                      [30.5 - SHIFT, 34.8 - SHIFT],
                      [45, 96],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }
                    )
                  ),
                  badge: "هنا غيرت اللابتوب",
                  bg: BRAND.burgundy,
                },
              ].map((row, idx) => (
                <div
                  key={idx}
                  dir="rtl"
                  style={{ marginBottom: idx < 2 ? 20 : 0 }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: FONTS.cairo,
                      fontSize: 23,
                      fontWeight: 900,
                      color: BRAND.inkBlack,
                      marginBottom: 8,
                    }}
                  >
                    <span>{row.stage}</span>
                    <span style={{ color: BRAND.burgundy }}>{row.badge}</span>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 30,
                      backgroundColor: BRAND.warmBeige,
                      borderRadius: 10,
                      border: `2.5px solid ${BRAND.inkBlack}`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${row.pct}%`,
                        height: "100%",
                        backgroundColor: row.bg,
                      }}
                    />
                  </div>
                </div>
              ))}
            </NeoBrutalistCard>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 05 (31.72s - 37.36s): MODE C FULL-SCREEN ASUS TUF GAMING A15 WITH MOVING CAMERA
// ============================================================================
const Scene05AsusTufFullScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 35.38 - SHIFT + frame / fps;

  const laptopPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 12, stiffness: 140 },
  });
  const camZoom = interpolate(frame, [0, 170], [0.96, 1.04], {
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(frame * 0.08) * 10;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 30,
        transform: `scale(${camZoom})`,
      }}
    >
      {/* Giant Background Watermark Typography */}
      <div
        dir="ltr"
        style={{
          position: "absolute",
          top: 470,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: FONTS.english,
          fontSize: 150,
          fontWeight: 900,
          color: "rgba(128, 0, 32, 0.08)",
          letterSpacing: 6,
          lineHeight: 0.95,
        }}
      >
        ASUS TUF
        <br />
        GAMING A15
      </div>

      {/* Top Editorial Header (y: 145..345) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 64,
          right: 64,
        }}
      >
        <NeoBrutalistCard bg={BRAND.burgundy} padding="22px 28px">
          <div dir="rtl" style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 30,
                fontWeight: 800,
                color: BRAND.warmBeige,
              }}
            >
              ولما احتياجاتي علت.. رحت جبت اللابتوب ده:
            </div>
            <div
              dir="ltr"
              style={{
                fontFamily: FONTS.english,
                fontSize: 52,
                fontWeight: 900,
                color: BRAND.creamSurface,
                letterSpacing: 1,
                marginTop: 6,
              }}
            >
              ASUS TUF GAMING A15
            </div>
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Center Pedestal with Transparent Cutout of ASUS TUF Gaming A15 (y: 365..985) */}
      <div
        style={{
          position: "absolute",
          top: 365,
          left: 64,
          right: 64,
          height: 620,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 530,
            height: 530,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(128,0,32,0.22) 0%, rgba(212,80,96,0.12) 48%, transparent 72%)",
            border: `3.5px dashed ${BRAND.burgundy}`,
            transform: `rotate(${frame * 0.45}deg)`,
          }}
        />

        <Img
          src={staticFile("generated/asus_tuf_a15.png")}
          style={{
            width: 760,
            height: "auto",
            objectFit: "contain",
            filter: "drop-shadow(0px 26px 28px rgba(36, 21, 26, 0.42))",
            transform: `scale(${interpolate(
              laptopPop,
              [0, 1],
              [0.6, 1]
            )}) translateY(${floatY}px)`,
            opacity: laptopPop,
          }}
        />
      </div>

      {/* Bottom Spec Grid (y: 1005..1370 — Fills the Lower Half Completely!) */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 1005,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", gap: 16 }}>
          {[
            { label: "المعالج (CPU)", val: t >= 39.2 - SHIFT ? "؟؟؟" : "TUF Series" },
            { label: "كارت الشاشة (GPU)", val: t >= 39.2 - SHIFT ? "؟؟؟" : "RTX Graphics" },
            { label: "الرامات (RAM)", val: t >= 39.2 - SHIFT ? "؟؟؟" : "DDR5 High Speed" },
          ].map((item, idx) => (
            <NeoBrutalistCard
              key={idx}
              bg={BRAND.creamSurface}
              padding="18px 18px"
              style={{ flex: 1, textAlign: "center" }}
            >
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 22,
                  fontWeight: 800,
                  color: BRAND.burgundy,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 32,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                  marginTop: 6,
                }}
              >
                {item.val}
              </div>
            </NeoBrutalistCard>
          ))}
        </div>

        <NeoBrutalistCard bg={BRAND.burgundy} padding="18px 26px">
          <div
            style={{
              fontFamily: FONTS.ruqah,
              fontSize: 38,
              color: BRAND.creamSurface,
              textAlign: "center",
            }}
          >
            اللي مواصفاته إيه بقى؟.. استنى ثانية واحدة!
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 06 (37.36s - 50.42s): BLURRED FREEZE-FRAME + FULL-SCREEN KINETIC TYPOGRAPHY + "بعيداً عن اللعب"
// ============================================================================
const Scene06BlurredPauseAndRule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 41.02 - SHIFT + frame / fps;

  const cardPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 13, stiffness: 170 },
  });
  const camScale = interpolate(frame, [0, 240], [0.97, 1.03], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 28 }}>
      {/* Part A (37.36s - 45.49s): Blurred Freeze-Frame Background + Full-Height Kinetic Typography Wall */}
      {t < 49.15 - SHIFT && (
        <>
          <AbsoluteFill style={{ overflow: "hidden" }}>
            <Img
              src={staticFile("generated/freeze_41s.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "blur(22px) brightness(0.4) contrast(1.08)",
                transform: "scale(1.08)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(81,9,31,0.75) 0%, rgba(36,21,26,0.62) 50%, rgba(81,9,31,0.88) 100%)",
              }}
            />
          </AbsoluteFill>

          <AbsoluteFill style={{ transform: `scale(${camScale})` }}>
            {/* Top Pause Bar (y: 135..215) */}
            <div
              dir="ltr"
              style={{
                position: "absolute",
                top: 135,
                left: 64,
                right: 64,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  backgroundColor: BRAND.burgundy,
                  color: BRAND.creamSurface,
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 900,
                  padding: "10px 22px",
                  borderRadius: 12,
                  border: `3px solid ${BRAND.creamSurface}`,
                  boxShadow: `6px 6px 0px ${BRAND.inkBlack}`,
                }}
              >
                SCENE PAUSED • قاعدة ذهبية
              </div>

              <div
                dir="rtl"
                style={{
                  backgroundColor: BRAND.creamSurface,
                  color: BRAND.burgundy,
                  fontFamily: FONTS.cairo,
                  fontSize: 24,
                  fontWeight: 900,
                  padding: "8px 22px",
                  borderRadius: 12,
                  border: `3px solid ${BRAND.inkBlack}`,
                  textDecoration: "line-through",
                }}
              >
                مواصفات اللابتوب دلوقتي
              </div>
            </div>

            {/* Center Giant Kinetic Statement Card (y: 240..780) */}
            <div
              style={{
                position: "absolute",
                top: 240,
                left: 64,
                right: 64,
                transform: `scale(${interpolate(cardPop, [0, 1], [0.88, 1])})`,
                opacity: cardPop,
              }}
            >
              <NeoBrutalistCard
                bg={BRAND.creamSurface}
                borderColor={BRAND.inkBlack}
                shadowColor={BRAND.burgundy}
                shadowOffset={14}
                padding="34px 32px"
                tornTop
                tornBottom
              >
                <div dir="rtl" style={{ textAlign: "center" }}>
                  <div
                    style={{
                      display: "inline-block",
                      fontFamily: FONTS.ruqah,
                      fontSize: 50,
                      color: BRAND.creamSurface,
                      backgroundColor: BRAND.burgundy,
                      padding: "6px 30px 12px 30px",
                      borderRadius: 16,
                      border: `3px solid ${BRAND.inkBlack}`,
                      boxShadow: `5px 5px 0px ${BRAND.inkBlack}`,
                      marginBottom: 22,
                    }}
                  >
                    لأ.. مش مهم المواصفات دلوقتي!
                  </div>

                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 44,
                      fontWeight: 900,
                      color: BRAND.inkBlack,
                      lineHeight: 1.42,
                    }}
                  >
                    المهم نعرف{" "}
                    <span
                      style={{
                        color: BRAND.burgundy,
                        backgroundColor: BRAND.warmBeige,
                        padding: "2px 16px",
                        borderRadius: 12,
                        border: `3px solid ${BRAND.burgundy}`,
                      }}
                    >
                      إحنا هنتعلم إيه الأول
                    </span>{" "}
                    قبل ما نفكر في{" "}
                    <span
                      style={{
                        textDecoration: "underline",
                        textDecorationColor: BRAND.accentRose,
                        textDecorationThickness: 6,
                      }}
                    >
                      إمكانيات ومواصفات الجهاز!
                    </span>
                  </div>
                </div>
              </NeoBrutalistCard>
            </div>

            {/* Lower Half Action Flowchart (y: 805..1370 — Zero Empty Space!) */}
            <div
              dir="rtl"
              style={{
                position: "absolute",
                top: 805,
                left: 64,
                right: 64,
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", gap: 18 }}>
                <LiquidGlassPanel
                  tint="cream"
                  style={{ flex: 1, padding: "24px 22px" }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      fontWeight: 900,
                      color: BRAND.accentRose,
                    }}
                  >
                    STEP 01
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 32,
                      fontWeight: 900,
                      color: BRAND.burgundy,
                      marginTop: 6,
                    }}
                  >
                    حدد التراك والمجال الأول
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 22,
                      fontWeight: 700,
                      color: BRAND.inkBlack,
                      marginTop: 6,
                    }}
                  >
                    ويب؟ باك إند؟ ولا ذكاء اصطناعي وألعاب؟
                  </div>
                </LiquidGlassPanel>

                <LiquidGlassPanel
                  tint="burgundy"
                  style={{ flex: 1, padding: "24px 22px" }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      fontWeight: 900,
                      color: BRAND.warmBeige,
                    }}
                  >
                    STEP 02
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 32,
                      fontWeight: 900,
                      color: BRAND.creamSurface,
                      marginTop: 6,
                    }}
                  >
                    اختار المواصفات المناسبة
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 22,
                      fontWeight: 700,
                      color: BRAND.warmBeige,
                      marginTop: 6,
                    }}
                  >
                    على قد احتياج مجالك من غير إهدار ميزانية
                  </div>
                </LiquidGlassPanel>
              </div>

              <NeoBrutalistCard bg={BRAND.warmBeige} padding="20px 26px">
                <div
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 28,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    textAlign: "center",
                  }}
                >
                  القاعدة الصح: التراك هو اللي بيحدد اللابتوب.. مش العكس!
                </div>
              </NeoBrutalistCard>
            </div>
          </AbsoluteFill>
        </>
      )}

      {/* Part B (45.49s - 50.42s): Full-Screen Camera Return on "بعيداً عن اللعب!" */}
      {t >= 49.15 - SHIFT && (
        <>
          <div
            style={{
              position: "absolute",
              top: 145,
              left: 64,
              right: 64,
            }}
          >
            <NeoBrutalistCard bg={BRAND.creamSurface} padding="20px 26px">
              <TypographicFusionHeadline
                cairoPrefix="عايزين نعرف هنتعلم إيه عليه.."
                ruqahWord="بعيداً عن اللعب!"
                subtitle="عشان بناءً على مجالك هنحدد المواصفات اللي تحتاجها فعلاً"
                fontSize={36}
                ruqahSize={44}
              />
            </NeoBrutalistCard>
          </div>

          {/* Placed in Upper-Left Wall Space (y: 430, left: 72) — 100% away from his head/face! */}
          <div
            style={{
              position: "absolute",
              top: 430,
              left: 72,
            }}
          >
            <RubberStampBadge
              text="بعيداً عن اللعب ها؟"
              subtext="امسح الألعاب وركّز في التراكات!"
              bg={BRAND.burgundy}
              color={BRAND.creamSurface}
              rotate={-6}
            />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 07 (50.42s - 59.90s): TRACK 01 — FRONT-END (FULL-SCREEN CAMERA SHOWCASE -> FULL-HEIGHT SPEC BLUEPRINT)
// ============================================================================
const Scene07TrackFrontEnd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 54.08 - SHIFT + frame / fps;
  const isFullIntro = t < 57.66 - SHIFT;

  const camZoom = interpolate(frame, [0, 110], [0.95, 1.03], {
    extrapolateRight: "clamp",
  });

  const techIcons: {
    id: "html5" | "css3" | "js" | "react";
    label: string;
    role: string;
  }[] = [
    { id: "html5", label: "HTML5", role: "هيكلة صفحات الويب" },
    { id: "css3", label: "CSS3", role: "التصميم والأنميشن" },
    { id: "js", label: "JavaScript", role: "التفاعل والمنطق البرمجي" },
    { id: "react", label: "React.js", role: "واجهات المستخدم الحديثة" },
  ];

  const specs = [
    {
      appearAt: 57.1 - SHIFT,
      icon: "intel" as const,
      secondaryIcon: "amd" as const,
      title: "المعالج المطلوب (Processor)",
      value: "Core i3 / Ryzen 3",
      note: "كافي جداً لبداية قوية وسريعة في تطوير الويب",
    },
    {
      appearAt: 59.8 - SHIFT,
      icon: "ram" as const,
      title: "الرامات (Memory)",
      value: "8GB — 16GB RAM",
      note: "لتشغيل المتصفح ومحرر الأكواد VS Code بسلاسة",
    },
    {
      appearAt: 61.6 - SHIFT,
      icon: "ssd" as const,
      title: "وحدة التخزين (Storage)",
      value: "NVMe SSD",
      note: "شرط أساسي عشان سرعة فتح البرامج والملفات",
    },
  ];

  if (isFullIntro) {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 28,
          transform: `scale(${camZoom})`,
        }}
      >
        {/* Top Banner */}
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.burgundy} padding="26px 30px">
            <div
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                color: BRAND.warmBeige,
                fontWeight: 900,
              }}
            >
              TRACK #01 • FRONT-END & WEB DEVELOPMENT
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 44,
                fontWeight: 900,
                color: BRAND.creamSurface,
                marginTop: 6,
              }}
            >
              تراك الـ Front-End وتطوير الويب
            </div>
          </NeoBrutalistCard>
        </div>

        {/* 2x2 Giant Official Tech Logo Grid (y: 380..1080) */}
        <div
          style={{
            position: "absolute",
            top: 380,
            left: 60,
            right: 60,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 22,
          }}
        >
          {techIcons.map((ic, i) => {
            const pop = spring({
              frame: Math.max(0, frame - i * 4),
              fps,
              config: { damping: 12, stiffness: 170 },
            });
            return (
              <NeoBrutalistCard
                key={ic.id}
                bg={BRAND.creamSurface}
                padding="28px 24px"
                style={{
                  transform: `scale(${pop})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <OfficialTechIcon name={ic.id} size={86} />
                <div
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 30,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    marginTop: 14,
                  }}
                >
                  {ic.label}
                </div>
                <div
                  dir="rtl"
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 800,
                    color: BRAND.burgundy,
                    marginTop: 4,
                  }}
                >
                  {ic.role}
                </div>
              </NeoBrutalistCard>
            );
          })}
        </div>

        {/* Bottom Summary Banner (y: 1110..1365) */}
        <div
          style={{
            position: "absolute",
            top: 1110,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.warmBeige} padding="24px 28px">
            <TypographicFusionHeadline
              cairoPrefix="محتاج جهاز"
              ruqahWord="اقتصادي وسريع!"
              cairoSuffix="مش لابتوب جيمنج"
              fontSize={36}
              ruqahSize={44}
              align="center"
            />
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Left Header beside Right Creator Card */}
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 64,
          width: 525,
          height: 470,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          padding="22px 24px"
          style={{ height: "100%" }}
        >
          <div
            dir="ltr"
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              color: BRAND.warmBeige,
              fontWeight: 800,
            }}
          >
            TRACK #01 • HARDWARE SPECS
          </div>
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 38,
              fontWeight: 900,
              color: BRAND.creamSurface,
              marginTop: 6,
            }}
          >
            مواصفات Front-End
          </div>

          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 22,
              justifyContent: "space-between",
            }}
          >
            {techIcons.map((ic) => (
              <div
                key={ic.id}
                style={{
                  flex: 1,
                  backgroundColor: BRAND.creamSurface,
                  border: `2.5px solid ${BRAND.inkBlack}`,
                  borderRadius: 14,
                  padding: "12px 6px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <OfficialTechIcon name={ic.id} size={46} />
                <span
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 14,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                  }}
                >
                  {ic.label}
                </span>
              </div>
            ))}
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Full Lower Half Spec Cards (y: 635..1375) */}
      <div
        style={{
          position: "absolute",
          top: 635,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {specs.map((sp, idx) => {
          const active = t >= sp.appearAt;
          const localF = Math.max(0, Math.round((t - sp.appearAt) * fps));
          const pop = active
            ? spring({
                frame: localF,
                fps,
                config: { damping: 13, stiffness: 180 },
              })
            : 0;

          return (
            <NeoBrutalistCard
              key={idx}
              bg={active ? BRAND.creamSurface : "rgba(255,249,242,0.5)"}
              padding="22px 26px"
              style={{
                transform: `translateX(${interpolate(pop, [0, 1], [35, 0])}px)`,
                opacity: active ? 1 : 0.4,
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
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <OfficialTechIcon name={sp.icon} size={54} />
                    {sp.secondaryIcon && (
                      <OfficialTechIcon name={sp.secondaryIcon} size={54} />
                    )}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 25,
                        fontWeight: 900,
                        color: BRAND.burgundy,
                      }}
                    >
                      {sp.title}
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.cairo,
                        fontSize: 22,
                        fontWeight: 700,
                        color: BRAND.inkBlack,
                      }}
                    >
                      {sp.note}
                    </div>
                  </div>
                </div>

                <div
                  dir="ltr"
                  style={{
                    backgroundColor: BRAND.burgundy,
                    color: BRAND.creamSurface,
                    fontFamily: FONTS.english,
                    fontSize: 27,
                    fontWeight: 900,
                    padding: "12px 22px",
                    borderRadius: 14,
                    border: `3px solid ${BRAND.inkBlack}`,
                    boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
                  }}
                >
                  {sp.value}
                </div>
              </div>
            </NeoBrutalistCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 08 (59.90s - 70.84s): TRACK 02 — BACK-END, LARAVEL & DOCKER
// ============================================================================
const Scene08TrackBackEnd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 63.56 - SHIFT + frame / fps;
  const isFullIntro = t < 68.0 - SHIFT;

  const camZoom = interpolate(frame, [0, 120], [0.95, 1.03], {
    extrapolateRight: "clamp",
  });

  const backendIcons: {
    id: "laravel" | "docker" | "php" | "database";
    label: string;
    role: string;
  }[] = [
    { id: "laravel", label: "Laravel", role: "إطار عمل الباك إند" },
    { id: "docker", label: "Docker", role: "تشغيل الحاويات والسيرفرات" },
    { id: "php", label: "PHP 8", role: "برمجة السيرفر والـ APIs" },
    { id: "database", label: "SQL DB", role: "إدارة قواعد البيانات" },
  ];

  const levelUpPct = Math.round(
    interpolate(t, [67.8 - SHIFT, 71.5 - SHIFT], [48, 86], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  if (isFullIntro) {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 28,
          transform: `scale(${camZoom})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.burgundy} padding="26px 30px">
            <div
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                color: BRAND.warmBeige,
                fontWeight: 900,
              }}
            >
              TRACK #02 • BACK-END, LARAVEL & DOCKER
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 42,
                fontWeight: 900,
                color: BRAND.creamSurface,
                marginTop: 6,
              }}
            >
              تراك الـ Back-End و Docker ومستوى أعلى
            </div>
          </NeoBrutalistCard>
        </div>

        <div
          style={{
            position: "absolute",
            top: 380,
            left: 60,
            right: 60,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 22,
          }}
        >
          {backendIcons.map((ic, i) => {
            const pop = spring({
              frame: Math.max(0, frame - i * 4),
              fps,
              config: { damping: 12, stiffness: 170 },
            });
            return (
              <NeoBrutalistCard
                key={ic.id}
                bg={BRAND.creamSurface}
                padding="28px 24px"
                style={{
                  transform: `scale(${pop})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <OfficialTechIcon name={ic.id} size={86} />
                <div
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 30,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    marginTop: 14,
                  }}
                >
                  {ic.label}
                </div>
                <div
                  dir="rtl"
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 800,
                    color: BRAND.burgundy,
                    marginTop: 4,
                  }}
                >
                  {ic.role}
                </div>
              </NeoBrutalistCard>
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            top: 1110,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.warmBeige} padding="24px 28px">
            <TypographicFusionHeadline
              cairoPrefix="هنا هنحتاج"
              ruqahWord="نعلّي المعالج والرامات!"
              subtitle="عشان الحاويات والسيرفرات المحلية تشتغل بسلاسة"
              fontSize={36}
              ruqahSize={44}
              align="center"
            />
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Right Header beside Left Creator Card */}
      <div
        style={{
          position: "absolute",
          top: 140,
          right: 64,
          width: 525,
          height: 470,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.burgundy}
          padding="22px 24px"
          style={{ height: "100%" }}
        >
          <div
            dir="ltr"
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              color: BRAND.warmBeige,
              fontWeight: 800,
            }}
          >
            TRACK #02 • LEVEL UP SPECS
          </div>
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 36,
              fontWeight: 900,
              color: BRAND.creamSurface,
              marginTop: 6,
            }}
          >
            Back-End & Docker
          </div>

          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 22,
              justifyContent: "space-between",
            }}
          >
            {backendIcons.map((ic) => (
              <div
                key={ic.id}
                style={{
                  flex: 1,
                  backgroundColor: BRAND.creamSurface,
                  border: `2.5px solid ${BRAND.inkBlack}`,
                  borderRadius: 14,
                  padding: "12px 6px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <OfficialTechIcon name={ic.id} size={46} />
                <span
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 14,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                  }}
                >
                  {ic.label}
                </span>
              </div>
            ))}
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Lower Half Spec Upgrade Cards (y: 635..1375) */}
      <div
        style={{
          position: "absolute",
          top: 635,
          left: 64,
          right: 64,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="28px 30px">
          <TypographicFusionHeadline
            cairoPrefix="هنعوز نعلى بـ"
            ruqahWord="المعالج والرامات شوية!"
            subtitle="عشان نشتغل بشكل سلس ومرتاحين مع Docker"
            fontSize={36}
            ruqahSize={44}
          />

          <div
            dir="rtl"
            style={{
              display: "flex",
              gap: 20,
              marginTop: 24,
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: BRAND.warmBeige,
                border: `3px solid ${BRAND.inkBlack}`,
                borderRadius: 18,
                padding: "22px 22px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 10,
                }}
              >
                <OfficialTechIcon name="intel" size={48} />
                <OfficialTechIcon name="amd" size={48} />
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 26,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  معالج أقوى
                </span>
              </div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.english,
                  fontSize: 28,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                Core i5 / Ryzen 5+
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: BRAND.warmBeige,
                border: `3px solid ${BRAND.inkBlack}`,
                borderRadius: 18,
                padding: "22px 22px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 10,
                }}
              >
                <OfficialTechIcon name="ram" size={48} />
                <span
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 26,
                    fontWeight: 900,
                    color: BRAND.burgundy,
                  }}
                >
                  رامات أعلى
                </span>
              </div>
              <div
                dir="ltr"
                style={{
                  fontFamily: FONTS.english,
                  fontSize: 28,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                }}
              >
                16GB — 32GB RAM
              </div>
            </div>
          </div>

          <div dir="rtl" style={{ marginTop: 26 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONTS.cairo,
                fontSize: 24,
                fontWeight: 900,
                color: BRAND.inkBlack,
                marginBottom: 10,
              }}
            >
              <span>مؤشر سلاسة الشغل وتشغيل السيرفرات:</span>
              <span style={{ color: BRAND.burgundy }}>
                {levelUpPct}% أداء سلس ومريح
              </span>
            </div>
            <div
              style={{
                width: "100%",
                height: 30,
                backgroundColor: BRAND.warmBeige,
                borderRadius: 99,
                border: `3px solid ${BRAND.inkBlack}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${levelUpPct}%`,
                  height: "100%",
                  backgroundColor: BRAND.burgundy,
                }}
              />
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 09 (70.84s - 80.49s): TRACK 03 — AI, MACHINE LEARNING & GAME DEV
// ============================================================================
const Scene09TrackAiAndGameDev: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 74.5 - SHIFT + frame / fps;
  const isFullIntro = t < 78.5 - SHIFT;

  const camZoom = interpolate(frame, [0, 110], [0.95, 1.03], {
    extrapolateRight: "clamp",
  });

  const heavyIcons: {
    id: "python" | "ai" | "unity" | "nvidia";
    label: string;
    role: string;
  }[] = [
    { id: "python", label: "Python ML", role: "تعلم الآلة وتحليل البيانات" },
    { id: "ai", label: "AI Models", role: "تدريب الشبكات العصبية" },
    { id: "unity", label: "Game Dev", role: "تطوير ومحركات الألعاب 3D" },
    { id: "nvidia", label: "RTX GPU", role: "معالجة رسومية فائقة" },
  ];

  if (isFullIntro) {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          zIndex: 28,
          transform: `scale(${camZoom})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.inkBlack} padding="26px 30px">
            <div
              dir="ltr"
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                color: BRAND.accentRose,
                fontWeight: 900,
              }}
            >
              TRACK #03 • AI, MACHINE LEARNING & GAME DEV
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 40,
                fontWeight: 900,
                color: BRAND.creamSurface,
                marginTop: 6,
              }}
            >
              الذكاء الاصطناعي وتطوير الألعاب
            </div>
          </NeoBrutalistCard>
        </div>

        <div
          style={{
            position: "absolute",
            top: 380,
            left: 60,
            right: 60,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 22,
          }}
        >
          {heavyIcons.map((ic, i) => {
            const pop = spring({
              frame: Math.max(0, frame - i * 4),
              fps,
              config: { damping: 12, stiffness: 170 },
            });
            return (
              <NeoBrutalistCard
                key={ic.id}
                bg={BRAND.creamSurface}
                padding="28px 24px"
                style={{
                  transform: `scale(${pop})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <OfficialTechIcon name={ic.id} size={86} />
                <div
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 30,
                    fontWeight: 900,
                    color: BRAND.inkBlack,
                    marginTop: 14,
                  }}
                >
                  {ic.label}
                </div>
                <div
                  dir="rtl"
                  style={{
                    fontFamily: FONTS.cairo,
                    fontSize: 22,
                    fontWeight: 800,
                    color: BRAND.burgundy,
                    marginTop: 4,
                  }}
                >
                  {ic.role}
                </div>
              </NeoBrutalistCard>
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            top: 1110,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.burgundy} padding="24px 28px">
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 44,
                color: BRAND.creamSurface,
                textAlign: "center",
              }}
            >
              هنا بقى كارت الشاشة الخارجي أساسي!
            </div>
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Left Header beside Right Creator Card */}
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 64,
          width: 525,
          height: 470,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.inkBlack}
          padding="22px 24px"
          style={{ height: "100%" }}
        >
          <div
            dir="ltr"
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              color: BRAND.accentRose,
              fontWeight: 800,
            }}
          >
            TRACK #03 • HEAVY GPU COMPUTE
          </div>
          <div
            dir="rtl"
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 34,
              fontWeight: 900,
              color: BRAND.creamSurface,
              marginTop: 6,
            }}
          >
            AI & Game Development
          </div>

          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 22,
              justifyContent: "space-between",
            }}
          >
            {heavyIcons.map((ic) => (
              <div
                key={ic.id}
                style={{
                  flex: 1,
                  backgroundColor: BRAND.creamSurface,
                  border: `2.5px solid ${BRAND.burgundy}`,
                  borderRadius: 14,
                  padding: "12px 6px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <OfficialTechIcon name={ic.id} size={46} />
                <span
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 14,
                    fontWeight: 800,
                    color: BRAND.inkBlack,
                  }}
                >
                  {ic.label}
                </span>
              </div>
            ))}
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Lower Half GPU Spotlight (y: 635..1375) */}
      <div
        style={{
          position: "absolute",
          top: 635,
          left: 64,
          right: 64,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="28px 30px">
          <TypographicFusionHeadline
            cairoPrefix="هنا بقى لازم نبص لـ"
            ruqahWord="كارت الشاشة (GPU)"
            subtitle="تدريب الموديلات ومحركات الألعاب محتاجة كارت شاشة خارجي قوي"
            fontSize={35}
            ruqahSize={44}
          />

          <div
            dir="ltr"
            style={{
              marginTop: 24,
              backgroundColor: BRAND.inkBlack,
              borderRadius: 20,
              border: `3.5px solid ${BRAND.burgundy}`,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
              {[0, 1].map((fanIdx) => (
                <div
                  key={fanIdx}
                  style={{
                    width: 86,
                    height: 86,
                    borderRadius: "50%",
                    border: `4px solid ${BRAND.accentRose}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `rotate(${frame * 12}deg)`,
                  }}
                >
                  <div
                    style={{
                      width: 62,
                      height: 12,
                      backgroundColor: BRAND.creamSurface,
                      borderRadius: 6,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      width: 12,
                      height: 62,
                      backgroundColor: BRAND.creamSurface,
                      borderRadius: 6,
                    }}
                  />
                </div>
              ))}
              <div>
                <div
                  style={{
                    fontFamily: FONTS.english,
                    fontSize: 28,
                    fontWeight: 900,
                    color: BRAND.creamSurface,
                  }}
                >
                  DEDICATED RTX GPU
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    color: BRAND.accentRose,
                    fontWeight: 700,
                  }}
                >
                  CUDA Cores • VRAM 6GB / 8GB+
                </div>
              </div>
            </div>

            <div
              dir="rtl"
              style={{
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                fontFamily: FONTS.ruqah,
                fontSize: 34,
                padding: "12px 24px",
                borderRadius: 14,
                border: `2.5px solid ${BRAND.creamSurface}`,
              }}
            >
              هنا فعلاً لابتوب جيمنج
            </div>
          </div>

          <div
            dir="rtl"
            style={{
              marginTop: 20,
              backgroundColor: BRAND.warmBeige,
              borderRadius: 14,
              border: `2.5px solid ${BRAND.inkBlack}`,
              padding: "16px 22px",
              fontFamily: FONTS.cairo,
              fontSize: 24,
              fontWeight: 900,
              color: BRAND.inkBlack,
              textAlign: "center",
            }}
          >
            لو داخل التراك ده فعلاً.. ساعتها اللابتوب الجيمنج استثمار في مكانه!
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 10 (80.49s - 85.40s): COMEDIC SCENE "هتروح تجيب الجيمنج عشان المشاريع" (FULL-SCREEN CAMERA)
// ============================================================================
const Scene10ComedicProjectsExcuse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 170 } });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 28 }}>
      {/* Top Comedic Headline in Upper Wall Space (y: 145..390 — well above his head at y=760!) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 64,
          right: 64,
          transform: `scale(${interpolate(pop, [0, 1], [0.9, 1])})`,
          opacity: pop,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="20px 26px" tapeTop>
          <TypographicFusionHeadline
            cairoPrefix="وبرضه عارف إنك هتشتري الجيمنج.."
            ruqahWord="عشان المشاريع!"
            subtitle="أشهر جملة في تاريخ طلاب حاسبات ومعلومات"
            fontSize={36}
            ruqahSize={46}
          />
        </NeoBrutalistCard>
      </div>

      {/* Placed at y: 1120 (Lower Torso, 100% below his face and chin!) */}
      <div
        style={{
          position: "absolute",
          top: 1120,
          left: 68,
          right: 68,
        }}
      >
        <LiquidGlassPanel tint="cream" style={{ padding: "20px 26px" }}>
          <div
            dir="rtl"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 25,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                كلامك للحج في البيت: &ldquo;ده عشان مشاريع الكلية الثقيلة يا
                حاج!&rdquo;
              </div>
              <div
                style={{
                  fontFamily: FONTS.cairo,
                  fontSize: 25,
                  fontWeight: 900,
                  color: BRAND.inkBlack,
                  marginTop: 8,
                }}
              >
                مشاريع الكلية في الحقيقة: Cyberpunk • FIFA • Red Dead 2
              </div>
            </div>

            <RubberStampBadge
              text="قفشتك!"
              bg={BRAND.burgundy}
              color={BRAND.creamSurface}
              rotate={-8}
              delayFrames={8}
            />
          </div>
        </LiquidGlassPanel>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 11 (85.40s - 96.34s): THE FINANCIAL TRAP (FULL-SCREEN CAMERA -> FULL-SCREEN MOVING INFOGRAPHIC)
// ============================================================================
const Scene11FinancialTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 89.06 - SHIFT + frame / fps;
  const isFullCamera = t < 93.88 - SHIFT;

  const camZoom = interpolate(
    t,
    [93.88 - SHIFT, 100.0 - SHIFT],
    [0.95, 1.04],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  if (isFullCamera) {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 64,
            right: 64,
          }}
        >
          <NeoBrutalistCard bg={BRAND.creamSurface} padding="22px 28px">
            <TypographicFusionHeadline
              cairoPrefix="مش معنى إن الجهاز إمكانياته أعلى.."
              ruqahWord="إنه الاختيار الصح!"
              subtitle="الأهم هل أنت فعلاً محتاج الإمكانيات دي دلوقتي ولا لأ؟"
              fontSize={36}
              ruqahSize={44}
            />
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        zIndex: 28,
        transform: `scale(${camZoom})`,
      }}
    >
      {/* Top Warning Banner (y: 145..370) */}
      <div
        style={{
          position: "absolute",
          top: 145,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.burgundy} padding="26px 30px">
          <div dir="rtl" style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 52,
                color: BRAND.creamSurface,
                fontWeight: 700,
              }}
            >
              مواصفات عالية في الفاضي = فلوس مهدرة!
            </div>
            <div
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 28,
                color: BRAND.warmBeige,
                fontWeight: 800,
                marginTop: 8,
              }}
            >
              لما تشتري إمكانيات فوق استخدامك الحقيقي بمراحل
            </div>
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Center Comparison Cards (y: 405..940) */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          top: 405,
          left: 60,
          right: 60,
          display: "flex",
          gap: 22,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          padding="30px 26px"
          style={{ flex: 1, textAlign: "center" }}
        >
          <div
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 28,
              fontWeight: 900,
              color: BRAND.burgundy,
            }}
          >
            المواصفات اللي دفعت تمنها
          </div>
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 74,
              fontWeight: 900,
              color: BRAND.inkBlack,
              margin: "16px 0",
            }}
          >
            100%
          </div>
          <div
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 23,
              fontWeight: 800,
              color: BRAND.inkBlack,
            }}
          >
            ميزانية ضخمة في كارت شاشة ومعالج ألعاب
          </div>
        </NeoBrutalistCard>

        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          padding="30px 26px"
          style={{ flex: 1, textAlign: "center" }}
        >
          <div
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 28,
              fontWeight: 900,
              color: BRAND.burgundy,
            }}
          >
            استخدامك الفعلي في الدراسة
          </div>
          <div
            style={{
              fontFamily: FONTS.english,
              fontSize: 74,
              fontWeight: 900,
              color: BRAND.burgundy,
              margin: "16px 0",
            }}
          >
            15%
          </div>
          <div
            style={{
              fontFamily: FONTS.cairo,
              fontSize: 23,
              fontWeight: 800,
              color: BRAND.inkBlack,
            }}
          >
            محرر أكواد ومتصفح ومشاريع تأسيسية
          </div>
        </NeoBrutalistCard>
      </div>

      {/* Bottom Full-Width Waste Meter (y: 975..1370) */}
      <div
        style={{
          position: "absolute",
          top: 975,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.palePink} padding="28px 32px" tornTop>
          <div dir="rtl">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONTS.cairo,
                fontSize: 30,
                fontWeight: 900,
                color: BRAND.inkBlack,
                marginBottom: 14,
              }}
            >
              <span>نسبة الإمكانيات المهدرة بدون استفادة:</span>
              <span style={{ color: BRAND.burgundy }}>85% فوق استخدامك!</span>
            </div>
            <div
              style={{
                width: "100%",
                height: 38,
                backgroundColor: BRAND.creamSurface,
                borderRadius: 14,
                border: `3px solid ${BRAND.inkBlack}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "85%",
                  height: "100%",
                  backgroundColor: BRAND.burgundy,
                }}
              />
            </div>
          </div>
        </NeoBrutalistCard>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 12 (96.34s - 101.08s): MODE C CARTOON SEMI-TRUCK CARRYING BREAD vs BICYCLE
// ============================================================================
const Scene12CartoonTruckVsBicycle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 100.0 - SHIFT + frame / fps;

  const truckSlide = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const truckX = interpolate(truckSlide, [0, 1], [320, 0]);
  const engineBounce = Math.sin(frame * 0.65) * 4;

  const showBike = t >= 102.95 - SHIFT;
  const bikePop = showBike
    ? spring({
        frame: Math.max(0, Math.round((t - (102.95 - SHIFT)) * fps)),
        fps,
        config: { damping: 11, stiffness: 190 },
      })
    : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30 }}>
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 60,
          right: 60,
        }}
      >
        <NeoBrutalistCard bg={BRAND.creamSurface} padding="20px 26px">
          <TypographicFusionHeadline
            cairoPrefix="كأنك رايح تشتري"
            ruqahWord="عربية نقل تريلا"
            cairoSuffix="عشان تجيب بيها رغيف عيش!"
            fontSize={36}
            ruqahSize={46}
            align="center"
          />
        </NeoBrutalistCard>
      </div>

      <div
        style={{
          position: "absolute",
          top: 340,
          left: 56,
          right: 56,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          padding="24px 20px"
          style={{ overflow: "hidden" }}
        >
          <div
            dir="rtl"
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
              padding: "0 16px",
            }}
          >
            <div
              style={{
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                fontFamily: FONTS.cairo,
                fontSize: 24,
                fontWeight: 900,
                padding: "6px 18px",
                borderRadius: 12,
                border: `2.5px solid ${BRAND.inkBlack}`,
              }}
            >
              تريلا عملاقة = لابتوب جيمنج بـ 60 ألف جنيه
            </div>

            <div
              style={{
                backgroundColor: BRAND.warmBeige,
                color: BRAND.inkBlack,
                fontFamily: FONTS.ruqah,
                fontSize: 30,
                fontWeight: 700,
                padding: "4px 18px",
                borderRadius: 12,
                border: `2.5px solid ${BRAND.inkBlack}`,
              }}
            >
              الحمولة: رغيف عيش واحد!
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              transform: `translateX(${truckX}px) translateY(${engineBounce}px)`,
            }}
          >
            <Img
              src={staticFile("generated/truck_bread_cartoon.png")}
              style={{
                width: 890,
                height: "auto",
                objectFit: "contain",
              }}
            />
          </div>

          <div
            style={{
              width: "100%",
              height: 8,
              backgroundColor: BRAND.inkBlack,
              borderRadius: 4,
              marginTop: -6,
            }}
          />
        </NeoBrutalistCard>
      </div>

      {/* Bottom Half Always Filled: Before 102.95s shows Metaphor Equation, at 102.95s pops Bicycle Card! */}
      {!showBike ? (
        <div
          style={{
            position: "absolute",
            top: 920,
            left: 60,
            right: 60,
          }}
        >
          <NeoBrutalistCard bg={BRAND.warmBeige} padding="26px 30px">
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 32,
                fontWeight: 900,
                color: BRAND.burgundy,
                textAlign: "center",
              }}
            >
              تريلا كاملة عشان مشوار رغيف عيش واحد؟.. مبالغة مالهاش لازمة!
            </div>
          </NeoBrutalistCard>
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 905,
            left: 60,
            right: 60,
            transform: `scale(${interpolate(bikePop, [0, 1], [0.7, 1])})`,
            opacity: bikePop,
          }}
        >
          <NeoBrutalistCard
            bg={BRAND.burgundy}
            borderColor={BRAND.inkBlack}
            shadowColor={BRAND.inkBlack}
            padding="24px 28px"
          >
            <div
              dir="rtl"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    width: 96,
                    height: 96,
                    borderRadius: 20,
                    backgroundColor: BRAND.creamSurface,
                    border: `3.5px solid ${BRAND.inkBlack}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <OfficialTechIcon name="bicycle" size={72} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.ruqah,
                      fontSize: 46,
                      color: BRAND.creamSurface,
                      fontWeight: 700,
                      lineHeight: 1.15,
                    }}
                  >
                    طب ما توفّر الفلوس وهات عجلة!
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 24,
                      color: BRAND.warmBeige,
                      fontWeight: 800,
                      marginTop: 6,
                    }}
                  >
                    جهاز اقتصادي يقضي مشوار البداية ويوفر ميزانيتك
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: BRAND.creamSurface,
                  color: BRAND.burgundy,
                  fontFamily: FONTS.cairo,
                  fontSize: 26,
                  fontWeight: 900,
                  padding: "10px 20px",
                  borderRadius: 14,
                  border: `3px solid ${BRAND.inkBlack}`,
                }}
              >
                اختيار ذكي
              </div>
            </div>
          </NeoBrutalistCard>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 13 (101.08s - 110.42s): GOLDEN SUMMARY CHECKLIST -> FULL-SCREEN CAMERA OUTRO
// ============================================================================
const Scene13SummaryAndOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = 104.74 - SHIFT + frame / fps;
  const isFinalFullCamera = t >= 110.16 - SHIFT;

  const rules = [
    {
      at: 104.74 - SHIFT,
      num: "01",
      title: "ابدأ باللي معاك دلوقتي",
      desc: "متوقفش رحلة تعلمك عشان مستني جهاز أحلامك",
    },
    {
      at: 107.26 - SHIFT,
      num: "02",
      title: "وقت ما تحس إنك محتاج تعلّي.. علّي",
      desc: "لما شغلك ومشاريعك فعلاً يطلبوا إمكانيات أكبر",
    },
    {
      at: 109.0 - SHIFT,
      num: "03",
      title: "متعليش الأول وتستنى تتعلم!",
      desc: "المهارة والتطبيق أهم 100 مرة من شكل الجهاز",
    },
  ];

  if (isFinalFullCamera) {
    return (
      <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
        {/* Top Branded Summary Banner in Open Wall Space (y: 145..410) */}
        <div
          style={{
            position: "absolute",
            top: 145,
            left: 64,
            right: 64,
          }}
        >
          <NeoBrutalistCard bg={BRAND.creamSurface} padding="22px 28px">
            <TypographicFusionHeadline
              cairoPrefix="ما تروحش تعلّي الجهاز.."
              ruqahWord="وتستنى تتعلم!"
              subtitle="ابدأ دلوقتي باللي معاك • Mohamed Salama"
              fontSize={36}
              ruqahSize={44}
            />
          </NeoBrutalistCard>
        </div>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 25 }}>
      {/* Left Header beside Right Creator Card */}
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 64,
          width: 500,
          height: 485,
        }}
      >
        <NeoBrutalistCard
          bg={BRAND.creamSurface}
          padding="24px 26px"
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.ruqah,
                fontSize: 46,
                color: BRAND.burgundy,
                fontWeight: 700,
              }}
            >
              الخلاصة يا هندسة
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 28,
                fontWeight: 900,
                color: BRAND.inkBlack,
                marginTop: 10,
                lineHeight: 1.38,
              }}
            >
              ابدأ باللي معاك دلوقتي.. ولما تحتاج تعلّي، علّي!
            </div>
          </div>

          <div
            dir="ltr"
            style={{
              paddingTop: 16,
              borderTop: `2.5px dashed ${BRAND.dustyRose}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONTS.english,
                  fontSize: 22,
                  fontWeight: 900,
                  color: BRAND.burgundy,
                }}
              >
                Mohamed Salama
              </div>
              <div
                style={{
                  fontFamily: FONTS.english,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: BRAND.inkBlack,
                }}
              >
                FRONTEND DEVELOPER
              </div>
            </div>
            <div
              dir="rtl"
              style={{
                fontFamily: FONTS.cairo,
                fontSize: 18,
                fontWeight: 900,
                color: BRAND.accentRose,
              }}
            >
              نطوّر . نعلّم . نبتكر
            </div>
          </div>
        </NeoBrutalistCard>
      </div>

      {/* 3-Step Checklist Filling Lower Half (y: 655..1375) */}
      <div
        style={{
          position: "absolute",
          top: 655,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {rules.map((r, i) => {
          const active = t >= r.at;
          const localF = Math.max(0, Math.round((t - r.at) * fps));
          const pop = active
            ? spring({
                frame: localF,
                fps,
                config: { damping: 13, stiffness: 180 },
              })
            : 0;

          return (
            <NeoBrutalistCard
              key={r.num}
              bg={i === 2 && active ? BRAND.burgundy : BRAND.creamSurface}
              padding="20px 26px"
              style={{
                transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
                opacity: active ? 1 : 0.35,
              }}
            >
              <div
                dir="rtl"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 14,
                    backgroundColor:
                      i === 2 && active ? BRAND.creamSurface : BRAND.burgundy,
                    color:
                      i === 2 && active ? BRAND.burgundy : BRAND.creamSurface,
                    fontFamily: FONTS.mono,
                    fontSize: 24,
                    fontWeight: 900,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: `2.5px solid ${BRAND.inkBlack}`,
                    flexShrink: 0,
                  }}
                >
                  {r.num}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 29,
                      fontWeight: 900,
                      color:
                        i === 2 && active ? BRAND.creamSurface : BRAND.burgundy,
                    }}
                  >
                    {r.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.cairo,
                      fontSize: 22,
                      fontWeight: 700,
                      color:
                        i === 2 && active ? BRAND.warmBeige : BRAND.inkBlack,
                    }}
                  >
                    {r.desc}
                  </div>
                </div>
              </div>
            </NeoBrutalistCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MAIN COMPOSITION V2: GamingLaptopTrapMontage (1080x1920 @ 30fps, 3312 frames)
// ============================================================================
export const GamingLaptopTrapMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const layout = getCreatorLayoutForTime(t);

  // Determine editorial background variant & section metadata per scene
  let bgVariant: "beige" | "cream" | "burgundy" = "beige";
  let secNum = "01";
  let secLabel = "MOHAMED SALAMA • البداية واللابتوب";

  if (t >= 11.1 && t < 18.38) {
    bgVariant = "cream";
    secNum = "02";
    secLabel = "THE HP LAPTOP • لابتوب البداية";
  } else if (t >= 18.38 && t < 35.38 - SHIFT) {
    bgVariant = "beige";
    secNum = "03";
    secLabel = "FIRST LINE OF CODE • أول سطر كود";
  } else if (t >= 35.38 - SHIFT && t < 41.02 - SHIFT) {
    bgVariant = "cream";
    secNum = "04";
    secLabel = "ASUS TUF GAMING A15 • الترقية";
  } else if (t >= 41.02 - SHIFT && t < 54.08 - SHIFT) {
    bgVariant = "beige";
    secNum = "05";
    secLabel = "GOLDEN RULE • هنتعلم إيه الأول؟";
  } else if (t >= 54.08 - SHIFT && t < 63.56 - SHIFT) {
    bgVariant = "beige";
    secNum = "06";
    secLabel = "TRACK 01 • FRONT-END & WEB DEV";
  } else if (t >= 63.56 - SHIFT && t < 74.5 - SHIFT) {
    bgVariant = "cream";
    secNum = "07";
    secLabel = "TRACK 02 • BACK-END & DOCKER";
  } else if (t >= 74.5 - SHIFT && t < 84.15 - SHIFT) {
    bgVariant = "beige";
    secNum = "08";
    secLabel = "TRACK 03 • AI, ML & GAME DEV";
  } else if (t >= 84.15 - SHIFT && t < 100.0 - SHIFT) {
    bgVariant = "cream";
    secNum = "09";
    secLabel = "THE GAMING TRAP • حجة المشاريع";
  } else if (t >= 100.0 - SHIFT && t < 104.74 - SHIFT) {
    bgVariant = "beige";
    secNum = "10";
    secLabel = "TRUCK VS BICYCLE • التريلا والعيش";
  } else if (t >= 104.74 - SHIFT) {
    bgVariant = "cream";
    secNum = "11";
    secLabel = "START NOW • ابدأ باللي معاك";
  }

  const progressPct = (frame / durationInFrames) * 100;

  // During 13.4s - 18.38s (when he holds the HP laptop at y=1380..1860), move captions to top (y=410) so the laptop at the bottom is 100% uncovered!
  const isShowingHpLaptopAtBottom = t >= 13.4 && t < 18.38;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.warmBeige,
        overflow: "hidden",
      }}
    >
      <GlobalBrandStyles />

      {/* 1. Editorial Magazine Paper Background (Visible when Creator is Off-Screen or in Split Card) */}
      <EditorialPaperBackground
        variant={bgVariant}
        sectionNumber={secNum}
        sectionLabel={secLabel}
      />

      {/* 2. Continuous Master Video + Audio (Trimmed V2 without 'Samea El Tarab') */}
      <div
        style={{
          position: "absolute",
          left: layout.x,
          top: layout.y,
          width: layout.width,
          height: layout.height,
          borderRadius: layout.borderRadius,
          border:
            layout.borderWidth > 0
              ? `${layout.borderWidth}px solid ${BRAND.inkBlack}`
              : "none",
          boxShadow:
            layout.shadowOffset > 0
              ? `${layout.shadowOffset}px ${layout.shadowOffset}px 0px ${BRAND.deepBurgundy}`
              : "none",
          overflow: "hidden",
          opacity: layout.opacity,
          backgroundColor: BRAND.inkBlack,
          zIndex: layout.isFullBleed ? 4 : 15,
        }}
      >
        <OffthreadVideo
          src={staticFile("vid2_v2_master.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${layout.innerScale}) translateY(${layout.innerY}px)`,
            transformOrigin: "50% 42%",
          }}
        />

        {/* Subtle Editorial Top/Bottom Vignette when in Full-Bleed Camera Mode so Top Masthead & Bottom Captions pop cleanly */}
        {layout.isFullBleed && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(36,21,26,0.38) 0%, rgba(36,21,26,0.0) 20%, rgba(36,21,26,0.0) 76%, rgba(36,21,26,0.45) 100%)",
              pointerEvents: "none",
            }}
          />
        )}

        {/* Editorial Corner Metadata Label on Split Creator Cards */}
        {layout.tagText && layout.opacity > 0 && !layout.isFullBleed && (
          <div
            dir="rtl"
            style={{
              position: "absolute",
              bottom: 14,
              right: 14,
              backgroundColor: BRAND.burgundy,
              color: BRAND.creamSurface,
              fontFamily: FONTS.cairo,
              fontSize: 19,
              fontWeight: 900,
              padding: "5px 15px",
              borderRadius: 10,
              border: `2.5px solid ${BRAND.creamSurface}`,
              boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            }}
          >
            {layout.tagText}
          </div>
        )}
      </div>

      {/* Top Masthead Bar Always Visible Above Full-Bleed Camera Too (with High-Contrast Cream Pills!) */}
      {layout.isFullBleed && (
        <div
          dir="ltr"
          style={{
            position: "absolute",
            top: 68,
            left: 64,
            right: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: BRAND.creamSurface,
              padding: "4px 14px 4px 6px",
              borderRadius: 999,
              border: `2.5px solid ${BRAND.inkBlack}`,
              boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            }}
          >
            <div
              style={{
                backgroundColor: BRAND.burgundy,
                color: BRAND.creamSurface,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 800,
                padding: "2px 10px",
                borderRadius: 999,
              }}
            >
              #{secNum}
            </div>
            <span
              style={{
                fontFamily: `${FONTS.english}, ${FONTS.cairo}`,
                fontSize: 16,
                fontWeight: 800,
                color: BRAND.burgundy,
              }}
            >
              {secLabel}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: BRAND.creamSurface,
              padding: "5px 14px",
              borderRadius: 999,
              border: `2.5px solid ${BRAND.inkBlack}`,
              boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
            }}
          >
            <BrandCrownIcon size={20} color={BRAND.accentRose} />
            <span
              style={{
                fontFamily: FONTS.english,
                fontSize: 16,
                fontWeight: 700,
                color: BRAND.burgundy,
              }}
            >
              @devmohamed7salama
            </span>
          </div>
        </div>
      )}

      {/* 3. Scene-Specific Motion Graphics & Infographics */}
      <Sequence from={0} durationInFrames={Math.round(11.1 * fps)}>
        <Scene01And02HookAndCyber />
      </Sequence>

      <Sequence
        from={Math.round(11.1 * fps)}
        durationInFrames={Math.round((18.38 - 11.1) * fps)}
      >
        <Scene03HpLaptopFullCamera />
      </Sequence>

      <Sequence
        from={Math.round(18.38 * fps)}
        durationInFrames={Math.round((35.38 - SHIFT - 18.38) * fps)}
      >
        <Scene04FirstCodeAndNeeds />
      </Sequence>

      <Sequence
        from={Math.round((35.38 - SHIFT) * fps)}
        durationInFrames={Math.round((41.02 - 35.38) * fps)}
      >
        <Scene05AsusTufFullScreen />
      </Sequence>

      <Sequence
        from={Math.round((41.02 - SHIFT) * fps)}
        durationInFrames={Math.round((54.08 - 41.02) * fps)}
      >
        <Scene06BlurredPauseAndRule />
      </Sequence>

      <Sequence
        from={Math.round((54.08 - SHIFT) * fps)}
        durationInFrames={Math.round((63.56 - 54.08) * fps)}
      >
        <Scene07TrackFrontEnd />
      </Sequence>

      <Sequence
        from={Math.round((63.56 - SHIFT) * fps)}
        durationInFrames={Math.round((74.5 - 63.56) * fps)}
      >
        <Scene08TrackBackEnd />
      </Sequence>

      <Sequence
        from={Math.round((74.5 - SHIFT) * fps)}
        durationInFrames={Math.round((84.15 - 74.5) * fps)}
      >
        <Scene09TrackAiAndGameDev />
      </Sequence>

      <Sequence
        from={Math.round((84.15 - SHIFT) * fps)}
        durationInFrames={Math.round((89.06 - 84.15) * fps)}
      >
        <Scene10ComedicProjectsExcuse />
      </Sequence>

      <Sequence
        from={Math.round((89.06 - SHIFT) * fps)}
        durationInFrames={Math.round((100.0 - 89.06) * fps)}
      >
        <Scene11FinancialTrap />
      </Sequence>

      <Sequence
        from={Math.round((100.0 - SHIFT) * fps)}
        durationInFrames={Math.round((104.74 - 100.0) * fps)}
      >
        <Scene12CartoonTruckVsBicycle />
      </Sequence>

      <Sequence
        from={Math.round((104.74 - SHIFT) * fps)}
        durationInFrames={
          durationInFrames - Math.round((104.74 - SHIFT) * fps)
        }
      >
        <Scene13SummaryAndOutro />
      </Sequence>

      {/* 4. Synchronized Studio Sound Effects (Shifted after 18.38s by -3.66s) */}
      {[
        { sec: 0.1, file: "whoosh.wav", vol: 0.28 },
        { sec: 2.8, file: "pop.wav", vol: 0.3 },
        { sec: 6.82, file: "record_scratch.wav", vol: 0.42 },
        { sec: 8.28, file: "stamp_hit.wav", vol: 0.38 },
        { sec: 11.12, file: "paper_tear.wav", vol: 0.32 },
        { sec: 13.5, file: "funny_boing.wav", vol: 0.38 },
        { sec: 18.4, file: "whoosh.wav", vol: 0.28 },
        { sec: 25.32 - SHIFT, file: "typing.wav", vol: 0.35 },
        { sec: 28.9 - SHIFT, file: "click.wav", vol: 0.3 },
        { sec: 35.4 - SHIFT, file: "sub_impact.wav", vol: 0.38 },
        { sec: 36.2 - SHIFT, file: "whoosh.wav", vol: 0.32 },
        { sec: 39.4 - SHIFT, file: "pop.wav", vol: 0.3 },
        { sec: 41.02 - SHIFT, file: "record_scratch.wav", vol: 0.45 },
        { sec: 41.15 - SHIFT, file: "shutter_flash.wav", vol: 0.42 },
        { sec: 45.5 - SHIFT, file: "paper_tear.wav", vol: 0.32 },
        { sec: 49.2 - SHIFT, file: "funny_boing.wav", vol: 0.45 },
        { sec: 49.55 - SHIFT, file: "stamp_hit.wav", vol: 0.38 },
        { sec: 54.1 - SHIFT, file: "whoosh.wav", vol: 0.3 },
        { sec: 57.7 - SHIFT, file: "pop.wav", vol: 0.3 },
        { sec: 59.85 - SHIFT, file: "pop.wav", vol: 0.3 },
        { sec: 61.65 - SHIFT, file: "ding.wav", vol: 0.32 },
        { sec: 63.6 - SHIFT, file: "whoosh.wav", vol: 0.3 },
        { sec: 68.05 - SHIFT, file: "pop.wav", vol: 0.3 },
        { sec: 74.52 - SHIFT, file: "sub_impact.wav", vol: 0.36 },
        { sec: 78.55 - SHIFT, file: "whoosh.wav", vol: 0.3 },
        { sec: 80.6 - SHIFT, file: "ding.wav", vol: 0.32 },
        { sec: 84.2 - SHIFT, file: "funny_boing.wav", vol: 0.45 },
        { sec: 86.2 - SHIFT, file: "stamp_hit.wav", vol: 0.4 },
        { sec: 89.1 - SHIFT, file: "paper_tear.wav", vol: 0.32 },
        { sec: 93.9 - SHIFT, file: "whoosh.wav", vol: 0.32 },
        { sec: 100.05 - SHIFT, file: "truck_horn.wav", vol: 0.48 },
        { sec: 103.02 - SHIFT, file: "bike_bell.wav", vol: 0.48 },
        { sec: 104.76 - SHIFT, file: "whoosh.wav", vol: 0.3 },
        { sec: 107.3 - SHIFT, file: "pop.wav", vol: 0.3 },
        { sec: 110.2 - SHIFT, file: "ding.wav", vol: 0.35 },
      ].map((sfx, idx) => (
        <Sequence
          key={idx}
          from={Math.max(0, Math.round(sfx.sec * fps))}
          durationInFrames={45}
        >
          <Audio src={staticFile(`sfx/${sfx.file}`)} volume={sfx.vol} />
        </Sequence>
      ))}

      {/* 5. Word-Level Arabic & English RTL Captions inside Safe Area
          (Moves to top=390 during 13.4s..18.38s so the HP laptop at the bottom is 100% uncovered!) */}
      <div
        style={
          isShowingHpLaptopAtBottom
            ? {
                position: "absolute",
                top: 390,
                left: 0,
                right: 0,
                height: 200,
                zIndex: 70,
              }
            : undefined
        }
      >
        <EditorialSafeCaptions
          words={WORDS}
          compactMode={
            (t >= 41.02 - SHIFT && t < 49.15 - SHIFT) ||
            isShowingHpLaptopAtBottom
          }
          topOverride={isShowingHpLaptopAtBottom ? 0 : undefined}
        />
      </div>

      {/* 6. Subtle Editorial Progress Bar at Very Bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          backgroundColor: "rgba(36, 21, 26, 0.2)",
          zIndex: 80,
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: BRAND.burgundy,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
