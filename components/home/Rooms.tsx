import { photo } from "@/lib/photos";
import { rooms } from "@/lib/rooms";
import { nrs } from "@/lib/site";
import Picture from "../Picture";

/** What the full screen view needs to know about each room's photographs. */
const sheet = (r: (typeof rooms)[number]) =>
  JSON.stringify({
    list: r.list,
    photos: r.photos.map(({ name, alt }) => {
      const { src, widths, blur } = photo(name);
      return { src, widths, blur, alt };
    }),
  });

export default function Rooms() {
  return (
    <>
      <div className="pin r" id="rpin">
        <section className="rooms dk swipe" id="rooms">
          <div className="i" id="ri">
            <h2 data-split="">Sleep among the pines</h2>
            <p>
              Small houses on stone terraces, close to the forest. Breakfast is included with the double room. <a href="/rooms">See all rooms and prices</a>
            </p>
          </div>
          <div id="rv">
            <div className="rail" id="rail" tabIndex={-1}>
              {rooms.map((r) => (
                <article className="rm" key={r.id} data-room={sheet(r)}>
                  <figure data-cur="Look">
                    <Picture name={r.photos[0].name} alt={r.photos[0].alt} sizes="(max-width: 760px) 100vw, min(100vw, 1116px)" />
                  </figure>
                  <div className="d">
                    <h3>{r.name}</h3>
                    <b>{nrs(r.price)}</b>
                    <p>{r.summary}</p>
                    <button data-r={r.name} data-n={r.guests}>
                      See this stay
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="dt" id="dt" aria-hidden="true">
            {rooms.map((r) => (
              <i key={r.id} />
            ))}
          </div>
          <div className="pg" aria-hidden="true">
            <span id="rn">Room 1 of 4</span>
            <i id="rp" />
          </div>
        </section>
      </div>
      <dialog id="rd" aria-labelledby="rt1" data-lenis-prevent="">
        <div className="bg" />
        <div className="ph" id="rh" />
        <button className="hb x" id="rx">
          Close
        </button>
        <div className="pn">
          <h2 id="rt1">Room</h2>
          <p className="pr" id="rpr" />
          <div className="th" id="rth" />
          <ul id="rli" />
          <div className="ac">
            <button className="btn" id="rb">
              Choose dates
            </button>
            <button className="hb" id="rnx">
              Next room
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
