"use client";

import { useEffect } from "react";

/** Starts the page's behaviour once. A dropped connection gets two more tries, then the plain page stays. */
export default function Motion({ page }: { page: "home" | "inner" }) {
  useEffect(() => {
    const w = window as Window & { __pinus?: boolean };
    if (!w.__pinus) {
      w.__pinus = true;
      const load = () =>
        page === "home" ? import("@/lib/motion/site").then((m) => m.start()) : import("@/lib/motion/inner").then((m) => m.start());
      const go = (tries: number): Promise<void> =>
        load().catch((e) => {
          if (tries > 0 && /load|fetch|network/i.test(String(e))) setTimeout(() => go(tries - 1), 3000);
          else {
            document.documentElement.classList.remove("boot");
            console.warn("Pinus:", e);
          }
        });
      go(2);
    }
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      const register = () => navigator.serviceWorker.register("/sw.js").catch(() => {});
      if (document.readyState === "complete") register();
      else window.addEventListener("load", register, { once: true });
    }
  }, [page]);
  return null;
}
