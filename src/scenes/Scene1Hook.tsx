import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  EditorialTag,
  HighlighterSweep,
  MaskedReveal,
  PaperCutout,
  SceneShell,
  StampBadge,
} from "../components/VoxPrimitives";
import { COLORS, FONTS, SAFE } from "../theme";

export const Scene1Hook: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const switchFrame = Math.round(durationInFrames * 0.58);

  const slashProgress = interpolate(frame, [switchFrame - 42, switchFrame - 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const clutterExit = spring({
    frame: frame - switchFrame,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  const cleanEnter = spring({
    frame: frame - (switchFrame + 4),
    fps,
    config: { damping: 16, stiffness: 125 },
  });

  return (
    <SceneShell durationInFrames={durationInFrames} cameraZoom={1.025}>
      <div
        style={{
          position: "absolute",
          top: SAFE.topHeaderH + 34,
          left: SAFE.padX,
          right: SAFE.padX,
        }}
      >
        <EditorialTag text="INVESTIGASI UI · WHATSAPP TOOL" delay={4} />

        <MaskedReveal delay={10} style={{ marginTop: 26 }}>
          <h1
            style={{
              margin: 0,
              fontFamily: FONTS.display,
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            Web tool biasa itu{" "}
            <HighlighterSweep delay={22} color={COLORS.yellowSoft}>
              berantakan.
            </HighlighterSweep>
          </h1>
        </MaskedReveal>
      </div>

      <div
        style={{
          position: "absolute",
          top: 495,
          left: SAFE.padX,
          right: SAFE.padX,
          transform: `translateX(${interpolate(clutterExit, [0, 1], [0, -1150])}px) rotate(${interpolate(clutterExit, [0, 1], [-1.5, -10])}deg)`,
          opacity: interpolate(clutterExit, [0, 0.75], [1, 0], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            backgroundColor: "#E7E2D6",
            border: `3.5px dashed ${COLORS.ink}`,
            borderRadius: 18,
            padding: 36,
            position: "relative",
            boxShadow: `12px 12px 0 rgba(21,21,23,0.22)`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.muted,
              marginBottom: 22,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>GENERIC-TOOL-FREE.XYZ</span>
            <span style={{ color: COLORS.red }}>● 14 POP-UP ADS</span>
          </div>

          <div
            style={{
              backgroundColor: "#F9D6D2",
              border: `2px solid ${COLORS.red}`,
              padding: "20px 24px",
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.red,
              marginBottom: 18,
            }}
          >
            [IKLAN BANNER] KLIK DI SINI MENANGKAN HADIAH!!
          </div>

          <div style={{ display: "flex", gap: 18, marginBottom: 18 }}>
            <div
              style={{
                flex: 1,
                height: 220,
                backgroundColor: "#D8D2C5",
                border: "2px solid rgba(21,21,23,0.3)",
                padding: 20,
                fontFamily: FONTS.sans,
                fontSize: 24,
                color: COLORS.muted,
              }}
            >
              UI berantakan, tombol tertutup pop-up, redirect berkali-kali...
            </div>
            <div
              style={{
                width: 240,
                height: 220,
                backgroundColor: "#FFF3B0",
                border: `2px solid ${COLORS.ink}`,
                padding: 18,
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
            >
              WAIT 30s
              <br />
              AD-LINK
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#CFC9BC",
              height: 64,
              borderRadius: 8,
              border: "2px solid rgba(21,21,23,0.25)",
            }}
          />

          <svg
            viewBox="0 0 800 500"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          >
            <line
              x1="60"
              y1="50"
              x2="740"
              y2="450"
              stroke={COLORS.red}
              strokeWidth="22"
              strokeLinecap="round"
              strokeDasharray="820"
              strokeDashoffset={820 * (1 - slashProgress)}
            />
            <line
              x1="740"
              y1="50"
              x2="60"
              y2="450"
              stroke={COLORS.red}
              strokeWidth="22"
              strokeLinecap="round"
              strokeDasharray="820"
              strokeDashoffset={820 * (1 - Math.max(0, (slashProgress - 0.25) / 0.75))}
            />
          </svg>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 440,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `translateX(${interpolate(cleanEnter, [0, 1], [1080, 0])}px)`,
          opacity: interpolate(cleanEnter, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <PaperCutout
          src="screenshots/landing-hero.webp"
          width={620}
          height={940}
          delay={switchFrame + 4}
          rotateDeg={-1.5}
          imageOffsetY={0}
          caption="FIG. 01 — vannael-rch.vercel.app"
        />

        <div style={{ position: "absolute", right: 68, top: 42, zIndex: 10 }}>
          <StampBadge
            text="BEDA."
            delay={switchFrame + 22}
            bg={COLORS.yellow}
            color={COLORS.ink}
            rotateDeg={6}
            fontSize={82}
          />
        </div>

        <div
          style={{
            position: "absolute",
            left: 74,
            bottom: 72,
            backgroundColor: COLORS.card,
            border: `3px solid ${COLORS.ink}`,
            boxShadow: `7px 7px 0 ${COLORS.ink}`,
            padding: "14px 24px",
            fontFamily: FONTS.mono,
            fontSize: 26,
            fontWeight: 700,
            zIndex: 10,
          }}
        >
          <HighlighterSweep delay={switchFrame + 28} color={COLORS.yellow} paddingX={8}>
            vannael-rch.vercel.app
          </HighlighterSweep>
        </div>
      </div>
    </SceneShell>
  );
};
