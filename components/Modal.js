"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const noopSubscribe = () => () => {};
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea,[tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog: Escape and backdrop close it, focus is trapped inside and
 * returned to the opener, and the page behind does not scroll.
 * `variant="drawer"` slides in from the right on large screens.
 */
export default function Modal({ open, onClose, labelledBy, variant = "center", children }) {
  const panel = useRef(null);
  const opener = useRef(null);
  // true only in the browser after hydration, so the portal never mismatches SSR
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t = setTimeout(() => {
      const first = panel.current?.querySelector("[data-autofocus]") || panel.current?.querySelector(FOCUSABLE);
      first?.focus({ preventScroll: true });
    }, 60);

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      if (opener.current instanceof HTMLElement) opener.current.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!mounted) return null;

  const drawer = variant === "drawer";

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className={`fixed inset-0 z-[60] flex ${drawer ? "items-center justify-center p-4 sm:p-6 lg:items-stretch lg:justify-end lg:p-0" : "items-center justify-center p-4 sm:p-6"}`}>
          <motion.div
            className="absolute inset-0 bg-navy-deep/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={`relative flex max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-3rem)] w-full flex-col overflow-hidden bg-white shadow-2xl ${
              drawer
                ? "max-w-lg rounded-3xl lg:max-h-none lg:max-w-xl lg:rounded-none lg:rounded-l-3xl"
                : "max-w-lg rounded-3xl"
            }`}
            initial={drawer ? { x: 0, y: 40, opacity: 0 } : { y: 30, opacity: 0, scale: 0.98 }}
            animate={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            exit={drawer ? { y: 40, opacity: 0 } : { y: 20, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", damping: 30, stiffness: 320 }}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-navy shadow-sm ring-1 ring-line transition-colors hover:bg-light"
              aria-label="Close"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="overflow-y-auto overscroll-contain">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
