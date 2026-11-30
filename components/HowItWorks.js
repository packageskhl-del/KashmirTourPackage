import { BadgeCheck, FileText, Send } from "lucide-react";
import { HOW_IT_WORKS } from "@/lib/content";
import { tone } from "@/lib/tones";
import EnquireLink from "./EnquireLink";
import Reveal from "./Reveal";

const ICONS = [Send, FileText, BadgeCheck];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-y bg-white" aria-labelledby="how-title">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-gold">How It Works</p>
          <h2 id="how-title" className="h2 mt-3">
            Your Kashmir Holiday in <span className="hl">3 Simple Steps</span>
          </h2>
        </Reveal>

        {/* Mobile: swipeable cards. Desktop: three cards in a row. */}
        <ol className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {HOW_IT_WORKS.map((s, i) => {
            const Icon = ICONS[i];
            const t = tone(i);
            return (
              <Reveal
                as="li"
                key={s.step}
                delay={i * 0.1}
                className={`card card-hover relative w-[82%] shrink-0 snap-start p-6 pt-8 text-center md:w-auto ${t.card}`}
              >
                <span className={`absolute inset-x-0 top-0 h-1.5 ${t.bar}`} aria-hidden="true" />
                <span className={`absolute right-4 top-4 font-display text-4xl font-extrabold leading-none opacity-20 ${t.label}`} aria-hidden="true">
                  {s.step}
                </span>
                <span className={`mx-auto grid size-16 place-items-center rounded-2xl shadow-lg ${t.icon}`}>
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <p className={`mt-5 text-xs font-bold uppercase tracking-[0.14em] ${t.label}`}>Step {s.step}</p>
                <h3 className="font-display mt-1 text-lg font-extrabold text-navy">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            );
          })}
        </ol>
        <p className="mt-1 text-center text-xs font-semibold text-muted md:hidden" aria-hidden="true">
          Swipe to see all 3 steps →
        </p>

        <div className="mt-10 text-center md:mt-12">
          <EnquireLink className="btn btn-accent min-h-12 px-7">Send Your Enquiry Now</EnquireLink>
        </div>
      </div>
    </section>
  );
}
