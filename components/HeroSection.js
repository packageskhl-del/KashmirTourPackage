import { BedDouble, CarFront, Headset, MapPin, ShieldCheck, Snowflake, Sparkles, Star } from "lucide-react";
import { CLAIMS, trustLine } from "@/lib/site";
import { HERO_IMAGE } from "@/lib/content";
import { SEASONAL_OFFER } from "@/lib/offer";
import ImagePlaceholder from "./ImagePlaceholder";
import EnquiryForm from "./EnquiryForm";
import EnquireLink from "./EnquireLink";
import GoogleBadge from "./GoogleBadge";
import { WhatsAppIcon, WhatsAppLink } from "./ContactLinks";

const rise = (d) => ({ animation: `khl-rise 0.9s cubic-bezier(.22,1,.36,1) ${d}s both` });

const TRUST = [
  { icon: CarFront, title: "Private Cab Included", text: "Airport transfers & sightseeing" },
  { icon: BedDouble, title: "Hotels & Houseboats", text: "In the category you choose" },
  { icon: MapPin, title: "Srinagar Local Office", text: "Kothi Bagh, Srinagar" },
  { icon: Headset, title: "Personal Support", text: "Call & WhatsApp throughout" },
];

export default function HeroSection() {
  const offer = SEASONAL_OFFER;
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
      {/* HERO IMAGE: /public/images/hero-kashmir.webp (Kashmir winter landscape, wide) */}
      <ImagePlaceholder
        src={HERO_IMAGE.src}
        alt={HERO_IMAGE.alt}
        tone="night"
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20"
      />
      <div
        className="absolute inset-0 -z-10 bg-[#071726]/90 sm:bg-transparent sm:bg-[linear-gradient(180deg,rgb(10_31_51/0.72)_0%,rgb(10_31_51/0.5)_45%,rgb(10_31_51/0.85)_100%)]"
        aria-hidden="true"
      />
      <div className="snowfall -z-10" aria-hidden="true" />

      <div className="container-x pb-6 pt-5 sm:pb-10 sm:pt-14 lg:pb-14 lg:pt-16">
        <div className="mx-auto max-w-4xl text-center">
          {/* Trust + offer badges. The rating appears only when set in lib/site.js (CLAIMS). */}
          <div className="flex flex-nowrap items-center justify-center gap-1.5 whitespace-nowrap sm:flex-wrap sm:gap-2" style={rise(0)}>
            <GoogleBadge location="hero" />
            <span className="hidden items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/25 sm:inline-flex">
              <ShieldCheck className="size-3.5 text-gold" aria-hidden="true" />
              Srinagar Local Travel Assistance
            </span>
            {offer.active && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[0.6875rem] font-bold shadow-lg shadow-accent/30 sm:px-3 sm:py-1.5 sm:text-xs">
                <Snowflake className="size-3.5" aria-hidden="true" />
                <span className="sm:hidden">{offer.season}</span>
                <span className="hidden sm:inline">{offer.badge}</span>
                {offer.discount ? ` · ${offer.discount}` : ""}
              </span>
            )}
          </div>

          <h1 id="hero-title" className="font-display mt-3.5 text-balance [text-shadow:0_2px_14px_rgb(0_0_0/0.55)] sm:mt-6" style={rise(0.1)}>
            <span className="block whitespace-nowrap text-[clamp(1.2rem,6vw,3.75rem)] font-extrabold leading-[1.1] tracking-[-0.03em] sm:whitespace-normal">
              Best Kashmir Tour Packages
            </span>
            <span className="mt-1.5 block text-[clamp(0.95rem,4.2vw,2.1rem)] font-bold sm:mt-2 leading-tight tracking-[-0.02em] text-gold">
              Explore Paradise with Kashmir Holiday Lab
            </span>
          </h1>

          {/* Trust line: J&K Tourism registration (when set in lib/site.js) and the Srinagar office */}
          <p className="mx-auto mt-2 flex max-w-2xl items-start justify-center gap-1.5 text-[0.6875rem] font-semibold text-white/85 [text-shadow:0_1px_6px_rgb(0_0_0/0.6)] sm:mt-3 sm:items-center sm:text-xs" style={rise(0.15)}>
            <MapPin className="mt-px size-3.5 shrink-0 text-gold sm:mt-0" aria-hidden="true" />
            <span>{trustLine()}</span>
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.6)] sm:mt-5 sm:text-base sm:text-white/90" style={rise(0.2)}>
            Hotel or houseboat, breakfast &amp; dinner, a private cab and sightseeing across Srinagar, Gulmarg, Pahalgam
            and Sonamarg.
            <span className="hidden sm:inline"> Planned by our team in Srinagar around your dates and budget.</span>
          </p>

          {CLAIMS.startingPrice && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/20">
              <Sparkles className="size-4 text-gold" aria-hidden="true" />
              Kashmir packages from <span className="text-gold">{CLAIMS.startingPrice}</span> per person
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-7 sm:flex sm:justify-center sm:gap-3" style={rise(0.3)}>
            <EnquireLink className="btn btn-gold min-h-11 px-3 text-[0.8125rem] sm:min-h-12 sm:px-7 sm:text-[0.9375rem]">
              <Star className="size-4" aria-hidden="true" />
              <span className="sm:hidden">Free Quote</span>
              <span className="hidden sm:inline">Get Free Kashmir Quote</span>
            </EnquireLink>
            <WhatsAppLink location="hero" className="btn btn-whatsapp min-h-11 px-3 text-[0.8125rem] sm:min-h-12 sm:px-7 sm:text-[0.9375rem]">
              <WhatsAppIcon className="size-5" />
              <span className="sm:hidden">WhatsApp Us</span>
              <span className="hidden sm:inline">Chat With Our Travel Team</span>
            </WhatsAppLink>
          </div>
        </div>

        {/* Integrated enquiry form */}
        <div id="hero-enquiry" className="mx-auto mt-5 max-w-6xl scroll-mt-28 sm:mt-10 lg:mt-12" style={rise(0.4)}>
          <div className="rounded-3xl bg-white/15 p-1.5 ring-1 ring-white/20 sm:p-2">
            <div className="rounded-[1.25rem] bg-white p-3.5 text-ink shadow-2xl sm:p-6">
              <div className="mb-3 flex flex-col gap-1 sm:mb-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-display text-base font-extrabold text-navy sm:text-lg">Get your free Kashmir tour plan</p>
                <p className="hidden items-center gap-1.5 text-xs font-semibold text-blue sm:flex">
                  <Headset className="size-4" aria-hidden="true" />
                  Our Srinagar team replies with a personalised itinerary
                </p>
              </div>
              <EnquiryForm location="hero" layout="bar" />
            </div>
          </div>
        </div>

        <ul className="mx-auto mt-8 hidden max-w-6xl grid-cols-2 gap-x-4 gap-y-5 sm:grid lg:grid-cols-4">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-gold ring-1 ring-white/15">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold leading-tight">{title}</span>
                <span className="block text-xs text-white/65">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
