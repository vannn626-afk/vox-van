import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const timelinePath = path.resolve("src/timeline.json");
const audioPath = path.resolve("public/voiceover.mp3");
const targetFps = Number(process.env.TARGET_FPS || "60") === 30 ? 30 : 60;

const base = JSON.parse(fs.readFileSync(timelinePath, "utf-8"));
base.fps = targetFps;

function round3(n) {
  return Math.round(n * 1000) / 1000;
}

try {
  if (!fs.existsSync(audioPath)) {
    console.warn("[auto-sync] public/voiceover.mp3 not found, using calibrated defaults.");
    fs.writeFileSync(timelinePath, JSON.stringify(base, null, 2) + "\n");
    process.exit(0);
  }

  const durOut = execFileSync(
    "ffprobe",
    [
      "-v", "error",
      "-show_entries", "format=duration",
      "-of", "default=noprint_wrappers=1:nokey=1",
      audioPath,
    ],
    { encoding: "utf-8" }
  ).trim();
  const actualDuration = parseFloat(durOut);
  if (!Number.isFinite(actualDuration) || actualDuration < 5) {
    throw new Error("Invalid ffprobe duration: " + durOut);
  }

  const ff = spawnSync(
    "ffmpeg",
    [
      "-i", audioPath,
      "-af", "silencedetect=noise=-30dB:d=0.20",
      "-f", "null",
      "-",
    ],
    { encoding: "utf-8" }
  );
  const stderrLog = String(ff.stderr || "");

  const silences = [];
  let curStart = null;
  for (const line of stderrLog.split(/\r?\n/)) {
    const mStart = line.match(/silence_start:\s*([0-9.]+)/);
    if (mStart) curStart = parseFloat(mStart[1]);
    const mEnd = line.match(/silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/);
    if (mEnd && curStart !== null) {
      const end = parseFloat(mEnd[1]);
      const dur = parseFloat(mEnd[2]);
      silences.push({ start: curStart, end, dur, mid: (curStart + end) / 2 });
      curStart = null;
    }
  }

  console.log(`[auto-sync] Audio duration: ${actualDuration.toFixed(3)}s | Detected pauses: ${silences.length}`);

  const scale = actualDuration / (base.audioDurationSec || actualDuration);
  const scenes = base.scenes.map((s) => ({
    ...s,
    startSec: round3(s.startSec * scale),
    endSec: round3(s.endSec * scale),
  }));

  const newBoundaries = [0];
  for (let i = 1; i < scenes.length; i++) {
    const expected = scenes[i].startSec;
    const minAllowed = newBoundaries[i - 1] + 3.8;
    const maxAllowed = actualDuration - (scenes.length - i) * 3.8;

    let best = expected;
    let bestScore = Infinity;

    for (const sil of silences) {
      const t = sil.mid;
      if (t < minAllowed || t > maxAllowed) continue;
      const dist = Math.abs(t - expected);
      if (dist <= 1.85) {
        const score = dist - Math.min(sil.dur, 0.7) * 0.45;
        if (score < bestScore) {
          bestScore = score;
          best = t;
        }
      }
    }
    newBoundaries.push(round3(best));
  }
  newBoundaries.push(round3(actualDuration + 1.15));

  for (let i = 0; i < scenes.length; i++) {
    scenes[i].startSec = newBoundaries[i];
    scenes[i].endSec = newBoundaries[i + 1];
  }

  const captions = base.captions.map((cap) => {
    const scIdx = cap.sceneIndex;
    const origSc = base.scenes[scIdx];
    const snappedSc = scenes[scIdx];
    const origStart = origSc.startSec * scale;
    const origEnd = scIdx === base.scenes.length - 1 ? actualDuration : origSc.endSec * scale;
    const origSpan = Math.max(0.5, origEnd - origStart);

    const targetEnd = scIdx === scenes.length - 1 ? actualDuration : snappedSc.endSec;
    const targetSpan = Math.max(0.5, targetEnd - snappedSc.startSec);

    const r0 = Math.max(0, Math.min(1, (cap.startSec * scale - origStart) / origSpan));
    const r1 = Math.max(r0 + 0.05, Math.min(1, (cap.endSec * scale - origStart) / origSpan));

    return {
      ...cap,
      startSec: round3(snappedSc.startSec + r0 * targetSpan),
      endSec: round3(snappedSc.startSec + r1 * targetSpan),
    };
  });

  for (let i = 0; i < captions.length - 1; i++) {
    if (captions[i].sceneIndex === captions[i + 1].sceneIndex) {
      const expected = captions[i].endSec;
      let best = expected;
      let bestDist = 0.65;
      for (const sil of silences) {
        const d = Math.abs(sil.mid - expected);
        if (d < bestDist && sil.mid > captions[i].startSec + 0.8 && sil.mid < captions[i + 1].endSec - 0.8) {
          bestDist = d;
          best = sil.mid;
        }
      }
      captions[i].endSec = round3(best);
      captions[i + 1].startSec = round3(best);
    }
  }

  const synced = {
    fps: targetFps,
    audioDurationSec: round3(actualDuration),
    totalDurationSec: round3(actualDuration + 1.15),
    scenes,
    captions,
  };

  fs.writeFileSync(timelinePath, JSON.stringify(synced, null, 2) + "\n");

  console.log("[auto-sync] Synced scene timestamps:");
  for (const s of scenes) {
    console.log(`  ${String(s.index).padStart(2, "0")} ${s.id.padEnd(14)} ${s.startSec.toFixed(2)}s -> ${s.endSec.toFixed(2)}s (${(s.endSec - s.startSec).toFixed(2)}s)`);
  }
} catch (err) {
  console.warn("[auto-sync] Fallback to calibrated timeline:", err?.message || err);
  fs.writeFileSync(timelinePath, JSON.stringify(base, null, 2) + "\n");
}
