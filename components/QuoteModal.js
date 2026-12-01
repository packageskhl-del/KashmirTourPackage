"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MapPin, ShieldCheck } from "lucide-react";
import { QUOTE_EVENT } from "@/lib/prefill";
import Modal from "./Modal";
import EnquiryForm from "./EnquiryForm";

// One quote form in a modal, opened by every "Get Free Quote" / "Enquire Now"
// button on the page, prefilled with what the traveller clicked on.
export default function QuoteModal() {
  const pathname = usePathname();
  const [state, setState] = useState({ open: false, interest: "", title: "", key: 0, path: "" });
  // Closes by itself when the page changes (e.g. redirect to the thank-you page).
  const open = state.open && state.path === pathname;
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  useEffect(() => {
    const onOpen = (e) => {
      const { interest = "", title = "" } = e.detail || {};
      setState((s) => ({ open: true, interest, title, key: s.key + 1, path: pathname }));
    };
    window.addEventListener(QUOTE_EVENT, onOpen);
    return () => window.removeEventListener(QUOTE_EVENT, onOpen);
  }, [pathname]);

  return (
    <Modal open={open} onClose={close} labelledBy="quote-modal-title">
      <div className="relative overflow-hidden bg-navy py-3.5 pl-5 pr-14 text-white sm:pl-6">
        <div className="absolute -right-10 -top-16 size-36 rounded-full bg-[radial-gradient(circle,rgb(36_107_145/0.6),transparent_70%)]" aria-hidden="true" />
        <h2 id="quote-modal-title" className="font-display relative text-lg font-extrabold leading-snug">
          {state.title || "Get Your Free Kashmir Quote"}
        </h2>
        <p className="relative mt-0.5 flex items-center gap-1.5 text-xs text-white/70">
          <MapPin className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
          Free, no-obligation quote · Planned by our team in Srinagar
        </p>
      </div>
      <div className="px-5 py-5 sm:px-6">
        <EnquiryForm key={state.key} location="quote_modal" initialInterest={state.interest} autoFocus />
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted">
          <ShieldCheck className="size-4 text-blue" aria-hidden="true" />
          Your details are used only to plan your trip.
        </p>
      </div>
    </Modal>
  );
}
