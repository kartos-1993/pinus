import { photo, photoUrl, srcSet } from "@/lib/photos";

const PHONE = "(max-width:700px) and (max-aspect-ratio:4/5)";
/** A tiny copy of the mountains sits inside the page, so a slow phone shows the view at once. It is removed when the photograph arrives. */
const preview = `#land .ridge{background:url("${photo("ridge").blur}") 0 0/100% 100% no-repeat}@media ${PHONE}{#land .ridge{background-image:url("${photo("ridge-phone").blur}")}}`;
const tidy = `(function(i){function f(){i.style.background="none"}if(i.complete&&i.naturalWidth)f();else i.addEventListener("load",f,{once:true})})(document.querySelector("#land .ridge"))`;
const wide = "max(108vw, 168vh)";

export default function Hero() {
  const ridge = photo("ridge");
  const phone = photo("ridge-phone");
  const sky = photo("sky");
  return (
    <div className="pin h">
      <style dangerouslySetInnerHTML={{ __html: preview }} />
      <section className="hero dk" id="hero">
        <div className="scene" id="far">
          <picture>
            <source type="image/avif" srcSet={srcSet(sky, "avif")} />
            <img className="ridge up0" src={photoUrl("sky")} width={sky.width} height={sky.height} alt="" fetchPriority="high" />
          </picture>
          <canvas aria-hidden="true" />
          <h1 className="name" id="nm">
            <span className="vh">Pinus Hotel, a pine forest hotel in Daman, Nepal</span>
            <span id="nmi" aria-hidden="true">
              {[..."Pinus"].map((c, i) => (
                <i key={i}>{c}</i>
              ))}
            </span>
          </h1>
        </div>
        <div className="scene" id="land">
          <picture>
            <source media={PHONE} type="image/avif" srcSet={srcSet(phone, "avif")} sizes="87vh" />
            <source media={PHONE} type="image/webp" srcSet={srcSet(phone, "webp")} sizes="87vh" />
            <source type="image/avif" srcSet={srcSet(ridge, "avif")} sizes={wide} />
            <img
              className="ridge"
              src={photoUrl("ridge", 1600)}
              srcSet={srcSet(ridge, "webp")}
              sizes={wide}
              width={ridge.width}
              height={ridge.height}
              alt="Pine forest and blue ridges seen from Pinus Hotel in Daman, with the snow peaks of the Himalaya on the horizon"
              fetchPriority="high"
            />
          </picture>
          <canvas aria-hidden="true" />
          <script dangerouslySetInnerHTML={{ __html: tidy }} />
        </div>
        <div className="fog f1" aria-hidden="true" />
        <div className="lead" id="ld">
          <p>Clean rooms, clear air and the Himalaya above the pines</p>
          <div className="dial" id="dial">
            <input type="range" id="sun" min="0" max="100" defaultValue="50" aria-label="Move the sun over the mountains" aria-valuetext="Clear day" />
            <svg viewBox="0 0 300 112" aria-hidden="true">
              <path d="M14 72Q150 -34 286 72" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="2" strokeDasharray="0 8" strokeLinecap="round" />
              <circle id="sg" r="26" fill="#fcd068" opacity=".28" />
              <circle id="sn" r="12" fill="#ffe3a0" />
            </svg>
            <output id="so" htmlFor="sun">
              Drag the sun
            </output>
          </div>
          <a className="btn" href="#book">
            Book your stay
          </a>
        </div>
        <div className="veil" id="veil" />
      </section>
    </div>
  );
}
