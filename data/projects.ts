/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS — your portfolio lives here.
 *
 *  To add a project, copy the example inside the comment below,
 *  paste it into the `projects` array and fill in your details.
 *  Projects appear on the site in the order they're listed.
 *
 *  Media:
 *   - Thumbnails → put images in  /public/images/projects/
 *                  and reference as "/images/projects/your-file.jpg"
 *   - Videos     → either a local file in /public/videos/
 *                  ("/videos/your-file.mp4"), a YouTube URL, or a Vimeo URL.
 *
 *  While this array is empty the site shows a tasteful
 *  "reel in progress" state instead of fake work.
 * ─────────────────────────────────────────────────────────────
 */

export const categories = [
  "Commercials & Brand Films",
  "YouTube Content",
  "Social Media Content",
  "Cinematic Storytelling",
  "Music Videos",
  "Creative Projects",
] as const;

export type Category = (typeof categories)[number];

/**
 * Controls the thumbnail's shape in the gallery.
 *  - "landscape" 16:9   → most videos (default)
 *  - "cinema"    2.39:1 → letterboxed / anamorphic work
 *  - "portrait"  4:5    → Instagram feed style
 *  - "vertical"  9:16   → Reels, TikTok, Shorts
 *  - "square"    1:1
 */
export type ProjectFormat = "landscape" | "cinema" | "portrait" | "vertical" | "square";

export type Project = {
  /** Unique, URL-friendly id, e.g. "summer-campaign-2025". */
  id: string;
  title: string;
  category: Category;
  year: string;
  /** One or two sentences about the project. */
  description: string;
  /** What you did, e.g. "Edit, colour grade, sound design". */
  role: string;
  /** Optional client or collaborator name. */
  client?: string;
  /** Path to the thumbnail image. Optional — a styled frame is shown if missing. */
  thumbnail?: string;
  /** Local file path, YouTube URL or Vimeo URL. Optional. */
  video?: string;
  format?: ProjectFormat;
};

export const projects: Project[] = [
  /*
  {
    id: "project-slug",
    title: "Project Title",
    category: "Commercials & Brand Films",
    year: "2025",
    description: "A short description of the project and the story it tells.",
    role: "Edit, colour grade, sound design",
    client: "Client Name",
    thumbnail: "/images/projects/project-slug.jpg",
    video: "https://vimeo.com/123456789",
    format: "landscape",
  },
  */
];
