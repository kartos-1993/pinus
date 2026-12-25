import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="lost">
      <h1>This path ends in the trees</h1>
      <p>
        The page you wanted isn’t here. Go back to the <a href="/">home page</a>, or call us on <a href={`tel:${site.phone}`}>{site.phoneText}</a>.
      </p>
    </main>
  );
}
