import InnerPage, { Questions } from "@/components/InnerPage";
import Picture from "@/components/Picture";
import { meta } from "@/lib/meta";
import { rooms } from "@/lib/rooms";
import { faq, roomOffers } from "@/lib/schema";
import { nrs } from "@/lib/site";
import { whatsapp } from "@/lib/whatsapp";

export const metadata = meta(
  "/rooms",
  "Rooms and prices in Daman, Nepal | Pinus Hotel",
  "Hotel rooms in Daman from Nrs 2,000. Double and single rooms with clean attached bathrooms and wifi, plus group packages with all meals for 14 or 28 people.",
);

const questions = [
  { q: "How much is a room at Pinus Hotel?", a: "The Double Bedroom Deluxe is Nrs 2,200 and the Single Bedroom Comfort is Nrs 2,000." },
  { q: "Is breakfast included?", a: "Breakfast is included with the Double Bedroom Deluxe. Both group packages include all meals." },
  { q: "Does every room have its own bathroom?", a: "The double and single rooms each have an attached bathroom." },
  { q: "Can a large group stay?", a: "Yes. There are packages for 14 people and for 28 people with all meals, a common area and wifi. Message us for the full cost." },
  { q: "How do I book?", a: "Choose your room, dates and guests on the home page and send the ready-made message on WhatsApp, or call +977 985 508 8360." },
];

export default function Page() {
  return (
    <InnerPage
      path="/rooms"
      label="Rooms and prices"
      title="Rooms in the pines at Daman"
      photo="prayer-flags"
      alt="Yellow guest houses of Pinus Hotel on stone terraces with prayer flags strung between them"
      intro="Our rooms are in small yellow houses on stone terraces, with gardens and steps between them. You get fresh linen, a clean bathroom of your own and wifi. Prices start at Nrs 2,000."
      graph={[...roomOffers, faq(questions)]}
      ask={{ title: "Which dates suit you?", button: "Ask on WhatsApp", message: "Hello Pinus Hotel, I’d like to book a room. Which dates do you have free?" }}
    >
      <div className="rlist">
        {rooms.map((r) => (
          <article key={r.id} id={r.id}>
            <div className="shots">
              {r.photos.map((p, i) => (
                <figure key={p.name} className="cut">
                  <Picture name={p.name} alt={p.alt} sizes={i ? "(max-width: 760px) 60vw, 26vw" : "(max-width: 760px) 100vw, 56vw"} />
                </figure>
              ))}
            </div>
            <div className="info">
              <h2>{r.name}</h2>
              <p className="pr">{nrs(r.price)}</p>
              <ul>
                {r.list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <a
                className="btn"
                href={whatsapp(`Hello Pinus Hotel, I’d like to book the ${r.name}. Which dates do you have free?`)}
                target="_blank"
                rel="noopener"
                aria-label={`Ask on WhatsApp about the ${r.name}`}
              >
                Ask on WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
      <Questions title="Before you book" items={questions} />
    </InnerPage>
  );
}
