import { site } from "@/lib/site";

const words = [
  ["A holiday to remember with clean room and beautiful view.", "Sunil Sharma"],
  ["Quality food, good ambience and greenery all around.", "Pragya Manandhar"],
  ["Hotel is in perfect location with wonderful view.", "Bisheshwor Bhatta"],
  ["Nice view in the morning.", "Saajan Raut"],
  ["One of the best places to visit and stay for a weekend getaway.", "Nabaraj Karki"],
  ["Peaceful and beautiful place.", "Wingedman"],
  ["The ambiance is elegant and inviting.", "Gaurab Dhungana"],
  ["The food and the service is the best.", "Nirvik Singh Mahara"],
];

export default function Guests() {
  return (
    <section className="gu dk">
      <div className="gh">
        <h2 data-split="">Kind words from guests</h2>
        <a className="gr" href={site.mapUrl} target="_blank" rel="noopener" data-up="">
          <b>{site.google.rating}</b>
          <span>
            out of 5 on Google
            <br />
            from {site.google.reviews} reviews
          </span>
        </a>
      </div>
      <ul className="mq" id="mq">
        {words.map(([text, name]) => (
          <li key={name}>
            <blockquote>“{text}”</blockquote>
            <p>{name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
