import { BadgeCheck, Building2, Globe, Mail, MapPin, Phone } from "lucide-react";
import { ADDRESS_LINE, BUSINESS, NAV_LINKS, PAGE_PATH, POLICY_LINKS } from "@/lib/site";
import { DESTINATIONS } from "@/lib/content";
import { FEATURED_PACKAGES } from "@/lib/packages";
import { CallLink, EmailLink, WhatsAppIcon, WhatsAppLink } from "./ContactLinks";
import Logo from "./Logo";


function Col({ title, children }) {
  return (
    <div>
      <p className="font-display text-sm font-extrabold text-gold">{title}</p>
      <ul className="mt-4 space-y-2.5 text-sm text-white/70">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#081a2b] pb-24 text-white lg:pb-0">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:py-16">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
            {BUSINESS.legalName} is a Srinagar-based tour and travel agency, owned by {BUSINESS.owner}, planning Kashmir
            tour packages with hotels, houseboats, cabs and sightseeing.
          </p>
          {/* Business identity: legal name, licence, address, phone, email, main website */}
          <address className="mt-5 space-y-2.5 text-sm not-italic text-white/75">
            <p className="flex gap-2.5 font-semibold text-white">
              <Building2 className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {BUSINESS.legalName}
            </p>
            <p className="flex gap-2.5">
              <BadgeCheck className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {BUSINESS.licence}
            </p>
            <p className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              {ADDRESS_LINE}
            </p>
            <p className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <CallLink location="footer" className="hover:text-gold" />
            </p>
            <p className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <EmailLink location="footer" className="break-all hover:text-gold" />
            </p>
            <p className="flex gap-2.5">
              <Globe className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={BUSINESS.mainWebsite} target="_blank" rel="noopener" className="hover:text-gold">
                kashmirholidaylab.com
              </a>
            </p>
          </address>
          <div className="mt-5 flex flex-wrap gap-2">
            <WhatsAppLink location="footer" className="btn btn-whatsapp min-h-10 px-4">
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </WhatsAppLink>
            <a href={BUSINESS.googleProfile} target="_blank" rel="noopener noreferrer" className="btn btn-glass min-h-10 px-4">
              Google Business Profile
            </a>
          </div>
        </div>

        <Col title="Popular Tour Packages">
          {FEATURED_PACKAGES.map((p) => (
            <li key={p.id}>
              <a href={`${PAGE_PATH}#package-${p.id}`} className="hover:text-gold">
                {p.name}
              </a>
            </li>
          ))}
        </Col>

        <Col title="Popular Destinations">
          {DESTINATIONS.map((d) => (
            <li key={d.name}>
              <a href={`${PAGE_PATH}#packages`} className="hover:text-gold">
                {d.name}
              </a>
            </li>
          ))}
        </Col>

        <Col title="Important Links">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={`${PAGE_PATH}${l.href}`} className="hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
          {POLICY_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
        </Col>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center gap-3 py-6 text-center text-xs text-white/55 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-6 md:text-left">
          <p>© 2026 {BUSINESS.legalName}. All Rights Reserved.</p>
          <p className="order-first text-sm text-white/80 md:order-none md:text-[0.9375rem]">
            Created by{" "}
            <a
              href="https://deenxconsultancy.com/"
              target="_blank"
              rel="noopener"
              className="font-semibold text-gold underline-offset-4 hover:underline"
            >
              deenxconsultancy.com
            </a>
          </p>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:justify-self-end md:justify-end">
            {POLICY_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
