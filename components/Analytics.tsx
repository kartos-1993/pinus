"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Names the click so Google Analytics can count it. Mark the first two as key events in GA4. */
const eventFor = (a: HTMLAnchorElement) => {
  const h = a.href;
  if (h.includes("wa.me/")) return "whatsapp_click";
  if (h.startsWith("tel:")) return "call_click";
  if (h.startsWith("mailto:")) return "email_click";
  if (h.includes("google.com/maps")) return "directions_click";
  if (h.endsWith("#book")) return "book_click";
  return null;
};

export default function Analytics({ id }: { id?: string }) {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const name = a && eventFor(a);
      if (name)
        window.gtag?.("event", name, {
          page: location.pathname,
          place: a.closest("[id]")?.id ?? "",
          transport_type: "beacon",
        });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!id) return null;
  return (
    <>
      <Script id="ga" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${id}');`}
      </Script>
      {/* The large script waits until the page itself has loaded; clicks before that are queued above. */}
      <Script strategy="lazyOnload" src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
    </>
  );
}
