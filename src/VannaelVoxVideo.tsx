import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CaptionOverlay } from "./components/CaptionOverlay";
import { PaperCanvas } from "./components/PaperCanvas";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Thousands } from "./scenes/Scene2Thousands";
import { Scene3FreeLimit } from "./scenes/Scene3FreeLimit";
import { Scene4ThreeSteps } from "./scenes/Scene4ThreeSteps";
import { Scene5Redeem } from "./scenes/Scene5Redeem";
import { Scene6ShopChart } from "./scenes/Scene6ShopChart";
import { Scene7Security } from "./scenes/Scene7Security";
import { Scene8Closing } from "./scenes/Scene8Closing";
import rawTimeline from "./timeline.json";
import { TimelineData } from "./types";

const timeline = rawTimeline as TimelineData;

export const VannaelVoxVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const nowSec = frame / fps;

  const activeScene =
    timeline.scenes.find((s) => nowSec >= s.startSec && nowSec < s.endSec) ??
    timeline.scenes[timeline.scenes.length - 1];

  const sceneFrames = timeline.scenes.map((scene, idx) => {
    const startFrame = Math.round(scene.startSec * fps);
    const endFrame =
      idx === timeline.scenes.length - 1
        ? durationInFrames
        : Math.round(scene.endSec * fps);
    return {
      ...scene,
      startFrame,
      durationFrames: Math.max(1, endFrame - startFrame),
    };
  });

  const renderScene = (id: string, durationFrames: number) => {
    switch (id) {
      case "hook":
        return <Scene1Hook durationInFrames={durationFrames} />;
      case "thousands":
        return <Scene2Thousands durationInFrames={durationFrames} />;
      case "freelimit":
        return <Scene3FreeLimit durationInFrames={durationFrames} />;
      case "threesteps":
        return <Scene4ThreeSteps durationInFrames={durationFrames} />;
      case "redeem":
        return <Scene5Redeem durationInFrames={durationFrames} />;
      case "shop":
        return <Scene6ShopChart durationInFrames={durationFrames} />;
      case "security":
        return <Scene7Security durationInFrames={durationFrames} />;
      case "closing":
        return <Scene8Closing durationInFrames={durationFrames} />;
      default:
        return null;
    }
  };

  return (
    <AbsoluteFill>
      <PaperCanvas activeScene={activeScene} totalScenes={timeline.scenes.length} />

      <Audio
        src={staticFile("voiceover.mp3")}
        volume={(f) =>
          interpolate(f, [durationInFrames - 18, durationInFrames], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />

      {sceneFrames.map((sc) => (
        <Sequence
          key={sc.id}
          from={sc.startFrame}
          durationInFrames={sc.durationFrames}
          name={`${sc.index}-${sc.id}`}
        >
          {renderScene(sc.id, sc.durationFrames)}
        </Sequence>
      ))}

      <CaptionOverlay captions={timeline.captions} />
    </AbsoluteFill>
  );
};
