// Server-only module: used by server components, never imported by client code.
import { cacheLife } from "next/cache";

// LIVE GOOGLE REVIEWS (Google Places API — New)
//
// Shows the real rating, review count and latest reviews from the Kashmir Holiday Lab
// Google Business Profile. New reviews appear automatically: the data is refreshed
// in the background about once an hour.
//
// Setup (server environment variables, never exposed to the browser):
//   GOOGLE_PLACES_API_KEY  API key with "Places API (New)" enabled (Google Cloud Console)
//   GOOGLE_PLACE_ID        optional. If empty, the business is looked up by name.
//
// Limits set by Google: the Places API returns at most 5 reviews (the ones Google
// considers most relevant). Showing every review requires the Google Business
// Profile API with owner sign-in. Review text is shown unedited, with the author's
// name and a link back to Google, as Google's attribution rules require.

const API = "https://places.googleapis.com/v1";
const BUSINESS_QUERY = "Kashmir Holiday Lab, Kothi Bagh, Srinagar";
const BUSINESS_NAME = "kashmir holiday lab";

async function findPlaceId(key) {
  const res = await fetch(`${API}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id,places.displayName",
    },
    body: JSON.stringify({ textQuery: BUSINESS_QUERY }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`searchText ${res.status}`);
  const { places = [] } = await res.json();
  // Only accept an exact business-name match, never a different business.
  const match = places.find((p) => p.displayName?.text?.trim().toLowerCase() === BUSINESS_NAME);
  return match?.id || null;
}

/**
 * @returns {Promise<null | {
 *   rating: number, count: number, mapsUrl: string | null,
 *   reviews: Array<{ id: string, name: string, photo: string | null, authorUrl: string | null,
 *     rating: number, text: string, time: string, url: string | null }>
 * }>}
 */
export async function getGoogleReviews() {
  "use cache";
  cacheLife("hours");

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return null;

  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    if (!placeId) {
      console.error("[google-reviews] Business not found. Set GOOGLE_PLACE_ID.");
      return null;
    }

    const res = await fetch(`${API}/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews,googleMapsUri",
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`placeDetails ${res.status}`);
    const place = await res.json();

    const reviews = (place.reviews || [])
      .map((r, i) => ({
        id: r.name || `review-${i}`,
        name: r.authorAttribution?.displayName || "Google user",
        photo: r.authorAttribution?.photoUri || null,
        authorUrl: r.authorAttribution?.uri || null,
        rating: Number(r.rating) || 0,
        text: (r.originalText?.text || r.text?.text || "").trim(),
        time: r.relativePublishTimeDescription || "",
        url: r.googleMapsUri || null,
      }))
      .filter((r) => r.text);

    if (!place.rating && !reviews.length) return null;

    return {
      rating: Number(place.rating) || 0,
      count: Number(place.userRatingCount) || 0,
      mapsUrl: place.googleMapsUri || null,
      reviews,
    };
  } catch (err) {
    console.error("[google-reviews] Could not load reviews:", err?.message);
    return null;
  }
}
