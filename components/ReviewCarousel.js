"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from "lucide-react";

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

// Carousel for verified reviews. Shows up to three at a time on desktop.
export default function ReviewCarousel({ reviews }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = reviews.length;

  useEffect(() => {
    if (reduce || paused || count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => clearInterval(t);
  }, [reduce, paused, count]);

  const visible = Array.from({ length: Math.min(3, count) }, (_, k) => reviews[(index + k) % count]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((r, k) => (
            <motion.figure
              key={`${r.name}-${(index + k) % count}`}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className={`flex flex-col rounded-2xl bg-white p-6 text-ink ${k > 0 ? "hidden md:flex" : ""} ${k > 1 ? "md:hidden lg:flex" : ""}`}
            >
              {r.rating ? (
                <div className="flex text-gold" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
              ) : null}
              <blockquote className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-ink">“{r.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <span className="grid size-10 place-items-center rounded-full bg-blue text-sm font-bold text-white">{initials(r.name)}</span>
                <span className="min-w-0">
                  <span className="block font-bold text-navy">{r.name}</span>
                  <span className="block text-xs text-muted">{r.trip}</span>
                </span>
                {r.source && (
                  <span className="ml-auto inline-flex items-center gap-1 text-[0.6875rem] font-semibold text-[#1f9d55]">
                    <BadgeCheck className="size-3.5" aria-hidden="true" />
                    {r.source}
                  </span>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>

      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + count) % count)}
            className="grid size-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 hover:bg-white/20"
            aria-label="Previous review"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="flex gap-1.5">
            {reviews.map((r, i) => (
              <button
                key={r.name + i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-2 bg-white/30"}`}
                aria-label={`Show review ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % count)}
            className="grid size-11 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 hover:bg-white/20"
            aria-label="Next review"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
