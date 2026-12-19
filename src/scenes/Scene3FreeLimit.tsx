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

export const Scene3FreeLimit: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const meterReveal = spring({
    frame: frame - 36,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  return (
    <SceneShell durationInFrames={durationInFrames}>
      <div
        style={{
          position: "absolute",
          top: SAFE.topHeaderH + 34,
          left: SAFE.padX,
          right: SAFE.padX,
        }}
      >
        <EditorialTag text="AKSES TANPA BAYAR · USER BIASA" delay={4} />

        <div
          style={{
            marginTop: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <MaskedReveal delay={10}>
            <div
              style={{
                fontFamily: FONTS.serif,
                fontStyle: "italic",
                fontSize: 50,
                color: COLORS.inkSoft,
                lineHeight: 1.15,
              }}
            >
              Yang terpenting?
            </div>
          </MaskedReveal>

          <StampBadge
            text="GRATIS."
            delay={18}
            bg={COLORS.yellow}
            color={COLORS.ink}
            rotateDeg={-3}
            fontSize={86}
          />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 415,
          left: SAFE.padX,
          right: SAFE.padX,
          backgroundColor: COLORS.card,
          border: `3.5px solid ${COLORS.ink}`,
          borderRadius: 20,
          boxShadow: `12px 12px 0 ${COLORS.ink}`,
          padding: "34px 36px",
          transform: `translateY(${interpolate(meterReveal, [0, 1], [50, 0])}px)`,
          opacity: meterReveal,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 19,
                fontWeight: 700,
                color: COLORS.muted,
                letterSpacing: "0.08em",
              }}
            >
              KUOTA OTOMATIS USER BIASA
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 54,
                fontWeight: 700,
                color: COLORS.ink,
                marginTop: 4,
              }}
            >
              <HighlighterSweep delay={46} color={COLORS.yellow}>
                5x Free Limit
              </HighlighterSweep>{" "}
              / Hari
            </div>
          </div>

          <div
            style={{
              backgroundColor: COLORS.greenBg,
              border: `2.5px solid ${COLORS.green}`,
              color: COLORS.green,
              padding: "10px 20px",
              borderRadius: 99,
              fontFamily: FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            ● ONLINE
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {[1, 2, 3, 4, 5].map((num, idx) => {
            const slotStart = 55 + idx * 14;
            const lit = spring({
              frame: frame - slotStart,
              fps,
              config: { damping: 14, stiffness: 190 },
            });

            return (
              <div
                key={num}
                style={{
                  flex: 1,
                  height: 148,
                  borderRadius: 14,
                  border: `3px solid ${COLORS.ink}`,
                  backgroundColor: lit > 0.35 ? COLORS.yellow : COLORS.paper,
                  boxShadow: lit > 0.35 ? `6px 6px 0 ${COLORS.ink}` : "none",
                  transform: `scale(${interpolate(lit, [0, 1], [0.85, 1])})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M13 2L4 14H12L11 22L20 10H12L13 2Z"
                    fill={lit > 0.35 ? COLORS.ink : "none"}
                    stroke={COLORS.ink}
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: COLORS.ink,
                  }}
                >
                  0{num}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 22,
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONTS.sans,
            fontSize: 24,
            fontWeight: 600,
            color: COLORS.inkSoft,
          }}
        >
          <span>Reset otomatis setiap hari</span>
          <span style={{ color: COLORS.green, fontFamily: FONTS.mono }}>Rp 0 / Gratis</span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 860,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <PaperCutout
          src="screenshots/landing-features.webp"
          width={760}
          height={560}
          delay={52}
          rotateDeg={1.1}
          imageOffsetY={-560}
          caption="FIG. 02 — KUOTA HARIAN GRATIS + KODE REDEEM"
        />
      </div>
    </SceneShell>
  );
};
