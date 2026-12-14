# Video Editor Portfolio

A dark, cinematic single-page portfolio built with Next.js 16, TypeScript, Tailwind CSS v4 and Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

---

## Where to edit things

Everything personal lives in the `data/` folder. You shouldn't need to touch the components.

| What | File |
| --- | --- |
| Name, email, location, availability, socials, showreel, portrait, About details | `data/siteConfig.ts` |
| Portfolio projects | `data/projects.ts` |
| Services list | `data/services.ts` |

Placeholder values are wrapped in `[brackets]`, so search for `[` to find them all.

### Your name and contact details
Open `data/siteConfig.ts` and update `name`, `email`, `location` and `url` (your live domain, used for SEO). `shortName` is optional; it replaces the name in the nav and the big footer wordmark.

### Social links
Edit the `socials` array in `data/siteConfig.ts`. Add, remove or reorder entries. Each one needs a `label` and an `href`. `handle` is optional.

### Profile picture
1. Save your photo as `public/images/portrait.jpg`. Portrait orientation (4:5) works best, around 1600px tall.
2. In `data/siteConfig.ts`, set `portrait: "/images/portrait.jpg"`.

### Showreel (hero frame)
Set `showreel` in `data/siteConfig.ts` to one of these:
- **Local file:** put it in `public/videos/` and use `"/videos/showreel.mp4"`. It autoplays muted on a loop, with a sound toggle. Keep it short and compressed (H.264 MP4, around 1080p, under 15 MB). Add `showreelPoster` for a still image that shows while it loads.
- **YouTube or Vimeo URL:** a play button opens the reel in a modal.

Leave it empty (`""`) to keep the animated viewfinder placeholder.

### Adding projects
1. Put each thumbnail in `public/images/projects/`, e.g. `my-project.jpg`. Use a 16:9 image around 1920px wide for landscape work, or match the project's format.
2. Open `data/projects.ts`, copy the commented example into the `projects` array and fill it in:

```ts
{
  id: "my-project",                        // unique, no spaces
  title: "My Project",
  category: "Music Videos",                // one of the six categories in the file
  year: "2025",
  description: "One or two sentences about the project.",
  role: "Edit, colour grade, sound design",
  client: "Client Name",                   // optional
  thumbnail: "/images/projects/my-project.jpg",   // optional
  video: "https://vimeo.com/123456789",    // optional: YouTube, Vimeo or "/videos/file.mp4"
  format: "landscape",                     // landscape | cinema | portrait | vertical | square
}
```

- Projects appear in the order listed. The first one gets the full-width featured slot.
- `format` sets the thumbnail shape. Use `vertical` for Reels, TikTok and Shorts, and `cinema` for 2.39:1 work.
- Category filters only appear for categories that have at least one project.
- Delete an entry to remove a project.

While `projects` is empty, the site shows a "Reel in progress" state instead of fake work.

**Previewing the layout:** set `previewProjects: true` in `data/siteConfig.ts` to fill the gallery with clearly labelled sample tiles. Set it back to `false` before publishing. Samples never show once real projects exist. You can delete `data/sampleProjects.ts` when you no longer need it.

### Video files
Local videos go in `public/videos/` and are referenced as `/videos/filename.mp4`. For large files, prefer Vimeo or YouTube links. They stream better and keep the site light.

---

## Structure

```
app/            layout (fonts, SEO, JSON-LD), page, global styles, sitemap, robots, icon
components/     Navigation, Hero, ReelFrame, CategoryTicker, SelectedWork, ProjectCard,
                ProjectModal, EmptyState, About, Services, Contact, Footer, VideoPlayer
components/ui/  Reveal / LineReveal, Dialog, Button, SectionLabel, Timecode
data/           siteConfig, projects, sampleProjects, services
lib/video.ts    detects YouTube / Vimeo / file URLs and builds embed links
public/         images/, images/projects/, videos/
```

## Design notes
- **Palette:** near-black `#090909`, charcoal surfaces, warm off-white `#EDEAE4`, muted grey, and a single "REC" red accent `#E5483A`. Tokens live in `app/globals.css` under `@theme`.
- **Type:** Manrope (display and body), Instrument Serif italic (accent words), JetBrains Mono (labels and timecodes).
- **Motion:** masked headline reveals, fade-up sections, a running timecode and a slow category ticker. All of it is disabled under `prefers-reduced-motion`.
