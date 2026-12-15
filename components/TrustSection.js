import { BadgeCheck, CarFront, ClipboardCheck, MapPinned, Route, UserRound } from "lucide-react";
import { ADDRESS_LINE, BUSINESS, CLAIMS } from "@/lib/site";
import { tone } from "@/lib/tones";
import GoogleBadge from "./GoogleBadge";
import EnquireLink from "./EnquireLink";
import Reveal from "./Reveal";

// Plain, verifiable facts about the business only (no ratings or promises here).
export default function TrustSection() {
  const points = [
    { icon: UserRound, title: "Who we are", text: `${BUSINESS.legalName} is a tour and travel agency owned by ${BUSINESS.owner}.` },
    { icon: MapPinned, title: "Office in Srinagar", text: ADDRESS_LINE },
    { icon: BadgeCheck, title: "Licensed by J&K Tourism", text: `J&K Tourism Department Licence No. ${BUSINESS.licenceNo}.` },
    { icon: Route, title: "Kashmir tour packages", text: "Trips covering Srinagar, Gulmarg, Pahalgam, Sonamarg and other parts of the valley." },
    { icon: CarFront, title: "Hotels, houseboats & cabs", text: "We book your hotel or houseboat and a private cab for transfers and sightseeing." },
    {
      icon: ClipboardCheck,
      title: "How booking works",
      text: "Send an enquiry, receive a written quote and itinerary, and confirm the booking only when you are ready.",
    },
  ];

  return (
    <section id="about" className="section-y relative isolate overflow-hidden bg-light" aria-labelledby="trust-title">
      <div className="absolute -left-40 top-10 -z-10 size-96 rounded-full bg-[radial-gradient(circle,rgb(36_107_145/0.14),transparent_70%)]" aria-hidden="true" />
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="eyebrow eyebrow-gold">About Kashmir Holiday Lab</p>
          <h2 id="trust-title" className="h2 mt-3">
            About <span className="hl">Kashmir Holiday Lab Tour &amp; Travels</span>
          </h2>
          <p className="lede mt-4">
            {BUSINESS.legalName} is a Srinagar-based tour and travel agency, licensed by the J&amp;K Tourism Department
            (Licence No. {BUSINESS.licenceNo}). We plan Kashmir tour packages and arrange hotels, houseboats, cabs and
            sightseeing for travellers visiting the valley.
          </p>

          <div className="mt-7 max-w-md">
            <GoogleBadge variant="card" />
          </div>

          {CLAIMS.happyGuests && (
            <p className="mt-5 font-display text-2xl font-extrabold text-navy">
              {CLAIMS.happyGuests} <span className="text-base font-semibold text-muted">happy travellers</span>
            </p>
          )}

          <EnquireLink className="btn btn-navy mt-7 px-6">Plan My Kashmir Trip</EnquireLink>
        </Reveal>

        <div className="min-w-0">
        <ul className="no-scrollbar -mx-4 flex min-w-0 snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0">
          {points.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={(i % 2) * 0.06} className={`card card-hover relative w-[80%] shrink-0 snap-start p-5 pt-6 sm:w-auto ${tone(i).card}`}>
              <span className={`absolute inset-x-0 top-0 h-1.5 ${tone(i).bar}`} aria-hidden="true" />
              <span className={`grid size-11 place-items-center rounded-xl shadow-md ${tone(i).icon}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display mt-4 font-bold text-navy">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
        <p className="mt-1 text-center text-xs font-semibold text-muted sm:hidden" aria-hidden="true">Swipe to see more →</p>
        </div>
      </div>
    </section>
  );
}
