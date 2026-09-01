import type { APIRoute } from "astro";

// Conventional alias for /sitemap-index.xml. Search Console has been known
// to get stuck on non-standard sitemap filenames on GitHub Pages, so this
// mirrors the same content at the more common /sitemap.xml path instead of
// redirecting to it (a static-site redirect would serve HTML, not XML,
// which Search Console would reject as an invalid sitemap).
export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL("sitemap-0.xml", site);
  const body = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${sitemapURL.href}</loc></sitemap></sitemapindex>`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
};
