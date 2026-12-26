import { site } from "@/lib/site";

/** Taken from the hotel's Google reviews. `photo` is the reviewer's own small Google picture. */
const words = [
  { text: "A holiday to remember with clean room and beautiful view…", name: "Sunil Sharma", photo: 5, stars: 5 },
  { text: "Quality food, good ambience and greenery all around…", name: "Pragya Manandhar", photo: 6, stars: 5 },
  { text: "Hotel is in perfect location with wonderful view.", name: "Bisheshwor Bhatta", photo: 7, stars: 5 },
  { text: "Nice view in the morning.", name: "Saajan Raut", photo: 8, stars: 5 },
  { text: "One of the best places to visit and stay for a weekend getaway.", name: "Nabaraj Karki", photo: 3, stars: 5 },
  { text: "Peaceful and beautiful place…", name: "Wingedman", photo: 2, stars: 4 },
  { text: "The ambiance is elegant and inviting…", name: "Gaurab Dhungana", photo: 1, stars: 5 },
  { text: "The food and the service is the best…", name: "Nirvik Singh Mahara", photo: 4, stars: 5 },
];

export default function Guests() {
  return (
    <section className="gu dk">
      <div className="gh">
        <h2 data-split="">Kind words from guests</h2>
        <a className="gr" href={site.mapUrl} target="_blank" rel="noopener" data-up="">
          <b id="gs">{site.google.rating}</b>
          <span>
            out of 5 on Google
            <br />
            from <span id="gc">{site.google.reviews}</span> reviews
          </span>
        </a>
      </div>
      <ul className="mq" id="mq">
        {words.map((w) => (
          <li key={w.name}>
            <blockquote>“{w.text}”</blockquote>
            <p className="who">
              <img src={`/guests/${w.photo}.webp`} alt="" width="88" height="88" loading="lazy" />
              <span>
                {w.name}
                <span className="sr" role="img" aria-label={`${w.stars} out of 5 stars`}>
                  {"★".repeat(w.stars)}
                </span>
              </span>
            </p>
          </li>
        ))}
      </ul>
      <p className="gn2" id="gn2">
        From our reviews on Google
      </p>
    </section>
  );
}
