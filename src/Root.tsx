import React from "react";
import { Composition } from "remotion";
import rawTimeline from "./timeline.json";
import { TimelineData } from "./types";
import { VannaelVoxVideo } from "./VannaelVoxVideo";

const timeline = rawTimeline as TimelineData;

export const RemotionRoot: React.FC = () => {
  const fps = timeline.fps || 60;
  const durationInFrames = Math.ceil(timeline.totalDurationSec * fps);

  return (
    <Composition
      id="VannaelVoxReview"
      component={VannaelVoxVideo}
      durationInFrames={durationInFrames}
      fps={fps}
      width={1080}
      height={1920}
    />
  );
};
