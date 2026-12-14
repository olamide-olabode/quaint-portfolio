"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { displayName, siteConfig } from "@/data/siteConfig";

const noopSubscribe = () => () => {};

export function Footer() {
  // Read on the client so the year never goes stale in a prerendered page.
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => null
  );

  return (
    <footer className="mt-32 sm:mt-44">
      <div className="container-x">
        {/* Oversized wordmark */}
        <a
          href="#top"
          className="display block overflow-hidden whitespace-nowrap border-t border-line pt-10 text-[clamp(3rem,13.5vw,15rem)] leading-[0.82] text-paper/[0.92] transition-colors duration-700 hover:text-paper"
          aria-label={`${displayName}, back to top`}
        >
          {displayName}
          <span className="text-rec">.</span>
        </a>

        <div className="label mt-10 flex flex-col gap-8 border-t border-line py-8 text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year ?? ""} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {siteConfig.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline transition-colors hover:text-paper">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className="group flex items-center gap-2 transition-colors hover:text-paper">
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-500 ease-cine group-hover:-translate-y-1" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
