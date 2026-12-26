import InnerPage, { Questions } from "@/components/InnerPage";
import { meta } from "@/lib/meta";
import { faq } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = meta(
  "/how-to-reach-daman",
  "How to reach Daman from Kathmandu: distance, time, roads | Pinus Hotel",
  "Kathmandu to Daman is about 50 km by the Chitlang road or 68 km by the Tribhuvan Highway, a little over two hours by car. Routes from Hetauda and the airport too.",
);

const routes = [
  { from: "Kathmandu, by Chitlang", km: "50 km", time: "2 h 10 min", note: "The shortest way. It climbs over Chandragiri and passes Chitlang. Expect steep bends." },
  { from: "Kathmandu, by the Tribhuvan Highway", km: "68 km", time: "2 h 25 min", note: "The simpler road for a bus or a first visit. Turn south at Naubise and follow the highway up." },
  { from: "Kathmandu airport", km: "55 km", time: "2 h 20 min", note: "From Tribhuvan International Airport by the Chitlang road." },
  { from: "Hetauda", km: "62 km", time: "2 h 15 min", note: "Up from the plains on the Tribhuvan Highway, over the pass and through Daman." },
];

const questions = [
  { q: "How far is Daman from Kathmandu?", a: "Pinus Hotel in Daman is about 50 km from central Kathmandu by the Chitlang road and about 68 km by the Tribhuvan Highway." },
  { q: "How long does the drive take?", a: "Allow a little over two hours in good conditions. Rain, fog and roadworks can make it longer, especially in the monsoon." },
  { q: "Can the hotel arrange a vehicle?", a: "Yes. Tell us where you are starting from, how many you are and when, and we will arrange one." },
  { q: "Where exactly is Pinus Hotel?", a: "On the Tribhuvan Highway at Naya Gaun, Daman, in Thaha Municipality, Makwanpur. Search for “Pinus hotel” in Google Maps." },
];

export default function Page() {
  return (
    <InnerPage
      path="/how-to-reach-daman"
      label="How to reach Daman"
      title="How to reach Daman"
      photo="steps"
      alt="Stone steps climbing to the yellow guest houses of Pinus Hotel under prayer flags"
      intro="Daman is in the hills south-west of Kathmandu. Two roads go there, and both take a little over two hours by car. Pinus Hotel is right on the highway at Naya Gaun, so there is no last stretch of track to find."
      graph={[faq(questions)]}
      ask={{ title: "Need a ride up?", text: "Tell us where you start, when, and how many you are.", button: "Ask on WhatsApp", message: "Hello Pinus Hotel, I need a vehicle to Daman. Can you arrange one?" }}
    >
      <section className="ways">
        <h2>Roads and driving times</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">From</th>
              <th scope="col">Distance</th>
              <th scope="col">By car</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.from}>
                <th scope="row">
                  {r.from}
                  <span>{r.note}</span>
                </th>
                <td>{r.km}</td>
                <td>{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Distances and times are to the hotel, from Google Maps in December 2026. Times are without long stops.</p>
        <a className="btn" href={site.directionsUrl} target="_blank" rel="noopener">
          Get directions
        </a>
      </section>
      <Questions title="Questions about the trip" items={questions} />
    </InnerPage>
  );
}
