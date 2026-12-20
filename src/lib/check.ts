import { CAL_TEAMS, SENIORS } from "../data/teams";
import { getSheet, parseDate, scoreOf, matchKey, isTournoi, type Row } from "./sheets";
import { parseImages } from "./text";

export type Issue = { tab: string; row: number; level: "erreur" | "info"; problem: string };
const clubNames = new Set(CAL_TEAMS.map(t => t[1].toLowerCase()));
const seniorNames = new Set(SENIORS.map(t => t.team.toLowerCase()));
const isClub = (n?: string) => clubNames.has((n || "").trim().toLowerCase());
const hasTime = (h?: string) => /(\d{1,2})\s*[h:]\s*(\d{2})?/i.test(h || "");

export async function checkSheets() {
  const issues: Issue[] = [];
  const add = (tab: string, i: number, problem: string, level: Issue["level"] = "erreur") => issues.push({ tab, row: i + 2, level, problem });
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const empty = (r: Row) => Object.values(r).every(v => !String(v || "").trim());

  const matchRows = (tab: string, rows: Row[], result: boolean) => rows.forEach((r, i) => {
    if (empty(r)) return;
    const d = parseDate(r.date);
    if (!d) add(tab, i, `Date illisible : « ${r.date || ""} » (format attendu : 25/12/2026)`);
    if (!r.equipe || !r.adversaire) add(tab, i, "Équipe ou adversaire manquant");
    else if (!(result && isTournoi(r)) && !isClub(r.equipe) && !isClub(r.adversaire)) add(tab, i, `Aucune équipe du club reconnue (« ${r.equipe} » / « ${r.adversaire} ») : vérifiez l'orthographe exacte, ex. « Dompierre A Féminine »`);
    if (result) {
      if (!r.score) add(tab, i, "Score manquant");
      else if (isTournoi(r)) { // tournoi jeunes : le « score » est un classement (1er, 2ème…)
        if (!/^\d+\s*(er|ère|re|e|ème|eme)\b/i.test(r.score.trim())) add(tab, i, `Classement du tournoi illisible : « ${r.score} » (ex. 1er, 2ème)`);
      } 
      else if (!scoreOf(r)) add(tab, i, `Score illisible : « ${r.score} » (format attendu : 3-1, notre équipe en premier)`);
    } else {
      if (!hasTime(r.heure) && !isTournoi(r)) add(tab, i, "Heure manquante ou illisible (ex. 20h00)");
      if (d && d < today) add(tab, i, "Match déjà passé : à retirer de « matchs_avenir »", "info");
    }
  });

  const [resultats, formulaire, avenir, actus, events, joueurs, galerie] = await Promise.all(
    ["resultats", "reponses_resultats", "matchs_avenir", "actualites", "evenements", "joueurs", "galerie"].map(name => getSheet(name))
  );
  matchRows("resultats", resultats, true); matchRows("reponses_resultats", formulaire, true); matchRows("matchs_avenir", avenir, false);

  // Doublons de résultats (supprimés automatiquement sur le site et pour les notifications)
  const seen = new Map<string, string>();
  [["resultats", resultats], ["reponses_resultats", formulaire]].forEach(([tab, rows]) => (rows as Row[]).forEach((r, i) => {
    if (!r.equipe || !r.adversaire) return;
    const k = matchKey(r), first = seen.get(k);
    if (first) add(tab as string, i, `Doublon de ${first} : ignoré automatiquement`, "info"); else seen.set(k, `${tab} (ligne ${i + 2})`);
  }));

  actus.forEach((r, i) => {
    if (empty(r)) return;
    if (!parseDate(r.date)) add("actualites", i, `Date illisible : « ${r.date || ""} »`);
    if (!r.author) add("actualites", i, "Auteur manquant");
    if (!(r.content || "").trim() && !(r.image || "").trim()) add("actualites", i, "Ni texte ni image");
  });
  events.forEach((r, i) => {
    if (empty(r)) return;
    if (!parseDate(r.date)) add("evenements", i, `Date illisible : « ${r.date || ""} »`);
    if (!r.titre) add("evenements", i, "Titre manquant");
  });
  joueurs.forEach((r, i) => {
    if (empty(r)) return;
    if (!seniorNames.has((r.equipe || "").trim().toLowerCase())) add("joueurs", i, `Équipe inconnue : « ${r.equipe || ""} »`);
    if (!r.nom) add("joueurs", i, "Nom manquant");
  });
  galerie.forEach((r, i) => {
    if (empty(r)) return;
    if (!parseDate(r.date)) add("galerie", i, `Date illisible : « ${r.date || ""} »`);
    if (!parseImages(r.images).length) add("galerie", i, "Aucune image valide (adresse https://… ou images/…)");
  });
  return issues;
}
