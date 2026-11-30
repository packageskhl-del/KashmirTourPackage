import { Info, MapPin } from "lucide-react";
import { ITINERARY } from "@/lib/content";
import { tone } from "@/lib/tones";
import EnquireLink from "./EnquireLink";
import Reveal from "./Reveal";
import { WhatsAppIcon, WhatsAppLink } from "./ContactLinks";

// Alternating timeline on desktop, single rail on mobile. All content is in HTML.
export default function ItinerarySection() {
  return (
    <section id="itinerary" className="section-y relative isolate overflow-hidden bg-blue-soft/60" aria-labelledby="itinerary-title">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Sample Itinerary · 5 Nights / 6 Days</p>
          <h2 id="itinerary-title" className="h2 mt-3">
            Explore Kashmir in <span className="hl">6 Days</span>
          </h2>
          <p className="lede mx-auto mt-4">
            A balanced Kashmir tour covering Srinagar, Gulmarg and Pahalgam, the route most first-time travellers choose.
          </p>
        </Reveal>

        <ol className="no-scrollbar relative -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 md:mx-auto md:mt-12 md:block md:max-w-5xl md:overflow-visible md:px-0 md:pb-0">
          <span className="absolute bottom-4 top-4 hidden w-0.5 bg-blue/20 md:left-1/2 md:block md:-translate-x-1/2" aria-hidden="true" />
          {ITINERARY.map((d, i) => {
            const right = i % 2 === 1;
            const t = tone(i);
            return (
              <Reveal
                as="li"
                key={d.day}
                delay={0.05}
                className={`relative w-[85%] shrink-0 snap-start md:w-1/2 md:pb-8 md:last:pb-0 ${right ? "md:ml-auto md:pl-12" : "md:pr-12"}`}
              >
                <span
                  className={`absolute top-5 hidden size-10 place-items-center rounded-full ${t.icon} font-display text-sm font-extrabold ring-4 ring-white md:grid ${
                    right ? "md:-left-5" : "md:-right-5"
                  }`}
                  aria-hidden="true"
                >
                  {d.day}
                </span>
                <article className={`card card-hover relative h-full p-5 pt-6 ${t.card}`}>
                  <span className={`absolute inset-x-0 top-0 h-1.5 ${t.bar}`} aria-hidden="true" />
                  <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] ${t.label}`}>
                    <span className={`grid size-6 place-items-center rounded-full text-[0.6875rem] md:hidden ${t.icon}`} aria-hidden="true">{d.day}</span>
                    Day {d.day} – {d.label}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-extrabold text-navy">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {d.places.map((p) => (
                      <li key={p} className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${t.chip}`}>
                        <MapPin className="size-3" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ol>
        <p className="mt-1 text-center text-xs font-semibold text-muted md:hidden" aria-hidden="true">Swipe to see all 6 days →</p>

        <div className="mx-auto mt-10 max-w-3xl">
          <p className="flex gap-2.5 rounded-xl border border-gold/50 bg-white p-4 text-[0.8125rem] leading-relaxed text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <span>
              <strong className="text-navy">This is a sample itinerary.</strong> Final plans depend on package
              availability, weather, road conditions and your actual travel arrangements.
            </span>
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <EnquireLink
              interest="Kashmir 5 Nights / 6 Days Package"
              title="Quote for the 6-day itinerary"
              className="btn btn-accent min-h-12 px-6"
            >
              Get This Itinerary Quoted
            </EnquireLink>
            <WhatsAppLink
              location="itinerary"
              message="Hi Kashmir Holiday Lab, I'm interested in the 6-day sample Kashmir itinerary. Please share a quote."
              className="btn btn-whatsapp min-h-12 px-6"
            >
              <WhatsAppIcon className="size-4" />
              Ask on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
