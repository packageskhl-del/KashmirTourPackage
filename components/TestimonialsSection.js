import { ExternalLink, MessageSquareQuote } from "lucide-react";
import { BUSINESS, reviewSummary } from "@/lib/site";
import { REVIEWS } from "@/lib/reviews";
import { getGoogleReviews } from "@/lib/googleReviews";
import GoogleBadge from "./GoogleBadge";
import ReviewCarousel from "./ReviewCarousel";
import Reveal from "./Reveal";
import { WhatsAppIcon, WhatsAppLink } from "./ContactLinks";

// Real reviews only: live Google reviews (lib/googleReviews.js) plus any verified
// reviews added by hand in lib/reviews.js. With neither, an honest invitation to
// read reviews on Google is shown instead.
export default async function TestimonialsSection() {
  const google = await getGoogleReviews();
  const reviews = [
    ...(google?.reviews || []).map((r) => ({ ...r, source: "Google" })),
    ...REVIEWS.map((r, i) => ({
      id: `manual-${i}`,
      // First name only, as the brief asks; the full review is on Google.
      name: String(r.name || "").trim().split(/\s+/)[0] || "Google user",
      photo: null,
      authorUrl: null,
      rating: r.rating || 0,
      text: r.text,
      time: r.time || r.trip || "",
      url: r.source === "Google" ? BUSINESS.googleProfile : null,
      source: r.source || "",
    })),
  ];

  return (
    <section id="reviews" className="section-y relative isolate overflow-hidden bg-navy text-white" aria-labelledby="reviews-title">
      <div className="absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-[radial-gradient(circle,rgb(36_107_145/0.5),transparent_70%)]" aria-hidden="true" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-dark">Testimonials</p>
          <h2 id="reviews-title" className="h2 mt-3 text-white">
            What Our <span className="text-gold">Travellers Say</span>
          </h2>
          {reviewSummary() && (
            <a
              href={BUSINESS.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
            >
              <span className="flex text-gold" aria-hidden="true">★★★★★</span>
              <span>{reviewSummary()}</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </Reveal>

        {reviews.length > 0 ? (
          <div className="mt-10">
            <ReviewCarousel reviews={reviews} />
            <p className="mt-5 text-center text-xs text-white/60">
              Reviews copied word for word from our Google Business Profile. Dates are as Google showed them in
              November 2026.
            </p>
          </div>
        ) : (
          <Reveal className="mx-auto mt-10 grid max-w-4xl items-center gap-8 rounded-3xl bg-white/6 p-6 ring-1 ring-white/10 sm:p-8 md:grid-cols-[auto_1fr]">
            <span className="grid size-16 place-items-center rounded-2xl bg-gold text-navy-deep">
              <MessageSquareQuote className="size-8" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xl font-extrabold">Read genuine reviews from our travellers on Google.</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                We share only verified feedback. Travelled with Kashmir Holiday Lab? Your review on Google helps other
                families and couples plan their Kashmir trip.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a href={BUSINESS.googleProfile} target="_blank" rel="noopener noreferrer" className="btn btn-gold px-5">
                  Read Google Reviews
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
                <WhatsAppLink location="reviews" className="btn btn-glass px-5">
                  <WhatsAppIcon className="size-4" />
                  Talk to Our Team
                </WhatsAppLink>
              </div>
            </div>
          </Reveal>
        )}

        <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-4">
          <GoogleBadge variant="card" />
          {reviews.length > 0 && (
            <a
              href={BUSINESS.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline"
            >
              Read all reviews or write one on Google
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
