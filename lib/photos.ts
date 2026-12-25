import manifest from "./images.json";

export type PhotoName = keyof typeof manifest;
export type Photo = { src: string; width: number; height: number; widths: number[]; blur?: string };

export const photo = (name: PhotoName) => manifest[name] as Photo;
export const srcSet = (p: Photo, ext: "avif" | "webp") =>
  p.widths.map((w) => `${p.src}-${w}.${ext} ${w}w`).join(", ");
/** One plain address, for search data and older browsers. */
export const photoUrl = (name: PhotoName, width = 1800) => {
  const p = photo(name);
  const w = p.widths.find((x) => x >= width) ?? p.widths[p.widths.length - 1];
  return `${p.src}-${w}.webp`;
};
