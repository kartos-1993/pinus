/**
 * The site is exported as plain files. Netlify serves them straight from its CDN,
 * so there is no server or function that can be slow, cold or down.
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
