/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — your personal details live here.
 *  Everything in this file is safe to edit. Placeholder values
 *  are wrapped in [brackets] so they're easy to find.
 * ─────────────────────────────────────────────────────────────
 */

export type SocialLink = {
  label: string;
  href: string;
  /** Short handle shown next to the label, e.g. "@yourname" */
  handle?: string;
};

export const siteConfig = {
  /** Your name — used in the logo, page title, footer and SEO. */
  name: "Samuel Oluwaseyi Majiyagbe",

  /** Brand name — used for the nav wordmark, footer and page title. Leave empty to use `name`. */
  shortName: "Quaint",

  role: "Independent Video Editor & Visual Storyteller",

  /** Public URL of the deployed site — used for SEO / social previews. */
  url: "https://quaint-portfolio-eight.vercel.app",

  /** SEO description (shown in Google results and link previews). */
  description:
    "Independent video editor crafting commercials, brand films, YouTube content, social media videos, music videos and cinematic stories.",

  email: "quaint.rbs@gmail.com",

  /** Where you're based — shown in the About section. */
  location: "Lagos, Nigeria",

  /** Toggle the green-light "Available for projects" indicator. */
  available: true,
  availabilityText: "Available for projects",

  /**
   * Your showreel for the hero frame. Leave empty ("") to show the
   * animated placeholder frame. Accepts:
   *   - a local file:  "/videos/showreel.mp4"
   *   - a YouTube URL: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
   *   - a Vimeo URL:   "https://vimeo.com/123456789"
   * Local files autoplay muted and loop; YouTube/Vimeo open on click.
   */
  showreel: "/videos/bts-showreel.mp4",
  /** Optional poster image shown before a local showreel loads. */
  showreelPoster: "",
  /** Label used on the hero frame slate. */
  reelLabel: "BTS Showreel",

  /** Portrait for the About section, e.g. "/images/portrait.jpg". Leave empty for the placeholder frame. */
  portrait: "/images/portrait.jpg",
  /** Which part of the portrait stays in frame when cropped (CSS object-position). */
  portraitPosition: "50% 72%",

  /**
   * Understated personal details shown as a "spec sheet" in About.
   * Replace the bracketed values, delete rows you don't want, or add your own.
   */
  details: [
    { label: "Based in", value: "Lagos, Nigeria" },
    { label: "Tools", value: "CapCut Pro (PC) & Adobe Premiere Pro" },
    { label: "Currently", value: "Open to new collaborations" },
    { label: "Off-screen", value: "I love visiting new places" },
  ],

  socials: [
    { label: "Instagram", href: "https://www.instagram.com/quaint_09/", handle: "@quaint_09" },
    { label: "TikTok", href: "https://www.tiktok.com/@quaint_09", handle: "@quaint_09" },
  ] satisfies SocialLink[],

  /**
   * Development helper. When `true` AND `data/projects.ts` is empty,
   * the gallery shows clearly-labelled sample tiles so you can preview
   * the layout and project modal. Keep `false` for the live site.
   */
  previewProjects: false,
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const displayName = siteConfig.shortName || siteConfig.name;
