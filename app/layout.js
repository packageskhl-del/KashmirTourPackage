import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import ClickTracker from "@/components/ClickTracker";
import QuoteModal from "@/components/QuoteModal";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Kashmir Holiday Lab", template: "%s | Kashmir Holiday Lab" },
  applicationName: "Kashmir Holiday Lab",
  authors: [{ name: "Kashmir Holiday Lab", url: SITE_URL }],
  creator: "Kashmir Holiday Lab",
  publisher: "Kashmir Holiday Lab",
  category: "travel",
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Google Search Console: set GOOGLE_SITE_VERIFICATION to the code from the HTML-tag method.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  // Local SEO: business location (Srinagar, Jammu and Kashmir).
  other: {
    "geo.region": "IN-JK",
    "geo.placename": "Srinagar",
  },
};

export const viewport = {
  themeColor: "#102A43",
  width: "device-width",
  initialScale: 1,
};

// --- Tracking (all optional, set in the environment) ----------------------------
// NEXT_PUBLIC_GTM_ID   Google Tag Manager container, e.g. GTM-ABC1234 (recommended).
// NEXT_PUBLIC_GA4_ID   GA4 measurement ID, e.g. G-XXXXXXX. Loads gtag.js directly.
//                      Use EITHER GTM (with GA4 configured inside it) OR this, not
//                      both for the same property, to avoid double counting.
// NEXT_PUBLIC_GADS_ID  Google Ads tag, e.g. AW-123456789 (direct gtag conversion).
// NEXT_PUBLIC_GADS_LEAD_LABEL  conversion label for the lead conversion action.
const pick = (v, re) => (re.test(v || "") ? v : null);
// Live container for packages.kashmirholidaylab.com. Used only in production builds so
// local testing does not add fake visits/leads; NEXT_PUBLIC_GTM_ID overrides it.
const DEFAULT_GTM_ID = process.env.NODE_ENV === "production" ? "GTM-MVHJJLHM" : null;
const GTM_ID = pick(process.env.NEXT_PUBLIC_GTM_ID || DEFAULT_GTM_ID, /^GTM-[A-Z0-9]+$/);
const GA4_ID = pick(process.env.NEXT_PUBLIC_GA4_ID, /^G-[A-Z0-9]+$/);
const GADS_ID = pick(process.env.NEXT_PUBLIC_GADS_ID, /^AW-\d+$/);
const GADS_LABEL = pick(process.env.NEXT_PUBLIC_GADS_LEAD_LABEL, /^[A-Za-z0-9_-]+$/);
const GTAG_ID = GA4_ID || GADS_ID;

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${inter.variable}`}>
      <body>
        {GTM_ID && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        )}
        {GTAG_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GTAG_ID}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());${
                GA4_ID ? `gtag('config','${GA4_ID}');` : ""
              }${GADS_ID ? `gtag('config','${GADS_ID}');` : ""}window.__khlTracking=${JSON.stringify({
                ga4: Boolean(GA4_ID),
                adsSendTo: GADS_ID && GADS_LABEL ? `${GADS_ID}/${GADS_LABEL}` : null,
              })};`}
            </Script>
          </>
        )}
        {children}
        <QuoteModal />
        <ClickTracker />
      </body>
    </html>
  );
}
