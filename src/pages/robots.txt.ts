import { abs } from "../lib/url";

// Prévisualisation : on interdit l'indexation. Production : on autorise et on indique le sitemap.
export const GET = () => new Response(
  import.meta.env.PUBLIC_PREVIEW === "true"
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${abs("/sitemap-index.xml")}\n`,
  { headers: { "Content-Type": "text/plain; charset=utf-8" } });
