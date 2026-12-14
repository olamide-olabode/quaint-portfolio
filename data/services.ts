/** Services shown in the Services section. Edit, reorder, add or remove freely. */
export type Service = {
  title: string;
  description: string;
  /** Short mono tags shown on larger screens. Optional. */
  tags?: string[];
};

export const services: Service[] = [
  {
    title: "Commercial & Brand Videos",
    description: "Engaging visual content that communicates a brand's message and identity.",
    tags: ["Campaigns", "Brand films", "Product"],
  },
  {
    title: "YouTube Video Editing",
    description: "Engaging, well-paced content designed to keep viewers watching.",
    tags: ["Long-form", "Pacing", "Retention"],
  },
  {
    title: "Social Media Content",
    description: "Dynamic short-form videos for Instagram, TikTok, and other platforms.",
    tags: ["Reels", "TikTok", "Shorts"],
  },
  {
    title: "Cinematic Video Editing",
    description: "Thoughtful storytelling through pacing, composition, colour, and sound.",
    tags: ["Narrative", "Colour", "Sound"],
  },
  {
    title: "Music Videos",
    description: "Creative editing that brings music and visuals together.",
    tags: ["Rhythm", "Performance", "Concept"],
  },
  {
    title: "Motion Graphics",
    description: "Visual enhancements, animation, and motion-based storytelling.",
    tags: ["Titles", "Animation", "Graphics"],
  },
];
