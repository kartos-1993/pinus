import { rooms } from "@/lib/rooms";
import { nrs, site } from "@/lib/site";
import { whatsapp } from "@/lib/whatsapp";
import Picture from "../Picture";

const hello = whatsapp("Hello Pinus Hotel, I’d like to book a room.");

export default function Book() {
  return (
    <>
      <section className="book" id="book">
        <div className="w">
          <h2 data-split="">When would you like to come?</h2>
          <form id="f">
            <fieldset>
              <legend>
                <h3>Pick a stay</h3>
              </legend>
              <div className="ch" id="ch">
                {rooms.map((r, i) => (
                  <label key={r.id}>
                    <input type="radio" name="room" value={i} defaultChecked={!i} />
                    <span>
                      <Picture name={r.photos[0].name} alt="" sizes="(max-width: 620px) 60vw, 24vw" />
                    </span>
                    <b>{r.name}</b>
                    {nrs(r.price)}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>
                <h3>Pick your dates</h3>
              </legend>
              <div className="cal" id="cal">
                <p>Tell us your dates on WhatsApp or by phone.</p>
              </div>
            </fieldset>
            <fieldset style={{ margin: 0 }}>
              <legend>
                <h3>How many guests?</h3>
              </legend>
              <div className="st">
                <button type="button" className="hb" id="gm" aria-label="One guest fewer">
                  <svg viewBox="0 0 24 24" width="22" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 12h16" />
                  </svg>
                </button>
                <output id="gn" aria-live="polite">
                  2
                </output>
                <button type="button" className="hb" id="gp" aria-label="One guest more">
                  <svg viewBox="0 0 24 24" width="22" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 12h16M12 4v16" />
                  </svg>
                </button>
              </div>
            </fieldset>
          </form>
          <div className="msg">
            <blockquote id="m" aria-live="polite">
              Hello Pinus Hotel, I’d like to book a room.
            </blockquote>
            <a className="btn" id="wa" target="_blank" rel="noopener" href={hello}>
              Send on WhatsApp
            </a>
            <p>
              WhatsApp opens with this message ready to send. Or call <a href={`tel:${site.phone}`}>{site.phoneText}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function BookingBar() {
  return (
    <div id="bar">
      <span id="bt">From {nrs(site.priceFrom)}</span>
      <a className="btn" id="b1" href="#book">
        Choose dates
      </a>
      <a className="btn" id="b2" target="_blank" rel="noopener" href={hello} hidden>
        Send
      </a>
    </div>
  );
}
