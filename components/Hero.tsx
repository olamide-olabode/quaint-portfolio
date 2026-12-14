import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "./ui/Button";
import { LineReveal, Reveal } from "./ui/Reveal";
import { ReelFrame } from "./ReelFrame";

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative pt-28 sm:pt-32 lg:pt-36">
      <div className="container-x">
        {/* Slate row */}
        <Reveal y={12} className="label flex items-start justify-between gap-6 text-mute">
          <p className="max-w-[18rem] text-paper/80 sm:max-w-none">
            Independent Video Editor <span className="text-mute">&amp;</span> Visual Storyteller
          </p>
          <p className="hidden shrink-0 md:block">Scene 01 — Take 01</p>
        </Reveal>

        {/* Headline */}
        <h1 className="display mt-8 text-[clamp(3.6rem,17.5vw,6rem)] sm:mt-10 sm:text-[clamp(4rem,9vw,10rem)]">
          <LineReveal
            immediate
            delay={0.15}
            stagger={0.12}
            lines={[
              <span key="1">
                Crafting <br className="sm:hidden" />
                visuals.
              </span>,
              <span key="2" className="sm:pl-[10%] lg:pl-[16%]">
                Creating <br className="sm:hidden" />
                <span className="serif-accent pr-[0.06em] text-[1.08em] leading-[0.8]">impact.</span>
              </span>,
            ]}
          />
        </h1>

        {/* Lower composition */}
        <div className="mt-10 grid grid-cols-1 gap-12 sm:mt-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-10 lg:col-span-4">
            <Reveal delay={0.5}>
              <p className="max-w-[24rem] text-[1.0625rem] leading-relaxed text-paper/75 sm:text-lg">
                I turn ideas into compelling visual experiences through thoughtful editing, creative
                storytelling, and cinematic execution.
              </p>
            </Reveal>

            <Reveal delay={0.62} className="flex flex-col gap-3 xs:flex-row lg:flex-col">
              <Button href="#work" icon={<ArrowDown className="size-4" strokeWidth={1.75} />} className="xs:flex-1 lg:flex-none">
                Explore My Work
              </Button>
              <Button href="#contact" variant="line" className="xs:flex-1 lg:flex-none">
                Let&apos;s Work Together
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.35} y={40} className="-mx-5 sm:mx-0 lg:col-span-8">
            <ReelFrame />
          </Reveal>
        </div>

        {/* Caption under frame */}
        <Reveal
          delay={0.7}
          y={10}
          className="label mt-5 flex items-center justify-between gap-6 text-dim lg:ml-[calc(33.333%+0.833rem)]"
        >
          <span>{siteConfig.name}</span>
          <span className="hidden sm:inline">{siteConfig.reelLabel} · Selected cuts</span>
          <a href="#work" className="flex items-center gap-2 text-mute transition-colors hover:text-paper">
            Scroll <ArrowDown className="size-3" strokeWidth={1.5} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
