import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import Motion from "@/components/Motion";
import Book, { BookingBar } from "@/components/home/Book";
import Clean from "@/components/home/Clean";
import Days from "@/components/home/Days";
import Dining from "@/components/home/Dining";
import Menu from "@/components/home/Menu";
import Events from "@/components/home/Events";
import Guests from "@/components/home/Guests";
import Hero from "@/components/home/Hero";
import Rooms from "@/components/home/Rooms";
import Route from "@/components/home/Route";
import Welcome from "@/components/home/Welcome";
import { meta } from "@/lib/meta";
import { photo } from "@/lib/photos";
import { hotel, website } from "@/lib/schema";

export const metadata = meta(
  "/",
  "Pinus Hotel, Daman, Nepal | Pine forest hotel with Himalaya views",
  "Stay at Pinus Hotel in Daman, Nepal, about 50 km from Kathmandu. Clean rooms with attached bathrooms from Nrs 2,000, Himalaya views and Nepali food. Book on WhatsApp.",
);

/* The logo screen shows only on a good connection. On a slow one the page is shown straight away. */
const opening = `(function(d){if(!d.contains('calm')&&!d.contains('slow')&&!location.hash&&scrollY<10)d.add('boot')})(document.documentElement.classList)`;

/** The real pine skyline and the drifting mist are backgrounds, so their addresses are handed to the styles here. */
const background = (name: "treeline" | "mist") => {
  const { src, widths } = photo(name);
  const set = (w: number) => `image-set(url("${src}-${w}.avif") type("image/avif"), url("${src}-${w}.webp") type("image/webp"))`;
  return { normal: set(widths[0]), sharp: set(widths[widths.length - 1]) };
};
const tree = background("treeline");
const fog = background("mist");
const backgrounds = `:root{--tree:${tree.normal};--fog:${fog.normal}}@media(min-width:1000px) and (min-resolution:1.5dppx),(min-width:1600px){:root{--tree:${tree.sharp}}}`;

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: backgrounds }} />
      <script dangerouslySetInnerHTML={{ __html: opening }} />
      <div id="load" aria-hidden="true">
        <b />
      </div>
      <Header />
      <div id="cur" aria-hidden="true" />
      <main id="top">
        <Hero />
        <Welcome />
        <Clean />
        <Rooms />
        <Dining />
        <Menu />
        <Days />
        <Guests />
        <Events />
        <Route />
        <Book />
      </main>
      <BookingBar />
      <Footer home />
      <button id="mo">Turn on animation</button>
      <JsonLd graph={[hotel, website]} />
      <Motion page="home" />
    </>
  );
}
