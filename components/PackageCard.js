import { BedDouble, CalendarDays, CarFront, Camera, MapPin, Utensils } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import EnquireLink from "./EnquireLink";
import ItineraryDrawer from "./ItineraryDrawer";
import { WhatsAppIcon, WhatsAppLink } from "./ContactLinks";

const BADGE = {
  winter: "bg-blue text-white",
  rose: "bg-accent text-white",
  lake: "bg-navy text-white",
  meadow: "bg-[#2f7d57] text-white",
  gold: "bg-gold text-navy-deep",
};

/** Reusable package card. All fields come from lib/packages.js. */
export default function PackageCard({ pkg }) {
  const inclusions = [
    { icon: BedDouble, label: "Hotel", value: pkg.hotel },
    { icon: Utensils, label: "Meals", value: pkg.meals },
    { icon: CarFront, label: "Cab", value: pkg.transport },
    { icon: Camera, label: "Sightseeing", value: pkg.sightseeing },
  ];

  return (
    <article id={`package-${pkg.id}`} className="card card-hover group flex w-full scroll-mt-28 flex-col">
      <div className="relative overflow-hidden">
        {/* PACKAGE IMAGE: {pkg.image} (16:10) */}
        <div className="transition-transform duration-700 group-hover:scale-105">
          <ImagePlaceholder
            src={pkg.image}
            alt={pkg.alt}
            tone={pkg.tone}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="aspect-[16/10]"
          />
        </div>
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          <span className={`rounded-full px-2.5 py-1 text-[0.6875rem] font-bold shadow-sm ${BADGE[pkg.tone] || BADGE.lake}`}>
            {pkg.category}
          </span>
          <span className="rounded-full bg-white/95 px-2.5 py-1 text-[0.6875rem] font-bold text-navy shadow-sm">
            Customizable
          </span>
        </div>
        <p className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-navy-deep/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          <CalendarDays className="size-3.5 text-gold" aria-hidden="true" />
          {pkg.duration || "Flexible duration"}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-base font-extrabold leading-snug text-navy">{pkg.name}</h3>
        <p className="mt-1 flex items-start gap-1.5 text-xs font-semibold text-blue">
          <MapPin className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          <span className="line-clamp-1">{pkg.route.join(" → ")}</span>
        </p>
        <p className="mt-2 line-clamp-2 text-[0.8125rem] leading-relaxed text-muted">{pkg.description}</p>

        {/* Compact inclusion chips; full details are in the itinerary drawer */}
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {inclusions.map(({ icon: Icon, label, value }) => (
            <li
              key={label}
              className="inline-flex items-center gap-1 rounded-md bg-light px-2 py-1 text-[0.6875rem] font-semibold text-navy"
              title={value || "As per quote"}
            >
              <Icon className="size-3.5 shrink-0 text-blue" aria-hidden="true" />
              {label}
              <span className="sr-only">: {value || "As per quote"}</span>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-dashed border-line pt-3">
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">Starting from</p>
            {pkg.price ? (
              <p className="font-display text-xl font-extrabold text-navy">
                {pkg.oldPrice && <s className="mr-1.5 text-sm font-semibold text-muted">{pkg.oldPrice}</s>}
                {pkg.price}
                <span className="text-xs font-semibold text-muted"> / person</span>
              </p>
            ) : (
              <p className="font-display text-base font-extrabold text-navy">Price on request</p>
            )}
          </div>
          <ItineraryDrawer
            pkg={pkg}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-bold text-blue hover:bg-blue-soft"
          />
        </div>

        <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
          <EnquireLink interest={pkg.name} title={`Quote for ${pkg.name}`} className="btn btn-accent min-h-10 px-3">
            Get Free Quote
          </EnquireLink>
          <WhatsAppLink
            location={`package_${pkg.id}`}
            message={`Hi Kashmir Holiday Lab, please share details and a quote for the ${pkg.name}.`}
            className="btn btn-whatsapp min-h-10 px-3.5"
            aria-label={`Ask about the ${pkg.name} on WhatsApp`}
          >
            <WhatsAppIcon className="size-5" />
          </WhatsAppLink>
        </div>
      </div>
    </article>
  );
}
