// Orthographe des clubs adverses. Clé = nom sans accents ni ponctuation, en minuscules. Complétez la liste au besoin.
const ALIAS: Record<string, string> = {
  "thaint": "Thiant", "thiant": "Thiant",
  "helesmes": "Hélesmes",
  "ferriere la grande": "Ferrière-la-Grande", "ferrieres la grande": "Ferrière-la-Grande",
};
const key = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const cap = (s: string) => s.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase());

// Nom à afficher : orthographe corrigée si connue, sinon tel que saisi
export const nom = (n?: string) => { const t = (n || "").trim(); return ALIAS[key(t)] ?? t; };
// Noms UFOLEP (MAJUSCULES) : « DOMPIERRE » → « Dompierre »
export const nomUfolep = (n: string) => ALIAS[key(n)] ?? cap(n.trim());
