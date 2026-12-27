import { menu, prices } from "./menu";
import { photoUrl, type PhotoName } from "./photos";
import { rooms } from "./rooms";
import { site } from "./site";

/** Search data (schema.org). Only facts the hotel has given or that its Google listing shows. */
const abs = (path: string) => new URL(path, site.url).href;
const img = (name: PhotoName) => abs(photoUrl(name));
export const HOTEL_ID = `${site.url}/#hotel`;

const amenity = (name: string) => ({ "@type": "LocationFeatureSpecification", name, value: true });

export const hotel = {
  "@type": "Hotel",
  "@id": HOTEL_ID,
  name: site.name,
  url: `${site.url}/`,
  description:
    "Pine forest hotel in Daman, Nepal, about 50 km from Kathmandu, with Himalaya views, clean rooms with attached bathrooms, a restaurant and a conference hall for up to 200 people.",
  image: (["valley", "prayer-flags", "room-beds", "dining"] as const).map(img),
  logo: abs("/web-app-manifest-512x512.png"),
  telephone: site.phone,
  email: site.email,
  priceRange: "Nrs 2,000 to Nrs 2,200",
  currenciesAccepted: "NPR",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", ...site.geo },
  hasMap: site.mapUrl,
  sameAs: [site.facebook, site.instagram],
  amenityFeature: ["Wifi", "Restaurant", "Attached bathroom", "Conference hall", "Mountain view", "Barbecue"].map(amenity),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "reservations",
    telephone: site.phone,
    email: site.email,
    availableLanguage: ["en", "ne"],
  },
  containsPlace: [
    { "@type": "Restaurant", "@id": `${site.url}/restaurant#restaurant`, name: "Pinus Hotel Restaurant" },
    { "@type": "EventVenue", "@id": `${site.url}/conference-hall#hall`, name: "Pinus Hotel Conference Hall" },
  ],
};

export const website = {
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  inLanguage: "en",
  publisher: { "@id": HOTEL_ID },
};

export const restaurant = {
  "@type": "Restaurant",
  "@id": `${site.url}/restaurant#restaurant`,
  name: "Pinus Hotel Restaurant",
  url: abs("/restaurant"),
  servesCuisine: ["Nepali", "Thakali", "International"],
  hasMenu: { "@id": `${site.url}/menu#menu` },
  telephone: site.phone,
  address: hotel.address,
  geo: hotel.geo,
  image: (["dining", "window", "table"] as const).map(img),
  containedInPlace: { "@id": HOTEL_ID },
};

export const foodMenu = {
  "@type": "Menu",
  "@id": `${site.url}/menu#menu`,
  name: "Pinus Hotel food menu",
  url: abs("/menu"),
  inLanguage: "en",
  hasMenuSection: menu.map((s) => ({
    "@type": "MenuSection",
    name: s.title,
    ...(s.text && { description: s.text }),
    url: abs(`/menu#${s.id}`),
    hasMenuItem: s.groups.flatMap((g) =>
      g.dishes.map((d) => ({
        "@type": "MenuItem",
        name: d.name,
        ...(d.about && { description: d.about }),
        ...(d.veg && { suitableForDiet: "https://schema.org/VegetarianDiet" }),
        offers: prices(d).map(([option, price]) => ({
          "@type": "Offer",
          price,
          priceCurrency: "NPR",
          ...((option || g.per) && { name: option || g.per }),
        })),
      })),
    ),
  })),
};

export const hall = {
  "@type": "EventVenue",
  "@id": `${site.url}/conference-hall#hall`,
  name: "Pinus Hotel Conference Hall",
  url: abs("/conference-hall"),
  maximumAttendeeCapacity: 200,
  telephone: site.phone,
  address: hotel.address,
  geo: hotel.geo,
  image: (["event", "event-guests"] as const).map(img),
  containedInPlace: { "@id": HOTEL_ID },
};

export const roomOffers = rooms.slice(0, 2).map((r) => ({
  "@type": "HotelRoom",
  "@id": `${site.url}/rooms#${r.id}`,
  name: r.name,
  description: r.summary,
  url: abs(`/rooms#${r.id}`),
  image: r.photos.map((p) => img(p.name)),
  occupancy: { "@type": "QuantitativeValue", maxValue: r.guests, unitCode: "C62" },
  amenityFeature: r.list.map(amenity),
  containedInPlace: { "@id": HOTEL_ID },
  offers: {
    "@type": "Offer",
    price: r.price,
    priceCurrency: "NPR",
    url: abs("/#book"),
    seller: { "@id": HOTEL_ID },
  },
}));

export const breadcrumb = (label: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: label, item: abs(path) },
  ],
});

export const faq = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
