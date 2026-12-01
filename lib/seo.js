import fs from "node:fs";
import path from "node:path";
import { BUSINESS, PAGE_URL, SITE_URL } from "./site";
import { FAQS } from "./content";

export const SEO = {
  title: "Best Kashmir Tour Packages | Kashmir Holiday Lab",
  description:
    "Explore the best Kashmir tour packages with Kashmir Holiday Lab. Discover Srinagar, Gulmarg, Pahalgam and Sonamarg with customized holiday plans. Get a free quote!",
};

// Social preview image. Add /public/images/og-kashmir.jpg (1200×630) and it is used automatically.
const OG_IMAGE = "/images/og-kashmir.jpg";
const hasOgImage = () => fs.existsSync(path.join(process.cwd(), "public", OG_IMAGE));

export function landingMetadata() {
  const images = hasOgImage()
    ? [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Kashmir tour packages by Kashmir Holiday Lab" }]
    : undefined;

  return {
    title: SEO.title,
    description: SEO.description,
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

export function travelAgencySchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    url: PAGE_URL,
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
    sameAs: [BUSINESS.googleProfile],
    logo: `${SITE_URL}/images/logo.webp`,
    // No aggregateRating / review: add only real, on-page reviews if ever needed.
  };
  if (fs.existsSync(path.join(process.cwd(), "public", "images", "hero-kashmir.webp"))) {
    schema.image = `${SITE_URL}/images/hero-kashmir.webp`;
  }
  return schema;
}

export function breadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Best Kashmir Tour Packages", item: PAGE_URL },
    ],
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
