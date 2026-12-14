"use client";

import { MotionConfig } from "motion/react";

/**
 * Respects the OS "reduce motion" setting site-wide: transform/layout
 * animations are skipped, so content appears in place without movement.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
