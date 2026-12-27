import type { PhotoName } from "./photos";

/**
 * The restaurant's food menu, copied from the printed card.
 * To change a price, edit the number here. Everything else on the site follows.
 */
export type Dish = {
  name: string;
  /** What it is, for guests who don't know the dish. */
  about?: string;
  /** One price, or several when the dish comes in more than one way. */
  price: number | Record<string, number>;
  /** Only for dishes that are clearly made without meat, fish or egg. */
  veg?: true;
};
export type Group = { title?: string; per?: string; dishes: Dish[] };
export type Section = {
  id: string;
  title: string;
  /** Short name for the row of buttons. */
  short: string;
  text?: string;
  photo: PhotoName;
  alt: string;
  extra?: { photo: PhotoName; alt: string };
  groups: Group[];
};

const veg = true as const;
const set = (name: string, rice: number, roti: number, v?: true): Dish => ({ name, price: { "with rice": rice, "with roti": roti }, veg: v });

export const menu: Section[] = [
  {
    id: "specials",
    title: "Pinus specials",
    short: "Specials",
    text: "The chef’s pick.",
    photo: "menu-mutton",
    alt: "Dark, slow-cooked meat curry in a copper bowl",
    extra: { photo: "menu-fish", alt: "Fried fish covered in sesame seeds" },
    groups: [
      {
        dishes: [
          { name: "Mutton Pakku", about: "Mutton cooked slowly with whole spices", price: 2600 },
          { name: "Sesame Fish Fry", about: "Fried fish with sesame seeds", price: 1200 },
        ],
      },
    ],
  },
  {
    id: "thakali",
    title: "Thakali khana sets",
    short: "Thakali sets",
    text: "Every set comes with dal, vegetable curry, saag (greens), Thakali achar, gundruk achar (fermented greens), mula achar (radish), fried potato, salad, papad, yogurt and ghee.",
    photo: "menu-thakali",
    alt: "Thakali set on a steel plate with rice, dal, curry, greens and pickles",
    groups: [
      { dishes: [set("Veg Set", 300, 325, veg), set("Paneer Set", 400, 425, veg), set("Chicken Set", 400, 425), set("Fish Set", 450, 475), set("Mutton Set", 550, 575)] },
    ],
  },
  {
    id: "khaja",
    title: "Khaja sets",
    short: "Khaja sets",
    text: "The Nepali afternoon plate: chiura (beaten rice), mixed achar, piro aalu (spicy potato), salad and bhatmas sandheko (spiced soybeans). Non-veg sets add their curry.",
    photo: "menu-khaja",
    alt: "Khaja set with beaten rice, spiced meat, potato, egg and salad on a red plate",
    groups: [
      {
        dishes: [
          { name: "Veg Khaja Set", price: 275, veg },
          { name: "Chicken Khaja Set", price: 300 },
          { name: "Fish Khaja Set", price: 375 },
          { name: "Mutton Khaja Set", price: 550 },
        ],
      },
      {
        title: "Sides",
        dishes: [
          { name: "Tawa Roti", about: "Flatbread from the griddle", price: 30, veg },
          { name: "Chiura", about: "Beaten rice", price: 75, veg },
          { name: "Boiled Egg", price: 50 },
          { name: "Poached Egg", price: 50 },
          { name: "Plain Omelette", price: 60 },
          { name: "Masala Omelette", price: 80 },
        ],
      },
    ],
  },
  {
    id: "starters",
    title: "Nepali starters",
    short: "Nepali starters",
    text: "Choila is smoky meat tossed with spices and oil. Sandheko means mixed fresh with onion, chilli and lemon.",
    photo: "menu-starters",
    alt: "Chicken choila with a dried red chilli and spring onion",
    groups: [
      {
        dishes: [
          { name: "Chicken Choila", price: 350 },
          { name: "Chicken Sandheko", price: 325 },
          { name: "Chicken Tawa", about: "Cooked on a hot griddle", price: 350 },
          { name: "Chicken Sausage Fry", price: 275 },
          { name: "Chicken Sausage Sandheko", price: 300 },
          { name: "Pangra Fry", about: "Fried chicken gizzards", price: 400 },
          { name: "Mutton Fry", price: 750 },
          { name: "Mutton Bhutan", about: "Fried offal with spices", price: 400 },
          { name: "Mutton Tauko, boiled or fried", about: "Meat from the head", price: 600 },
          { name: "Pork Sandheko", price: 400 },
          { name: "Pork Tawa", price: 425 },
          { name: "Mushroom Choila or Sandheko", price: 325, veg },
          { name: "Timur Aalu", about: "Potato with Nepali pepper", price: 150, veg },
          { name: "Aalu Jeera", about: "Potato with cumin", price: 100, veg },
          { name: "Corn Sandheko", price: 150, veg },
          { name: "Bhatmas Sandheko", about: "Soybeans", price: 125, veg },
          { name: "Peanut Sandheko", price: 140, veg },
          { name: "Wai Wai Sandheko", about: "Crunchy instant noodles", price: 125 },
          { name: "Plain Papad", price: 75, veg },
          { name: "Dry Papad", price: 80, veg },
          { name: "Masala Papad", price: 120, veg },
        ],
      },
    ],
  },
  {
    id: "barbecue",
    title: "Barbecue specials",
    short: "Barbecue",
    text: "Cooked over the fire and priced by the kilo, so it is good for sharing.",
    photo: "menu-barbecue",
    alt: "Marinated meat cooking on a charcoal grill",
    groups: [
      {
        per: "per kg",
        dishes: [
          { name: "Chicken Barbecue", price: 1050 },
          { name: "Pork Barbecue", price: 1300 },
          { name: "Mutton Barbecue", price: 2500 },
        ],
      },
    ],
  },
  {
    id: "continental",
    title: "Continental corner",
    short: "Continental",
    photo: "menu-snacks",
    alt: "Crisp golden pakoda on a dark plate",
    groups: [
      {
        dishes: [
          { name: "French Fries", price: 160, veg },
          { name: "Potato Wedges", price: 150, veg },
          { name: "Crispy Corn", price: 150, veg },
          { name: "Onion Pakoda", about: "Crisp fritters", price: 160, veg },
          { name: "Corn Pakoda", price: 160, veg },
          { name: "Paneer Pakoda", price: 300, veg },
          { name: "Chips Chilli", price: 200, veg },
          { name: "Paneer Chilli", price: 325, veg },
          { name: "Mushroom Chilli", price: 325, veg },
          { name: "Chicken Chilli", price: 350 },
          { name: "Pork Chilli", price: 400 },
          { name: "Chicken Roast", price: 350 },
          { name: "Buffalo Chicken Wings", price: 375 },
        ],
      },
    ],
  },
  {
    id: "noodles",
    title: "Noodles and fried rice",
    short: "Noodles and rice",
    photo: "menu-noodles",
    alt: "Fried noodles with carrot, cabbage and green pepper",
    groups: [
      {
        title: "Noodles",
        dishes: [
          { name: "Veg Noodles", price: 125, veg },
          { name: "Egg Noodles", price: 175 },
          { name: "Chicken Noodles", price: 200 },
          { name: "Mixed Noodles", price: 250 },
        ],
      },
      {
        title: "Fried rice",
        dishes: [
          { name: "Veg Fried Rice", price: 175, veg },
          { name: "Egg Fried Rice", price: 250 },
          { name: "Chicken Fried Rice", price: 275 },
          { name: "Mixed Fried Rice", price: 300 },
        ],
      },
    ],
  },
  {
    id: "soups",
    title: "Soups and salads",
    short: "Soups and salads",
    photo: "menu-soup",
    alt: "Clear soup with vegetables and parsley in a white bowl",
    groups: [
      {
        title: "Soups",
        dishes: [
          { name: "Veg Soup", price: 175, veg },
          { name: "Garlic Soup", price: 180, veg },
          { name: "Mushroom Soup", price: 225, veg },
          { name: "Hot and Sour Soup", price: 200 },
          { name: "Chicken Soup", price: 250 },
        ],
      },
      {
        title: "Salads",
        dishes: [
          { name: "Nepali Salad", price: 125, veg },
          { name: "Fruit Salad", price: 225, veg },
        ],
      },
    ],
  },
  {
    id: "breakfast",
    title: "Breakfast",
    short: "Breakfast",
    photo: "menu-breakfast",
    alt: "Stack of pancakes with honey, banana and blueberries",
    groups: [
      {
        dishes: [
          { name: "American Breakfast", about: "Toast, jam, sausage, hash brown, omelette, boiled corn, fruits, tea and coffee", price: 300 },
          { name: "Pancake with Fruits", about: "Two-layer pancake with honey, apple and banana", price: 250 },
          { name: "French Toast with Fruits", about: "Bread, honey, jam, banana, apple and orange", price: 275 },
          { name: "Bircher Muesli", about: "Yogurt, milk, oats, orange, apple, almonds or walnuts, and raisins", price: 350, veg },
        ],
      },
    ],
  },
  {
    id: "tea",
    title: "Tea, coffee and hot lemon",
    short: "Tea and coffee",
    photo: "menu-tea",
    alt: "Two glasses of milk tea with rusks on a dark tray",
    groups: [
      {
        dishes: [
          { name: "Milk Tea", price: 50, veg },
          { name: "Black Tea", price: 30, veg },
          { name: "Milk Coffee", price: 75, veg },
          { name: "Black Coffee", price: 60, veg },
          { name: "Hot Lemon with Honey", price: 90, veg },
        ],
      },
    ],
  },
];

export const prices = (d: Dish): [string, number][] => (typeof d.price === "number" ? [["", d.price]] : Object.entries(d.price));
/** The lowest price in the main group, so side dishes don’t count. */
export const lowest = (s: Section) => Math.min(...s.groups[0].dishes.flatMap((d) => prices(d).map((p) => p[1])));

/** Pictures under licences that ask for the photographer's name. */
export const credits = [
  { what: "Thakali set", by: "Gaurav Dhwaj Khadka", page: "https://commons.wikimedia.org/wiki/File:Chicken_Khana.jpg" },
  { what: "Noodles", by: "Gaurav Dhwaj Khadka", page: "https://commons.wikimedia.org/wiki/File:Chowmein_1.jpg" },
  { what: "Khaja set", by: "Relove3303", page: "https://commons.wikimedia.org/wiki/File:Khaja_set,_Kathmandu_,Nepal._DCS001.jpg" },
  { what: "Chicken choila", by: "Rajivkilanashrestha", page: "https://commons.wikimedia.org/wiki/File:Chhwela.jpg" },
];
export const licence = { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" };
