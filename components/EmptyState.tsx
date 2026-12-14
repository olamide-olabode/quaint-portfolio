import { categories } from "@/data/projects";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { FramePlaceholder } from "./FramePlaceholder";

/**
 * Shown while `data/projects.ts` is empty — a calm "contact sheet"
 * of reserved slots, one per discipline. No fake work.
 */
export function EmptyState() {
  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
      <Reveal className="flex flex-col justify-between gap-10 lg:col-span-4">
        <div>
          <p className="label flex items-center gap-2.5 text-mute">
            <span className="blink size-1.5 rounded-full bg-rec" aria-hidden="true" />
            Now editing
          </p>
          <h3 className="display mt-6 text-[clamp(2.5rem,5vw,4rem)]">
            Reel in <span className="serif-accent">progress.</span>
          </h3>
          <p className="mt-6 max-w-sm leading-relaxed text-paper/70">
            New work is being cut and will appear here soon. In the meantime, I&apos;m happy to share a
            private reel. Just ask.
          </p>
        </div>
        <Button href="#contact" variant="line" className="self-start">
          Request a private reel
        </Button>
      </Reveal>

      <ol className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:col-span-8 lg:grid-cols-3 lg:gap-y-10">
        {categories.map((c, i) => (
          <Reveal as="li" key={c} delay={0.06 * i} className={i % 3 === 1 ? "lg:mt-12" : ""}>
            <div className="relative aspect-[4/5] overflow-hidden bg-coal sm:aspect-[4/3] lg:aspect-[4/5]">
              <FramePlaceholder index={String(i + 1).padStart(2, "0")} />
              <span className="label absolute right-[7%] top-[8%] text-dim">Coming soon</span>
            </div>
            <div className="mt-3 flex items-baseline gap-3 border-t border-line pt-3">
              <span className="label text-dim">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[0.9375rem] font-semibold tracking-[-0.015em] text-paper/85 sm:text-base">{c}</span>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
