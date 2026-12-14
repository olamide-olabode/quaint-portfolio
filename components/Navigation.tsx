"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { displayName, navLinks, siteConfig } from "@/data/siteConfig";

const EASE = [0.22, 1, 0.36, 1] as const;

function Availability({ className = "" }: { className?: string }) {
  if (!siteConfig.available) return null;
  return (
    <span className={`label inline-flex items-center gap-2.5 text-mute ${className}`}>
      <span className="pulse-dot size-1.5 rounded-full bg-rec" aria-hidden="true" />
      {siteConfig.availabilityText}
    </span>
  );
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-cine ${
        scrolled && !open
          ? "border-b border-line bg-ink/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between md:h-[4.5rem]" aria-label="Primary">
        <a
          href="#top"
          className="relative z-10 flex items-baseline gap-2 text-[0.9375rem] font-extrabold tracking-[-0.03em]"
          onClick={() => setOpen(false)}
        >
          {displayName}
          <span className="serif-accent text-[1.05rem] font-normal text-mute">Editor</span>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          <Availability className="hidden lg:inline-flex" />
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="link-underline pb-0.5 text-[0.875rem] font-medium text-paper/80 transition-colors duration-300 hover:text-paper"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="label relative z-10 -mr-2 flex items-center gap-3 px-2 py-3 text-paper md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="relative block h-2 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 h-px w-full bg-paper transition-transform duration-500 ease-cine ${
                open ? "top-1 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-px w-full bg-paper transition-transform duration-500 ease-cine ${
                open ? "top-1 -rotate-45" : "top-2"
              }`}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 flex flex-col bg-ink md:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="container-x flex flex-1 flex-col justify-between pb-10 pt-28">
              <ul className="flex flex-col">
                {navLinks.map((l, i) => (
                  <li key={l.href} className="overflow-hidden border-b border-line">
                    <motion.a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="display flex items-baseline justify-between py-4 text-[clamp(2.75rem,13vw,4.5rem)]"
                      initial={reduce ? false : { y: "100%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
                    >
                      {l.label}
                      <span className="label text-mute">0{i + 1}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <motion.div
                className="flex flex-col gap-6"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.45 }}
              >
                <Availability />
                <a href={`mailto:${siteConfig.email}`} className="text-lg font-semibold">
                  {siteConfig.email}
                </a>
                <ul className="label flex flex-wrap gap-x-6 gap-y-3 text-mute">
                  {siteConfig.socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
