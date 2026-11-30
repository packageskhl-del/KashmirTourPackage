import { Compass, Heart, Package, Snowflake } from "lucide-react";
import { KEYWORD_GROUPS } from "@/lib/content";
import Reveal from "./Reveal";

const ICONS = [Package, Heart, Snowflake, Compass];

// Visible, grouped keyword links to real sections of the page (no hidden text).
export default function SEOKeywords() {
  return (
    <section id="popular-searches" className="section-y bg-light" aria-labelledby="searches-title">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Plan Your Trip</p>
          <h2 id="searches-title" className="h2 mt-3">
            Popular Kashmir Tour Packages and <span className="hl">Travel Searches</span>
          </h2>
          <p className="lede mx-auto mt-4">
            Looking for the best Kashmir tour packages? Whether you are comparing Kashmir holiday packages for a family,
            planning a honeymoon or checking the Kashmir tour package price for winter, start with one of these.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEYWORD_GROUPS.map((g, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={g.title} delay={i * 0.05} className="card p-5">
                <span className="grid size-10 place-items-center rounded-xl bg-blue-soft text-blue">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-4 font-extrabold text-navy">{g.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{g.text}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="inline-flex min-h-8 items-center rounded-full bg-light px-3 text-xs font-semibold text-navy ring-1 ring-line transition-colors hover:bg-blue hover:text-white hover:ring-blue"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
