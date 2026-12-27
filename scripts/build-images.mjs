/**
 * Turns the master photos in photos/web into every size the site needs.
 *
 *   npm run images
 *
 * Each photo becomes AVIF and WebP files at several widths in public/img, so a phone on a weak
 * signal downloads a small file and a large screen gets the full detail. File names carry a hash
 * of the picture, so browsers can keep them for a year and still see a new photo at once.
 */
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "photos/web";
const OUT = "public/img";
const WIDTHS = [480, 800, 1200, 1800, 2600];

/** Photos that need something other than the defaults. */
const SPECIAL = {
  ridge: { widths: [1600, 2600, 4000], avif: 62, webp: 84, sharpColour: true },
  "ridge-phone": { widths: [900, 1500, 2240], avif: 60, webp: 82, sharpColour: true },
  // Leaves and stone hide compression well, so these can be lighter.
  hill: { avif: 46 },
  "hill-tall": { avif: 45 },
  steps: { avif: 45 },
  "prayer-flags": { avif: 46 },
  terrace: { avif: 46 },
  blossom: { avif: 46 },
  sky: { widths: [1600], avif: 80, webp: 92 },
  "rooftop-sky": { widths: [1000, 2000, 3200], avif: 55 },
  "rooftop-land": { widths: [1000, 2000, 3200] },
  treeline: { widths: [2296, 4592], avif: 52, webp: 78 },
  mist: { widths: [1200], avif: 50, webp: 74 },
  valley: { widths: [1200, 2000, 3200] },
};

await mkdir(OUT, { recursive: true });
const manifest = {};
const keep = new Set();
/** Search engines read file names, so the hotel's own photos carry the hotel's name and place. */
const HOTEL = "pinus-hotel-daman";
/** Stock photos, used until the hotel has its own. They must not carry the hotel's name. */
const prefix = (name) => (name.startsWith("menu-") ? "" : ["fire", "music"].includes(name) ? "evening-" : `${HOTEL}-`);

for (const file of (await readdir(SRC)).sort()) {
  const name = path.parse(file).name;
  const input = await readFile(path.join(SRC, file));
  const spec = SPECIAL[name] ?? {};
  const hash = createHash("sha256").update(input).update(JSON.stringify(spec)).digest("hex").slice(0, 8);
  const { width, height, hasAlpha } = await sharp(input).metadata();
  const widths = (spec.widths ?? WIDTHS).filter((w) => w < width);
  if (!widths.length || width > widths[widths.length - 1] * 1.15) widths.push(width);
  const sizes = [...new Set(widths)].filter((w) => w <= 4000 || name === "treeline");

  for (const w of sizes) {
    for (const [ext, options] of [
      ["avif", { quality: spec.avif ?? 50, effort: 5, chromaSubsampling: spec.sharpColour ? "4:4:4" : "4:2:0" }],
      ["webp", { quality: spec.webp ?? 78, effort: 5, smartSubsample: true }],
    ]) {
      const target = `${prefix(name)}${name}.${hash}-${w}.${ext}`;
      keep.add(target);
      if (existsSync(path.join(OUT, target))) continue;
      await sharp(input).resize({ width: w }).toFormat(ext, options).toFile(path.join(OUT, target));
    }
  }

  // A tiny picture shown in place until the real one arrives.
  const tiny = hasAlpha
    ? name.startsWith("ridge")
      ? await sharp(input).resize({ width: 140 }).webp({ quality: 45, alphaQuality: 70 }).toBuffer()
      : null
    : await sharp(input).resize({ width: 20 }).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    src: `/img/${prefix(name)}${name}.${hash}`,
    width,
    height,
    widths: sizes,
    ...(tiny && { blur: `data:image/webp;base64,${tiny.toString("base64")}` }),
  };
  console.log(name, `${width}x${height}`, sizes.join(" "));
}

// The picture people see when the link is shared on Facebook, WhatsApp or X.
if (existsSync(path.join(SRC, "valley.jpg"))) {
  const logo = await sharp("public/logo.svg", { density: 220 }).resize(120).png().toBuffer();
  const text = Buffer.from(
    `<svg width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="#0b2119" stop-opacity="0"/><stop offset="1" stop-color="#0b2119" stop-opacity=".82"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`,
  );
  await sharp(existsSync(path.join("photos", "share.jpg")) ? "photos/share.jpg" : path.join(SRC, "valley.jpg"))
    .resize(1200, 630, { fit: "cover", position: "left" })
    .composite([{ input: text }, { input: logo, left: 60, top: 56 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile("public/share.jpg");
}

for (const old of await readdir(OUT)) if (!keep.has(old)) await rm(path.join(OUT, old));
await writeFile("lib/images.json", JSON.stringify(manifest, null, 1) + "\n");
