"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Button } from "./ui/Button";
import { LineReveal, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pt-32 sm:pt-40 lg:pt-56">
      <div className="container-x">
        <Reveal y={10}>
          <SectionLabel index="05" title="Contact" note="TC 01:04:59:23" />
        </Reveal>

        <p className="label mt-10 text-mute sm:mt-14">Have something in mind?</p>
        <h2 id="contact-title" className="display mt-5 text-[clamp(3rem,11.5vw,11rem)]">
          <LineReveal
            lines={[
              "Let's create",
              <span key="b">
                something <span className="serif-accent font-normal text-paper">great.</span>
              </span>,
            ]}
          />
        </h2>

        <div className="mt-14 grid gap-14 sm:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-paper/75 sm:text-lg">
              Whether it&apos;s a brand project, a creative collaboration, or an idea you&apos;re excited
              about, I&apos;d love to hear from you.
            </p>
            <div className="mt-10 flex flex-col gap-3 xs:flex-row">
              <Button href={`mailto:${siteConfig.email}?subject=New%20project%20enquiry`} icon={<Mail className="size-4" strokeWidth={1.75} />}>
                Start a project
              </Button>
              <button
                type="button"
                onClick={copy}
                className="label flex items-center justify-center gap-2.5 px-5 py-4 text-mute ring-1 ring-inset ring-line transition-colors duration-500 hover:text-paper hover:ring-line-strong"
                aria-live="polite"
              >
                {copied ? <Check className="size-3.5 text-rec" strokeWidth={2} /> : <Copy className="size-3.5" strokeWidth={1.5} />}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <p className="label text-dim">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="group mt-3 inline-flex max-w-full items-start gap-3 break-all text-[clamp(1.5rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em]"
              >
                <span className="link-underline pb-1">{siteConfig.email}</span>
                <ArrowUpRight className="mt-[0.15em] size-[0.7em] shrink-0 text-mute transition-all duration-700 ease-cine group-hover:rotate-45 group-hover:text-rec" strokeWidth={1.5} />
              </a>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="label mt-14 text-dim">Elsewhere</p>
              <ul className="mt-4 border-t border-line">
                {siteConfig.socials.map((s) => (
                  <li key={s.label} className="border-b border-line">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-4 sm:py-5"
                    >
                      <span className="text-lg font-semibold tracking-[-0.02em] transition-transform duration-700 ease-cine group-hover:translate-x-2 sm:text-xl">
                        {s.label}
                      </span>
                      <span className="flex items-center gap-4">
                        {s.handle && <span className="label hidden text-dim sm:inline">{s.handle}</span>}
                        <ArrowUpRight className="size-4 text-dim transition-all duration-700 ease-cine group-hover:rotate-45 group-hover:text-paper" strokeWidth={1.5} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
