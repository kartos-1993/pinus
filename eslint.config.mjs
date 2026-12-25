import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // Photos are pre-built in every size by `npm run images`, so <picture> is used directly.
      "@next/next/no-img-element": "off",
      // Pages are separate static files; plain links keep each page small and dependable.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "public/**", "next-env.d.ts", "lib/motion/**"]),
]);
