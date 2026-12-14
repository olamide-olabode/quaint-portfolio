"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const FPS = 24;

export function formatTimecode(totalFrames: number, fps = FPS) {
  const f = Math.floor(totalFrames % fps);
  const s = Math.floor(totalFrames / fps) % 60;
  const m = Math.floor(totalFrames / (fps * 60)) % 60;
  const h = Math.floor(totalFrames / (fps * 3600));
  return [h, m, s, f].map((n) => String(n).padStart(2, "0")).join(":");
}

/**
 * A running SMPTE-style timecode (HH:MM:SS:FF @ 24fps).
 * Starts at `start` frames; static under reduced motion.
 * Pass `getSeconds` to follow a real clock (e.g. a video's currentTime).
 */
export function useTimecodeFrames(start = 0, running = true, getSeconds?: () => number | undefined) {
  const [frames, setFrames] = useState(start);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !running) return;
    let raf = 0;
    const t0 = performance.now();
    let last = -1;
    const tick = (now: number) => {
      const s = getSeconds ? getSeconds() : (now - t0) / 1000;
      const f = start + Math.floor((s ?? 0) * FPS);
      if (f !== last) {
        last = f;
        setFrames(f);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, reduce, running, getSeconds]);

  return frames;
}

export function Timecode({ start = 0, className = "" }: { start?: number; className?: string }) {
  const frames = useTimecodeFrames(start);
  return (
    <span className={`tabular-nums ${className}`} aria-hidden="true">
      {formatTimecode(frames)}
    </span>
  );
}
