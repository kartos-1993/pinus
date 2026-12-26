import InnerPage, { Split } from "@/components/InnerPage";
import { meta } from "@/lib/meta";
import { hall } from "@/lib/schema";

export const metadata = meta(
  "/conference-hall",
  "Conference hall in Daman, Nepal for 200 people | Pinus Hotel",
  "Hold your seminar, training or retreat in Daman. A bright hall for up to 200 people with projector, sound, video conferencing, fibre internet, catering and rooms.",
);

export default function Page() {
  return (
    <InnerPage
      path="/conference-hall"
      label="Conference hall"
      title="A bright hall for 200 people, away from the city"
      photo="event"
      alt="People seated around the bright conference hall at Pinus Hotel, Daman"
      intro="Bring your seminar, training or company retreat up to the pines. The conference hall at Pinus Hotel seats up to 200 people, and your group can eat and sleep in the same place."
      graph={[hall]}
      ask={{ title: "Planning an event?", button: "Ask on WhatsApp", message: "Hello Pinus Hotel, I’d like to hold an event in the conference hall. Can you tell me about dates and cost?" }}
    >
      <Split title="Everything is set up for you" photo="event-guests" alt="Guests seated along the side of the conference hall during a programme">
        <ul>
          <li>HD projectors, sound system and video conferencing</li>
          <li>Dedicated fibre internet</li>
          <li>Seating laid out the way you need it</li>
          <li>Technical help on the day</li>
          <li>Catering from our own kitchen</li>
        </ul>
      </Split>
      <Split title="Stay the night with your group" photo="terrace" alt="Guest house of Pinus Hotel beside a tall pine with forest hills behind" flip>
        <p>There are packages for 14 and for 28 people with all meals, a common area and wifi. After the last session there is a barbecue, a fire and very fresh air.</p>
        <p>
          <a href="/rooms#group">See the group packages</a>
        </p>
      </Split>
    </InnerPage>
  );
}
