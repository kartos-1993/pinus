import Picture from "../Picture";

const moments = [
  {
    title: "Walk to the temple",
    text: "Follow the forest trail to Rikheshwor Mahadev under hundreds of prayer flags. Guides are available for every level.",
    photo: "stupa",
    alt: "Stone shrine under strings of bright prayer flags",
  },
  {
    title: "Barbecue at dusk",
    text: "Dinner comes off the grill outdoors, with live music while it cooks.",
    photo: "music",
    alt: "Friends around a lantern-lit table with a guitar",
  },
  {
    title: "Stay for the fire",
    text: "Nights are cool up here. Pull a chair close, wrap up warm and look for stars between the trees.",
    photo: "fire",
    alt: "Open fire with grilled food and drinks on a table",
  },
] as const;

export default function Days() {
  return (
    <div className="pin d">
      <section className="days flat" id="days">
        <div className="sky d" />
        <div className="sky e" />
        <div className="sky n" />
        <div className="edge m" />
        <div className="edge m nt" />
        <div className="edge" />
        <div className="edge nt" />
        <div className="stg">
          <div className="tx">
            {moments.map((m, i) => (
              <article key={m.title} className={i ? "l" : "k"}>
                <h2>{m.title}</h2>
                <p>{m.text}</p>
              </article>
            ))}
          </div>
          <div className="fr">
            {moments.map((m) => (
              <Picture key={m.photo} name={m.photo} alt={m.alt} sizes="(max-width: 760px) 100vw, 50vw" />
            ))}
          </div>
        </div>
        <canvas id="fly" aria-hidden="true" />
      </section>
    </div>
  );
}
