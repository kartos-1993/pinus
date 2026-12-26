import type { MetadataRoute } from "next";
import { photoUrl } from "@/lib/photos";
import { pages, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const image = (n: Parameters<typeof photoUrl>[0]) => site.url + photoUrl(n);
  return [
    { url: `${site.url}/`, lastModified, priority: 1, images: [image("valley"), image("room-beds"), image("dining"), image("prayer-flags")] },
    ...pages.map((p) => ({ url: site.url + p.href, lastModified, priority: 0.8 })),
  ];
}
