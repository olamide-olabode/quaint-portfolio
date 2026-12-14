import type { Project } from "./projects";

/**
 * Layout-preview tiles. NOT real work.
 * Only rendered when `siteConfig.previewProjects` is true and
 * `projects` is empty, so you can check the grid and modal.
 * Safe to delete once you've added your own projects.
 */
export const sampleProjects: Project[] = [
  {
    id: "sample-01",
    title: "Project Title",
    category: "Commercials & Brand Films",
    year: "Year",
    description: "Placeholder description. Replace with a short summary of the project.",
    role: "Your role on the project",
    format: "landscape",
  },
  {
    id: "sample-02",
    title: "Project Title",
    category: "Cinematic Storytelling",
    year: "Year",
    description: "Placeholder description. Replace with a short summary of the project.",
    role: "Your role on the project",
    format: "cinema",
  },
  {
    id: "sample-03",
    title: "Project Title",
    category: "Music Videos",
    year: "Year",
    description: "Placeholder description. Replace with a short summary of the project.",
    role: "Your role on the project",
    format: "portrait",
  },
  {
    id: "sample-04",
    title: "Project Title",
    category: "Social Media Content",
    year: "Year",
    description: "Placeholder description. Replace with a short summary of the project.",
    role: "Your role on the project",
    format: "vertical",
  },
  {
    id: "sample-05",
    title: "Project Title",
    category: "YouTube Content",
    year: "Year",
    description: "Placeholder description. Replace with a short summary of the project.",
    role: "Your role on the project",
    format: "landscape",
  },
  {
    id: "sample-06",
    title: "Project Title",
    category: "Creative Projects",
    year: "Year",
    description: "Placeholder description. Replace with a short summary of the project.",
    role: "Your role on the project",
    format: "square",
  },
];
