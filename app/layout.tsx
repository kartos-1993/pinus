import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Analytics from "@/components/Analytics";
import { site } from "@/lib/site";
import "./globals.css";
import "./pages.css";

const serif = localFont({
  src: "./fonts/cormorant-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const sans = localFont({
  src: "./fonts/figtree-latin-wght-normal.woff2",
  weight: "300 900",
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Pinus Hotel, Daman, Nepal", template: "%s | Pinus Hotel" },
  applicationName: site.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon0.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#17402f" };

/* Runs before the first paint: reads the visitor's motion setting and how good the connection is. */
const early = `(function(d){var k='';try{k=localStorage.getItem('pinus-motion')}catch(e){}
if(k!=='on'&&matchMedia('(prefers-reduced-motion:reduce)').matches)d.classList.add('calm');
var n=navigator.connection||{};if(n.saveData||/2g|3g/.test(n.effectiveType||''))d.classList.add('slow')})(document.documentElement)`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`still ${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: early }} />
      </head>
      <body>
        {children}
        <Analytics id={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || site.analyticsId} />
      </body>
    </html>
  );
}
