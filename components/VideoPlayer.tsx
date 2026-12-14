"use client";

import { parseVideo } from "@/lib/video";

type VideoPlayerProps = {
  src?: string;
  title: string;
  poster?: string;
  autoplay?: boolean;
  className?: string;
};

/** Renders a local <video>, YouTube or Vimeo embed from a single URL. */
export function VideoPlayer({ src, title, poster, autoplay = true, className = "" }: VideoPlayerProps) {
  const video = parseVideo(src, { autoplay });
  if (!video) return null;

  if (video.kind === "file") {
    return (
      <video
        className={`h-full w-full bg-black object-contain ${className}`}
        src={video.src}
        poster={poster}
        controls
        autoPlay={autoplay}
        playsInline
        preload="metadata"
        aria-label={title}
      />
    );
  }

  return (
    <iframe
      className={`h-full w-full bg-black ${className}`}
      src={video.embedSrc}
      title={title}
      allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
