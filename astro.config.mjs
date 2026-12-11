import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from 'astro/config';

// Production : volleyballdompierre.fr (racine). Prévisualisation GitHub Pages : ASTRO_SITE / ASTRO_BASE fournis par le workflow.
export default defineConfig({
  site: process.env.ASTRO_SITE ?? "https://volleyballdompierre.fr",
  base: process.env.ASTRO_BASE ?? "/",
  build: { format: "file" },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  site: 'https://ton-pseudo.github.io',
  base: '/nom-de-ton-depot', // Supprime cette ligne uniquement si ton dépôt s'appelle ton-pseudo.github.io
});
