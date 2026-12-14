"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;
const noopSubscribe = () => () => {};

type DialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
  /** Extra key handling (e.g. arrow navigation). */
  onKeyDown?: (e: KeyboardEvent) => void;
  className?: string;
};

/**
 * Accessible modal shell: portal, focus trap, Esc to close,
 * scroll lock, focus return, cinematic fade/scale.
 */
export function Dialog({ open, onClose, label, children, onKeyDown, className = "" }: DialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  // Keep latest callbacks without re-running the open/close effect.
  const handlers = useRef({ onClose, onKeyDown });
  useEffect(() => {
    handlers.current = { onClose, onKeyDown };
  });

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    const prevPad = html.style.paddingRight;
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (scrollbar > 0) html.style.paddingRight = `${scrollbar}px`;

    const focusFirst = window.setTimeout(() => {
      const target = panelRef.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panelRef.current;
      target?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handlers.current.onClose();
        return;
      }
      if (e.key === "Tab" && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      handlers.current.onKeyDown?.(e);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(focusFirst);
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      html.style.paddingRight = prevPad;
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6 lg:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="absolute inset-0 bg-ink/90 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            className={`relative z-10 max-h-[100dvh] w-full overflow-y-auto overscroll-contain bg-coal outline-none sm:max-h-[calc(100dvh-3rem)] ${className}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.99 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <button
              type="button"
              onClick={onClose}
              data-autofocus
              className="label group fixed right-4 top-4 z-20 flex items-center gap-3 bg-ink/70 px-3 py-2.5 text-paper backdrop-blur-sm transition-colors hover:bg-ink sm:absolute sm:right-5 sm:top-5"
              aria-label="Close"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="size-4 transition-transform duration-500 ease-cine group-hover:rotate-90" strokeWidth={1.5} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
