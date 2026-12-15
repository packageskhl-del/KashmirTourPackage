import fs from "node:fs";
import path from "node:path";
import { BUSINESS, PAGE_URL, SITE_URL } from "./site";
import { FAQS } from "./content";
import { FEATURED_PACKAGES } from "./packages";

export const SEO = {
  // ~60 characters so Google shows it in full.
  title: "Kashmir Tour Packages from Srinagar | Kashmir Holiday Lab",
  // At most 155 characters so Google does not cut it off.
  description:
    "Kashmir tour packages from Srinagar, starting from ₹8,999 per person with hotel, breakfast & dinner, private cab and sightseeing. J&K Tourism licensed.",
  keywords: [
    "Kashmir tour packages",
    "Kashmir holiday packages",
    "Kashmir honeymoon package",
    "Kashmir family tour package",
    "Kashmir winter tour package",
    "Kashmir budget tour package",
    "Kashmir 5 nights 6 days package",
    "Kashmir 6 nights 7 days package",
    "Srinagar tour package",
    "Gulmarg tour package",
    "Pahalgam tour package",
    "Sonamarg tour package",
    "Kashmir travel agency Srinagar",
    "Kashmir Holiday Lab",
  ],
};

// Social preview image (1200×630), shown when the link is shared on WhatsApp, Facebook etc.
const OG_IMAGE = "/images/og-kashmir.jpg";
const hasOgImage = () => fs.existsSync(path.join(process.cwd(), "public", OG_IMAGE));

const numericPrice = (p) => Number(String(p || "").replace(/[^\d]/g, "")) || null;

export function landingMetadata() {
  const images = hasOgImage()
    ? [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Kashmir tour packages from Srinagar by Kashmir Holiday Lab Tour & Travels" }]
    : undefined;

  return {
    title: SEO.title,
    description: SEO.description,
    keywords: SEO.keywords,
    alternates: { canonical: PAGE_URL },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: PAGE_URL,
      siteName: BUSINESS.name,
      title: SEO.title,
      description: SEO.description,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: SEO.title,
      description: SEO.description,
      images: images?.map((i) => i.url),
    },
  };
}

/** Escape "<" so JSON-LD can never break out of its <script> tag. */
export const toJsonLd = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c");

function priceRange() {
  const prices = FEATURED_PACKAGES.map((p) => numericPrice(p.price)).filter(Boolean);
  if (!prices.length) return undefined;
  const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;
  return `${fmt(Math.min(...prices))} - ${fmt(Math.max(...prices))} per person`;
}

export function travelAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    legalName: BUSINESS.legalName,
    identifier: { "@type": "PropertyValue", propertyID: "J&K Tourism Department Licence No.", value: BUSINESS.licenceNo },
    url: PAGE_URL,
    logo: `${SITE_URL}/images/logo.webp`,
    image: hasOgImage() ? `${SITE_URL}${OG_IMAGE}` : `${SITE_URL}/images/hero-kashmir.webp`,
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    founder: { "@type": "Person", name: BUSINESS.owner },
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS.address.building}, ${BUSINESS.address.street}`,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.countryCode,
    },
    areaServed: [
      { "@type": "Place", name: "Kashmir" },
      { "@type": "Country", name: "India" },
    ],
    hasMap: BUSINESS.googleProfile,
    sameAs: [BUSINESS.mainWebsite, BUSINESS.googleProfile],
    priceRange: priceRange(),
    currenciesAccepted: "INR",
    // The packages and their "starting from" prices, exactly as shown on the page.
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kashmir Tour Packages",
      itemListElement: FEATURED_PACKAGES.map((p) => {
        const price = numericPrice(p.price);
        return {
          "@type": "Offer",
          name: p.name,
          description: p.description,
          url: `${PAGE_URL}#package-${p.id}`,
          ...(price
            ? {
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price,
                  priceCurrency: "INR",
                  referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitText: "person" },
                },
              }
            : {}),
        };
      }),
    },
    // No aggregateRating: Google ignores self-published ratings for a business's own
    // site. The Google rating comes from the Google Business Profile itself.
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: BUSINESS.name,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

// FAQPage markup mirrors the visible FAQ text exactly. Google currently shows FAQ
// rich results mainly for authoritative government/health sites, so this helps
// machines understand the page but rich results should not be expected.
export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}
