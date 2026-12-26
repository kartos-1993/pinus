import Picture from "../Picture";

const facts = [
  {
    title: "2-star cleanliness award",
    text: "Our restaurant holds a two-star award for cleanliness. Look for the green badge on the window.",
    icon: "M24 5l5.6 12 13 1.6-9.6 9 2.500 13L24 34l-11.500 6.600 2.500-13-9.600-9 13-1.600z",
  },
  {
    title: "Your own bathroom",
    text: "Every double and single room has a clean attached bathroom, so you never share.",
    icon: "M24 5c8 11 13 17 13 25a13 13 0 01-26 0c0-8 5-14 13-25zM18 31a7 7 0 006 6",
  },
  {
    title: "Fresh, local cooking",
    text: "Meals are made with local and organic produce from the hills around Daman.",
    icon: "M8 40C8 18 22 8 41 7c0 20-9 33-27 33M8 42c5-13 12-20 22-25",
  },
];

export default function Clean() {
  return (
    <section className="clean" id="clean">
      <div className="t">
        <h2 data-split="">As clean as the mountain air</h2>
        <p data-up="">
          Wipe the mist from the window. That clear, just-washed feeling is what we want you to notice when you open the door to your room.
        </p>
      </div>
      <div className="glass" id="glass" data-cur="Wipe" data-fx=".22" data-fy=".6">
        <Picture
          id="view"
          name="valley"
          alt="The valley, pines and snow peaks through a clean window"
          sizes="max(92vw, 200vh)"
          phone={{ name: "view-tall", sizes: "max(94vw, 53vh)" }}
        />
        <canvas id="fog" aria-hidden="true" />
        <p className="hint" id="hint">
          <span>
            <svg viewBox="0 0 32 32" width="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 18V8a2.500 2.500 0 015 0v7l7 1.700c1.600.4 2.500 1.700 2.300 3.300L25.500 27H14.500l-6-7.500c-1.700-2.300 1-4.300 2.700-2.500z" />
            </svg>
            <b>Wipe the glass</b>
          </span>
        </p>
      </div>
      <ul className="facts">
        {facts.map((f) => (
          <li key={f.title} data-up="">
            <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d={f.icon} />
            </svg>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
