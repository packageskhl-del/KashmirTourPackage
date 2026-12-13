// Verified business details — the single source of truth for the whole site.
// Do not add ratings, review counts, awards, years of experience or prices here
// unless they are real and verifiable.

export const BUSINESS = {
  name: "Kashmir Holiday Lab",
  owner: "Umar Malik",
  category: "Tour and Travel Agency",
  phoneDisplay: "+91 70064 64948",
  phoneE164: "+917006464948",
  email: "packages.khl@gmail.com",
  googleProfile: "https://g.page/r/Cd7_BXCqtdAUEBM",
  address: {
    building: "Noora Building",
    street: "Red Cross Rd, Kothi Bagh",
    locality: "Srinagar",
    region: "Jammu and Kashmir",
    postalCode: "190001",
    country: "India",
    countryCode: "IN",
  },
};

// ---------------------------------------------------------------------------
// MARKETING CLAIMS — fill these ONLY with real, verifiable values.
// Anything left as null is simply not shown on the page. Google Ads policy treats
// unverifiable ratings, prices and discounts as misleading claims.
// ---------------------------------------------------------------------------
export const CLAIMS = {
  // Copy exactly from your Google Business Profile, e.g. { rating: "4.9", count: 87 }
  // From the Google Business Profile (5.0 from 91 reviews on 2026-12-09).
  // Change count to "100+" once the profile really has 100 reviews.
  googleRating: { rating: "5.0", count: "90+" },
  // Real number of travellers served, e.g. "500+"
  happyGuests: null,
  // Your actual J&K Tourism registration, e.g. "J&K Tourism Regd. No. XYZ123"
  registration: null,
  // Lowest real package price per person, e.g. "₹8,999"
  startingPrice: "₹8,999",
};
// Seasonal offer content lives in lib/offer.js. Package data lives in lib/packages.js.
// Verified reviews live in lib/reviews.js.

export const ADDRESS_LINE =
  "Noora Building, Red Cross Rd, Kothi Bagh, Srinagar, Jammu and Kashmir 190001, India";

// Short office address for trust lines.
export const OFFICE_SHORT = "Noora Building, Red Cross Rd, Kothi Bagh, Srinagar";

// Promised reply time, shown under every enquiry form. Keep it true.
export const RESPONSE_PROMISE = "Our Srinagar team will call or WhatsApp you within 30 minutes (9 AM – 9 PM).";

/** One review-count text used everywhere on the page, e.g. "5.0★ · 90+ Google reviews". */
export function reviewSummary(r = CLAIMS.googleRating) {
  if (!r?.rating) return null;
  return r.count ? `${r.rating}★ · ${r.count} Google reviews` : `${r.rating}★ on Google`;
}

/** Trust line: J&K Tourism registration (only when set) and the Srinagar office. */
export function trustLine() {
  const office = `Srinagar office: ${OFFICE_SHORT}`;
  return CLAIMS.registration ? `Registered with J&K Tourism – ${CLAIMS.registration} · ${office}` : office;
}

// The landing page is served at the root of the domain.
export const PAGE_PATH = "/";

// Canonical origin — set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.example.com)
// Falls back to the live domain in production builds, so canonical/OG URLs are never localhost.
export const LIVE_URL = "https://packages.kashmirholidaylab.com";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || (process.env.NODE_ENV === "production" ? LIVE_URL : "http://localhost:3000")
).replace(/\/+$/, "");

export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const WA_NUMBER = "917006464948";

export function whatsappLink(message = "Hi Kashmir Holiday Lab, I'd like a quote for a Kashmir tour package.") {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${BUSINESS.phoneE164}`;
export const mailLink = `mailto:${BUSINESS.email}?subject=${encodeURIComponent("Kashmir tour package enquiry")}`;

export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Kashmir Packages", href: "#packages" },
  { label: "About Us", href: "#about" },
  { label: "FAQ", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];
