import { Building2, ExternalLink, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { ADDRESS_LINE, BUSINESS } from "@/lib/site";
import { CallLink, EmailLink, WhatsAppIcon, WhatsAppLink } from "./ContactLinks";
import EnquiryForm from "./EnquiryForm";
import EnquireLink from "./EnquireLink";
import Reveal from "./Reveal";

// Map: no embed is used until a verified Google Maps embed URL is supplied.
// To add one, set NEXT_PUBLIC_MAP_EMBED_URL (Google Maps > Share > Embed a map).
const MAP_EMBED_URL = process.env.NEXT_PUBLIC_MAP_EMBED_URL || "";

export default function ContactSection() {
  const rows = [
    { icon: Building2, label: "Company", value: BUSINESS.name },
    { icon: UserRound, label: "Owner", value: BUSINESS.owner },
    { icon: Phone, label: "Phone", value: <CallLink location="contact" className="link-underline font-bold" /> },
    { icon: Mail, label: "Email", value: <EmailLink location="contact" className="link-underline break-all font-bold" /> },
    { icon: MapPin, label: "Address", value: <address className="not-italic">{ADDRESS_LINE}</address>, wide: true },
  ];

  return (
    <section id="contact" className="section-y relative isolate overflow-hidden bg-navy-deep text-white" aria-labelledby="contact-title">
      <div className="snowfall -z-10 opacity-40" aria-hidden="true" />
      <div className="absolute -bottom-40 -left-40 -z-10 size-[28rem] rounded-full bg-blue/30 blur-3xl" aria-hidden="true" />

      <div className="container-x grid gap-10 lg:grid-cols-[1fr_28rem] lg:gap-14">
        <Reveal>
          <p className="eyebrow eyebrow-dark">Contact Us</p>
          <h2 id="contact-title" className="h2 mt-3 text-white">
            Plan Your Kashmir Holiday with <span className="text-gold">Kashmir Holiday Lab</span>
          </h2>
          <p className="mt-4 max-w-xl text-white/75">
            Call, WhatsApp or email our Srinagar office, or send your trip details using the form. We reply with a
            personalised itinerary and a clear quote.
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2">
            {rows.map(({ icon: Icon, label, value, wide }) => (
              <div key={label} className={`flex gap-3 rounded-2xl bg-white/6 p-4 ring-1 ring-white/10 ${wide ? "sm:col-span-2" : ""}`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gold text-navy-deep">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-semibold text-white/55">{label}</dt>
                  <dd className="mt-0.5 text-sm text-white">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-6 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            <CallLink location="contact_button" className="btn btn-gold px-3">
              <Phone className="size-4" aria-hidden="true" />
              Call Now
            </CallLink>
            <WhatsAppLink location="contact_button" className="btn btn-whatsapp px-3">
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </WhatsAppLink>
            <EmailLink location="contact_button" className="btn btn-glass px-3">
              <Mail className="size-4" aria-hidden="true" />
              Email
            </EmailLink>
            <EnquireLink className="btn btn-accent px-3">Get Free Quote</EnquireLink>
          </div>

          <a
            href={BUSINESS.googleProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline"
          >
            <MapPin className="size-4" aria-hidden="true" />
            View Kashmir Holiday Lab on Google
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>

          {MAP_EMBED_URL.startsWith("https://www.google.com/maps/embed") && (
            <iframe
              src={MAP_EMBED_URL}
              title="Kashmir Holiday Lab location on Google Maps"
              className="mt-8 aspect-video w-full rounded-2xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </Reveal>

        <Reveal delay={0.1} className="self-start">
          <div id="contact-form" className="scroll-mt-32 rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">Free Kashmir Tour Plan</p>
            <p className="font-display mt-1 text-2xl font-extrabold text-navy">Send us your trip details</p>
            <p className="mt-1 text-sm text-muted">A personalised itinerary and quote, with no obligation to book.</p>
            <div className="mt-5">
              <EnquiryForm location="contact" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
