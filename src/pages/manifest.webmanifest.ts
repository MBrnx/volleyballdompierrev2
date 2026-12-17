import { u } from "../lib/url";

export const GET = () => new Response(JSON.stringify({
  name: "FRL - Volley Ball Dompierre sur Helpe", short_name: "Volley Dompierre",
  description: "Matchs, résultats, live et actualités du club de volley de Dompierre-sur-Helpe.",
  lang: "fr", start_url: u("/"), scope: u("/"), display: "standalone",
  background_color: "#0b3d2a", theme_color: "#0b3d2a",
  icons: [
    { src: u("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
    { src: u("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
    { src: u("/icons/maskable-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
  shortcuts: [{ name: "Live", url: u("/live.html") }, { name: "Calendriers", url: u("/evenements.html") }, { name: "Affiche du week-end", url: u("/affiche.html") }, { name: "Contrôle du Sheet", url: u("/controle.html") }],
}), { headers: { "Content-Type": "application/manifest+json" } });
