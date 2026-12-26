import type { PhotoName } from "./photos";

export type Room = {
  id: string;
  name: string;
  price: number;
  guests: number;
  summary: string;
  list: string[];
  photos: { name: PhotoName; alt: string }[];
};

export const rooms: Room[] = [
  {
    id: "double",
    name: "Double Bedroom Deluxe",
    price: 2200,
    guests: 2,
    summary: "Double bed, attached bathroom, breakfast and wifi.",
    list: ["Double bed", "Clean attached bathroom", "Breakfast included", "Wifi"],
    photos: [
      { name: "room-beds", alt: "Hotel room with fresh white bed linen, pine bed frames and a window onto the trees" },
      { name: "room-view", alt: "Glass door from the room to a terrace, with trees and hills outside" },
      { name: "bathroom", alt: "Clean white tiled bathroom with basin and shower" },
    ],
  },
  {
    id: "single",
    name: "Single Bedroom Comfort",
    price: 2000,
    guests: 1,
    summary: "Single bed, attached bathroom and wifi.",
    list: ["Single bed", "Attached bathroom", "Wifi"],
    photos: [
      { name: "room-view", alt: "Room with a coat stand, kettle and a glass door looking out at the trees" },
      { name: "room-twin", alt: "Bright room with white linen on pine beds and a window between them" },
      { name: "bathroom", alt: "Clean white tiled bathroom with basin and shower" },
    ],
  },
  {
    id: "group",
    name: "Group Package Special",
    price: 2200,
    guests: 14,
    summary: "For 14 people, with all meals, a common area and wifi. Ask us for the full cost.",
    list: ["For 14 people", "All meals included", "Common area", "Wifi", "Ask us for the full cost"],
    photos: [
      { name: "prayer-flags", alt: "Yellow guest houses on stone terraces with prayer flags strung between them" },
      { name: "steps", alt: "Stone steps climbing to the guest houses under prayer flags" },
      { name: "table", alt: "A group of guests sharing lunch at a long pine table" },
    ],
  },
  {
    id: "large-group",
    name: "Large Group Package",
    price: 2000,
    guests: 28,
    summary: "For 28 people, with all meals, a common area and wifi. Ask us for the full cost.",
    list: ["For 28 people", "All meals included", "Common area", "Wifi", "Ask us for the full cost"],
    photos: [
      { name: "terrace", alt: "Guest house on its terrace beside a tall pine, with hills behind" },
      { name: "blossom", alt: "The hotel dining hall behind pink spring blossom" },
      { name: "dining-hall", alt: "Dining hall with rows of pine tables" },
    ],
  },
];
