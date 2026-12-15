import { PAGE_URL, SITE_URL } from "@/lib/site";

export default function sitemap() {
  return [
    { url: PAGE_URL, lastModified: new Date("2026-12-09"), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/privacy-policy/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms-and-conditions/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/refund-and-cancellation-policy/`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
