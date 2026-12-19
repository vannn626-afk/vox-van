import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SAFE } from "../theme";
import { SceneSpec } from "../types";

interface PaperCanvasProps {
  activeScene: SceneSpec;
  totalScenes: number;
}

export const PaperCanvas: React.FC<PaperCanvasProps> = ({ activeScene, totalScenes }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progressPct = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const grainStep = Math.floor(frame / 4);
  const grainX = (grainStep * 37) % 120;
  const grainY = (grainStep * 53) % 120;
  const dotDriftY = interpolate(frame, [0, durationInFrames], [0, -70]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.paper,
        backgroundImage: `
          radial-gradient(circle at 18% 12%, rgba(255, 229, 0, 0.14) 0%, transparent 42%),
          radial-gradient(circle at 86% 84%, rgba(200, 90, 50, 0.12) 0%, transparent 46%),
          linear-gradient(180deg, ${COLORS.paper} 0%, ${COLORS.paperDeep} 100%)
        `,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(21,21,23,0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(21,21,23,0.045) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      <svg
        width="360"
        height="360"
        style={{
          position: "absolute",
          top: 90 + dotDriftY * 0.4,
          right: -40,
          opacity: 0.11,
          pointerEvents: "none",
        }}
      >
        <defs>
          <pattern id="halftone-tr" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2.2" fill={COLORS.ink} />
          </pattern>
        </defs>
        <rect width="360" height="360" fill="url(#halftone-tr)" />
      </svg>

      <svg
        width="320"
        height="320"
        style={{
          position: "absolute",
          bottom: 240 - dotDriftY * 0.35,
          left: -50,
          opacity: 0.09,
          pointerEvents: "none",
        }}
      >
        <defs>
          <pattern id="halftone-bl" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="2.4" fill={COLORS.terracotta} />
          </pattern>
        </defs>
        <rect width="320" height="320" fill="url(#halftone-bl)" />
      </svg>

      <div
        style={{
          position: "absolute",
          inset: -120,
          opacity: 0.045,
          pointerEvents: "none",
          backgroundImage: `radial-gradient(${COLORS.ink} 0.9px, transparent 0.9px), radial-gradient(${COLORS.ink} 0.7px, transparent 0.7px)`,
          backgroundSize: "19px 19px, 29px 29px",
          backgroundPosition: `${grainX}px ${grainY}px, ${-grainY}px ${grainX}px`,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: SAFE.topHeaderH,
          left: SAFE.padX - 20,
          right: SAFE.padX - 20,
          height: 2,
          backgroundColor: COLORS.ink,
          opacity: 0.85,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 30,
          left: SAFE.padX - 20,
          right: SAFE.padX - 20,
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONTS.mono,
          color: COLORS.ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              backgroundColor: COLORS.yellow,
              border: `2px solid ${COLORS.ink}`,
              padding: "6px 14px",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.08em",
              boxShadow: `3px 3px 0 ${COLORS.ink}`,
            }}
          >
            VOX REVIEW
          </div>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: COLORS.inkSoft,
            }}
          >
            {activeScene.tag}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {Array.from({ length: totalScenes }).map((_, idx) => {
            const active = idx + 1 === activeScene.index;
            const passed = idx + 1 < activeScene.index;
            return (
              <div
                key={idx}
                style={{
                  width: active ? 26 : 10,
                  height: 10,
                  borderRadius: 99,
                  border: `1.5px solid ${COLORS.ink}`,
                  backgroundColor: active
                    ? COLORS.yellow
                    : passed
                    ? COLORS.ink
                    : "transparent",
                }}
              />
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: "rgba(21,21,23,0.1)",
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: COLORS.yellow,
            borderRight: `3px solid ${COLORS.ink}`,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 58,
          left: SAFE.padX - 20,
          right: SAFE.padX - 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONTS.mono,
          fontSize: 18,
          letterSpacing: "0.07em",
          color: COLORS.muted,
          borderTop: `1px solid ${COLORS.line}`,
          paddingTop: 14,
        }}
      >
        <span>VANNAEL RCH · INDEPENDENT UTILITY</span>
        <span>vannael-rch.vercel.app</span>
      </div>
    </AbsoluteFill>
  );
};
