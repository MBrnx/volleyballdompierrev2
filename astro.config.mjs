import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Production : volleyballdompierre.fr (racine). Prévisualisation GitHub Pages : ASTRO_SITE / ASTRO_BASE fournis par le workflow.
export default defineConfig({
  site: process.env.ASTRO_SITE ?? "https://volleyballdompierre.fr",
  base: process.env.ASTRO_BASE ?? "/",
  build: { format: "file" },
  integrations: [sitemap({
    filter: page => !/\/(affiche|controle|galerie|admin|partenaires)(\.html)?$/.test(page),
    // build.format "file" : les pages sont servies en /page.html, le plan du site doit donner les mêmes adresses qu'avant
    serialize: item => { if (!item.url.endsWith("/") && !/\.[a-z0-9]+$/i.test(item.url)) item.url += ".html"; return item; },
  })],
  vite: { plugins: [tailwindcss()] },
});
