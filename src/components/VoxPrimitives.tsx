import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";

export const SceneShell: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
  cameraZoom?: number;
}> = ({ children, durationInFrames, cameraZoom = 1.022 }) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const exitOpacity = interpolate(
    frame,
    [Math.max(10, durationInFrames - 10), durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.cubic),
    }
  );

  const enterY = interpolate(frame, [0, 16], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const gentleScale = interpolate(frame, [0, durationInFrames], [1, cameraZoom], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        transform: `translateY(${enterY}px) scale(${gentleScale})`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const HighlighterSweep: React.FC<{
  children: React.ReactNode;
  delay?: number;
  color?: string;
  tiltDeg?: number;
  paddingX?: number;
}> = ({
  children,
  delay = 8,
  color = COLORS.yellow,
  tiltDeg = -1.2,
  paddingX = 12,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        paddingLeft: paddingX,
        paddingRight: paddingX,
        zIndex: 1,
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 4,
          top: "14%",
          backgroundColor: color,
          transformOrigin: "left center",
          transform: `scaleX(${progress}) rotate(${tiltDeg}deg)`,
          zIndex: -1,
          borderRadius: 4,
        }}
      />
      {children}
    </span>
  );
};

export const StampBadge: React.FC<{
  text: string;
  delay?: number;
  color?: string;
  bg?: string;
  rotateDeg?: number;
  fontSize?: number;
}> = ({
  text,
  delay = 14,
  color = COLORS.ink,
  bg = COLORS.yellow,
  rotateDeg = -3.5,
  fontSize = 64,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slam = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });

  const scale = interpolate(slam, [0, 1], [1.9, 1]);
  const opacity = interpolate(frame, [delay, delay + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-block",
        opacity,
        transform: `scale(${scale}) rotate(${rotateDeg}deg)`,
        backgroundColor: bg,
        color,
        border: `4px solid ${COLORS.ink}`,
        boxShadow: `9px 9px 0 ${COLORS.ink}`,
        padding: "10px 30px",
        fontFamily: FONTS.display,
        fontWeight: 700,
        fontSize,
        letterSpacing: "-0.02em",
        lineHeight: 1.05,
      }}
    >
      {text}
    </div>
  );
};

export const MaskedReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 140 },
  });

  const y = interpolate(progress, [0, 1], [48, 0]);
  const opacity = interpolate(progress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ overflow: "hidden", ...style }}>
      <div style={{ transform: `translateY(${y}px)`, opacity }}>{children}</div>
    </div>
  );
};

export const EditorialTag: React.FC<{
  text: string;
  delay?: number;
  accent?: string;
  textColor?: string;
}> = ({ text, delay = 0, accent = COLORS.ink, textColor = COLORS.paper }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 180 },
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        backgroundColor: accent,
        color: textColor,
        padding: "8px 18px",
        fontFamily: FONTS.mono,
        fontSize: 21,
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
        opacity: p,
      }}
    >
      <span
        style={{
          width: 9,
          height: 9,
          borderRadius: 99,
          backgroundColor: accent === COLORS.ink ? COLORS.yellow : COLORS.ink,
        }}
      />
      {text}
    </div>
  );
};

export const PaperCutout: React.FC<{
  src: string;
  width: number;
  height: number;
  delay?: number;
  rotateDeg?: number;
  imageOffsetY?: number;
  imageScale?: number;
  tape?: boolean;
  caption?: string;
  style?: React.CSSProperties;
}> = ({
  src,
  width,
  height,
  delay = 6,
  rotateDeg = 0,
  imageOffsetY = 0,
  imageScale = 1,
  tape = true,
  caption,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const y = interpolate(enter, [0, 1], [70, 0]);
  const scale = interpolate(enter, [0, 1], [0.92, 1]);
  const floatY = Math.sin((frame + delay * 3) / 38) * 5;

  return (
    <div
      style={{
        position: "relative",
        width,
        transform: `translateY(${y + floatY}px) scale(${scale}) rotate(${rotateDeg}deg)`,
        opacity: interpolate(enter, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
        ...style,
      }}
    >
      {tape && (
        <div
          style={{
            position: "absolute",
            top: -18,
            left: "50%",
            width: 146,
            height: 36,
            transform: "translateX(-50%) rotate(-2deg)",
            backgroundColor: "rgba(255, 229, 0, 0.72)",
            border: "1.5px solid rgba(21,21,23,0.3)",
            zIndex: 4,
          }}
        />
      )}

      <div
        style={{
          width,
          height,
          backgroundColor: COLORS.card,
          border: `3.5px solid ${COLORS.ink}`,
          borderRadius: 18,
          overflow: "hidden",
          boxShadow: `14px 16px 0 ${COLORS.ink}`,
          position: "relative",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
            transform: `translateY(${imageOffsetY}px) scale(${imageScale})`,
            transformOrigin: "top center",
          }}
        />
      </div>

      {caption && (
        <div
          style={{
            marginTop: 14,
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 600,
            color: COLORS.muted,
            letterSpacing: "0.04em",
            textAlign: "right",
          }}
        >
          {caption}
        </div>
      )}
    </div>
  );
};
