import { ExternalLink, Star } from "lucide-react";
import { BUSINESS, CLAIMS } from "@/lib/site";
import { getGoogleReviews } from "@/lib/googleReviews";

export function GoogleG({ className = "size-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.8 3.6-4.9 6.7-4.9z" />
    </svg>
  );
}

/**
 * Google trust badge. Shows the LIVE rating and review count from Google (see
 * lib/googleReviews.js), or CLAIMS.googleRating if set manually. Otherwise it invites
 * visitors to read the reviews on Google.
 */
export default async function GoogleBadge({ variant = "pill" }) {
  const live = await getGoogleReviews();
  const r =
    live && live.rating && live.count
      ? { rating: live.rating.toFixed(1), count: live.count }
      : CLAIMS.googleRating;
  if (variant === "card") {
    return (
      <a
        href={BUSINESS.googleProfile}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-4 rounded-2xl bg-white p-4 shadow-[var(--shadow-card)] ring-1 ring-line transition-shadow hover:shadow-[var(--shadow-lift)]"
      >
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-light">
          <GoogleG className="size-8" />
        </span>
        <span className="min-w-0">
          {r ? (
            <>
              <span className="flex items-center gap-2">
                <span className="font-display text-3xl font-extrabold text-navy">{r.rating}</span>
                <span className="flex text-gold" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </span>
              </span>
              <span className="block text-sm text-muted">
                {r.count ? `Based on ${r.count} Google reviews` : "Rated 5 stars by our travellers on Google"}
              </span>
            </>
          ) : (
            <>
              <span className="font-display block text-lg font-extrabold text-navy">Kashmir Holiday Lab on Google</span>
              <span className="block text-sm text-muted">Read our reviews on Google Business Profile</span>
            </>
          )}
          <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-blue group-hover:underline">
            View Google Profile <ExternalLink className="size-3" aria-hidden="true" />
          </span>
        </span>
      </a>
    );
  }

  return (
    <a
      href={BUSINESS.googleProfile}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.6875rem] font-semibold text-navy shadow-sm transition-transform hover:-translate-y-0.5 sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs"
    >
      <GoogleG />
      {r ? (
        <>
          Google {r.rating}
          <span className="flex text-gold" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-3 fill-current" />
            ))}
          </span>
          <span className="text-muted">{r.count ? `(${r.count} reviews)` : "Reviews"}</span>
        </>
      ) : (
        <>
          <span className="sm:hidden">Google Reviews</span>
          <span className="hidden sm:inline">See our reviews on Google</span>
        </>
      )}
    </a>
  );
}
