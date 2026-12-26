import Picture from "../Picture";

/** The opening words with the pine that draws itself, then the photograph that opens to full screen. */
export default function Welcome() {
  return (
    <>
      <section className="air" id="air">
        <p id="say">
          At about 2,000 metres the air smells of pine. The mornings are quiet, the rooms are clean, and on a clear day the snow peaks line up from one side of
          the sky to the other.
        </p>
        <svg id="gt" viewBox="0 0 120 220" aria-hidden="true" />
      </section>
      <section className="grow dk" id="grow">
        <div id="gr">
          <Picture name="hill" alt="Pine covered hillside beside Pinus Hotel under a bright blue sky" sizes="max(100vw, 134vh)" phone={{ name: "hill-tall", sizes: "100vw" }} />
        </div>
        <h2 data-split="">The forest starts at the door</h2>
      </section>
    </>
  );
}
