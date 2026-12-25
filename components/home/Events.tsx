import Picture from "../Picture";

export default function Events() {
  return (
    <section className="ev" id="events">
      <div className="w">
        <figure className="cut" data-cut="">
          <Picture name="event" alt="A gathering in the bright conference hall at Pinus Hotel, Daman" sizes="(max-width: 760px) 100vw, 55vw" />
        </figure>
        <div>
          <h2 data-split="">Meet up here, 200 at a time</h2>
          <p data-up="">
            Our conference hall seats up to 200 people in any layout you need. <a href="/conference-hall">See the hall</a>
          </p>
          <ul data-up="">
            <li>HD projectors, sound and video conferencing</li>
            <li>Dedicated fibre internet</li>
            <li>Technical help and catering</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
