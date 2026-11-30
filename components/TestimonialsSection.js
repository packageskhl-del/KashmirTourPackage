import { ExternalLink, MessageSquareQuote } from "lucide-react";
import { BUSINESS } from "@/lib/site";
import { REVIEWS } from "@/lib/reviews";
import GoogleBadge from "./GoogleBadge";
import ReviewCarousel from "./ReviewCarousel";
import Reveal from "./Reveal";
import { WhatsAppIcon, WhatsAppLink } from "./ContactLinks";

// Verified reviews only (lib/reviews.js). While empty, an honest invitation to read
// reviews on Google is shown instead of placeholder testimonials.
export default function TestimonialsSection() {
  return (
    <section id="reviews" className="section-y relative isolate overflow-hidden bg-navy text-white" aria-labelledby="reviews-title">
      <div className="absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-blue/40 blur-3xl" aria-hidden="true" />
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow eyebrow-dark">Testimonials</p>
          <h2 id="reviews-title" className="h2 mt-3 text-white">
            What Our <span className="text-gold">Travellers Say</span>
          </h2>
        </Reveal>

        {REVIEWS.length > 0 ? (
          <div className="mt-10">
            <ReviewCarousel reviews={REVIEWS} />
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

        <div className="mx-auto mt-8 max-w-md">
          <GoogleBadge variant="card" />
        </div>
      </div>
    </section>
  );
}
