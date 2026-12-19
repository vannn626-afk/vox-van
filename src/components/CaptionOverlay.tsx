import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SAFE } from "../theme";
import { CaptionCue } from "../types";

interface CaptionOverlayProps {
  captions: CaptionCue[];
}

export const CaptionOverlay: React.FC<CaptionOverlayProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const active = captions.find((c) => nowSec >= c.startSec && nowSec < c.endSec);
  if (!active) return null;

  const localFrame = Math.max(0, frame - Math.round(active.startSec * fps));
  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 220 },
  });

  const fadeOut = interpolate(
    nowSec,
    [active.endSec - 0.16, active.endSec],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const idx = active.highlight
    ? active.text.toLowerCase().indexOf(active.highlight.toLowerCase())
    : -1;

  let before = active.text;
  let match = "";
  let after = "";
  if (idx !== -1) {
    before = active.text.slice(0, idx);
    match = active.text.slice(idx, idx + active.highlight.length);
    after = active.text.slice(idx + active.highlight.length);
  }

  return (
    <div
      style={{
        position: "absolute",
        bottom: SAFE.captionBottom,
        left: SAFE.padX - 10,
        right: SAFE.padX - 10,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <div
        style={{
          backgroundColor: COLORS.ink,
          color: COLORS.card,
          padding: "20px 30px",
          borderRadius: 14,
          border: `3px solid ${COLORS.ink}`,
          boxShadow: `8px 8px 0 ${COLORS.yellow}`,
          fontFamily: FONTS.sans,
          fontSize: 33,
          fontWeight: 600,
          lineHeight: 1.38,
          textAlign: "center",
          maxWidth: 940,
          transform: `translateY(${interpolate(enter, [0, 1], [18, 0])}px) scale(${interpolate(enter, [0, 1], [0.97, 1])})`,
          opacity: enter * fadeOut,
        }}
      >
        {idx === -1 ? (
          active.text
        ) : (
          <>
            {before}
            <span
              style={{
                backgroundColor: COLORS.yellow,
                color: COLORS.ink,
                padding: "1px 9px",
                borderRadius: 6,
                fontWeight: 800,
              }}
            >
              {match}
            </span>
            {after}
          </>
        )}
      </div>
    </div>
  );
};
