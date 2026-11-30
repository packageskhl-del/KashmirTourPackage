// Opens the global quote modal (components/QuoteModal.js) with an optional
// package / destination / stay the traveller is interested in.

export const QUOTE_EVENT = "khl:quote";

/** @param {{ interest?: string, title?: string }} detail */
export function openQuote(detail = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail }));
}
