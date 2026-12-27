"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { menu, prices, type Dish } from "@/lib/menu";
import { nrs } from "@/lib/site";
import { whatsapp } from "@/lib/whatsapp";
import Picture from "./Picture";

type List = Record<string, number>;
const SAVED = "pinus-menu";
const keyOf = (d: Dish, option: string) => (option ? `${d.name} ${option}` : d.name);

/** Every price on the menu, so the guest's list can be added up. */
const all = new Map<string, { price: number; per?: string }>();
for (const s of menu) for (const g of s.groups) for (const d of g.dishes) for (const [option, price] of prices(d)) all.set(keyOf(d, option), { price, per: g.per });

const plain = (t: string) => t.toLowerCase().replace(/[^a-z0-9 ]/g, "");

export default function MenuBook() {
  const [vegOnly, setVegOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [here, setHere] = useState(menu[0].id);
  const [list, setList] = useState<List>({});
  const [said, setSaid] = useState("");
  const row = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);

  // The list survives a reload or a lost connection.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(SAVED) ?? "{}") as List;
      const known = Object.entries(saved).filter(([k, n]) => all.has(k) && Number.isInteger(n) && n > 0 && n < 100);
      // Read once after the page is ready, because the server cannot know it.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (known.length) setList(Object.fromEntries(known));
    } catch {}
  }, []);
  const change = (key: string, by: number) => {
    const n = Math.min(99, Math.max(0, (list[key] ?? 0) + by));
    const next = { ...list, [key]: n };
    if (!n) delete next[key];
    setList(next);
    setSaid(n ? `${key}: ${n} on your list` : `${key} removed`);
    try {
      localStorage.setItem(SAVED, JSON.stringify(next));
    } catch {}
    if (!Object.keys(next).length) sheet.current?.close();
  };

  const shown = useMemo(() => {
    const words = plain(query).split(" ").filter(Boolean);
    return menu
      .map((s) => ({
        ...s,
        groups: s.groups
          .map((g) => ({
            ...g,
            dishes: g.dishes.filter((d) => {
              const text = plain(`${d.name} ${d.about ?? ""} ${s.title} ${g.title ?? ""}`);
              return (!vegOnly || d.veg) && words.every((w) => text.includes(w));
            }),
          }))
          .filter((g) => g.dishes.length),
      }))
      .filter((s) => s.groups.length);
  }, [vegOnly, query]);

  // Marks the part of the menu being read, and keeps its button in view.
  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const line = innerHeight * 0.38;
      let id = shown[0]?.id ?? "";
      for (const s of shown) if ((document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < line) id = s.id;
      setHere(id);
    };
    const onScroll = () => (frame ||= requestAnimationFrame(look));
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [shown]);
  useEffect(() => {
    const r = row.current;
    const a = r?.querySelector<HTMLElement>(`[href="#${here}"]`);
    if (r && a) r.scrollTo({ left: a.offsetLeft - (r.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
  }, [here]);

  const lines = Object.entries(list);
  const count = lines.reduce((n, [, q]) => n + q, 0);
  const total = lines.reduce((n, [k, q]) => n + q * (all.get(k)?.price ?? 0), 0);
  const message = `Hello Pinus Hotel, we’d like to eat with you. Can you make:\n${lines
    .map(([k, q]) => `${q}${all.get(k)?.per ? " kg" : ""} x ${k}`)
    .join("\n")}\nWe would come on (day and time):`;

  return (
    <div className="mbook">
      <div className="mtools">
        <label className="mfind">
          <span className="vh">Find a dish</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="10.500" cy="10.500" r="6.500" />
            <path d="M15.500 15.500L21 21" />
          </svg>
          <input type="search" placeholder="Find a dish" value={query} onChange={(e) => setQuery(e.target.value)} enterKeyHint="search" autoComplete="off" />
        </label>
        <button className="mveg" role="switch" aria-checked={vegOnly} onClick={() => setVegOnly(!vegOnly)}>
          <i aria-hidden="true" />
          Veg only
        </button>
        <p>Prices are in Nepali rupees. Tap a price to add the dish to your list.</p>
      </div>

      <nav className="mbar" aria-label="Parts of the menu">
        <div ref={row}>
          {shown.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={s.id === here ? "true" : undefined}>
              {s.short}
            </a>
          ))}
        </div>
      </nav>

      {shown.map((s) => (
        <section key={s.id} id={s.id} className={s.extra ? "mpart two" : "mpart"}>
          <div className="mpic">
            <figure className="cut">
              <Picture name={s.photo} alt={s.alt} sizes="(max-width: 860px) 100vw, 46vw" />
            </figure>
            {s.extra && (
              <figure className="cut">
                <Picture name={s.extra.photo} alt={s.extra.alt} sizes="(max-width: 860px) 45vw, 22vw" />
              </figure>
            )}
          </div>
          <div className="mtext">
            <h2>{s.title}</h2>
            {s.text && <p>{s.text}</p>}
            {s.groups.map((g) => (
              <Fragment key={g.title ?? s.id}>
                {g.title && <h3>{g.title}</h3>}
                <ul>
                  {g.dishes.map((d) => (
                    <li key={d.name}>
                      <div>
                        <b>{d.name}</b>
                        {d.veg && (
                          <i className="vg" role="img" aria-label="Vegetarian" title="Vegetarian">
                            <span />
                          </i>
                        )}
                        {d.about && <small>{d.about}</small>}
                      </div>
                      <div className="mp">
                        {prices(d).map(([option, price]) => {
                          const key = keyOf(d, option);
                          const n = list[key] ?? 0;
                          return (
                            <button key={option} className={n ? "on" : undefined} onClick={() => change(key, 1)}>
                              <span className="vh">Add {d.name}</span>
                              {(option || g.per) && <small>{option || g.per}</small>}
                              <span className={option || g.per ? undefined : "one"}>{price.toLocaleString("en-IN")}</span>
                              <em aria-hidden="true">{n || "+"}</em>
                              {n > 0 && <span className="vh">{n} on your list</span>}
                            </button>
                          );
                        })}
                      </div>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </div>
        </section>
      ))}

      {!shown.length && (
        <div className="mnone">
          <p>Nothing on the menu matches “{query}”.</p>
          <button
            className="btn"
            onClick={() => {
              setQuery("");
              setVegOnly(false);
            }}
          >
            Show the whole menu
          </button>
        </div>
      )}
      <p className="vh" role="status">
        {said}
      </p>

      <div className={count ? "mlist on" : "mlist"} inert={!count}>
        <span>
          {count} {count === 1 ? "dish" : "dishes"}, {nrs(total)}
        </span>
        <button className="btn" onClick={() => sheet.current?.showModal()}>
          See your list
        </button>
      </div>
      <dialog ref={sheet} className="msheet" aria-label="Your list" onClick={(e) => e.target === sheet.current && sheet.current.close()}>
        <div>
          <header>
            <h2>Your list</h2>
            <button className="hb" onClick={() => sheet.current?.close()}>
              Close
            </button>
          </header>
          <ul>
            {lines.map(([k, q]) => (
              <li key={k}>
                <div>
                  <b>{k}</b>
                  <small>
                    {nrs(all.get(k)?.price ?? 0)} {all.get(k)?.per}
                  </small>
                </div>
                <div className="mq">
                  <button onClick={() => change(k, -1)} aria-label={`One ${k} fewer`}>
                    −
                  </button>
                  <span>{q}</span>
                  <button onClick={() => change(k, 1)} aria-label={`One ${k} more`}>
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p>
            <b>{nrs(total)}</b> at menu prices. Nothing is ordered until we answer you.
          </p>
          <a className="btn" href={whatsapp(message)} target="_blank" rel="noopener">
            Ask for this on WhatsApp
          </a>
        </div>
      </dialog>
    </div>
  );
}
