import { site } from "@/lib/site";

const WIDE = "M10 235C160 235 200 120 330 135S480 240 640 215 800 70 960 95s200 40 420-55";
const TALL = "M60 40C60 150 340 120 330 240S84 310 90 430 330 490 322 620";

export default function Route() {
  return (
    <section className="here" id="here">
      <div className="w">
        <h2 data-split="">Up through Chitlang and into the quiet</h2>
        <svg viewBox="0 0 1400 300" role="img" aria-label="Route from Kathmandu through Chitlang to Pinus Hotel in Daman">
          <path d={WIDE} fill="none" stroke="#17402f40" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
          <path className="rl" d={WIDE} fill="none" stroke="#17402f" strokeWidth="3" strokeLinecap="round" pathLength="1" strokeDasharray="1" />
          <g fill="#17402f">
            <circle cx="10" cy="235" r="8" />
            <circle cx="640" cy="215" r="8" />
          </g>
          <circle className="rc" cx="10" cy="235" r="0" fill="#fcd068" stroke="#17402f" strokeWidth="3" />
          <circle className="re" cx="1380" cy="40" r="13" fill="#fcd068" stroke="#17402f" strokeWidth="3" />
          <text x="0" y="285">
            Kathmandu
          </text>
          <text className="mid" x="640" y="265" textAnchor="middle">
            Chitlang
          </text>
          <text x="1400" y="135" textAnchor="end">
            Pinus Hotel
          </text>
        </svg>
        <svg className="tall" viewBox="0 0 400 660" role="img" aria-label="Route from Kathmandu down through Chitlang to Pinus Hotel in Daman">
          <path d={TALL} fill="none" stroke="#17402f55" strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
          <path className="rl" d={TALL} fill="none" stroke="#17402f" strokeWidth="3.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" />
          <g fill="#17402f">
            <circle cx="60" cy="40" r="8" />
            <circle cx="330" cy="240" r="8" />
          </g>
          <circle className="rc" r="0" fill="#fcd068" stroke="#17402f" strokeWidth="3" />
          <circle className="re" cx="322" cy="620" r="14" fill="#fcd068" stroke="#17402f" strokeWidth="3" />
          <text x="88" y="48">
            Kathmandu
          </text>
          <text x="302" y="249" textAnchor="end">
            Chitlang
          </text>
          <text x="292" y="630" textAnchor="end">
            Pinus Hotel
          </text>
          <text className="ra" x="394" y="418" textAnchor="end">
            2,000 m
          </text>
        </svg>
        <div className="r">
          <div data-up="">
            <b>50 km</b>from Kathmandu by the Chitlang road
          </div>
          <div data-up="">
            <b id="alt" style={{ minWidth: "4.6em" }}>
              2,000 m
            </b>
            or so above the sea at the hotel
          </div>
          <div data-up="">
            <b>2 h 10 min</b>by car. Need a ride? We can arrange one.
          </div>
          <div data-up="">
            <a className="btn" href={site.directionsUrl} target="_blank" rel="noopener">
              Get directions
            </a>
          </div>
        </div>
        <p className="more" data-up="">
          <a href="/how-to-reach-daman">Both roads from Kathmandu, and the way up from Hetauda</a>
        </p>
      </div>
    </section>
  );
}
