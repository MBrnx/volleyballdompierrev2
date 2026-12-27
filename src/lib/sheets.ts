import { CAL_TEAMS } from "../data/teams";
const SHEET_ID = "1wtpLYneJyQFe4-o90XLFzhWs2oXaWi6vhUMq55__d6o";
const memo = new Map<string, Promise<Row[]>>();
export type Row = Record<string, string>;
const ESSENTIELS = new Set(["matchs_avenir", "resultats", "joueurs", "actualites", "evenements"]);

// Secours si opensheet.elk.sh est en panne : lecture directe de l'export CSV de Google Sheets
async function viaGoogle(sheetId: string, name: string): Promise<Row[]> {
  const r = await fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const t = await r.text(), rows: string[][] = [];
  let row: string[] = [], cell = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter(b => b.some(x => x.trim())).map(b => Object.fromEntries(head.map((h, j) => [h, b[j] ?? ""])));
}

// Lecture au moment du build (puis reconstruction automatique toutes les 30 min)
export function getSheet(name: string, sheetId: string = SHEET_ID): Promise<Row[]> {
  const key = `${sheetId}:${name}`;
  if (!memo.has(key)) {
    memo.set(key, (async () => {
      for (let i = 0; i < 3; i++) {
        try {
          const r = await fetch(`https://opensheet.elk.sh/${sheetId}/${name}`);
          if (r.status >= 400 && r.status < 500 && r.status !== 429) {
            if ((globalThis as any).process?.env?.CI && sheetId === SHEET_ID && ESSENTIELS.has(name)) throw new Error(`onglet « ${name} » introuvable (HTTP ${r.status})`);
            console.warn(`[sheets] ${name} introuvable (HTTP ${r.status})`); return [];
          }
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const d = await r.json();
          return Array.isArray(d) ? d : [];
        } catch (e) {
          if (i < 2) { await new Promise(res => setTimeout(res, 2000)); continue; }
          try { return await viaGoogle(sheetId, name); } catch {} // secours Google
          // Sur GitHub Actions (CI) : on fait échouer le build => le site en ligne reste l'ancienne version, intacte
          if ((globalThis as any).process?.env?.CI) throw new Error(`[sheets] ${name} indisponible : ${(e as Error).message}`);
          console.warn(`[sheets] ${name} indisponible :`, (e as Error).message);
          return [];
        }
      }
      return [];
    })());
  }
  return memo.get(key)!;
}

export function parseDate(s?: string): Date | null {
  if (!s) return null;
  const t = s.trim();
  if (t.includes("/")) {
    const [d, m, y0] = t.split("/").map(Number);
    const y = y0 < 100 ? 2000 + y0 : y0;
    const date = new Date(y, m - 1, d);
    return isNaN(+date) ? null : date;
  }
  const date = new Date(t);
  return isNaN(+date) ? null : date;
}

// « V » ou « D » du point de vue d'une équipe donnée (même règle qu'outcome, forfaits compris)
export function teamOutcome(r: Row, team: string): "V" | "D" | null {
  const l = (r.equipe || "").trim(), a = (r.adversaire || "").trim();
  if (l !== team && a !== team) return null;
  const o = outcome(r);
  // derby : outcome() voit le match depuis la première équipe, on inverse pour la seconde
  if (o && a === team && isClub(l) && isClub(a)) return o === "V" ? "D" : "V";
  return o;
}

export function teamStats(results: Row[], team: string) {
  const issues = results.map(r => teamOutcome(r, team));
  const wins = issues.filter(o => o === "V").length, losses = issues.filter(o => o === "D").length;
  const played = wins + losses;
  return { wins, losses, played, rate: played ? Math.round((wins / played) * 100) : 0 };
}

// Résultats saisis à la main (« resultats ») + ceux du Google Form (« reponses_resultats »)
const norm = (s?: string) => (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
// Identifiant d'un match : insensible aux accents, majuscules, espaces et au format de la date
export function matchKey(r: Row): string {
  const d = parseDate(r.date);
  return `${d ? `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}` : norm(r.date)}|${norm(r.equipe)}|${norm(r.adversaire)}`;
}

export async function getResults(sheetId: string = SHEET_ID): Promise<Row[]> {
  const [a, b] = await Promise.all([getSheet("resultats", sheetId), getSheet("reponses_resultats", sheetId)]);
  const seen = new Set<string>();
  return [...a, ...b].filter(r => { // un même match saisi deux fois n'apparaît qu'une fois
    if (!r.equipe || !r.adversaire) return true;
    const k = matchKey(r); if (seen.has(k)) return false; seen.add(k); return true;
  });
}

export function scoreOf(r: Row): [number, number] | null {
  const m = /^\s*(\d+)\s*[-−–—\/:]\s*(\d+)/.exec(r.score || "");
  return m ? [+m[1], +m[2]] : null;
}

const isClub = (n?: string) => /dompierre|minimes|benjamin|cadet|poussin/i.test(n || "");

// "V" ou "D" du point de vue du club
export function outcome(r: Row): "V" | "D" | null {
  const l = isClub(r.equipe), a = isClub(r.adversaire);
  if (!l && !a) return null; // derby : résultat vu par la première équipe, qui reçoit
  const texte = `${r.equipe} ${r.score}`;
  if (/forfait/i.test(texte)) return /forfait\s+dompierre/i.test(texte) ? "D" : "V";
  const p = scoreOf(r);
  if (!p) return null;
  const [us, them] = l ? p : [p[1], p[0]];
  return us > them ? "V" : "D";
}

// 5 derniers matchs d'une équipe (du plus ancien au plus récent)
export function teamForm(results: Row[], team: string, n = 5) {
  return results.map(r => ({ r, d: parseDate(r.date), o: teamOutcome(r, team) }))
    .filter(x => x.d && x.o)
    .sort((a, b) => +b.d! - +a.d!).slice(0, n).reverse()
    .map(x => ({ win: x.o === "V", label: `${x.r.equipe} ${x.r.score} ${x.r.adversaire}` }));
}

export const isTournoi = (r: Row) => /^tournoi/i.test((r.adversaire || "").trim()) || /^tournoi/i.test((r.equipe || "").trim()) || /^\s*\d+\s*(er|ère|re|ème|eme)\b/i.test(r.score || "");
export const cleanScore = (s?: string) => (s || "").replace(/\s*[-–—]\s*$/, "").trim();

// Heure sans les secondes : « 10:30:00 » → « 10:30 »
export const heure = (h?: string) => { const m = /(\d{1,2})\s*[h:]\s*(\d{2})?/i.exec(h || ""); return m ? `${+m[1]}:${m[2] || "00"}` : (h || "").trim(); };

export const slugMatch = (r: Row) => matchKey(r).replace(/[| ]+/g, "-");