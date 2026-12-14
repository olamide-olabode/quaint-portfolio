export type ParsedVideo =
  | { kind: "youtube"; id: string; embedSrc: string }
  | { kind: "vimeo"; id: string; embedSrc: string }
  | { kind: "file"; src: string };

/**
 * Turns a single video string into something playable.
 * Supports YouTube (watch, youtu.be, shorts, embed), Vimeo, and local/remote files.
 */
export function parseVideo(input?: string | null, opts: { autoplay?: boolean } = {}): ParsedVideo | null {
  const url = input?.trim();
  if (!url) return null;
  const autoplay = opts.autoplay ? 1 : 0;

  const yt = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  if (yt) {
    const id = yt[1];
    return {
      kind: "youtube",
      id,
      embedSrc: `https://www.youtube-nocookie.com/embed/${id}?autoplay=${autoplay}&rel=0&modestbranding=1&playsinline=1`,
    };
  }

  const vm = url.match(/vimeo\.com\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d+)(?:\/([a-zA-Z0-9]+))?/);
  if (vm) {
    const id = vm[1];
    const hash = vm[2] ? `&h=${vm[2]}` : "";
    return {
      kind: "vimeo",
      id,
      embedSrc: `https://player.vimeo.com/video/${id}?autoplay=${autoplay}&title=0&byline=0&portrait=0&dnt=1${hash}`,
    };
  }

  return { kind: "file", src: url };
}
