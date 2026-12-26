import InnerPage, { Questions, Split } from "@/components/InnerPage";
import { meta } from "@/lib/meta";
import { faq } from "@/lib/schema";

export const metadata = meta(
  "/daman-snowfall",
  "Snowfall in Daman, Nepal: when it snows and how to go | Pinus Hotel",
  "When does it snow in Daman? Most snow comes in January and February. See past snowfalls, road closures on the Tribhuvan Highway, what to pack and where to stay.",
);

const snowfalls = [
  { when: "February 2022", what: "Snow closed the Tribhuvan Highway at Daman and Simbhanjyang for two days." },
  { when: "February 2021", what: "The highway closed for part of a day at Simbhanjyang while crews cleared the snow." },
  { when: "February 2019", what: "The heaviest in about 15 years. Police reported around four feet of snow on the highway." },
  { when: "January 2018", what: "About two feet of snow at Daman and Simbhanjyang left many travellers waiting on the road." },
];

const questions = [
  { q: "Which month is best for snow in Daman?", a: "January and February. All the big snowfalls listed on this page came in those two months. Snow can also fall in December." },
  { q: "Is there snow in Daman today?", a: "It changes from day to day, so ask us. Message or call +977 985 508 8360 and we will tell you what we can see from the hotel." },
  { q: "Can I reach Daman when it snows?", a: "Often, but not always. Heavy snow has closed the Tribhuvan Highway between Daman and Simbhanjyang for hours or even days. Pinus Hotel is below that stretch when you come from Kathmandu. Check the road before you leave." },
  { q: "How long does the snow stay?", a: "Light snow can melt within a day once the sun is out. Come as soon as the road is open, and look higher up towards Simbhanjyang for snow that lasts longer." },
];

export default function Page() {
  return (
    <InnerPage
      path="/daman-snowfall"
      label="Snowfall in Daman"
      title="Snowfall in Daman"
      photo="valley"
      alt="Snow peaks of the Himalaya on the horizon above the pine forests and hills of Daman"
      intro="Daman is one of the nearest places to Kathmandu where you may wake up to snow. It comes in some weeks of winter and not in others. Here is when to look for it, and how to get here safely."
      graph={[faq(questions)]}
      ask={{ title: "Is it snowing now?", text: "Ask us before you leave. We can see the hills from here.", button: "Ask on WhatsApp", message: "Hello Pinus Hotel, is there snow in Daman now, and is the road open?" }}
    >
      <section className="ways">
        <h2>When it snowed before</h2>
        <table className="two">
          <tbody>
            {snowfalls.map((s) => (
              <tr key={s.when}>
                <th scope="row">{s.when}</th>
                <td>{s.what}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>From reports in The Himalayan Times, Nepal News and Ratopati. No one can promise snow on a date, so watch the forecast for rain on a cold day: up here it can turn to snow.</p>
      </section>
      <Split title="Getting here in winter" photo="steps" alt="Stone steps climbing to the guest houses of Pinus Hotel">
        <p>
          Start early so you arrive in daylight, and check that the Tribhuvan Highway is open. Go slowly even after the road is cleared, because ice stays in the shade.
        </p>
        <p>
          The highest and snowiest part of the road is above Daman, towards Simbhanjyang. From Kathmandu you reach Pinus Hotel before it. <a href="/how-to-reach-daman">See the roads and driving times</a>
        </p>
      </Split>
      <Split title="What to bring" photo="fire" alt="Open fire with grilled food on a table" flip>
        <ul>
          <li>A warm jacket, hat, gloves and dry socks</li>
          <li>Shoes with a good grip</li>
          <li>A spare day, in case the road closes</li>
          <li>Any medicine you need, for longer than planned</li>
        </ul>
        <p>
          In the evening there is a fire to sit by. <a href="/rooms">See rooms and prices</a>
        </p>
      </Split>
      <Questions title="Snow questions" items={questions} />
    </InnerPage>
  );
}
