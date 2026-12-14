"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  as?: "div" | "li" | "p" | "span";
};

/** Fades and lifts its children into view once. Movement is skipped under reduced motion (see MotionProvider). */
export function Reveal({ delay = 0, y = 28, as = "div", children, ...rest }: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

type LineRevealProps = {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
};

/** Masked line-by-line headline reveal. */
export function LineReveal({
  lines,
  className,
  lineClassName = "",
  delay = 0,
  stagger = 0.1,
  immediate = false,
}: LineRevealProps) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.16em] -mb-[0.16em] ${lineClassName}`}>
          <motion.span
            className="block will-change-transform"
            initial={{ y: "105%" }}
            {...(immediate
              ? { animate: { y: "0%" } }
              : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
