import Picture from "../Picture";

export default function Dining() {
  return (
    <section className="din" id="table">
      <div className="w">
        <h2 data-split="">Eat with the mountains at the window</h2>
        <figure className="cut a" data-cut="">
          <Picture name="dining" alt="Bright dining room at Pinus Hotel with polished floor, pine tables and tall windows" sizes="(max-width: 760px) 100vw, 64vw" />
        </figure>
        <p className="p" data-up="">
          Tall windows run the length of the dining room. The kitchen cooks Nepali favourites and international dishes, served at solid pine tables.{" "}
          <a href="/restaurant">More about the restaurant</a>
        </p>
        <figure className="cut b" data-cut="">
          <Picture name="window" alt="Snow peaks framed in the dining room windows" sizes="(max-width: 760px) 100vw, 60vw" />
        </figure>
        <figure className="cut c" data-cut="">
          <Picture name="table" alt="Guests sharing a sunny meal at a long table" sizes="(max-width: 760px) 100vw, 50vw" />
        </figure>
      </div>
    </section>
  );
}
