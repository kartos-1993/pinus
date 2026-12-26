import InnerPage, { Questions, Split } from "@/components/InnerPage";
import { meta } from "@/lib/meta";
import { faq } from "@/lib/schema";

export const metadata = meta(
  "/things-to-do-in-daman",
  "Things to do in Daman, Nepal: views, temple, garden, snow | Pinus Hotel",
  "What to see in Daman: the view tower and Himalaya sunrise, Rikheshwor Mahadev temple, the botanical garden, rhododendrons in spring and snow in winter.",
);

const questions = [
  { q: "When is the best time to visit Daman?", a: "Go in autumn, around September to November, for the clearest mountain views. Go around February and March for rhododendrons. Go in winter, December to February, for the chance of snow." },
  { q: "Does it snow in Daman?", a: "Yes, some winters bring snow to the hills around Daman, most often in January and February. It depends on the weather, so call us before you travel." },
  { q: "Can you see Mount Everest from Daman?", a: "On a very clear day the view from Daman reaches from Dhaulagiri in the west to Everest in the east." },
  { q: "How high is Daman?", a: "Daman is about 2,322 metres above sea level. Pinus Hotel is a little lower on the road, at about 2,000 metres." },
  { q: "Is one night enough?", a: "One night gives you a sunset, a sunrise and a morning at the temple or garden. Stay two nights to do both slowly and leave room for a cloudy morning." },
];

export default function Page() {
  return (
    <InnerPage
      path="/things-to-do-in-daman"
      label="Things to do in Daman"
      title="Things to do in Daman"
      photo="hill"
      alt="Pine covered hill and blue ridges near Daman under a wide sky"
      intro="Daman is a small hill village in Makwanpur, known for one of the widest Himalaya views in Nepal. Here is how our guests spend a day or two, with distances from Pinus Hotel."
      graph={[faq(questions)]}
      ask={{ title: "Want help planning your days?", text: "Tell us how many days you have and we will suggest a plan.", button: "Ask on WhatsApp", message: "Hello Pinus Hotel, I’m planning a trip to Daman. Can you help me with what to see?" }}
    >
      <Split title="Watch the sun reach the peaks" photo="valley" alt="The Daman valley with pine forest in front and a line of Himalayan snow peaks behind">
        <p>
          Get up before the sun. The snow peaks turn pink first, then gold, and the valley is often still in mist. You can watch from the hotel, or drive about 15 minutes up to the
          Daman view tower.
        </p>
      </Split>
      <Split title="Walk to Rikheshwor Mahadev" photo="stupa" alt="Stone shrine under strings of bright prayer flags in the forest" flip>
        <p>
          This Shiva temple is in the forest above the highway, under hundreds of prayer flags. The start of the path is about 8 km from the hotel, or 20 minutes by car. The last part is
          on foot through the trees. Guides are available for every level.
        </p>
        <p>The temple is busiest at the festivals of Fagu Purnima and Thulo Ekadashi.</p>
      </Split>
      <Split title="Come up for the spring flowers" photo="blossom" alt="Pink spring blossom in front of Pinus Hotel">
        <p>
          The Mountain Botanical Garden is one of the oldest in Nepal and grows several kinds of rhododendron, the national flower. It is about 6 km from the hotel, or 15 minutes by car. Come around
          February and March to see them in bloom.
        </p>
      </Split>
      <Split title="Stop at Chitlang and Kulekhani on the way" photo="terrace" alt="Terraced hillside and forest around the hotel" flip>
        <p>
          If you drive up from Kathmandu by the shorter road, you pass Chitlang village and come close to the Kulekhani lake, also called Indra Sarobar. Both make a good stop for tea and a walk.{" "}
          <a href="/how-to-reach-daman">See the roads to Daman</a>
        </p>
      </Split>
      <Split title="Play in the snow" photo="steps" alt="Stone steps and terraces at Pinus Hotel, on the hill below Daman">
        <p>
          Some winters bring snow to Daman, most often in January and February. It can close the road for a while, so plan a spare day.{" "}
          <a href="/daman-snowfall">When it snows and how to go</a>
        </p>
      </Split>
      <Split title="Stay in for the evening" photo="fire" alt="Open fire with grilled food on a table" flip>
        <p>Nights are cool even in summer. We light the barbecue, there is music while it cooks, and afterwards you can sit by the fire and look for stars.</p>
      </Split>
      <Questions title="Good to know before you come" items={questions} />
    </InnerPage>
  );
}
