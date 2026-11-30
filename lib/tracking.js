// Conversion tracking helpers.
//
// Every event is pushed to window.dataLayer so Google Tag Manager (NEXT_PUBLIC_GTM_ID)
// can forward it to Google Ads / GA4. In GTM, create Custom Event triggers named:
//   generate_lead | whatsapp_click | phone_call_click | email_click
//
// If GA4 / Google Ads are loaded directly with gtag.js instead (NEXT_PUBLIC_GA4_ID,
// NEXT_PUBLIC_GADS_ID + NEXT_PUBLIC_GADS_LEAD_LABEL), the same events are also sent
// through gtag, and generate_lead fires the Google Ads lead conversion.
//
// generate_lead is fired ONLY from EnquiryForm after the API confirms the lead was
// stored — never on a button click.

function cfg() {
  return (typeof window !== "undefined" && window.__khlTracking) || {};
}

function push(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === "function" && cfg().ga4) window.gtag("event", event, params);
}

const firedLeads = new Set();

/** Fire once per stored lead. `leadId` comes from the API response. */
export function trackGenerateLead({ leadId, formLocation }) {
  if (!leadId || firedLeads.has(leadId)) return;
  try {
    const key = `khl_lead_${leadId}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // storage unavailable; in-memory guard still prevents duplicates on this page
  }
  firedLeads.add(leadId);
  push("generate_lead", { lead_id: leadId, form_location: formLocation });

  const sendTo = cfg().adsSendTo;
  if (sendTo && typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: sendTo, transaction_id: leadId });
  }
}

export function trackWhatsappClick(location) {
  push("whatsapp_click", { click_location: location });
}

export function trackPhoneCallClick(location) {
  push("phone_call_click", { click_location: location });
}

export function trackEmailClick(location) {
  push("email_click", { click_location: location });
}

const CLICK_TRACKERS = {
  whatsapp_click: trackWhatsappClick,
  phone_call_click: trackPhoneCallClick,
  email_click: trackEmailClick,
};

/** Used by <ClickTracker/>: elements declare data-track="whatsapp_click" data-track-location="hero". */
export function trackFromElement(el) {
  const fn = CLICK_TRACKERS[el?.dataset?.track];
  if (fn) fn(el.dataset.trackLocation || "unknown");
}
