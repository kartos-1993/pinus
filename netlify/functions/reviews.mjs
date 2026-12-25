/**
 * Fresh Google reviews for the home page, through Google's own Places service.
 * Switched off until GOOGLE_PLACES_API_KEY is set in Netlify; the page then keeps its built-in words.
 *
 * Google does not allow reviews to be stored, so nothing is cached here. The page asks only when a
 * visitor scrolls near the reviews. Set a daily limit on the key in Google Cloud to cap the cost.
 */
const PLACE = "ChIJmYm7xNsx6zkRJQ2EUJ4F1DQ";
const none = (seconds) =>
  new Response(null, { status: 204, headers: { "Cache-Control": `public, max-age=${seconds}`, "Netlify-CDN-Cache-Control": `public, max-age=${seconds}` } });

const handler = async () => {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return none(3600);
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${PLACE}?languageCode=en`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews" },
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) {
      console.error("Google Places answered", r.status);
      return none(300);
    }
    const place = await r.json();
    const reviews = (place.reviews ?? [])
      .filter((v) => v.text?.text && v.authorAttribution)
      .map((v) => ({
        name: v.authorAttribution.displayName,
        profile: v.authorAttribution.uri,
        photo: v.authorAttribution.photoUri,
        stars: Math.round(v.rating),
        when: v.relativePublishTimeDescription,
        text: shorten(v.text.text),
      }));
    return Response.json({ rating: place.rating, count: place.userRatingCount, reviews }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("Google Places:", e.message);
    return none(300);
  }
};

export default handler;

/** Long reviews end at a whole word. The name links to the reviewer on Google Maps. */
const shorten = (t) => {
  const s = t.replace(/\s+/g, " ").trim();
  return s.length <= 150 ? s : `${s.slice(0, 150).replace(/\s\S*$/, "")}…`;
};

export const config = { path: "/api/reviews" };
