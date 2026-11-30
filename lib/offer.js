// SEASONAL OFFER — edit this file to change the promotional banner and hero badge.
//
// Google Ads policy: show a discount, deadline or price ONLY while it is real and
// available. Leave `discount`, `validTill` and `fromPrice` as null otherwise; the
// page then shows the seasonal message without any offer claims.

export const SEASONAL_OFFER = {
  active: true, // set false to hide the banner and hero badge
  season: "Winter 2026–27",
  badge: "Winter Season 2026–27",
  heading: "Discover the Magic of Winter in Kashmir",
  text: "Explore snow-covered destinations, scenic mountain valleys and memorable winter experiences.",
  cta: "Get Your Winter Kashmir Quote",
  interest: "Kashmir Winter Tour Package",
  image: "/images/winter-kashmir.webp",
  imageAlt: "Snow-covered meadows and pine forest in Kashmir in winter",
  highlights: [
    "Snow days in Gulmarg and Sonamarg",
    "Gulmarg Gondola (subject to weather and tickets)",
    "Warm houseboat evenings on Dal Lake",
    "Sledging and beginner ski sessions",
  ],
  // Real offer details only, e.g. discount: "10% off", validTill: "31 January 2027", fromPrice: "₹14,999"
  discount: null,
  validTill: null,
  fromPrice: null,
};
