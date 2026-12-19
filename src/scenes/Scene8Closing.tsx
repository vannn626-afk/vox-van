import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  EditorialTag,
  HighlighterSweep,
  PaperCutout,
  SceneShell,
} from "../components/VoxPrimitives";
import { COLORS, FONTS, SAFE } from "../theme";

const HIGHLIGHTS = [
  { num: "01", text: "Hasil Reaction Tembus Ribuan" },
  { num: "02", text: "Gratis 5x Free Limit Harian" },
  { num: "03", text: "Redeem Permanen & UI Sekelas Editorial" },
];

export const Scene8Closing: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaEnter = spring({
    frame: frame - Math.round(durationInFrames * 0.44),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const arrowNudge = Math.sin(frame / 10) * 6;

  return (
    <SceneShell durationInFrames={durationInFrames} cameraZoom={1.018}>
      <div
        style={{
          position: "absolute",
          top: SAFE.topHeaderH + 28,
          left: SAFE.padX,
          right: SAFE.padX,
        }}
      >
        <EditorialTag text="KESIMPULAN · VANNAEL RCH" delay={4} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 235,
          left: SAFE.padX,
          right: SAFE.padX,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {HIGHLIGHTS.map((item, idx) => {
          const pop = spring({
            frame: frame - (14 + idx * 32),
            fps,
            config: { damping: 16, stiffness: 155 },
          });

          return (
            <div
              key={item.num}
              style={{
                backgroundColor: COLORS.card,
                border: `3.5px solid ${COLORS.ink}`,
                borderRadius: 16,
                boxShadow: `9px 9px 0 ${COLORS.ink}`,
                padding: "22px 28px",
                display: "flex",
                alignItems: "center",
                gap: 22,
                transform: `translateX(${interpolate(pop, [0, 1], [-80, 0])}px)`,
                opacity: pop,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 12,
                  backgroundColor: COLORS.yellow,
                  border: `2.5px solid ${COLORS.ink}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 13L9 17L19 7"
                    stroke={COLORS.ink}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 700,
                  color: COLORS.ink,
                  letterSpacing: "-0.02em",
                }}
              >
                {item.text}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          top: 640,
          left: 0,
          right: 0,
          height: 500,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ position: "absolute", left: 74, top: 45 }}>
          <PaperCutout
            src="screenshots/dashboard.webp"
            width={320}
            height={410}
            delay={42}
            rotateDeg={-7}
            tape={false}
          />
        </div>
        <div style={{ position: "absolute", right: 74, top: 45 }}>
          <PaperCutout
            src="screenshots/shop.webp"
            width={320}
            height={410}
            delay={50}
            rotateDeg={7}
            tape={false}
          />
        </div>
        <div style={{ position: "relative", zIndex: 5 }}>
          <PaperCutout
            src="screenshots/landing-hero.webp"
            width={360}
            height={455}
            delay={34}
            rotateDeg={0}
            tape={true}
          />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1185,
          left: SAFE.padX,
          right: SAFE.padX,
          backgroundColor: COLORS.ink,
          color: COLORS.card,
          border: `4px solid ${COLORS.ink}`,
          borderRadius: 22,
          boxShadow: `14px 14px 0 ${COLORS.yellow}`,
          padding: "34px 32px",
          textAlign: "center",
          transform: `translateY(${interpolate(ctaEnter, [0, 1], [70, 0])}px) scale(${interpolate(ctaEnter, [0, 1], [0.94, 1])})`,
          opacity: ctaEnter,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: COLORS.yellow,
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          COBA LANGSUNG SEKARANG
        </div>

        <div
          style={{
            fontFamily: FONTS.display,
            fontSize: 52,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 14,
            whiteSpace: "nowrap",
          }}
        >
          <HighlighterSweep
            delay={Math.round(durationInFrames * 0.5)}
            color={COLORS.yellow}
            tiltDeg={-0.6}
            paddingX={20}
          >
            vannael-rch.vercel.app
          </HighlighterSweep>
          <span
            style={{
              color: COLORS.yellow,
              display: "inline-block",
              transform: `translateX(${arrowNudge}px)`,
            }}
          >
            →
          </span>
        </div>

        <div
          style={{
            marginTop: 18,
            fontFamily: FONTS.sans,
            fontSize: 24,
            color: "#D4D4D8",
            fontWeight: 500,
          }}
        >
          Simpel · Cepat · Siap Pakai di Mobile & Desktop
        </div>
      </div>
    </SceneShell>
  );
};
