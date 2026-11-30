"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/site";
import { openQuote } from "@/lib/prefill";
import { CallLink, EmailLink, WhatsAppIcon, WhatsAppLink } from "./ContactLinks";
import Logo from "./Logo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const quote = (e) => {
    e.preventDefault();
    setOpen(false);
    openQuote({});
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-navy"
      >
        Skip to content
      </a>

      {/* Utility strip: scrolls away with the page; only the main bar below stays sticky */}
      <div className="relative z-50 hidden bg-navy text-[0.8125rem] text-white/80 md:block">
        <div className="container-x flex h-9 items-center justify-between gap-6">
          <p className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-gold" aria-hidden="true" />
            Local travel office in Kothi Bagh, Srinagar
          </p>
          <div className="flex items-center gap-5">
            <CallLink location="topbar" className="flex items-center gap-1.5 hover:text-gold">
              <Phone className="size-3.5 text-gold" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </CallLink>
            <EmailLink location="topbar" className="flex items-center gap-1.5 hover:text-gold">
              <Mail className="size-3.5 text-gold" aria-hidden="true" />
              {BUSINESS.email}
            </EmailLink>
          </div>
        </div>
      </div>

    <header className="sticky top-0 z-50">
      <div
        className={`border-b bg-white transition-shadow duration-300 ${
          scrolled ? "border-line shadow-[0_8px_24px_-18px_rgb(16_42_67/0.45)]" : "border-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          <a href="#top" className="shrink-0" aria-label="Kashmir Holiday Lab, back to top">
            <Logo />
          </a>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-1 text-[0.875rem] font-semibold text-navy">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="rounded-lg px-2.5 py-2 transition-colors hover:bg-blue-soft hover:text-blue">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href="#contact-form" onClick={quote} className="btn btn-gold hidden min-h-10 px-4 sm:inline-flex">
              Get Free Quote
            </a>
            <CallLink location="header" className="btn btn-outline hidden min-h-10 px-4 lg:inline-flex">
              <Phone className="size-4 text-blue" aria-hidden="true" />
              Call Now
            </CallLink>
            <WhatsAppLink location="header" className="btn btn-whatsapp hidden min-h-10 px-4 lg:inline-flex">
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </WhatsAppLink>

            <CallLink
              location="header_mobile"
              className="grid size-11 place-items-center rounded-full text-navy lg:hidden"
              aria-label="Call Kashmir Holiday Lab"
            >
              <Phone className="size-5" aria-hidden="true" />
            </CallLink>
            <button
              ref={toggleRef}
              type="button"
              className="grid size-11 place-items-center rounded-full text-navy xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-line bg-white xl:hidden"
            >
              <nav aria-label="Mobile" className="container-x max-h-[calc(100dvh-4rem)] overflow-y-auto py-5">
                <ul className="grid gap-1 sm:grid-cols-2">
                  {NAV_LINKS.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="flex rounded-xl px-3 py-3 text-base font-bold text-navy hover:bg-light"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  <a href="#contact-form" onClick={quote} className="btn btn-gold w-full">
                    Get Free Quote
                  </a>
                  <CallLink location="mobile_menu" className="btn btn-outline w-full">
                    <Phone className="size-4 text-blue" aria-hidden="true" />
                    Call Now
                  </CallLink>
                  <WhatsAppLink location="mobile_menu" className="btn btn-whatsapp w-full">
                    <WhatsAppIcon className="size-4" />
                    WhatsApp
                  </WhatsAppLink>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
    </>
  );
}
