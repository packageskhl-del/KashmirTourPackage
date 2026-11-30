"use client";

import { useCallback, useState } from "react";
import { BedDouble, CarFront, Clock, Info, MapPin, Route, Utensils } from "lucide-react";
import { openQuote } from "@/lib/prefill";
import Modal from "./Modal";
import { WhatsAppIcon, WhatsAppLink } from "./ContactLinks";

// "View Itinerary" button + drawer for one package. Receives plain package data.
export default function ItineraryDrawer({ pkg, className = "" }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const titleId = `itinerary-${pkg.id}-title`;

  const facts = [
    { icon: Clock, label: "Duration", value: pkg.duration || "Flexible, planned around your dates" },
    { icon: BedDouble, label: "Stay", value: pkg.hotel || "Shared with your quote" },
    { icon: Utensils, label: "Meals", value: pkg.meals || "Meal plan as per your quote" },
    { icon: CarFront, label: "Transport", value: pkg.transport || "Shared with your quote" },
  ];

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} aria-haspopup="dialog">
        <Route className="size-4" aria-hidden="true" />
        View Itinerary
      </button>

      <Modal open={open} onClose={close} labelledBy={titleId} variant="drawer">
        <div className="bg-navy px-6 pb-6 pt-8 text-white sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{pkg.category}</p>
          <h2 id={titleId} className="font-display mt-1.5 pr-10 text-2xl font-extrabold leading-tight">
            {pkg.name}
          </h2>
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/80">
            <MapPin className="size-4 text-gold" aria-hidden="true" />
            {pkg.route.join(" → ")}
          </p>
        </div>

        <div className="space-y-7 px-6 py-6 sm:px-8">
          <p className="text-[0.9375rem] leading-relaxed text-muted">{pkg.description}</p>

          <dl className="grid gap-3 sm:grid-cols-2">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3 rounded-xl bg-light p-3">
                <Icon className="mt-0.5 size-4 shrink-0 text-blue" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-muted">{label}</dt>
                  <dd className="text-sm font-semibold text-navy">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          {pkg.itinerary ? (
            <div>
              <h3 className="font-display text-lg font-extrabold text-navy">Sample day-wise itinerary</h3>
              <ol className="relative mt-4 space-y-5 border-l-2 border-blue-soft pl-6">
                {pkg.itinerary.map((d) => (
                  <li key={d.day} className="relative">
                    <span className="absolute -left-[2.15rem] top-0 grid size-7 place-items-center rounded-full bg-blue text-[0.6875rem] font-bold text-white ring-4 ring-white">
                      {d.day}
                    </span>
                    <p className="text-xs font-bold uppercase tracking-wide text-blue">Day {d.day}</p>
                    <p className="font-semibold text-navy">{d.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{d.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div>
              <h3 className="font-display text-lg font-extrabold text-navy">Suggested highlights</h3>
              <ul className="mt-3 space-y-2.5">
                {pkg.plan?.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-ink">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">A detailed day-wise itinerary is shared with your quote.</p>
            </div>
          )}

          <p className="flex gap-2.5 rounded-xl border border-gold/50 bg-gold-soft p-3.5 text-xs leading-relaxed text-ink">
            <Info className="mt-0.5 size-4 shrink-0 text-gold-deep" aria-hidden="true" />
            Sample plan only. Final itineraries depend on availability, weather, road conditions and your travel
            arrangements. Flights are not included unless stated in your quote.
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              className="btn btn-accent w-full"
              onClick={() => {
                setOpen(false);
                setTimeout(() => openQuote({ interest: pkg.name, title: `Quote for ${pkg.name}` }), 250);
              }}
            >
              Get Free Quote
            </button>
            <WhatsAppLink
              location={`itinerary_${pkg.id}`}
              message={`Hi Kashmir Holiday Lab, please share a quote for the ${pkg.name}.`}
              className="btn btn-whatsapp w-full"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp Enquiry
            </WhatsAppLink>
          </div>
        </div>
      </Modal>
    </>
  );
}
