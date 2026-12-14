"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { parseVideo } from "@/lib/video";
import { Dialog } from "./ui/Dialog";
import { formatTimecode, useTimecodeFrames } from "./ui/Timecode";
import { VideoPlayer } from "./VideoPlayer";

const LOOP_FRAMES = 24 * 40; // timeline playhead loops every 40s
const START = 24 * 3600 + 24 * 7; // 01:00:07:00 — broadcast-style start

/**
 * The hero's cinematic frame. Plays `siteConfig.showreel` when set,
 * otherwise shows an animated "viewfinder" placeholder.
 */
export function ReelFrame() {
  const reel = parseVideo(siteConfig.showreel);
  const [open, setOpen] = useState(false);
  const isFile = reel?.kind === "file";
  const isEmbed = reel && reel.kind !== "file";

  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  // Read play state straight from the element, so it's right even if
  // autoplay starts before React hydrates.
  const subscribe = useCallback((cb: () => void) => {
    const v = videoRef.current;
    if (!v) return () => {};
    const events = ["play", "pause", "playing", "loadedmetadata", "durationchange"];
    events.forEach((e) => v.addEventListener(e, cb));
    return () => events.forEach((e) => v.removeEventListener(e, cb));
  }, []);
  const playing = useSyncExternalStore(
    subscribe,
    () => !!videoRef.current && !videoRef.current.paused,
    () => false
  );
  const duration = useSyncExternalStore(
    subscribe,
    () => videoRef.current?.duration || 0,
    () => 0
  );
  // For a local reel, the HUD follows the real playhead.
  const getSeconds = useCallback(() => videoRef.current?.currentTime, []);
  const frames = useTimecodeFrames(START, true, isFile ? getSeconds : undefined);
  const progress =
    isFile && duration
      ? Math.min(1, (frames - START) / 24 / duration)
      : ((frames - START) % LOOP_FRAMES) / LOOP_FRAMES;

  // Autoplay from the client (not the HTML attribute) so visitors who
  // prefer reduced motion get a still frame and the Play button instead.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduce !== false) return;
    v.play().catch(() => {});
  }, [reduce]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <div className="relative">
      <div className="frame-surface relative aspect-[4/3] w-full overflow-hidden sm:aspect-video">
        {/* Background media */}
        {isFile ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            ref={videoRef}
            src={reel.src}
            poster={siteConfig.showreelPoster || undefined}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${siteConfig.reelLabel} — ${siteConfig.name}`}
          />
        ) : (
          <>
            {/* Quiet abstract plate: soft key light + horizon, no stock imagery */}
            <div
              className="absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(60% 50% at 70% 38%, rgb(237 234 228 / 0.07), transparent 70%), radial-gradient(40% 35% at 22% 70%, rgb(229 72 58 / 0.06), transparent 70%)",
              }}
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 top-1/2 h-px bg-line" aria-hidden="true" />
            <div className="absolute inset-y-0 left-1/3 w-px bg-line/60" aria-hidden="true" />
            <div className="absolute inset-y-0 left-2/3 w-px bg-line/60" aria-hidden="true" />
            <div className="absolute inset-x-0 top-1/3 h-px bg-line/60" aria-hidden="true" />
            <div className="absolute inset-x-0 top-2/3 h-px bg-line/60" aria-hidden="true" />
            <div className="scanline" aria-hidden="true" />
          </>
        )}

        {/* Letterbox bars (2.39:1 inside 16:9) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[12.8%] bg-ink/85 sm:block" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[12.8%] bg-ink/85 sm:block" aria-hidden="true" />

        <div className="viewfinder sm:[--vf-inset:calc(12.8%+14px)]" aria-hidden="true" />

        {/* HUD — top */}
        <div className="label pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-paper/80 sm:px-6 sm:py-[3.2%]">
          <span className="flex items-center gap-2.5">
            <span
              className={`size-1.5 rounded-full ${isFile && !playing ? "bg-mute" : "blink bg-rec"}`}
              aria-hidden="true"
            />
            <span>{isFile && !playing ? "Paused" : "Rec"}</span>
            <span className="text-mute">/ {siteConfig.reelLabel}</span>
          </span>
          <span className="tabular-nums text-paper/80" aria-hidden="true">
            {formatTimecode(frames)}
          </span>
        </div>

        {/* Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          {isEmbed ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group flex flex-col items-center gap-5"
              aria-label={`Play ${siteConfig.reelLabel.toLowerCase()}`}
            >
              <span className="relative flex size-20 items-center justify-center rounded-full ring-1 ring-paper/40 transition-all duration-700 ease-cine group-hover:scale-110 group-hover:bg-paper group-hover:ring-paper sm:size-24">
                <Play className="ml-1 size-6 fill-paper text-paper transition-colors duration-700 group-hover:fill-ink group-hover:text-ink" strokeWidth={1} />
              </span>
              <span className="label text-paper/80">Play {siteConfig.reelLabel}</span>
            </button>
          ) : isFile ? null : (
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="relative flex size-16 items-center justify-center rounded-full ring-1 ring-paper/25 sm:size-20">
                <Play className="ml-1 size-5 fill-paper/70 text-paper/70" strokeWidth={1} />
              </span>
              <span className="label text-mute">{siteConfig.reelLabel} — In the edit</span>
            </div>
          )}
        </div>

        {/* HUD — bottom: timeline */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4 sm:px-6 sm:pb-[3.2%]">
          <div className="label mb-2.5 flex items-center justify-between text-mute">
            <span>24 fps</span>
            <span className="hidden xs:inline">16:9 · 2.39:1 guide</span>
            <span>V1 · A1 · A2</span>
          </div>
          <div className="relative h-3" aria-hidden="true">
            <div
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgb(237 234 228 / 0.35) 0 1px, transparent 1px 2.5%)",
                maskImage: "linear-gradient(transparent 55%, black 55%)",
                WebkitMaskImage: "linear-gradient(transparent 55%, black 55%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-px bg-line-strong" />
            <div className="absolute bottom-0 left-0 h-px bg-paper/70" style={{ width: `${progress * 100}%` }} />
            <div className="absolute -top-0.5 bottom-0 w-px bg-rec" style={{ left: `${progress * 100}%` }} />
          </div>
        </div>

        {isFile && (
          <button
            type="button"
            onClick={togglePlay}
            className="label group absolute bottom-14 right-5 flex items-center gap-2.5 bg-ink/60 px-3.5 py-2.5 text-paper backdrop-blur-sm transition-colors duration-500 hover:bg-ink/85 sm:bottom-[18%] sm:right-6"
            aria-label={playing ? `Pause ${siteConfig.reelLabel.toLowerCase()}` : `Play ${siteConfig.reelLabel.toLowerCase()}`}
          >
            {playing ? (
              <Pause className="size-3.5 fill-paper" strokeWidth={1} />
            ) : (
              <Play className="size-3.5 fill-paper" strokeWidth={1} />
            )}
            <span aria-hidden="true">{playing ? "Pause" : "Play"}</span>
          </button>
        )}
      </div>

      {isEmbed && (
        <Dialog open={open} onClose={() => setOpen(false)} label={siteConfig.reelLabel} className="max-w-6xl bg-ink">
          <div className="aspect-video w-full">
            <VideoPlayer src={siteConfig.showreel} title={`${siteConfig.reelLabel} — ${siteConfig.name}`} />
          </div>
        </Dialog>
      )}
    </div>
  );
}
