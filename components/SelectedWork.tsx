"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects as realProjects, type Category, type Project } from "@/data/projects";
import { sampleProjects } from "@/data/sampleProjects";
import { siteConfig } from "@/data/siteConfig";
import { EmptyState } from "./EmptyState";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { LineReveal, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Editorial rhythm: a repeating 6-item pattern on a 12-col grid.
 *   [ 12 wide ]
 *   [ 7 ][ 5 ↓ offset ]
 *   [ 4 ][ 4 ↓ ][ 4 ]
 */
function slot(i: number, project: Project) {
  const format = project.format ?? "landscape";
  const narrow = format === "vertical" || format === "portrait" || format === "square";
  switch (i % 6) {
    case 0:
      return narrow
        ? { cls: "lg:col-span-6 lg:col-start-4", wide: false, sizes: "(max-width: 1024px) 100vw, 50vw" }
        : { cls: "lg:col-span-12", wide: true, sizes: "100vw" };
    case 1:
      return { cls: "lg:col-span-7", wide: false, sizes: "(max-width: 1024px) 100vw, 58vw" };
    case 2:
      return { cls: "lg:col-span-5 lg:mt-28", wide: false, sizes: "(max-width: 1024px) 100vw, 42vw" };
    case 4:
      return { cls: "lg:col-span-4 lg:mt-20", wide: false, sizes: "(max-width: 1024px) 50vw, 33vw" };
    default:
      return { cls: "lg:col-span-4", wide: false, sizes: "(max-width: 1024px) 50vw, 33vw" };
  }
}

export function SelectedWork() {
  const isSample = realProjects.length === 0 && siteConfig.previewProjects;
  const all = isSample ? sampleProjects : realProjects;

  const [filter, setFilter] = useState<Category | "All">("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const present = useMemo(() => Array.from(new Set(all.map((p) => p.category))), [all]);
  const visible = useMemo(() => (filter === "All" ? all : all.filter((p) => p.category === filter)), [all, filter]);

  const close = useCallback(() => setOpenIndex(null), []);
  const total = String(all.length).padStart(2, "0");

  return (
    <section id="work" aria-labelledby="work-title" className="pt-24 sm:pt-32 lg:pt-40">
      <div className="container-x">
        <Reveal y={10}>
          <SectionLabel index="02" title="Selected Work" note="TC 01:00:24:12" />
        </Reveal>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 id="work-title" className="display text-[clamp(3.25rem,11vw,10rem)] lg:col-span-8">
            <LineReveal
              lines={[
                <span key="a" className="flex items-start gap-3">
                  Selected
                  {all.length > 0 && (
                    <sup className="label mt-[0.6em] text-[0.7rem] font-normal tracking-[0.1em] text-mute sm:text-xs">({total})</sup>
                  )}
                </span>,
                <span key="b" className="serif-accent pl-[0.04em] font-normal">
                  work
                </span>,
              ]}
            />
          </h2>
          <Reveal delay={0.15} className="lg:col-span-4 lg:pb-4">
            <p className="max-w-sm leading-relaxed text-paper/70">
              Commercials, brand films, YouTube, social, music videos and cinematic stories. Different
              formats, the same attention to rhythm and detail.
            </p>
          </Reveal>
        </div>

        {all.length === 0 ? (
          <div className="mt-16 sm:mt-20">
            <EmptyState />
          </div>
        ) : (
          <>
            {isSample && (
              <p className="label mt-10 border border-dashed border-line-strong px-4 py-3 text-mute">
                Preview mode: sample tiles, not real work. Add projects in data/projects.ts and set
                previewProjects to false.
              </p>
            )}

            {present.length > 1 && (
              <Reveal delay={0.1} className="mt-12 sm:mt-16">
                <div
                  role="group"
                  aria-label="Filter projects by category"
                  className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
                >
                  {(["All", ...present] as const).map((c) => {
                    const active = filter === c;
                    const count = c === "All" ? all.length : all.filter((p) => p.category === c).length;
                    return (
                      <button
                        key={c}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setFilter(c)}
                        className={`label flex shrink-0 items-center gap-2 px-4 py-2.5 transition-colors duration-500 ease-cine ${
                          active ? "bg-paper text-ink" : "text-mute ring-1 ring-inset ring-line hover:text-paper hover:ring-line-strong"
                        }`}
                      >
                        {c}
                        <span className={active ? "text-ink/50" : "text-dim"}>{count}</span>
                      </button>
                    );
                  })}
                </div>
              </Reveal>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mt-10 grid grid-cols-1 gap-x-5 gap-y-14 sm:mt-12 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-24"
              >
                {visible.map((p, i) => {
                  const s = slot(i, p);
                  const globalIndex = all.indexOf(p);
                  return (
                    <Reveal
                      key={p.id}
                      delay={(i % 3) * 0.08}
                      className={`${s.wide || i % 6 === 0 ? "sm:col-span-2" : ""} ${s.cls}`}
                    >
                      <ProjectCard
                        project={p}
                        index={globalIndex}
                        wide={s.wide}
                        sizes={s.sizes}
                        isSample={isSample}
                        onOpen={() => setOpenIndex(globalIndex)}
                      />
                    </Reveal>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>

      <ProjectModal projects={all} index={openIndex} onClose={close} onNavigate={setOpenIndex} />
    </section>
  );
}
