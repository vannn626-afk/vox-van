import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  EditorialTag,
  HighlighterSweep,
  MaskedReveal,
  PaperCutout,
  SceneShell,
  StampBadge,
} from "../components/VoxPrimitives";
import { COLORS, FONTS, SAFE } from "../theme";

const CODE_TEXT = "VANNAEL2026";

export const Scene5Redeem: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typedLen = Math.floor(
    interpolate(frame, [32, 96], [0, CODE_TEXT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedCode = CODE_TEXT.slice(0, typedLen);
  const cursorVisible = frame < 115 && Math.floor(frame / 14) % 2 === 0;

  const ticketEnter = spring({
    frame: frame - 18,
    fps,
    config: { damping: 17, stiffness: 130 },
  });

  const bonusEnter = spring({
    frame: frame - Math.round(durationInFrames * 0.48),
    fps,
    config: { damping: 16, stiffness: 140 },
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
        <EditorialTag text="TAMBAH KUOTA GRATIS · KODE REDEEM" delay={4} />
        <MaskedReveal delay={10} style={{ marginTop: 22 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: FONTS.display,
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            Limit habis?{" "}
            <HighlighterSweep delay={22} color={COLORS.yellow}>
              Redeem kode.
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
          transform: `translateY(${interpolate(ticketEnter, [0, 1], [60, 0])}px) rotate(-0.8deg)`,
          opacity: ticketEnter,
          backgroundColor: COLORS.card,
          border: `3.5px solid ${COLORS.ink}`,
          borderRadius: 20,
          boxShadow: `12px 12px 0 ${COLORS.ink}`,
          padding: "30px 34px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: `2.5px dashed ${COLORS.line}`,
            paddingBottom: 18,
            marginBottom: 22,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 21,
              fontWeight: 700,
              color: COLORS.muted,
              letterSpacing: "0.08em",
            }}
          >
            TUKAR HADIAH · SALURAN ADMIN
          </span>
          <span
            style={{
              backgroundColor: COLORS.yellow,
              border: `2px solid ${COLORS.ink}`,
              padding: "4px 14px",
              fontFamily: FONTS.mono,
              fontSize: 19,
              fontWeight: 800,
            }}
          >
            INSTAN
          </span>
        </div>

        <div
          style={{
            backgroundColor: COLORS.paper,
            border: `3px solid ${COLORS.ink}`,
            borderRadius: 14,
            padding: "22px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
              <path
                d="M20.59 13.41L13.42 20.58C12.64 21.36 11.37 21.36 10.59 20.58L2 12V2H12L20.59 10.59C21.37 11.37 21.37 12.63 20.59 13.41Z"
                stroke={COLORS.ink}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <circle cx="7" cy="7" r="1.5" fill={COLORS.ink} />
            </svg>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 40,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: COLORS.ink,
              }}
            >
              {typedCode}
              {cursorVisible ? "|" : ""}
            </span>
          </div>

          <div
            style={{
              backgroundColor: COLORS.ink,
              color: COLORS.yellow,
              padding: "12px 22px",
              borderRadius: 10,
              fontFamily: FONTS.sans,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Klaim →
          </div>
        </div>

        <div
          style={{
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: COLORS.greenBg,
            border: `2.5px solid ${COLORS.green}`,
            borderRadius: 12,
            padding: "16px 22px",
            transform: `scale(${interpolate(bonusEnter, [0, 1], [0.92, 1])})`,
            opacity: interpolate(bonusEnter, [0, 0.3], [0.35, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ fontFamily: FONTS.sans, fontSize: 24, fontWeight: 700, color: COLORS.ink }}>
            Bonus token{" "}
            <span style={{ color: COLORS.green, textDecoration: "underline" }}>PERMANEN</span> · tidak hangus saat reset harian
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 830,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <PaperCutout
          src="screenshots/redeem.webp"
          width={740}
          height={620}
          delay={28}
          rotateDeg={1.2}
          imageOffsetY={-250}
          caption="FIG. 03 — REDEEM KODE TOKEN · SALURAN WHATSAPP ADMIN"
        />

        <div style={{ position: "absolute", right: 72, top: -18, zIndex: 10 }}>
          <StampBadge
            text="PERMANEN"
            delay={Math.round(durationInFrames * 0.52)}
            bg={COLORS.yellow}
            color={COLORS.ink}
            rotateDeg={5}
            fontSize={40}
          />
        </div>
      </div>
    </SceneShell>
  );
};
