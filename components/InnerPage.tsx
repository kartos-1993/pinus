import type { ReactNode } from "react";
import { breadcrumb } from "@/lib/schema";
import type { PhotoName } from "@/lib/photos";
import { site } from "@/lib/site";
import { whatsapp } from "@/lib/whatsapp";
import Footer from "./Footer";
import Header from "./Header";
import JsonLd from "./JsonLd";
import Motion from "./Motion";
import Picture from "./Picture";

type Props = {
  path: string;
  /** Short name used in the page trail. */
  label: string;
  title: string;
  intro: ReactNode;
  photo: PhotoName;
  alt: string;
  graph?: object[];
  ask: { title: string; text?: string; button: string; message: string };
  children: ReactNode;
};

export default function InnerPage({ path, label, title, intro, photo, alt, graph = [], ask, children }: Props) {
  return (
    <>
      <Header page="inner" />
      <main>
        <section className="top dk">
          <Picture name={photo} alt={alt} sizes="(max-width: 860px) 47vh, max(100vw, 104vh)" eager />
          <div>
            <h1>{title}</h1>
          </div>
        </section>
        <div className="intro">
          <nav aria-label="You are here">
            <a href="/">Pinus Hotel</a> <span aria-hidden="true">/</span> <span aria-current="page">{label}</span>
          </nav>
          <p>{intro}</p>
        </div>
        {children}
        <section className="ask dk">
          <h2>{ask.title}</h2>
          <p>{ask.text ?? "Send us a message and we will answer with what is free and what it costs."}</p>
          <div>
            <a className="btn" href={whatsapp(ask.message)} target="_blank" rel="noopener">
              {ask.button}
            </a>
            <a className="call" href={`tel:${site.phone}`}>
              Call {site.phoneText}
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <JsonLd graph={[...graph, breadcrumb(label, path)]} />
      <Motion page="inner" />
    </>
  );
}

export function Split({ title, id, photo, alt, flip, children }: { title: string; id?: string; photo: PhotoName; alt: string; flip?: boolean; children: ReactNode }) {
  return (
    <section className={`split${flip ? " flip" : ""}`} id={id}>
      <figure className="cut">
        <Picture name={photo} alt={alt} sizes="(max-width: 860px) 100vw, 60vw" />
      </figure>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Questions({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className="qa">
      <h2>{title}</h2>
      <div>
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
