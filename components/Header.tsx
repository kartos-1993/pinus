import { pages, site } from "@/lib/site";
import Picture from "./Picture";

const home = [
  { href: "#clean", label: "Cleanliness" },
  { href: "#rooms", label: "Rooms" },
  { href: "#table", label: "Dining" },
  { href: "#days", label: "Days here" },
  { href: "#here", label: "Find us" },
];
const inner = [
  { href: "/rooms", label: "Rooms" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/menu", label: "Food menu" },
  { href: "/conference-hall", label: "Events" },
  { href: "/things-to-do-in-daman", label: "Things to do" },
  { href: "/how-to-reach-daman", label: "Getting here" },
];
const previews = ["valley", "room-beds", "dining", "music", "hill"] as const;

export default function Header({ page = "home" }: { page?: "home" | "inner" }) {
  const isHome = page === "home";
  const links = isHome ? home : inner;
  return (
    <>
      <header id="hd" className={isHome ? undefined : "in"}>
        <a className="logo" href={isHome ? "#top" : "/"} aria-label={isHome ? "Pinus Hotel, back to top" : "Pinus Hotel home"}>
          <i />
        </a>
        <nav aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        {isHome && (
          <button className="hb" id="snd" aria-pressed="false" aria-label="Forest sound">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 5L6.500 9H3v6h3.500L11 19z" />
              <g className="x">
                <path d="M16 9.500l5 5M21 9.500l-5 5" />
              </g>
              <path className="w" d="M15 9a4.200 4.200 0 010 6" />
              <path className="w w2" d="M18 6.300a8 8 0 010 11.400" />
            </svg>
          </button>
        )}
        <button className="hb" id="mb" aria-haspopup="dialog">
          Menu
        </button>
      </header>
      <dialog id="menu" aria-label="Menu" data-lenis-prevent="">
        <div className="m">
          <button className="hb x">Close</button>
          <div className="l">
            {links.map((l, i) => (
              <a key={l.href} href={l.href} data-v={i}>
                {l.label}
              </a>
            ))}
            <a href={isHome ? "#book" : "/#book"} data-v="1">
              Book your stay
            </a>
          </div>
          {isHome && (
            <div className="v" aria-hidden="true">
              {previews.map((name, i) => (
                <Picture key={name} name={name} alt="" sizes="45vw" className={i ? undefined : "on"} />
              ))}
            </div>
          )}
          <div className="f">
            {isHome && (
              <p className="pg2">
                {pages.map((p) => (
                  <a key={p.href} href={p.href}>
                    {p.label}
                  </a>
                ))}
              </p>
            )}
            <p>
              <a href={site.whatsapp}>WhatsApp</a>
              <a href={`tel:${site.phone}`}>{site.phoneText}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
