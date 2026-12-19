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

export const Scene7Security: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const diagramIn = spring({
    frame: frame - 20,
    fps,
    config: { damping: 18, stiffness: 125 },
  });

  const dashOffset = -(frame * 2.2);

  const lockPulse = spring({
    frame: frame - 75,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const shieldProgress = interpolate(frame, [45, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <SceneShell durationInFrames={durationInFrames}>
      <div
        style={{
          position: "absolute",
          top: SAFE.topHeaderH + 30,
          left: SAFE.padX,
          right: SAFE.padX,
        }}
      >
        <EditorialTag text="ARSITEKTUR KEAMANAN · SERVER-SIDE" delay={4} />
        <MaskedReveal delay={10} style={{ marginTop: 20 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: FONTS.display,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            Sesi & API Key aman di{" "}
            <HighlighterSweep delay={22} color={COLORS.yellow}>
              sisi server.
            </HighlighterSweep>
          </h2>
        </MaskedReveal>
      </div>

      <div
        style={{
          position: "absolute",
          top: 410,
          left: SAFE.padX,
          right: SAFE.padX,
          backgroundColor: COLORS.darkSurface,
          color: COLORS.card,
          border: `3.5px solid ${COLORS.ink}`,
          borderRadius: 20,
          boxShadow: `12px 12px 0 ${COLORS.yellow}`,
          padding: "32px 30px",
          transform: `translateY(${interpolate(diagramIn, [0, 1], [50, 0])}px)`,
          opacity: diagramIn,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: FONTS.mono,
            fontSize: 18,
            color: COLORS.yellow,
            letterSpacing: "0.08em",
            marginBottom: 28,
          }}
        >
          <span>BLUEPRINT · ZERO CLIENT EXPOSURE</span>
          <span>ENCRYPTED</span>
        </div>

        {/* 3-Node Schematic cleanly fitted inside 885px inner width */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              width: 228,
              backgroundColor: "#28282E",
              border: "2.5px solid rgba(255,255,255,0.22)",
              borderRadius: 16,
              padding: "22px 14px",
              textAlign: "center",
            }}
          >
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 10 }}>
              <rect x="2" y="3" width="20" height="14" rx="2" stroke="#FCFBF7" strokeWidth="2" />
              <path d="M8 21H16M12 17V21" stroke="#FCFBF7" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 700 }}>Browser</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: "#A1A1AA", marginTop: 6 }}>
              No API Key
            </div>
          </div>

          <svg width="84" height="60" viewBox="0 0 84 60">
            <line
              x1="4"
              y1="30"
              x2="72"
              y2="30"
              stroke={COLORS.yellow}
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeDashoffset={dashOffset}
            />
            <polygon points="66,20 82,30 66,40" fill={COLORS.yellow} />
          </svg>

          <div
            style={{
              width: 228,
              backgroundColor: "#28282E",
              border: `2.5px solid ${COLORS.yellow}`,
              borderRadius: 16,
              padding: "22px 14px",
              textAlign: "center",
            }}
          >
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 10 }}>
              <path
                d="M12 2L4 5V11C4 16.52 7.41 21.62 12 23C16.59 21.62 20 16.52 20 11V5L12 2Z"
                stroke={COLORS.yellow}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M9 12L11 14L15 10"
                stroke={COLORS.yellow}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 700, color: COLORS.yellow }}>
              HttpOnly
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: "#D4D4D8", marginTop: 6 }}>
              Cookie Enkripsi
            </div>
          </div>

          <svg width="84" height="60" viewBox="0 0 84 60">
            <line
              x1="4"
              y1="30"
              x2="72"
              y2="30"
              stroke={COLORS.green}
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeDashoffset={dashOffset}
            />
            <polygon points="66,20 82,30 66,40" fill={COLORS.green} />
          </svg>

          <div
            style={{
              width: 228,
              backgroundColor: "#14291D",
              border: `2.5px solid ${COLORS.green}`,
              borderRadius: 16,
              padding: "22px 14px",
              textAlign: "center",
              transform: `scale(${interpolate(lockPulse, [0, 1], [0.94, 1])})`,
            }}
          >
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" style={{ marginBottom: 10 }}>
              <rect x="5" y="11" width="14" height="10" rx="2" stroke="#4ADE80" strokeWidth="2.2" />
              <path
                d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11"
                stroke="#4ADE80"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <div style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: 700, color: "#4ADE80" }}>
              Server
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: "#BBF7D0", marginTop: 6 }}>
              API Key Terkunci
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 28,
            paddingTop: 18,
            borderTop: "1.5px dashed rgba(255,255,255,0.18)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: FONTS.mono,
            fontSize: 19,
          }}
        >
          <span style={{ color: "#D4D4D8" }}>API KEY EXPOSURE TO BROWSER:</span>
          <span style={{ color: "#4ADE80", fontWeight: 800, opacity: shieldProgress }}>
            0% · SERVER-SIDE ONLY
          </span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 865,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <PaperCutout
          src="screenshots/security.webp"
          width={740}
          height={585}
          delay={34}
          rotateDeg={0.9}
          imageOffsetY={-560}
          caption="FIG. 05 — SESI & KREDENSIAL AMAN SERVER-SIDE"
        />

        <div style={{ position: "absolute", left: 66, top: -18, zIndex: 10 }}>
          <StampBadge
            text="VERIFIED"
            delay={90}
            bg={COLORS.green}
            color="#FFF"
            rotateDeg={-5}
            fontSize={38}
          />
        </div>
      </div>
    </SceneShell>
  );
};
