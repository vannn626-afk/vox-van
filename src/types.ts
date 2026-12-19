export interface SceneSpec {
  id: string;
  index: number;
  tag: string;
  title: string;
  startSec: number;
  endSec: number;
}

export interface CaptionCue {
  sceneIndex: number;
  startSec: number;
  endSec: number;
  text: string;
  highlight: string;
}

export interface TimelineData {
  fps: number;
  audioDurationSec: number;
  totalDurationSec: number;
  scenes: SceneSpec[];
  captions: CaptionCue[];
}
