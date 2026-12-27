import { lowest, menu } from "@/lib/menu";
import { nrs } from "@/lib/site";
import Picture from "../Picture";

/** The parts of the food menu. Pointing at one shows its photo; on phones they are cards to swipe. */
export default function Menu() {
  return (
    <section className="food" id="food">
      <div className="w">
        <h2 data-split="">What’s cooking</h2>
        <ul data-lenis-prevent-touch="">
          {menu.map((s) => (
            <li key={s.id}>
              <a href={`/menu#${s.id}`}>
                <Picture name={s.photo} alt="" sizes="(max-width: 860px) 70vw, 46vw" />
                <b>{s.title}</b>
                <span>{s.groups[0].per ? `${nrs(lowest(s))} a kilo` : `from ${nrs(lowest(s))}`}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="btn" href="/menu">
          See the full menu
        </a>
      </div>
    </section>
  );
}
