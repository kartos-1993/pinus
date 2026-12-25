import type { Metadata } from "next";
import { site } from "./site";

const share = { url: "/share.jpg", width: 1200, height: 630, alt: "Snow peaks and pine forest seen from Pinus Hotel, Daman, Nepal" };

export const meta = (path: string, title: string, description: string): Metadata => ({
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.name, locale: "en_US", type: "website", images: [share] },
  twitter: { card: "summary_large_image", title, description, images: [share] },
});
