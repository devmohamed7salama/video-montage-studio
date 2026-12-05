import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ============================================================================
// BRAND IDENTITY TOKENS (Mohamed Salama — idientity.md & skill.md)
// ============================================================================
export const BRAND = {
  burgundy: "#800020",
  burgundyRich: "#710D2C",
  deepBurgundy: "#51091F",
  inkBlack: "#24151A",
  accentRose: "#D45060",
  dustyRose: "#E7C9B9",
  palePink: "#F0D9D0",
  warmBeige: "#F3E6D5",
  creamSurface: "#FFF9F2",
  softWhite: "#FFFDF9",
};

export const FONTS = {
  cairo: "'Cairo', 'CairoLocal', 'BahijLocal', sans-serif",
  ruqah: "'Aref Ruqaa', 'RuqahLocal', 'ArabTypeLocal', serif",
  english: "'Poppins', 'PoppinsLocal', 'InterLocal', sans-serif",
  mono: "'JetBrainsMonoLocal', monospace",
};

// ============================================================================
// GLOBAL FONT FACES & EDITORIAL PAPER TEXTURES
// ============================================================================
export const GlobalBrandStyles: React.FC = () => {
  const notoKufiUrl = staticFile("fonts/NotoKufiArabic-Bold.ttf");
  const bahijUrl = staticFile("fonts/Bahij_TheSansArabic-Bold.ttf");
  const amiriItalicUrl = staticFile("fonts/Amiri-BoldItalic.ttf");
  const amiriBoldUrl = staticFile("fonts/Amiri-Bold.ttf");
  const arabTypeUrl = staticFile("fonts/arabtype.ttf");
  const gtPlanarBoldUrl = staticFile("fonts/GT-Planar-Bold.woff2");
  const interBoldUrl = staticFile("fonts/Inter-700.woff2");
  const monoBoldUrl = staticFile("fonts/JetBrainsMono-700.woff2");

  const css = `
    @font-face {
      font-family: 'Cairo';
      src: url('${notoKufiUrl}') format('truetype');
      font-weight: 700 900;
      font-style: normal;
    }
    @font-face {
      font-family: 'CairoLocal';
      src: url('${notoKufiUrl}') format('truetype');
      font-weight: 700 900;
      font-style: normal;
    }
    @font-face {
      font-family: 'BahijLocal';
      src: url('${bahijUrl}') format('truetype');
      font-weight: 700 900;
      font-style: normal;
    }
    @font-face {
      font-family: 'Aref Ruqaa';
      src: url('${amiriItalicUrl}') format('truetype'), url('${amiriBoldUrl}') format('truetype');
      font-weight: 700;
      font-style: normal;
    }
    @font-face {
      font-family: 'RuqahLocal';
      src: url('${amiriItalicUrl}') format('truetype'), url('${amiriBoldUrl}') format('truetype');
      font-weight: 700;
      font-style: normal;
    }
    @font-face {
      font-family: 'ArabTypeLocal';
      src: url('${arabTypeUrl}') format('truetype');
      font-weight: 400 700;
      font-style: normal;
    }
    @font-face {
      font-family: 'Poppins';
      src: url('${gtPlanarBoldUrl}') format('woff2');
      font-weight: 600 900;
      font-style: normal;
    }
    @font-face {
      font-family: 'PoppinsLocal';
      src: url('${gtPlanarBoldUrl}') format('woff2');
      font-weight: 600 900;
      font-style: normal;
    }
    @font-face {
      font-family: 'InterLocal';
      src: url('${interBoldUrl}') format('woff2');
      font-weight: 700;
      font-style: normal;
    }
    @font-face {
      font-family: 'JetBrainsMonoLocal';
      src: url('${monoBoldUrl}') format('woff2');
      font-weight: 700;
      font-style: normal;
    }
  `;

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
};

// ============================================================================
// EDITORIAL MAGAZINE PAPER BACKGROUND (Matches idintety.png Board)
// ============================================================================
export const EditorialPaperBackground: React.FC<{
  variant?: "beige" | "cream" | "burgundy";
  sectionNumber?: string;
  sectionLabel?: string;
}> = ({
  variant = "beige",
  sectionNumber = "01",
  sectionLabel = "MOHAMED SALAMA • TECH EDITORIAL",
}) => {
  const frame = useCurrentFrame();
  const bg =
    variant === "burgundy"
      ? BRAND.burgundy
      : variant === "cream"
        ? BRAND.creamSurface
        : BRAND.warmBeige;
  const isDark = variant === "burgundy";

  const driftX = Math.sin(frame * 0.025) * 10;
  const driftY = Math.cos(frame * 0.02) * 8;

  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>
      {/* Subtle Vintage Print Grid & Halftone Dots */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: isDark
            ? `radial-gradient(rgba(243, 230, 213, 0.11) 1.5px, transparent 1.5px), linear-gradient(to right, rgba(243, 230, 213, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(243, 230, 213, 0.04) 1px, transparent 1px)`
            : `radial-gradient(rgba(128, 0, 32, 0.085) 1.5px, transparent 1.5px), linear-gradient(to right, rgba(128, 0, 32, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(128, 0, 32, 0.035) 1px, transparent 1px)`,
          backgroundSize: "28px 28px, 56px 56px, 56px 56px",
        }}
      />

      {/* Organic Wavy Corner Blobs (Signature from Brand Identity Board idintety.png) */}
      <svg
        width="460"
        height="360"
        viewBox="0 0 460 360"
        style={{
          position: "absolute",
          top: -30 + driftY,
          left: -40 + driftX,
          opacity: isDark ? 0.25 : 0.95,
        }}
      >
        <path
          d="M0,0 L420,0 C390,95 310,130 230,175 C135,230 95,310 0,340 Z"
          fill={isDark ? BRAND.accentRose : BRAND.burgundy}
        />
        <path
          d="M0,0 L350,0 C320,70 250,105 180,145 C100,190 60,260 0,285 Z"
          fill="none"
          stroke={isDark ? BRAND.warmBeige : BRAND.accentRose}
          strokeWidth="3.5"
        />
      </svg>

      <svg
        width="520"
        height="420"
        viewBox="0 0 520 420"
        style={{
          position: "absolute",
          bottom: -40 - driftY,
          right: -50 - driftX,
          opacity: isDark ? 0.25 : 0.92,
        }}
      >
        <path
          d="M520,420 L40,420 C90,320 190,290 290,230 C390,170 440,80 520,0 Z"
          fill={isDark ? BRAND.deepBurgundy : BRAND.burgundy}
        />
        <path
          d="M520,420 L110,420 C150,345 235,310 320,260 C405,210 460,130 520,60 Z"
          fill="none"
          stroke={BRAND.dustyRose}
          strokeWidth="3"
        />
      </svg>

      {/* Soft Dusty Rose Editorial Blob on Top Right */}
      <div
        style={{
          position: "absolute",
          top: 90 - driftY,
          right: -90,
          width: 280,
          height: 280,
          borderRadius: "50%",
          background: isDark
            ? "radial-gradient(circle, rgba(212,80,96,0.22) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(212,80,96,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Top Editorial Magazine Masthead inside Safe Area (Lowered & Enlarged for Reels UI) */}
      <div
        dir="ltr"
        style={{
          position: "absolute",
          top: 135,
          left: 115,
          right: 115,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 14,
          borderBottom: `2.5px solid ${
            isDark ? "rgba(243,230,213,0.28)" : "rgba(128,0,32,0.24)"
          }`,
          zIndex: 5,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: BRAND.creamSurface,
            padding: "7px 18px 7px 9px",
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
              fontSize: 18,
              fontWeight: 900,
              padding: "3px 12px",
              borderRadius: 999,
            }}
          >
            #{sectionNumber}
          </div>
          <span
            style={{
              fontFamily: `${FONTS.english}, ${FONTS.cairo}`,
              fontSize: 17,
              fontWeight: 900,
              color: BRAND.burgundy,
            }}
          >
            {sectionLabel}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            backgroundColor: isDark
              ? "rgba(255,249,242,0.14)"
              : BRAND.creamSurface,
            padding: "8px 18px",
            borderRadius: 999,
            border: `2.5px solid ${isDark ? BRAND.warmBeige : BRAND.inkBlack}`,
            boxShadow: `4px 4px 0px ${BRAND.inkBlack}`,
          }}
        >
          <BrandCrownIcon
            size={22}
            color={isDark ? BRAND.warmBeige : BRAND.burgundy}
          />
          <span
            style={{
              fontFamily: FONTS.english,
              fontSize: 17,
              fontWeight: 800,
              color: isDark ? BRAND.creamSurface : BRAND.inkBlack,
            }}
          >
            @devmohamed7salama
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// NEO-BRUTALIST & TORN PAPER CARD CONTAINERS
// ============================================================================
export const NeoBrutalistCard: React.FC<{
  children: React.ReactNode;
  bg?: string;
  borderColor?: string;
  borderWidth?: number;
  shadowColor?: string;
  shadowOffset?: number;
  borderRadius?: number;
  padding?: string | number;
  style?: React.CSSProperties;
  tornTop?: boolean;
  tornBottom?: boolean;
  tapeTop?: boolean;
}> = ({
  children,
  bg = BRAND.creamSurface,
  borderColor = BRAND.inkBlack,
  borderWidth = 2,
  shadowColor = BRAND.deepBurgundy,
  shadowOffset = 5,
  borderRadius = 20,
  padding = "24px 28px",
  style,
  tornTop = false,
  tornBottom = false,
  tapeTop = false,
}) => {
  return (
    <div
      style={{
        position: "relative",
        backgroundColor: bg,
        border: `${borderWidth}px solid ${borderColor}`,
        borderRadius,
        boxShadow: `${shadowOffset}px ${shadowOffset}px 0px ${shadowColor}`,
        padding,
        ...style,
      }}
    >
      {/* Editorial Masking Tape Accent */}
      {tapeTop && (
        <div
          style={{
            position: "absolute",
            top: -15,
            left: "50%",
            transform: "translateX(-50%) rotate(-2deg)",
            width: 130,
            height: 28,
            backgroundColor: "rgba(231, 201, 185, 0.88)",
            border: `2px solid ${BRAND.inkBlack}`,
            boxShadow: "2px 2px 0px rgba(36,21,26,0.2)",
            zIndex: 3,
          }}
        />
      )}

      {/* Torn Paper Jagged Top Edge */}
      {tornTop && (
        <svg
          viewBox="0 0 400 18"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            top: -15,
            left: 0,
            width: "100%",
            height: 16,
          }}
        >
          <path
            d="M0,18 L0,6 L18,14 L36,3 L58,15 L82,4 L106,14 L132,2 L158,15 L186,5 L214,14 L240,3 L268,15 L296,4 L324,14 L352,3 L378,13 L400,4 L400,18 Z"
            fill={bg}
            stroke={borderColor}
            strokeWidth="2.5"
          />
        </svg>
      )}

      {children}

      {/* Torn Paper Jagged Bottom Edge */}
      {tornBottom && (
        <svg
          viewBox="0 0 400 18"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            bottom: -15,
            left: 0,
            width: "100%",
            height: 16,
          }}
        >
          <path
            d="M0,0 L400,0 L400,12 L376,4 L350,15 L322,5 L294,16 L266,4 L238,15 L210,3 L182,15 L154,4 L126,16 L98,5 L70,15 L42,4 L18,14 L0,5 Z"
            fill={bg}
            stroke={borderColor}
            strokeWidth="2.5"
          />
        </svg>
      )}
    </div>
  );
};

// ============================================================================
// SELECTIVE LIQUID GLASS PANEL (skill.md Section 07)
// ============================================================================
export const LiquidGlassPanel: React.FC<{
  children: React.ReactNode;
  tint?: "burgundy" | "cream";
  style?: React.CSSProperties;
}> = ({ children, tint = "cream", style }) => {
  const isBurgundy = tint === "burgundy";
  return (
    <div
      style={{
        position: "relative",
        background: isBurgundy
          ? "linear-gradient(135deg, rgba(128, 0, 32, 0.86) 0%, rgba(81, 9, 31, 0.78) 100%)"
          : "linear-gradient(135deg, rgba(255, 249, 242, 0.88) 0%, rgba(243, 230, 213, 0.78) 100%)",
        backdropFilter: "blur(18px) saturate(150%)",
        WebkitBackdropFilter: "blur(18px) saturate(150%)",
        borderRadius: 26,
        border: isBurgundy
          ? "2.5px solid rgba(255, 249, 242, 0.42)"
          : "2.5px solid rgba(128, 0, 32, 0.35)",
        boxShadow: isBurgundy
          ? "0 20px 45px rgba(36, 21, 26, 0.45), inset 0 2px 3px rgba(255, 255, 255, 0.32)"
          : "0 18px 40px rgba(81, 9, 31, 0.22), inset 0 2px 4px rgba(255, 255, 255, 0.85)",
        padding: "26px 32px",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Top Specular Light Reflection Strip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "8%",
          right: "8%",
          height: 3,
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
           pointerEvents: "none",
        }}
      />
      {children}
    </div>
  );
};

// ============================================================================
// SIGNATURE TYPOGRAPHIC FUSION: CAIRO + RUQ'AH (skill.md Section 09.1)
// ============================================================================
export const TypographicFusionHeadline: React.FC<{
  cairoPrefix?: string;
  ruqahWord: string;
  cairoSuffix?: string;
  subtitle?: string;
  ruqahBg?: string;
  ruqahColor?: string;
  textColor?: string;
  fontSize?: number;
  ruqahSize?: number;
  align?: "right" | "center";
}> = ({
  cairoPrefix,
  ruqahWord,
  cairoSuffix,
  subtitle,
  ruqahBg = BRAND.burgundy,
  ruqahColor = BRAND.creamSurface,
  textColor = BRAND.inkBlack,
  fontSize = 48,
  ruqahSize = 58,
  align = "right",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 160 } });
  const stampPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 10, stiffness: 190 },
  });

  return (
    <div
      dir="rtl"
      style={{
        textAlign: align,
        transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
        opacity: pop,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: align === "center" ? "center" : "flex-start",
          gap: "12px 14px",
          lineHeight: 1.3,
        }}
      >
        {cairoPrefix && (
          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize,
              fontWeight: 900,
              color: textColor,
            }}
          >
            {cairoPrefix}
          </span>
        )}

        {/* Signature Ruq'ah Calligraphic Badge */}
        <span
          style={{
            display: "inline-block",
            fontFamily: FONTS.ruqah,
            fontSize: ruqahSize,
            fontWeight: 700,
            color: ruqahColor,
            backgroundColor: ruqahBg,
            padding: "4px 22px 10px 22px",
            borderRadius: 16,
            border: `3px solid ${BRAND.inkBlack}`,
            boxShadow: `6px 6px 0px ${BRAND.inkBlack}`,
            transform: `scale(${interpolate(stampPop, [0, 1], [0.5, 1])}) rotate(${interpolate(
              stampPop,
              [0, 1],
              [-8, -2.5]
            )}deg)`,
            lineHeight: 1.15,
          }}
        >
          {ruqahWord}
        </span>

        {cairoSuffix && (
          <span
            style={{
              fontFamily: FONTS.cairo,
              fontSize,
              fontWeight: 900,
              color: textColor,
            }}
          >
            {cairoSuffix}
          </span>
        )}
      </div>

      {subtitle && (
        <div
          style={{
            marginTop: 12,
            fontFamily: FONTS.cairo,
            fontSize: Math.round(fontSize * 0.56),
            fontWeight: 700,
            color: BRAND.burgundy,
            opacity: stampPop,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// RUBBER STAMP IMPACT BADGE (Ruq'ah Calligraphy + Distressed Border)
// ============================================================================
export const RubberStampBadge: React.FC<{
  text: string;
  subtext?: string;
  color?: string;
  bg?: string;
  rotate?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  subtext,
  color = BRAND.creamSurface,
  bg = BRAND.burgundy,
  rotate = -7,
  delayFrames = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);
  if (frame < delayFrames) return null;

  const slam = spring({
    frame: localFrame,
    fps,
    config: { damping: 9, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(slam, [0, 1], [2.2, 1]);
  const opacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      dir="rtl"
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: bg,
        color,
        padding: "10px 26px 14px 26px",
        borderRadius: 16,
        border: `4px solid ${BRAND.inkBlack}`,
        outline: `3px dashed ${color}`,
        outlineOffset: -8,
        boxShadow: `8px 8px 0px ${BRAND.inkBlack}`,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        opacity,
        zIndex: 30,
        ...style,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.ruqah,
          fontSize: 44,
          fontWeight: 700,
          lineHeight: 1.15,
        }}
      >
        {text}
      </span>
      {subtext && (
        <span
          style={{
            fontFamily: FONTS.cairo,
            fontSize: 21,
            fontWeight: 800,
            marginTop: 4,
            opacity: 0.92,
          }}
        >
          {subtext}
        </span>
      )}
    </div>
  );
};

// ============================================================================
// AUTHENTIC REAL BRAND & TECHNICAL SVG ICONS (skill.md Section 08)
// ============================================================================
export const BrandCrownIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 32,
  color = BRAND.accentRose,
}) => (
  <svg width={size} height={size} viewBox="0 0 36 28" fill="none">
    <path
      d="M3 23L6 7L13.5 15L18 4L22.5 15L30 7L33 23H3Z"
      stroke={color}
      strokeWidth="3"
      strokeLinejoin="round"
      fill="rgba(212, 80, 96, 0.18)"
    />
  </svg>
);

export const BrandCodeBrackets: React.FC<{ size?: number; color?: string }> = ({
  size = 42,
  color = BRAND.burgundy,
}) => (
  <svg width={size} height={size} viewBox="0 0 36 28" fill="none">
    <path
      d="M11 6L3 14L11 22M25 6L33 14L25 22M21 3L15 25"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const OfficialTechIcon: React.FC<{
  name:
    | "html5"
    | "css3"
    | "js"
    | "react"
    | "intel"
    | "amd"
    | "ssd"
    | "ram"
    | "php"
    | "laravel"
    | "docker"
    | "database"
    | "python"
    | "ai"
    | "unity"
    | "nvidia"
    | "gamepad"
    | "bicycle";
  size?: number;
}> = ({ name, size = 56 }) => {
  switch (name) {
    case "html5":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48">
          <path fill="#E44D26" d="M7 5l3.1 34.8L24 44l13.9-4.2L41 5H7z" />
          <path fill="#F16529" d="M24 8v32.9l11.2-3.4L37.7 8H24z" />
          <path
            fill="#FFF"
            d="M24 22h-5.7l-.4-4.5H24V13H13l1.2 13.5H24V22zm0 11.6l-5-.1-.3-3.5h-4.5l.6 7 9.2 2.6v-6z"
          />
          <path
            fill="#FFF"
            d="M24 22v4.5h5.5l-.5 5.5-5 1.4v4.6l9.2-2.6.9-13.4H24zm0-9v4.5h10.8l.4-4.5H24z"
          />
        </svg>
      );
    case "css3":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48">
          <path fill="#1572B6" d="M7 5l3.1 34.8L24 44l13.9-4.2L41 5H7z" />
          <path fill="#33A9DC" d="M24 8v32.9l11.2-3.4L37.7 8H24z" />
          <path
            fill="#FFF"
            d="M24 22h10.4l.4-4.5H24V13h15l-1.3 13.5H24V22zm0 11.5l5-1.4.5-5.6H34l-.7 9-9.3 2.6v-4.6z"
          />
          <path
            fill="#EBEBEB"
            d="M24 22v4.5h-9.8l-.4-4.5H24zm-4.6 7.5l.3 3.5 4.3 1.1v4.6l-8.8-2.5-.6-6.7h4.8z"
          />
        </svg>
      );
    case "js":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48">
          <rect
            x="4"
            y="4"
            width="40"
            height="40"
            rx="8"
            fill="#F7DF1E"
            stroke="#24151A"
            strokeWidth="2.5"
          />
          <path
            fill="#24151A"
            d="M22.5 34.2c0 3.7-2.2 5.4-5.4 5.4-2.9 0-4.6-1.5-5.4-3.3l3-1.8c.6 1 1.1 1.9 2.4 1.9 1.2 0 2-.5 2-2.4V21h3.4v13.2zm11.2 5.4c-3.5 0-5.8-1.7-6.9-3.9l3-1.7c.8 1.3 1.8 2.3 3.7 2.3 1.6 0 2.6-.8 2.6-1.9 0-1.3-1-1.8-2.8-2.6l-1-.4c-2.8-1.2-4.7-2.7-4.7-5.9 0-2.9 2.2-5.2 5.7-5.2 2.5 0 4.3.9 5.6 3.1l-2.9 1.9c-.6-1.2-1.4-1.7-2.7-1.7-1.2 0-2 .8-2 1.7 0 1.2.8 1.7 2.5 2.4l1 .4c3.3 1.4 5.2 2.9 5.2 6.1 0 3.5-2.7 5.4-6.3 5.4z"
          />
        </svg>
      );
    case "react":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="4.5" fill="#00D8FF" />
          <ellipse
            cx="24"
            cy="24"
            rx="19"
            ry="7.5"
            fill="none"
            stroke="#00D8FF"
            strokeWidth="2.8"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="19"
            ry="7.5"
            fill="none"
            stroke="#00D8FF"
            strokeWidth="2.8"
            transform="rotate(60 24 24)"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="19"
            ry="7.5"
            fill="none"
            stroke="#00D8FF"
            strokeWidth="2.8"
            transform="rotate(120 24 24)"
          />
        </svg>
      );
    case "laravel":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path
            d="M10 14L20 8L30 14V26L20 32L10 26V14Z"
            stroke="#FF2D20"
            strokeWidth="3.2"
            strokeLinejoin="round"
            fill="rgba(255,45,32,0.12)"
          />
          <path
            d="M20 20L30 14L39 19.5V31.5L29 37.5L20 32V20Z"
            stroke="#FF2D20"
            strokeWidth="3.2"
            strokeLinejoin="round"
            fill="rgba(255,45,32,0.22)"
          />
          <path d="M10 14L20 20L30 14M20 20V32" stroke="#FF2D20" strokeWidth="2.8" />
        </svg>
      );
    case "docker":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          {/* Docker Container Blocks */}
          <rect x="11" y="17" width="6" height="5.5" rx="1" fill="#2496ED" />
          <rect x="18.5" y="17" width="6" height="5.5" rx="1" fill="#2496ED" />
          <rect x="26" y="17" width="6" height="5.5" rx="1" fill="#2496ED" />
          <rect x="18.5" y="10" width="6" height="5.5" rx="1" fill="#2496ED" />
          <rect x="26" y="10" width="6" height="5.5" rx="1" fill="#2496ED" />
          {/* Whale Body */}
          <path
            d="M6 25H35C36.5 22 39.5 21 42 22.5C41 25.5 39 27 36.5 27.5C35.5 34.5 29.5 39 20.5 39C11.5 39 6 33.5 6 25Z"
            fill="#2496ED"
          />
          <circle cx="13" cy="31" r="1.8" fill="#FFF" />
        </svg>
      );
    case "php":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48">
          <ellipse
            cx="24"
            cy="24"
            rx="21"
            ry="13"
            fill="#777BB4"
            stroke="#24151A"
            strokeWidth="2.5"
          />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#FFF"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="15"
            fontStyle="italic"
          >
            PHP
          </text>
        </svg>
      );
    case "database":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <ellipse
            cx="24"
            cy="12"
            rx="15"
            ry="6"
            fill="#D45060"
            stroke="#24151A"
            strokeWidth="3"
          />
          <path
            d="M9 12V36C9 39.3 15.7 42 24 42C32.3 42 39 39.3 39 36V12"
            stroke="#24151A"
            strokeWidth="3"
            fill="rgba(128,0,32,0.15)"
          />
          <path
            d="M9 24C9 27.3 15.7 30 24 30C32.3 30 39 27.3 39 24"
            stroke="#24151A"
            strokeWidth="3"
          />
        </svg>
      );
    case "python":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48">
          <path
            fill="#3776AB"
            d="M23.8 6C15.6 6 16.2 9.5 16.2 9.5V14h7.8v1.6H12.5S6 14.9 6 23.7c0 8.8 5.7 8.5 5.7 8.5h3.4v-4.2s-.2-5.7 5.6-5.7h9.5s5.4.1 5.4-5.2V11.3S36.4 6 23.8 6zm-4.5 3.3c1 0 1.8.8 1.8 1.8s-.8 1.8-1.8 1.8-1.8-.8-1.8-1.8.8-1.8 1.8-1.8z"
          />
          <path
            fill="#FFD43B"
            d="M24.2 42c8.2 0 7.6-3.5 7.6-3.5V34H24v-1.6h11.5S42 33.1 42 24.3c0-8.8-5.7-8.5-5.7-8.5h-3.4v4.2s.2 5.7-5.6 5.7h-9.5s-5.4-.1-5.4 5.2v5.8S11.6 42 24.2 42zm4.5-3.3c-1 0-1.8-.8-1.8-1.8s.8-1.8 1.8-1.8 1.8.8 1.8 1.8-.8 1.8-1.8 1.8z"
          />
        </svg>
      );
    case "ai":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <circle
            cx="24"
            cy="24"
            r="18"
            fill={BRAND.burgundy}
            stroke={BRAND.inkBlack}
            strokeWidth="3"
          />
          <circle cx="16" cy="17" r="3" fill={BRAND.creamSurface} />
          <circle cx="32" cy="17" r="3" fill={BRAND.creamSurface} />
          <circle cx="24" cy="24" r="3.5" fill={BRAND.accentRose} />
          <circle cx="16" cy="31" r="3" fill={BRAND.creamSurface} />
          <circle cx="32" cy="31" r="3" fill={BRAND.creamSurface} />
          <path
            d="M16 17L24 24L32 17M16 31L24 24L32 31M16 17V31M32 17V31"
            stroke={BRAND.creamSurface}
            strokeWidth="2.2"
          />
        </svg>
      );
    case "unity":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <polygon
            points="24,5 41,14.5 41,33.5 24,43 7,33.5 7,14.5"
            fill="#24151A"
            stroke={BRAND.creamSurface}
            strokeWidth="2.5"
          />
          <path
            d="M24 9L37 16.5L24 24L11 16.5L24 9ZM11 19.5L22.5 26V39L11 32.5V19.5ZM37 19.5V32.5L25.5 39V26L37 19.5Z"
            fill={BRAND.creamSurface}
          />
        </svg>
      );
    case "nvidia":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect
            x="4"
            y="10"
            width="40"
            height="28"
            rx="6"
            fill="#24151A"
            stroke="#76B900"
            strokeWidth="3"
          />
          <circle
            cx="16"
            cy="24"
            r="7"
            stroke="#76B900"
            strokeWidth="2.5"
            fill="none"
          />
          <circle
            cx="32"
            cy="24"
            r="7"
            stroke="#76B900"
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="16" cy="24" r="2.5" fill="#76B900" />
          <circle cx="32" cy="24" r="2.5" fill="#76B900" />
        </svg>
      );
    case "intel":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect
            x="7"
            y="7"
            width="34"
            height="34"
            rx="6"
            fill="#0071C5"
            stroke="#24151A"
            strokeWidth="2.8"
          />
          <rect
            x="13"
            y="13"
            width="22"
            height="22"
            rx="3"
            stroke="#FFF"
            strokeWidth="2"
          />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#FFF"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="13"
          >
            i3/i5
          </text>
        </svg>
      );
    case "amd":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect
            x="7"
            y="7"
            width="34"
            height="34"
            rx="6"
            fill="#ED1C24"
            stroke="#24151A"
            strokeWidth="2.8"
          />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#FFF"
            fontFamily="sans-serif"
            fontWeight="900"
            fontSize="11"
          >
            RYZEN
          </text>
        </svg>
      );
    case "ssd":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect
            x="6"
            y="13"
            width="36"
            height="22"
            rx="4"
            fill={BRAND.burgundy}
            stroke={BRAND.inkBlack}
            strokeWidth="3"
          />
          <path d="M26 16L19 25H25L22 32L30 23H24L26 16Z" fill="#F7DF1E" />
        </svg>
      );
    case "ram":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect
            x="4"
            y="15"
            width="40"
            height="18"
            rx="3"
            fill="#2E7D32"
            stroke={BRAND.inkBlack}
            strokeWidth="3"
          />
          <rect x="10" y="19" width="6" height="10" rx="1" fill="#24151A" />
          <rect x="21" y="19" width="6" height="10" rx="1" fill="#24151A" />
          <rect x="32" y="19" width="6" height="10" rx="1" fill="#24151A" />
        </svg>
      );
    case "gamepad":
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path
            d="M12 16H36C40 16 43 20 42 26L40 35C39 38 35 39 33 36L29 31H19L15 36C13 39 9 38 8 35L6 26C5 20 8 16 12 16Z"
            fill={BRAND.burgundy}
            stroke={BRAND.inkBlack}
            strokeWidth="3"
          />
          <path
            d="M15 21V27M12 24H18"
            stroke={BRAND.creamSurface}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="33" cy="22" r="2.2" fill={BRAND.creamSurface} />
          <circle cx="30" cy="26" r="2.2" fill={BRAND.accentRose} />
        </svg>
      );
    case "bicycle":
      return (
        <svg width={size} height={size} viewBox="0 0 64 48" fill="none">
          <circle
            cx="15"
            cy="33"
            r="10"
            stroke={BRAND.inkBlack}
            strokeWidth="3.8"
            fill={BRAND.creamSurface}
          />
          <circle
            cx="49"
            cy="33"
            r="10"
            stroke={BRAND.inkBlack}
            strokeWidth="3.8"
            fill={BRAND.creamSurface}
          />
          <path
            d="M15 33L27 18H42L31 33H15ZM31 33L42 18L49 33M23 18H30M40 13H46"
            stroke={BRAND.burgundy}
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

// ============================================================================
// SOCIAL MEDIA SAFE AREA ARABIC & ENGLISH CAPTIONS (skill.md Section 13)
// ============================================================================
export interface CaptionWord {
  text: string;
  startMs: number;
  endMs: number;
  timestampMs: number;
  confidence: number;
  segId?: number;
}

const IMPORTANT_KEYWORDS = new Set([
  "هندسة",
  "حاسبات",
  "الجيمنج",
  "التنين",
  "برمجة..",
  "برمجة؟!",
  "سايبر",
  "الطرب؟",
  "الطرب؟!",
  "كود",
  "ASUS",
  "TUF",
  "Gaming",
  "A15",
  "مواصفاته...",
  "مواصفاته",
  "اللعب!",
  "Front-end",
  "Development",
  "Core",
  "i3،",
  "Ryzen",
  "SSD",
  "السرعة",
  "Back-end",
  "Laravel",
  "Docker",
  "المعالج",
  "والرامات",
  "Machine",
  "Learning",
  "AI",
  "Game",
  "الشاشة",
  "المشاريع!",
  "الصح",
  "فلوسك",
  "عربية",
  "نقل",
  "عيش!",
  "عجلة!",
  "تبدأ",
  "تعلي،",
  "سلام!",
  "كورس",
  "دبلومة",
  "15",
  "مشروع",
  "تراك",
  "الصفر",
  "1%",
  "التقدم",
  "الحل؟",
  "مبرمج",
  "فيسبوك",
  "To-Do",
  "List",
  "Portfolio",
  "Copy-Paste",
  "Features",
  "GitHub",
  "حديد",
  "الشاطر",
  "الفكرة",
  "مشروعك",
  "أونلاين",
  "نص",
  "مليون",
  "جنيه!",
  "السعر",
  "الخاص",
  "كومنت",
  "فيسبوك",
  "فيسبوك؟",
  "المبيعات!",
  "حماية",
  "المستهلك",
  "رسمي",
  "مخالفة",
  "قانونية!",
  "غرامتها",
  "الغرامة",
  "البيزنس",
  "شات",
  "المقاس،",
  "اللون،",
  "موجود؟",
  "الموظف",
  "الزباين!",
  "الحل",
  "Website",
  "الـ Website",
  "الـ Website!",
  "واجهة",
  "البيع",
  "اللينك",
  "الأوردرات",
  "الـ Dashboard",
  "المنتجات",
  "تضيف،",
  "تعدل،",
  "تحذف",
  "Order",
  "Order!",
  "Brand",
  "بالـ Brand",
  "ويب سايت",
  "تذكرة",
  "سفر",
  "الإيميلات،",
  "مطعم",
  "طلبات",
  "البيت،",
  "اتعمل!",
  "Tool",
  "Instinct",
  "Personal",
  "Agent",
  "الـ Agent",
  "فالـ AI Agent",
  "الـ AI Agent",
  "و Agent",
  "واتساب",
  "مكالمة!",
  "الإيميل",
  "والـ Calendar",
  "مواعيدك",
  "إيميلاتك!",
  "متكررة",
  "وقت!",
  "Invitation",
  "Access",
  "البيانات",
  "الشخصية",
  "والأكونتات",
  "بيشتغل",
  "مكانك!",
]);

export const EditorialSafeCaptions: React.FC<{
  words: CaptionWord[];
  compactMode?: boolean;
  topOverride?: number;
  bottomOverride?: number;
  safeRight?: number;
  safeLeft?: number;
}> = ({
  words,
  compactMode = false,
  topOverride,
  bottomOverride,
  safeRight = 185,
  safeLeft = 108,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  // Group words into readable chunks of 5 words max
  const pages = React.useMemo(() => {
    const result: { words: CaptionWord[]; startMs: number; endMs: number }[] = [];
    let chunk: CaptionWord[] = [];
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      const prev = chunk[chunk.length - 1];
      const gap = prev ? w.startMs - prev.endMs : 0;
      const segChanged =
        prev && w.segId !== undefined && prev.segId !== undefined && w.segId !== prev.segId;
      if (chunk.length >= 6 || gap > 550 || segChanged) {
        if (chunk.length > 0) {
          result.push({
            words: chunk,
            startMs: chunk[0].startMs,
            endMs: chunk[chunk.length - 1].endMs,
          });
        }
        chunk = [w];
      } else {
        chunk.push(w);
      }
    }
    if (chunk.length > 0) {
      result.push({
        words: chunk,
        startMs: chunk[0].startMs,
        endMs: chunk[chunk.length - 1].endMs,
      });
    }
    return result;
  }, [words]);

  const activePage = pages.find(
    (p) => currentTimeMs >= p.startMs - 80 && currentTimeMs <= p.endMs + 220
  );

  if (!activePage) return null;

  const pageFrames = Math.max(
    0,
    ((currentTimeMs - activePage.startMs) / 1000) * fps
  );
  const pop = spring({
    frame: pageFrames,
    fps,
    config: { damping: 15, stiffness: 220 },
  });

  return (
    <div
      dir="rtl"
      style={{
        position: "absolute",
        // Expanded Safe Area: Bottom ~25.5% reserved (485px), Left 10% (108px), Right 17% (185px)
        ...(topOverride !== undefined
          ? { top: topOverride }
          : { bottom: bottomOverride !== undefined ? bottomOverride : compactMode ? 480 : 490 }),
        left: safeLeft,
        right: safeRight,
        display: "flex",
        justifyContent: "center",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: BRAND.creamSurface,
          border: `2px solid ${BRAND.inkBlack}`,
          boxShadow: `5px 5px 0px ${BRAND.deepBurgundy}`,
          borderRadius: 18,
          padding: compactMode ? "9px 18px" : "12px 22px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "7px 9px",
          transform: `scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
        }}
      >
        {activePage.words.map((w, idx) => {
          const isCurrent =
            currentTimeMs >= w.startMs - 40 && currentTimeMs <= w.endMs + 90;
          const isKeyword = IMPORTANT_KEYWORDS.has(w.text);
          const isEnglish = /^[A-Za-z0-9\-]+/.test(w.text);

          return (
            <span
              key={`${w.startMs}-${idx}`}
              dir={isEnglish ? "ltr" : "rtl"}
              style={{
                fontFamily: isEnglish ? FONTS.english : FONTS.cairo,
                fontSize: compactMode ? 31 : 35,
                fontWeight: 900,
                color: isCurrent
                  ? BRAND.creamSurface
                  : isKeyword
                    ? BRAND.burgundy
                    : BRAND.inkBlack,
                backgroundColor: isCurrent
                  ? BRAND.burgundy
                  : isKeyword
                    ? "rgba(212, 80, 96, 0.16)"
                    : "transparent",
                padding: isCurrent || isKeyword ? "2px 12px" : "2px 4px",
                borderRadius: 10,
                border: isCurrent ? `2px solid ${BRAND.inkBlack}` : "none",
                transform: isCurrent ? "scale(1.07)" : "scale(1)",
                display: "inline-block",
                lineHeight: 1.25,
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
