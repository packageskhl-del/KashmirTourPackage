"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const initials = (name) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.8 3.6-4.9 6.7-4.9z" />
    </svg>
  );
}

function ReviewCard({ r }) {
  const [expanded, setExpanded] = useState(false);
  const long = r.text.length > 170;
  const Name = r.authorUrl ? "a" : "span";
  const nameProps = r.authorUrl ? { href: r.authorUrl, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-5 text-ink shadow-xl">
      <div className="flex items-center justify-between gap-3">
        {r.rating > 0 ? (
          <div className="flex text-gold" role="img" aria-label={`${r.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, s) => (
              <Star key={s} className={`size-4 ${s < r.rating ? "fill-current" : "text-line"}`} aria-hidden="true" />
            ))}
          </div>
        ) : (
          <span />
        )}
        {r.source === "Google" && (
          <a
            href={r.url || undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[0.6875rem] font-semibold text-muted hover:text-navy"
            aria-label={`View ${r.name}'s review on Google`}
          >
            <GoogleMark />
            Google
          </a>
        )}
      </div>

      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">
        <p className={expanded || !long ? "" : "line-clamp-4"}>“{r.text}”</p>
        {long && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-0.5 text-[0.8125rem] font-semibold text-blue hover:underline"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </blockquote>

      <figcaption className="mt-3 flex items-center gap-3 border-t border-line pt-3">
        {r.photo ? (
          // Author photos come from Google; next/image is not needed for a 40px avatar.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={r.photo}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="size-9 rounded-full object-cover"
          />
        ) : (
          <span className="grid size-9 place-items-center rounded-full bg-blue text-xs font-bold text-white">{initials(r.name)}</span>
        )}
        <span className="min-w-0">
          <Name {...nameProps} className="block truncate font-bold text-navy hover:underline">
            {r.name}
          </Name>
          {r.time && <span className="block text-xs text-muted">{r.time}</span>}
        </span>
      </figcaption>
    </figure>
  );
}

// Carousel for real reviews. Shows up to three at a time on desktop, one on mobile.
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
    <div
      className="relative px-6 sm:px-8 lg:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
    >
      <div className={`grid gap-5 ${count > 1 ? "md:grid-cols-2" : ""} ${count > 2 ? "lg:grid-cols-3" : ""} ${count === 1 ? "mx-auto max-w-xl" : ""}`}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((r, k) => (
            <motion.div
              key={`${r.id}-${(index + k) % count}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.45 }}
              className={`${k > 0 ? "hidden md:block" : ""} ${k > 1 ? "md:hidden lg:block" : ""}`}
            >
              <ReviewCard r={r} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Side arrows, vertically centred on the cards */}
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + count) % count)}
            className="absolute left-0 top-1/2 z-10 grid size-11 -translate-x-1/3 -translate-y-1/2 place-items-center rounded-full bg-gold text-navy-deep shadow-lg ring-4 ring-navy transition-transform hover:scale-105 sm:-translate-x-1/4"
            aria-label="Previous review"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % count)}
            className="absolute right-0 top-1/2 z-10 grid size-11 -translate-y-1/2 translate-x-1/3 place-items-center rounded-full bg-gold text-navy-deep shadow-lg ring-4 ring-navy transition-transform hover:scale-105 sm:translate-x-1/4"
            aria-label="Next review"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
