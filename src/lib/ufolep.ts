// Classements officiels UFOLEP 59 lus au build (GitHub Actions, toutes les 30 min).
// Problème (site injoignable, page non officielle, structure modifiée) : repli sur l'onglet du Google Sheet.
import { getSheet, type Row } from "./sheets";
import { nomUfolep } from "../data/noms";

// onglet du Sheet → code UFOLEP (Avesnois et jeunes : toujours saisis à la main)
export const UFOLEP: Record<string, string> = {
  Classement_Excellence: "EXM", Classement_Excellence_F: "EXF", Classement_Prom_Excellence: "PEXM",
  Classement_Honneur: "HONM", Classement_Honneur_F: "DHF",
};
const memo = new Map<string, Promise<Row[]>>();
const strip = (s: string) => s.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

async function lire(code: string): Promise<Row[]> {
  const r = await fetch(`https://volley-ufolep59.org/gestionnaire/classement_mini.php?temp=0&championnat=${code}`,
    { headers: { "User-Agent": "Mozilla/5.0 (compatible; VBD-site)" }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const html = new TextDecoder("windows-1252").decode(await r.arrayBuffer());
  const titre = strip(/class="affichage_titre"[^>]*>([\s\S]*?)<\/td>/i.exec(html)?.[1] || "");
  if (!/\(officiel\)/i.test(titre)) throw new Error(`classement non officiel (« ${titre || "titre introuvable"} »)`);
  const rows: Row[] = [];
  for (const tr of html.split(/<tr[\s>]/i).slice(1)) {
    const c = [...tr.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map(m => strip(m[1]));
    // colonnes UFOLEP : Rang, Équipe, MJ, MG, MP, MB, SP, SC, SAG, Pts, Pén.
    if (c.length < 10 || !/^\d+$/.test(c[0])) continue;
    rows.push({ Rang: c[0], Equipe: nomUfolep(c[1]), MJ: c[2], MG: c[3], MP: c[4], MB: c[5], Pts: c[9] });
  }
  if (!rows.length) throw new Error("tableau vide");
  return rows;
}

export function getClassement(tab: string): Promise<Row[]> {
  if (!memo.has(tab)) memo.set(tab, (async () => {
    const code = UFOLEP[tab];
    if (code) {
      try { return await lire(code); }
      catch (e) { console.log(`::warning title=Classement UFOLEP::${tab} (${code}) : ${(e as Error).message} - repli sur le Google Sheet`); }
    }
    return (await getSheet(tab)).sort((a, b) => Number(a.Rang) - Number(b.Rang));
  })());
  return memo.get(tab)!;
}
