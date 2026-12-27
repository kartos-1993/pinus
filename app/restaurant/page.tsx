import InnerPage, { Split } from "@/components/InnerPage";
import { meta } from "@/lib/meta";
import { restaurant } from "@/lib/schema";

export const metadata = meta(
  "/restaurant",
  "Restaurant in Daman with mountain views | Pinus Hotel",
  "Nepali and international food in a bright dining room at Naya Gaun, Daman, with snow peaks in the windows. Local produce and a 2-star cleanliness award.",
);

export default function Page() {
  return (
    <InnerPage
      path="/restaurant"
      label="Restaurant"
      title="Lunch with the Himalaya in the window"
      photo="dining"
      alt="Dining room of Pinus Hotel in Daman with pine tables, polished floor and tall windows"
      intro="The restaurant at Pinus Hotel is right on the Tribhuvan Highway at Naya Gaun, Daman. It has pine tables, tall windows along the whole room and, on a clear day, a row of snow peaks behind your plate."
      graph={[restaurant]}
      ask={{ title: "Bringing a group for a meal?", button: "Ask on WhatsApp", message: "Hello Pinus Hotel, I’d like to ask about a meal at the restaurant." }}
    >
      <Split title="Nepali favourites and dishes from further away" photo="window" alt="Snow peaks seen through the tall windows of the dining room">
        <p>The kitchen cooks local and international food with local and organic produce from the hills around Daman.</p>
        <p>
          On the menu are Thakali sets, khaja, choila, barbecue by the kilo and more. <a href="/menu">See the full menu with prices</a>
        </p>
        <p>Breakfast is included when you stay in the Double Bedroom Deluxe. Group packages include all meals.</p>
      </Split>
      <Split title="Room for the whole table" photo="table" alt="Guests sharing a sunny lunch at a long pine table" flip>
        <p>Big tables are easy here, and for larger groups we can set out a buffet. Let us know when you are coming and how many you are.</p>
      </Split>
      <Split title="Clean enough to win a badge for it" photo="buffet" alt="Stacked white plates and polished serving dishes on a pine counter">
        <p>The restaurant holds a 2-star cleanliness award. You will see the green badge on the window as you walk in.</p>
      </Split>
    </InnerPage>
  );
}
