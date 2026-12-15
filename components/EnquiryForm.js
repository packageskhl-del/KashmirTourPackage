"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, CheckCircle2, Clock, Loader2, Phone, Send, Tag, User, Users, X } from "lucide-react";
import { DAY_OPTIONS, TRAVELLER_OPTIONS, validateLead } from "@/lib/validation";
import { trackGenerateLead } from "@/lib/tracking";
import { CONTACT_PROMISE } from "@/lib/site";
import { WhatsAppIcon, WhatsAppLink } from "./ContactLinks";

export const THANK_YOU_PATH = "/thank-you/";

const EMPTY = { name: "", phone: "", travelDate: "", travellers: "2", days: "6" };
const travellerLabel = (o) => (o === "1" ? "1 Person" : `${o} People`);
const dayLabel = (o) => (o === "Not sure" ? "Not sure yet" : `${o} Days`);

/**
 * Lead form used in the hero (layout="bar"), the contact section and the quote modal
 * (layout="card"). Submits to /api/leads and fires generate_lead ONLY after the
 * server confirms the lead was stored.
 */
export default function EnquiryForm({
  location = "enquiry",
  layout = "card",
  initialInterest = "",
  autoFocus = false,
  submitLabel = "Get My Free Quote",
}) {
  const uid = useId();
  const [values, setValues] = useState(EMPTY);
  const [interest, setInterest] = useState(initialInterest);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [message, setMessage] = useState("");
  const startedAt = useRef(0);
  const inFlight = useRef(false);
  const dateRef = useRef(null);

  const id = (name) => `${uid}-${name}`;
  const bar = layout === "bar";

  useEffect(() => {
    startedAt.current = Date.now();
    const d = new Date();
    // Earliest date = local today, set on the DOM node after hydration.
    if (dateRef.current) dateRef.current.min = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }, []);

  const set = (name) => (e) => {
    setValues((v) => ({ ...v, [name]: e.target.value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (inFlight.current) return; // prevents double submissions

    const check = validateLead({ ...values, interest });
    if (!check.ok) {
      setErrors(check.errors);
      const first = Object.keys(check.errors)[0];
      document.getElementById(id(first))?.focus();
      return;
    }

    inFlight.current = true;
    setStatus("sending");
    setMessage("");
    try {
      const form = new FormData(e.currentTarget);
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...check.data,
          website: form.get("website") || "", // honeypot
          elapsed: Date.now() - startedAt.current,
          source: location,
          page: window.location.pathname + window.location.search,
        }),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok && json.ok) {
        setStatus("success");
        // Conversion fires only here, after the server confirms the lead was stored.
        if (json.leadId) trackGenerateLead({ leadId: json.leadId, formLocation: location });
        // Full page load (not client-side navigation) so GTM's Page View trigger on the
        // thank-you URL fires. A short pause lets tags sent for generate_lead go out first.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- full reload is intended
        setTimeout(() => window.location.assign(THANK_YOU_PATH), 400);
        return;
      }
      if (json.errors) setErrors(json.errors);
      setStatus("error");
      setMessage(json.message || "Your enquiry could not be sent. Please try again, or message us on WhatsApp.");
    } catch {
      setStatus("error");
      setMessage("You appear to be offline. Check your connection and try again, or message us on WhatsApp.");
    } finally {
      inFlight.current = false;
    }
  }

  const fieldProps = (name, extra = "") => ({
    id: id(name),
    name,
    value: values[name],
    onChange: set(name),
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? id(`${name}-err`) : undefined,
    className: `field pl-10 ${extra}`,
  });

  // Plain render helper (not a component) so inputs keep focus between renders.
  const field = ({ name, label, icon: Icon, className = "", children }) => (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={id(name)} className="mb-1.5 block text-xs font-semibold text-navy">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-blue" aria-hidden="true" />
        {children}
      </div>
      {errors[name] && (
        <p id={id(`${name}-err`)} className="mt-1 text-xs font-medium text-[#b42318]">
          {errors[name]}
        </p>
      )}
    </div>
  );

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`text-center ${bar ? "py-4 sm:flex sm:items-center sm:gap-5 sm:text-left" : "py-6"}`}
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className={`mx-auto size-12 shrink-0 text-[#1f9d55] ${bar ? "sm:mx-0" : ""}`} aria-hidden="true" />
        <div className="flex-1">
          <p className="font-display mt-3 text-lg font-extrabold text-navy sm:mt-0">Thank you, your enquiry has been sent</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted sm:mx-0">
            Our Srinagar team will contact you on {values.phone} with your Kashmir tour plan. For a faster reply, message
            us on WhatsApp.
          </p>
        </div>
        <WhatsAppLink location={`${location}_success`} className="btn btn-whatsapp mt-4 shrink-0 sm:mt-0">
          <WhatsAppIcon className="size-4" />
          Continue on WhatsApp
        </WhatsAppLink>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-busy={status === "sending"} className="relative">
      <AnimatePresence initial={false}>
        {interest && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 overflow-hidden"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-soft py-1 pl-3 pr-1 text-xs font-semibold text-gold-deep">
              <Tag className="size-3.5" aria-hidden="true" />
              Enquiry for: {interest}
              <button
                type="button"
                onClick={() => setInterest("")}
                className="grid size-6 place-items-center rounded-full hover:bg-gold/20"
                aria-label="Remove selected package"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </span>
          </motion.p>
        )}
      </AnimatePresence>

      <div
        className={
          bar
            ? "grid grid-cols-2 gap-x-2.5 gap-y-3 lg:grid-cols-[1.2fr_1.2fr_1.05fr_0.95fr_0.85fr_auto] lg:items-start"
            : "grid grid-cols-2 gap-x-3 gap-y-3.5"
        }
      >
        {field({ name: "name", label: "Full Name", icon: User, children: (
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            placeholder="Your name"
            maxLength={80}
            data-autofocus={autoFocus ? "" : undefined}
          />
        )})}
        {field({ name: "phone", label: "Mobile Number", icon: Phone, children: (
          <input
            {...fieldProps("phone")}
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="Mobile no."
            maxLength={14}
          />
        )})}
        {field({ name: "travelDate", label: "Travel Date", icon: CalendarDays, className: bar ? "col-span-2 lg:col-span-1" : "", children: (
          <input {...fieldProps("travelDate")} ref={dateRef} type="date" />
        )})}
        {field({ name: "travellers", label: "Travellers", icon: Users, children: (
          <select {...fieldProps("travellers")}>
            {TRAVELLER_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {travellerLabel(o)}
              </option>
            ))}
          </select>
        )})}
        {field({ name: "days", label: "Number of Days", icon: Clock, className: bar ? "" : "col-span-2", children: (
          <select {...fieldProps("days")}>
            {DAY_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {dayLabel(o)}
              </option>
            ))}
          </select>
        )})}

        <div className={bar ? "col-span-2 lg:col-span-1 lg:pt-[1.375rem]" : "col-span-2"}>
          <button
            type="submit"
            className={`btn btn-accent w-full min-h-[2.875rem] uppercase tracking-wide ${bar ? "lg:px-5 lg:text-[0.8125rem]" : "text-[0.9375rem]"}`}
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Sending…
              </>
            ) : (
              <>
                <Send className="size-4" aria-hidden="true" />
                {submitLabel}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Honeypot: hidden from people, often filled by bots */}
      <div className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <p className={`mt-3 text-xs leading-relaxed text-muted ${bar ? "text-center lg:text-left" : "text-center"}`} aria-live="polite">
        {status === "error" ? (
          <span className="font-semibold text-[#b42318]">{message}</span>
        ) : (
          <>
            <span className="mb-1 block font-semibold text-navy">
              By submitting, you agree to our{" "}
              <a href="/privacy-policy/" className="underline underline-offset-2 hover:text-blue">
                Privacy Policy
              </a>
              .
            </span>
            {CONTACT_PROMISE} No obligation to book. See our{" "}
            <a href="/terms-and-conditions/" className="underline underline-offset-2 hover:text-navy">
              Terms
            </a>{" "}
            and{" "}
            <a href="/refund-and-cancellation-policy/" className="underline underline-offset-2 hover:text-navy">
              Refund &amp; Cancellation Policy
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
