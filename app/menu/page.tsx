import InnerPage from "@/components/InnerPage";
import MenuBook from "@/components/MenuBook";
import { credits, licence } from "@/lib/menu";
import { meta } from "@/lib/meta";
import { foodMenu, restaurant } from "@/lib/schema";

export const metadata = meta(
  "/menu",
  "Food menu and prices: Thakali sets, barbecue | Pinus Hotel, Daman",
  "The full food menu of Pinus Hotel in Daman with prices. Thakali khana sets from Rs 300, khaja sets, choila, barbecue, noodles, breakfast and tea.",
);

export default function Page() {
  return (
    <InnerPage
      path="/menu"
      label="Food menu"
      title="What we’re cooking"
      photo="table"
      alt="Guests sharing a sunny lunch at a long pine table at Pinus Hotel"
      intro="Thakali sets, khaja plates, meat from the barbecue and hot tea with the mountains in the window. Here is everything we cook, with the price."
      graph={[restaurant, foodMenu]}
      ask={{ title: "Coming as a group?", text: "Tell us how many you are and when you will arrive, and we will have the kitchen ready.", button: "Ask on WhatsApp", message: "Hello Pinus Hotel, we are a group and would like to eat at the restaurant." }}
    >
      <MenuBook />
      <div className="mnote">
        <p>
          <i className="vg" aria-hidden="true">
            <span />
          </i>{" "}
          marks dishes without meat, fish or egg. Please tell us about any allergy before you order.
        </p>
        <details>
          <summary>About the photos</summary>
          <p>
            The food photos show the same kinds of dish, but they were not taken in our kitchen, so your plate may look different. Cropped and
            colour-corrected photos, shared under <a href={licence.url}>{licence.name}</a>:{" "}
            {credits.map((c, i) => (
              <span key={c.page}>
                {i > 0 && ", "}
                <a href={c.page}>{c.what}</a> by {c.by}
              </span>
            ))}
            . Other food photos are from Unsplash.
          </p>
        </details>
      </div>
    </InnerPage>
  );
}
