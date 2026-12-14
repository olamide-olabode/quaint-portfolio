import { categories } from "@/data/projects";

/** Slow, quiet marquee of the disciplines. Paused under reduced motion. */
export function CategoryTicker() {
  const items = [...categories, ...categories];
  return (
    <div className="relative mt-24 overflow-hidden border-y border-line py-5 sm:mt-32 sm:py-6" aria-label="Disciplines">
      <ul className="sr-only">
        {categories.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <div className="marquee-track flex w-max items-center" aria-hidden="true">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {items.map((c, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span
                  className={`whitespace-nowrap px-6 text-[1.375rem] tracking-[-0.02em] sm:px-10 sm:text-[2rem] ${
                    i % 2 ? "serif-accent text-mute" : "font-semibold text-paper/85"
                  }`}
                >
                  {c}
                </span>
                <span className="size-1 rounded-full bg-rec/80" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent sm:w-32" />
    </div>
  );
}
