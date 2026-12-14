"use client";

import { useCallback } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Dialog } from "./ui/Dialog";
import { FramePlaceholder } from "./FramePlaceholder";
import { VideoPlayer } from "./VideoPlayer";

type ProjectModalProps = {
  projects: Project[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function ProjectModal({ projects, index, onClose, onNavigate }: ProjectModalProps) {
  const project = index !== null ? projects[index] : null;
  const count = projects.length;

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onNavigate((index + dir + count) % count);
    },
    [index, count, onNavigate]
  );

  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "IFRAME" || tag === "VIDEO") return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    },
    [go]
  );

  const format = project?.format ?? "landscape";
  const tall = format === "vertical" || format === "portrait" || format === "square";
  const mediaAspect =
    format === "vertical" ? "aspect-[9/16]" : format === "portrait" ? "aspect-[4/5]" : format === "square" ? "aspect-square" : format === "cinema" ? "aspect-[2.39/1]" : "aspect-video";

  return (
    <Dialog
      open={project !== null}
      onClose={onClose}
      label={project ? `${project.title} — project details` : "Project details"}
      onKeyDown={onKeyDown}
      className="max-w-6xl"
    >
      {project && (
        <div key={project.id}>
          {/* Media */}
          <div className={`relative bg-ink ${tall ? "flex justify-center py-0 sm:py-10" : ""}`}>
            <div
              className={`relative w-full ${mediaAspect} ${
                tall ? "max-h-[70dvh] w-auto max-w-full sm:max-h-[72dvh]" : ""
              }`}
              style={tall ? { height: "min(72dvh, 900px)" } : undefined}
            >
              {project.video ? (
                <VideoPlayer
                  src={project.video}
                  title={project.title}
                  poster={project.thumbnail}
                  className="absolute inset-0"
                />
              ) : (
                <>
                  {project.thumbnail ? (
                    <Image src={project.thumbnail} alt={project.title} fill sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover" />
                  ) : (
                    <FramePlaceholder index={String(index! + 1).padStart(2, "0")} />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="label bg-ink/70 px-4 py-2.5 text-mute backdrop-blur-sm">Video coming soon</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            <div className="lg:col-span-7">
              <p className="label text-mute">
                <span className="text-paper">{String(index! + 1).padStart(2, "0")}</span>
                <span className="mx-2 text-dim">/</span>
                {String(count).padStart(2, "0")}
                <span className="mx-3 text-dim">—</span>
                {project.category}
              </p>
              <h2 className="display mt-5 text-[clamp(2.25rem,6vw,4.5rem)]">{project.title}</h2>
              <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-paper/75">{project.description}</p>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 self-end border-t border-line pt-6 lg:col-span-5 lg:grid-cols-1 lg:border-t-0 lg:pt-0">
              {[
                ["My role", project.role],
                ["Category", project.category],
                ["Year", project.year],
                ...(project.client ? [["Client", project.client]] : []),
              ].map(([k, v]) => (
                <div key={k} className="lg:grid lg:grid-cols-[8rem_1fr] lg:items-baseline lg:border-b lg:border-line lg:pb-4">
                  <dt className="label text-dim">{k}</dt>
                  <dd className="mt-1.5 font-medium lg:mt-0">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {count > 1 && (
            <div className="grid grid-cols-2 border-t border-line">
              <button
                type="button"
                onClick={() => go(-1)}
                className="group flex items-center gap-4 p-6 text-left transition-colors hover:bg-coal-2 sm:p-8"
              >
                <ArrowLeft className="size-4 shrink-0 transition-transform duration-500 ease-cine group-hover:-translate-x-1" strokeWidth={1.5} />
                <span className="min-w-0">
                  <span className="label block text-dim">Previous</span>
                  <span className="mt-1 block truncate font-semibold">{projects[(index! - 1 + count) % count].title}</span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="group flex items-center justify-end gap-4 border-l border-line p-6 text-right transition-colors hover:bg-coal-2 sm:p-8"
              >
                <span className="min-w-0">
                  <span className="label block text-dim">Next</span>
                  <span className="mt-1 block truncate font-semibold">{projects[(index! + 1) % count].title}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 transition-transform duration-500 ease-cine group-hover:translate-x-1" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </div>
      )}
    </Dialog>
  );
}
