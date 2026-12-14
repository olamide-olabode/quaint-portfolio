import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { LineReveal, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pt-32 sm:pt-40 lg:pt-56">
      <div className="container-x">
        <Reveal y={10}>
          <SectionLabel index="03" title="About" note="TC 01:02:11:08" />
        </Reveal>

        <h2 id="about-title" className="display mt-10 text-[clamp(3.25rem,10.5vw,10rem)] sm:mt-14">
          <LineReveal
            lines={[
              "More Than",
              <span key="b" className="lg:pl-[30%]">
                Just <span className="serif-accent font-normal">Editing.</span>
              </span>,
            ]}
          />
        </h2>

        <div className="mt-16 grid gap-14 sm:mt-20 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Portrait — offset, framed like a still */}
          <Reveal y={40} className="lg:col-span-5">
            <figure>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden bg-coal lg:mx-0 lg:max-w-none">
                {siteConfig.portrait ? (
                  <Image
                    src={siteConfig.portrait}
                    alt={`Portrait of ${siteConfig.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover grayscale-[0.2]"
                    style={{ objectPosition: siteConfig.portraitPosition }}
                  />
                ) : (
                  <div className="frame-surface absolute inset-0" aria-hidden="true">
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(38% 30% at 50% 38%, rgb(237 234 228 / 0.08), transparent 70%), radial-gradient(70% 45% at 50% 100%, rgb(237 234 228 / 0.05), transparent 70%)",
                      }}
                    />
                    {/* Framing guides: eye line + headroom */}
                    <div className="absolute inset-x-[10%] top-[33%] h-px bg-line" />
                    <div className="absolute inset-y-[10%] left-1/2 w-px bg-line/60" />
                    <div className="viewfinder [--vf-color:rgb(237_234_228/0.35)]" />
                    <span className="label absolute left-[9%] top-[7%] text-dim">Portrait</span>
                    <span className="label absolute bottom-[7%] right-[9%] text-dim">4:5</span>
                  </div>
                )}
              </div>
              <figcaption className="label mt-4 flex justify-between text-dim">
                <span>{siteConfig.name}</span>
                <span>{siteConfig.location}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Text */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="text-[1.375rem] font-semibold leading-[1.35] tracking-[-0.02em] text-paper sm:text-[1.75rem]">
                I&apos;m a video editor passionate about transforming raw footage into meaningful visual
                experiences.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-[1.0625rem] leading-relaxed text-paper/70">
                From fast-paced digital content to cinematic brand films, I approach every project with a
                focus on storytelling, rhythm, detail, and emotion.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <blockquote className="relative mt-14 border-l border-rec/70 pl-6 sm:pl-8">
                <p className="serif-accent text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] text-paper">
                  My goal is simple: create videos that don&apos;t just look good, but leave an impression.
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-16">
                <p className="label text-dim">Philosophy</p>
                <ul className="mt-5 grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
                  {["Story", "Rhythm", "Detail", "Emotion"].map((w, i) => (
                    <li key={w} className="bg-ink py-5 pr-4">
                      <span className="label text-dim">0{i + 1}</span>
                      <span className="mt-2 block text-lg font-bold tracking-[-0.02em]">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-14">
                {siteConfig.details.map((d) => (
                  <div key={d.label} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-line py-4 last:border-b sm:grid-cols-[10rem_1fr]">
                    <dt className="label text-dim">{d.label}</dt>
                    <dd className="text-paper/85">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
