// Le site peut être servi à la racine (volleyballdompierre.fr) ou dans un sous-dossier (prévisualisation GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const u = (p: string) => base + p;                                   // chemin interne
export const abs = (p: string) => new URL(base + p, import.meta.env.SITE).href; // URL absolue
