import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { LineReveal, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="pt-32 sm:pt-40 lg:pt-56">
      <div className="container-x">
        <Reveal y={10}>
          <SectionLabel index="04" title="Services" note="TC 01:03:40:17" />
        </Reveal>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 id="services-title" className="display text-[clamp(3.25rem,10vw,9rem)] lg:col-span-7">
            <LineReveal lines={["What I", <span key="b" className="serif-accent font-normal">do.</span>]} />
          </h2>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:pb-4">
            <p className="max-w-sm leading-relaxed text-paper/70">
              From a single social cut to a full brand campaign, I shape the footage so the story lands.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 border-t border-line sm:mt-20">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.04 * i}>
              <a
                href="#contact"
                className="group relative grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 gap-y-3 border-b border-line py-7 sm:grid-cols-[4rem_1fr_auto] sm:py-9 lg:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] lg:items-center lg:gap-x-10 lg:py-10"
              >
                {/* Accent sweep */}
                <span
                  className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-rec transition-transform duration-[900ms] ease-cine group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="label pt-2 text-dim lg:pt-0">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[1.625rem] font-extrabold leading-[1.05] tracking-[-0.035em] transition-transform duration-700 ease-cine sm:text-[2.25rem] lg:text-[2.75rem] lg:group-hover:translate-x-3">
                  {s.title}
                </h3>
                <ArrowUpRight
                  className="mt-2 size-5 text-dim transition-all duration-700 ease-cine group-hover:rotate-45 group-hover:text-paper lg:order-last lg:mt-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div className="col-start-2 col-end-4 lg:col-start-auto lg:col-end-auto">
                  <p className="max-w-md leading-relaxed text-paper/65 transition-colors duration-500 group-hover:text-paper/90">
                    {s.description}
                  </p>
                  {s.tags && (
                    <p className="label mt-3 hidden text-dim sm:block">{s.tags.join("  ·  ")}</p>
                  )}
                </div>
              </a>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
