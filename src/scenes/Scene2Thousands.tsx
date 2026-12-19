import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
  EditorialTag,
  HighlighterSweep,
  MaskedReveal,
  PaperCutout,
  SceneShell,
} from "../components/VoxPrimitives";
import { COLORS, FONTS, SAFE } from "../theme";

const BARS = [
  { label: "10s", value: 18 },
  { label: "20s", value: 34 },
  { label: "30s", value: 52 },
  { label: "40s", value: 76 },
  { label: "50s", value: 94 },
  { label: "NOW", value: 100, peak: true },
];

export const Scene2Thousands: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const countProgress = interpolate(frame, [45, Math.min(durationInFrames - 40, 240)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });
  const countVal = Math.round(countProgress * 2480);

  const cardReveal = spring({
    frame: frame - 32,
    fps,
    config: { damping: 18, stiffness: 120 },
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
        <EditorialTag text="VANNAEL RCH · WHATSAPP CHANNEL UTILITY" delay={4} />

        <MaskedReveal delay={10} style={{ marginTop: 22 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: FONTS.display,
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.03,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            Hasil react tembus{" "}
            <HighlighterSweep delay={26} color={COLORS.yellow}>
              ribuan.
            </HighlighterSweep>
          </h2>
        </MaskedReveal>
      </div>

      <div
        style={{
          position: "absolute",
          top: 425,
          left: SAFE.padX,
          right: SAFE.padX,
          display: "flex",
          gap: 28,
          alignItems: "flex-start",
        }}
      >
        <PaperCutout
          src="screenshots/landing-hero.webp"
          width={450}
          height={600}
          delay={16}
          rotateDeg={-1.8}
          imageOffsetY={-40}
          caption="LANDING · REACT UP TO RIBUAN"
        />
        <PaperCutout
          src="screenshots/dashboard.webp"
          width={450}
          height={600}
          delay={28}
          rotateDeg={1.6}
          imageOffsetY={0}
          caption="WORKSPACE · GLASS UI"
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 1095,
          left: SAFE.padX,
          right: SAFE.padX,
          backgroundColor: COLORS.card,
          border: `3.5px solid ${COLORS.ink}`,
          borderRadius: 18,
          boxShadow: `12px 12px 0 ${COLORS.ink}`,
          padding: "28px 34px",
          transform: `translateY(${interpolate(cardReveal, [0, 1], [65, 0])}px)`,
          opacity: cardReveal,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 20,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: COLORS.muted,
                textTransform: "uppercase",
              }}
            >
              ESTIMASI LONJAKAN REACTION
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 82,
                fontWeight: 700,
                lineHeight: 1,
                color: COLORS.ink,
                letterSpacing: "-0.03em",
                marginTop: 6,
              }}
            >
              {countVal.toLocaleString("id-ID")}
              <span style={{ color: COLORS.red }}>+</span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: COLORS.greenBg,
              border: `2px solid ${COLORS.green}`,
              color: COLORS.green,
              padding: "8px 18px",
              borderRadius: 99,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 99,
                backgroundColor: COLORS.green,
              }}
            />
            PROSES CEPAT
          </div>
        </div>

        <div
          style={{
            height: 165,
            display: "flex",
            alignItems: "flex-end",
            gap: 18,
            paddingTop: 18,
            borderTop: `1.5px dashed ${COLORS.line}`,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 92,
              borderTop: `2px dashed ${COLORS.red}`,
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <span
              style={{
                backgroundColor: COLORS.red,
                color: "#FFF",
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                padding: "2px 10px",
                transform: "translateY(-100%)",
              }}
            >
              1.000+ THRESHOLD
            </span>
          </div>

          {BARS.map((bar, i) => {
            const barSpring = spring({
              frame: frame - (48 + i * 14),
              fps,
              config: { damping: 16, stiffness: 130 },
            });
            const h = Math.max(8, bar.value * 1.38 * barSpring);
            return (
              <div
                key={bar.label}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: h,
                    backgroundColor: bar.peak ? COLORS.yellow : COLORS.ink,
                    border: `2.5px solid ${COLORS.ink}`,
                    borderRadius: "6px 6px 0 0",
                  }}
                />
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: bar.peak ? COLORS.ink : COLORS.muted,
                  }}
                >
                  {bar.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};
