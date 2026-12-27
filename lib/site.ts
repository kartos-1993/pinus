/** Facts about the hotel. Every page, the search data and the contact links read from here. */
export const site = {
  name: "Pinus Hotel",
  url: "https://pinushotel.com.np",
  phone: "+9779855088360",
  phoneText: "+977 985 508 8360",
  whatsapp: "https://wa.me/9779855088360",
  email: "pinushotel.nepal@gmail.com",
  address: {
    street: "Tribhuvan Highway, Naya Gaun, Daman",
    locality: "Thaha Municipality",
    district: "Makwanpur",
    region: "Bagmati Province",
    postalCode: "44100",
    country: "NP",
  },
  /** The hotel's own pin on Google Maps. */
  geo: { latitude: 27.6184915, longitude: 85.0842096 },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Pinus+hotel+Daman&query_place_id=ChIJmYm7xNsx6zkRJQ2EUJ4F1DQ",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&origin=Kathmandu&destination=Pinus+hotel+Daman&destination_place_id=ChIJmYm7xNsx6zkRJQ2EUJ4F1DQ",
  /** Google rating as read on 26 December 2026. Update both numbers now and then. */
  google: { rating: 4.7, reviews: 89 },
  priceFrom: 2000,
  facebook: "https://www.facebook.com/pinushoteldaman/",
  instagram: "https://www.instagram.com/pinushotel/",
  /** Public by design: every visitor's browser sees it. Netlify can override it with NEXT_PUBLIC_GA_MEASUREMENT_ID. */
  analyticsId: "G-VKJB1ZSM6S",
} as const;

export const nrs = (n: number) => `Nrs ${n.toLocaleString("en-IN")}`;

export const pages = [
  { href: "/rooms", label: "Rooms and prices" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/menu", label: "Food menu" },
  { href: "/conference-hall", label: "Conference hall" },
  { href: "/things-to-do-in-daman", label: "Things to do in Daman" },
  { href: "/daman-snowfall", label: "Snowfall in Daman" },
  { href: "/how-to-reach-daman", label: "How to reach Daman" },
] as const;
