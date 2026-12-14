"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import type { Project, ProjectFormat } from "@/data/projects";
import { FramePlaceholder } from "./FramePlaceholder";

export const aspectClass: Record<ProjectFormat, string> = {
  landscape: "aspect-video",
  cinema: "aspect-[2.39/1]",
  portrait: "aspect-[4/5]",
  vertical: "aspect-[9/16]",
  square: "aspect-square",
};

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpen: () => void;
  /** Wide slots get a more cinematic crop on large screens. */
  wide?: boolean;
  sizes: string;
  isSample?: boolean;
};

export function ProjectCard({ project, index, onOpen, wide = false, sizes, isSample }: ProjectCardProps) {
  const format = project.format ?? "landscape";
  const num = String(index + 1).padStart(2, "0");
  const aspect = wide && (format === "landscape" || format === "cinema") ? "aspect-video lg:aspect-[2.2/1]" : aspectClass[format];
  const tall = format === "vertical" || format === "portrait";

  return (
    <article className="group">
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-left"
        aria-label={`Open project: ${project.title}, ${project.category}, ${project.year}`}
      >
        <div
          className={`relative w-full overflow-hidden bg-coal ${aspect} ${
            tall ? "max-h-[78svh] sm:max-h-none" : ""
          } ${format === "vertical" ? "mx-auto max-w-[24rem] sm:max-w-none" : ""}`}
        >
          <div className="absolute inset-0 transition-transform duration-[1.4s] ease-cine group-hover:scale-[1.04] group-focus-visible:scale-[1.04]">
            {project.thumbnail ? (
              <Image
                src={project.thumbnail}
                alt=""
                fill
                sizes={sizes}
                className="object-cover"
              />
            ) : (
              <FramePlaceholder index={num} caption={isSample ? "Sample tile" : undefined} />
            )}
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent opacity-0 transition-opacity duration-700 ease-cine group-hover:opacity-100 group-focus-visible:opacity-100" />

          {/* Play indicator */}
          <div className="absolute right-4 top-4 flex items-center gap-2.5 opacity-0 transition-all duration-700 ease-cine group-hover:opacity-100 group-focus-visible:opacity-100 sm:right-5 sm:top-5">
            <span className="label hidden text-paper sm:inline">{project.video ? "Play" : "View"}</span>
            <span className="flex size-10 items-center justify-center rounded-full bg-paper text-ink">
              <Play className="ml-0.5 size-3.5 fill-ink" strokeWidth={1} />
            </span>
          </div>

          {/* Hover description */}
          <div className="absolute inset-x-0 bottom-0 hidden translate-y-4 p-5 opacity-0 transition-all duration-700 ease-cine group-hover:translate-y-0 group-hover:opacity-100 sm:block lg:p-6">
            <p className="max-w-md text-sm leading-relaxed text-paper/85 line-clamp-2">{project.description}</p>
          </div>
        </div>

        {/* Meta */}
        <div className="mt-4 flex items-start justify-between gap-6 border-t border-line pt-4">
          <div className="flex min-w-0 items-baseline gap-4">
            <span className="label shrink-0 text-dim">{num}</span>
            <h3 className="truncate text-lg font-bold tracking-[-0.025em] transition-colors duration-500 group-hover:text-white sm:text-xl">
              {project.title}
              {project.client ? <span className="serif-accent ml-2 font-normal text-mute">for {project.client}</span> : null}
            </h3>
          </div>
          <div className="label flex shrink-0 flex-col items-end gap-1 text-right text-mute sm:flex-row sm:gap-4">
            <span className="hidden md:inline">{project.category}</span>
            <span className="md:hidden">{project.category.split(" ")[0]}</span>
            <span className="text-dim">{project.year}</span>
          </div>
        </div>
      </button>
    </article>
  );
}
