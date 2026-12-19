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

const PLANS = [
  {
    name: "Starter Pack",
    tokens: "50 Token",
    price: "Rp 3.000",
    perToken: "Rp 60 / token",
    badge: "PALING LARIS",
    badgeBg: COLORS.red,
    badgeColor: "#FFF",
    widthPct: 32,
    barColor: COLORS.ink,
  },
  {
    name: "Boost Pack",
    tokens: "120 Token",
    price: "Rp 6.000",
    perToken: "Rp 50 / token",
    badge: "HEMAT 17%",
    badgeBg: COLORS.paperDeep,
    badgeColor: COLORS.ink,
    widthPct: 60,
    barColor: COLORS.terracotta,
  },
  {
    name: "Pro Pack",
    tokens: "300 Token",
    price: "Rp 12.000",
    perToken: "Rp 40 / token",
    badge: "HEMAT 33%",
    badgeBg: COLORS.yellow,
    badgeColor: COLORS.ink,
    widthPct: 100,
    barColor: COLORS.yellow,
  },
];

export const Scene6ShopChart: React.FC<{ durationInFrames: number }> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardBaseDelay = 28;

  return (
    <SceneShell durationInFrames={durationInFrames}>
      <div
        style={{
          position: "absolute",
          top: SAFE.topHeaderH + 28,
          left: SAFE.padX,
          right: SAFE.padX,
        }}
      >
        <EditorialTag text="SHOP · PERBANDINGAN HARGA TOKEN" delay={4} />
        <MaskedReveal delay={10} style={{ marginTop: 20 }}>
          <h2
            style={{
              margin: 0,
              fontFamily: FONTS.display,
              fontSize: 70,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: COLORS.ink,
            }}
          >
            Top-up limit,{" "}
            <HighlighterSweep delay={20} color={COLORS.yellow}>
              harga terjangkau.
            </HighlighterSweep>
          </h2>
        </MaskedReveal>
      </div>

      <div
        style={{
          position: "absolute",
          top: 405,
          left: SAFE.padX,
          right: SAFE.padX,
          backgroundColor: COLORS.card,
          border: `3.5px solid ${COLORS.ink}`,
          borderRadius: 20,
          boxShadow: `12px 12px 0 ${COLORS.ink}`,
          padding: "28px 32px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 700,
            color: COLORS.muted,
            letterSpacing: "0.08em",
            borderBottom: `2px solid ${COLORS.line}`,
            paddingBottom: 14,
            marginBottom: 22,
          }}
        >
          <span>PAKET TOKEN LIMIT</span>
          <span>SKALA KUOTA & EFISIENSI</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          {PLANS.map((plan, idx) => {
            const delay = cardBaseDelay + idx * 45;
            const rowIn = spring({
              frame: frame - delay,
              fps,
              config: { damping: 18, stiffness: 135 },
            });
            const barGrow = interpolate(frame, [delay + 8, delay + 42], [0, plan.widthPct], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });

            return (
              <div
                key={plan.name}
                style={{
                  opacity: rowIn,
                  transform: `translateY(${interpolate(rowIn, [0, 1], [28, 0])}px)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span
                      style={{
                        fontFamily: FONTS.display,
                        fontSize: 34,
                        fontWeight: 700,
                        color: COLORS.ink,
                      }}
                    >
                      {plan.name}
                    </span>
                    <span
                      style={{
                        backgroundColor: plan.badgeBg,
                        color: plan.badgeColor,
                        border: `2px solid ${COLORS.ink}`,
                        borderRadius: 99,
                        padding: "3px 13px",
                        fontFamily: FONTS.mono,
                        fontSize: 16,
                        fontWeight: 800,
                      }}
                    >
                      {plan.badge}
                    </span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span
                      style={{
                        fontFamily: FONTS.display,
                        fontSize: 36,
                        fontWeight: 700,
                        color: COLORS.red,
                      }}
                    >
                      {plan.price}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    width: "100%",
                    height: 46,
                    backgroundColor: COLORS.paper,
                    border: `2.5px solid ${COLORS.ink}`,
                    borderRadius: 10,
                    overflow: "hidden",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: `${barGrow}%`,
                      height: "100%",
                      backgroundColor: plan.barColor,
                      borderRight: barGrow > 2 ? `2.5px solid ${COLORS.ink}` : "none",
                      display: "flex",
                      alignItems: "center",
                      paddingLeft: 16,
                      whiteSpace: "nowrap",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 21,
                        fontWeight: 800,
                        color: plan.barColor === COLORS.yellow ? COLORS.ink : "#FFF",
                      }}
                    >
                      {plan.tokens}
                    </span>
                  </div>
                  <span
                    style={{
                      position: "absolute",
                      right: 14,
                      fontFamily: FONTS.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: COLORS.inkSoft,
                    }}
                  >
                    {plan.perToken}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 985,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <PaperCutout
          src="screenshots/shop.webp"
          width={720}
          height={490}
          delay={34}
          rotateDeg={-1.0}
          imageOffsetY={-95}
          caption="FIG. 04 — HALAMAN SHOP · ORDER LANGSUNG VIA ADMIN"
        />
      </div>
    </SceneShell>
  );
};
