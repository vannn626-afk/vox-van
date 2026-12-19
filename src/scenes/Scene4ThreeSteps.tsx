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

const STEPS = [
  { num: "01", label: "Tempel Tautan Channel" },
  { num: "02", label: "Pilih Emoji / Kustom" },
  { num: "03", label: "Kirim & Pantau Real-Time" },
];

export const Scene4ThreeSteps: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tStep2 = Math.round(durationInFrames * 0.34);
  const tStep3 = Math.round(durationInFrames * 0.62);
  const activeIdx = frame < tStep2 ? 0 : frame < tStep3 ? 1 : 2;

  const panFormY = interpolate(frame, [tStep2 - 18, tStep2 + 24], [-110, -440], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const switchToHistory = spring({
    frame: frame - tStep3,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const badgePop = spring({
    frame: frame - (tStep3 + 22),
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  return (
    <SceneShell durationInFrames={durationInFrames}>
      <div
        style={{
          position: "absolute",
          top: SAFE.topHeaderH + 26,
          left: SAFE.padX,
          right: SAFE.padX,
        }}
      >
        <EditorialTag text="ALUR KERJA RINGKAS · 01 — 03" delay={4} />
        <MaskedReveal delay={10} style={{ marginTop: 18 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: FONTS.display,
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            Cuma{" "}
            <HighlighterSweep delay={18} color={COLORS.yellow}>
              tiga langkah
            </HighlighterSweep>{" "}
            singkat.
          </h2>
        </MaskedReveal>

        <div style={{ display: "flex", gap: 14, marginTop: 28 }}>
          {STEPS.map((st, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            return (
              <div
                key={st.num}
                style={{
                  flex: 1,
                  backgroundColor: isActive
                    ? COLORS.yellow
                    : isDone
                    ? COLORS.ink
                    : COLORS.card,
                  color: isDone ? COLORS.card : COLORS.ink,
                  border: `3px solid ${COLORS.ink}`,
                  borderRadius: 14,
                  padding: "16px 18px",
                  boxShadow: isActive ? `6px 6px 0 ${COLORS.ink}` : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    opacity: isActive || isDone ? 1 : 0.55,
                  }}
                >
                  STEP {st.num}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 22,
                    fontWeight: 700,
                    marginTop: 6,
                    lineHeight: 1.2,
                  }}
                >
                  {st.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 520,
          left: 0,
          right: 0,
          height: 980,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            paddingTop: 28,
            transform: `translateX(${interpolate(switchToHistory, [0, 1], [0, -1080])}px)`,
            opacity: interpolate(switchToHistory, [0, 0.7], [1, 0], { extrapolateRight: "clamp" }),
          }}
        >
          <PaperCutout
            src="screenshots/react-form.webp"
            width={740}
            height={860}
            delay={12}
            rotateDeg={-0.8}
            imageOffsetY={panFormY}
            caption={
              activeIdx === 0
                ? "01 — TEMPEL URL POSTINGAN CHANNEL"
                : "02 — PILIH EMOJI CEPAT ATAU KUSTOM"
            }
          />

          <div
            style={{
              position: "absolute",
              right: 64,
              top: activeIdx === 0 ? 250 : 540,
              backgroundColor: COLORS.ink,
              color: COLORS.yellow,
              border: `3px solid ${COLORS.ink}`,
              boxShadow: `6px 6px 0 ${COLORS.yellow}`,
              padding: "14px 24px",
              borderRadius: 12,
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              zIndex: 8,
            }}
          >
            {activeIdx === 0 ? "1-KLIK TEMPEL URL" : "12 EMOJI + KUSTOM"}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            paddingTop: 28,
            transform: `translateX(${interpolate(switchToHistory, [0, 1], [1080, 0])}px)`,
            opacity: interpolate(switchToHistory, [0.15, 0.85], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <PaperCutout
            src="screenshots/history.webp"
            width={740}
            height={860}
            delay={tStep3}
            rotateDeg={1.0}
            imageOffsetY={-220}
            caption="03 — RIWAYAT REAL-TIME · STATUS SUKSES"
          />

          <div
            style={{
              position: "absolute",
              left: 62,
              top: 64,
              transform: `scale(${interpolate(badgePop, [0, 1], [0.7, 1])}) rotate(-3deg)`,
              opacity: badgePop,
              backgroundColor: COLORS.green,
              color: "#FFF",
              border: `3.5px solid ${COLORS.ink}`,
              boxShadow: `8px 8px 0 ${COLORS.ink}`,
              padding: "16px 26px",
              borderRadius: 14,
              fontFamily: FONTS.display,
              fontSize: 34,
              fontWeight: 700,
              zIndex: 10,
            }}
          >
            50 Aktivitas Real-Time
          </div>
        </div>
      </div>
    </SceneShell>
  );
};
