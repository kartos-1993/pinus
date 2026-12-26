import { pages, site } from "@/lib/site";
import Picture from "./Picture";

export default function Footer({ home }: { home?: boolean }) {
  return (
    <footer className="dk">
      <Picture className="fs" name="rooftop-sky" alt="" sizes="max(100vw, 980px)" />
      <b className="fn" id="fn" aria-hidden="true">
        Pinus
      </b>
      <Picture
        className="fl"
        name="rooftop-land"
        alt="Pines, green hills and the hotel’s red roofs under a clear sky"
        sizes="max(100vw, 980px)"
      />
      <div className="c">
        <address>
          {site.name}
          <br />
          Tribhuvan Highway, Naya Gaun
          <br />
          Daman, Thaha Municipality, Nepal
        </address>
        <p>
          <a href={`tel:${site.phone}`}>{site.phoneText}</a>
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          <a href={site.mapUrl} target="_blank" rel="noopener">
            Open in Google Maps
          </a>
          <br />
          <a href={site.facebook} target="_blank" rel="noopener">
            Facebook
          </a>
          <br />
          <a href={site.instagram} target="_blank" rel="noopener">
            Instagram
          </a>
        </p>
        <nav aria-label="More pages">
          {pages.map((p) => (
            <a key={p.href} href={p.href}>
              {p.label}
            </a>
          ))}
          <a href={home ? "#book" : "/#book"}>Book your stay</a>
        </nav>
      </div>
    </footer>
  );
}
