// Logique de l'affiche des matchs du week-end : données, texte du post Facebook et dessin (canvas)
export type M = { iso: string; heure: string; equipe: string; adversaire: string; lieu: string; matchs: string };
export type Live = { team: string; label: string; url: string; actif: boolean };

export const DAYS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
export const MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const toDate = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
export const isoOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const dayName = (d: Date) => DAYS[d.getDay()];
export const longDay = (d: Date) => `${dayName(d)} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
const minutes = (h: string) => { const m = /(\d{1,2})\s*[h:]\s*(\d{2})?/i.exec(h || ""); return m ? +m[1] * 60 + +(m[2] || 0) : -1; };
export const fmtTime = (h: string) => { const m = /(\d{1,2})\s*[h:]\s*(\d{2})?/i.exec(h || ""); if (!m) return ""; const mm = m[2] || "00"; return mm === "00" ? `${+m[1]}H` : `${+m[1]}H${mm}`; };
export const isHome = (m: M) => m.lieu.toLowerCase().includes("dompierre");
export const isTournoi = (m: M) => /^tournoi/i.test(m.adversaire.trim()) || /^tournoi/i.test(m.equipe.trim());
export const sortMatches = (l: M[]) => [...l].sort((a, b) => a.iso.localeCompare(b.iso) || minutes(a.heure) - minutes(b.heure));

// Week-end = vendredi, samedi, dimanche, regroupés autour du samedi
export function saturdayOf(d: Date): Date | null {
  const w = d.getDay(), off = w === 5 ? 1 : w === 6 ? 0 : w === 0 ? -1 : null;
  if (off === null) return null;
  const s = new Date(d); s.setDate(d.getDate() + off); return s;
}

// Contrôles avant génération : une seule salle (deux matchs à domicile à la même heure = erreur), jamais « 10h »
export function verifier(list: M[]): { erreurs: string[]; alertes: string[] } {
  const erreurs: string[] = [], alertes: string[] = [], vus = new Map<string, string>();
  for (const m of list) {
    if (!isHome(m) || isTournoi(m)) continue;
    const h = minutes(m.heure), jour = cap(longDay(toDate(m.iso)));
    if (h < 0) { alertes.push(`${jour} : heure manquante pour ${m.equipe} – ${m.adversaire}.`); continue; }
    const k = `${m.iso}|${h}`;
    if (vus.has(k)) erreurs.push(`${jour} : deux matchs à domicile à ${fmtTime(m.heure)} (${vus.get(k)} et ${m.equipe}). Une seule salle : corrigez le Google Sheet.`);
    else vus.set(k, m.equipe);
    if (h === 600) alertes.push(`${jour} : ${m.equipe} – ${m.adversaire} à 10H. Horaires habituels : 9H ou 10H30.`);
  }
  return { erreurs, alertes };
}

// Rappel de publication : le vendredi, ou plus tôt s'il y a un match le vendredi
export function publication(list: M[]): string {
  if (!list.length) return "";
  const premier = toDate([...new Set(list.map(m => m.iso))].sort()[0]);
  return premier.getDay() === 5 ? "📅 Match le vendredi : publier dès le jeudi." : "📅 Publication conseillée : le vendredi.";
}

export function dateLabel(days: string[]): string {
  const ds = days.map(toDate);
  if (!ds.every(d => d.getMonth() === ds[0].getMonth() && d.getFullYear() === ds[0].getFullYear())) return ds.map(d => `${cap(longDay(d))} ${d.getFullYear()}`).join(" & ");
  const parts = ds.map((d, i) => `${i === 0 ? cap(dayName(d)) : dayName(d)} ${d.getDate()}`);
  const head = parts.length > 1 ? parts.slice(0, -1).join(", ") + " & " + parts[parts.length - 1] : parts[0];
  return `${head} ${MONTHS[ds[0].getMonth()]} ${ds[0].getFullYear()}`;
}
export function titles(days: string[]) {
  if (days.length === 1) { const n = dayName(toDate(days[0])).toUpperCase(); return { banner: `CE ${n}`, title: `PROGRAMME DU ${n}` }; }
  return { banner: "CE WEEK-END", title: "PROGRAMME DU WEEK-END" };
}

const evening = (l: M[]) => l.length > 0 && l.every(m => minutes(m.heure) >= 18 * 60);
const dayTag = (l: M[]) => (l.every(isTournoi) ? " — TOURNOI JEUNES" : evening(l) ? " — EN SOIRÉE" : "");

// Texte du post Facebook (modifiable ensuite à la main)
export function caption(list: M[], live: Live[]): string {
  if (!list.length) return "";
  const days = [...new Set(list.map(m => m.iso))];
  const teams = new Set(list.map(m => m.equipe.toLowerCase())).size;
  const when = days.length === 1 ? `Ce ${dayName(toDate(days[0]))}` : "Ce week-end";
  const h = list.some(isHome), a = list.some(m => !isHome(m));
  let out = `🟢⚫${when}, ${teams} de nos équipes sont sur le terrain${h && a ? " — domicile et extérieur" : h ? " — à domicile" : " — à l'extérieur"}.\n`;
  if (days.length > 1) {
    for (const iso of days) {
      const l = list.filter(m => m.iso === iso);
      const txt = l.map(m => isTournoi(m) ? `tournoi ${m.lieu ? "à " + m.lieu : ""}`.trim() + (m.equipe && !/^tournoi/i.test(m.equipe) ? ` (${m.equipe})` : "")
        : `${m.equipe} ${isHome(m) ? "reçoit" : "se déplace à"} ${m.adversaire}${fmtTime(m.heure) ? ", à " + fmtTime(m.heure) : ""}`).join(" ; ");
      out += `🏐 ${cap(dayName(toDate(iso)))}${evening(l) ? " soir" : ""} : ${txt}.\n`;
    }
  }
  const links = live.filter(l => l.actif && list.some(m => m.equipe.toLowerCase() === l.team.toLowerCase()));
  if (links.length) out += `\n🖥️Suivez les matchs via les liens suivants :\n` + links.map(l => `📲 ${l.label} : ${l.url}`).join("\n") + "\n";
  return out + `\n💪 Bons matchs à nos équipes !`;
}

// Dessin de l'affiche (1080 de large). imgs.bg = photo de fond (passée en noir et blanc), imgs.logo = logo en bas à droite.
export function drawAffiche(c: any, W: number, H: number, list: M[], imgs: { bg?: any; logo?: any }, showLive: boolean) {
  const F = (w: number, s: number) => `${w} ${s}px "Archivo Variable", Arial, sans-serif`;
  const GREEN = "#22a04e", GREY = "#7d7d7d";
  const spacedW = (t: string, w: number, s: number, sp: number) => { c.font = F(w, s); let x = 0; for (const ch of t) x += c.measureText(ch).width + sp; return x - sp; };
  const spaced = (t: string, x: number, y: number, w: number, s: number, sp: number, right = false) => {
    c.font = F(w, s); c.textAlign = "left"; let cx = right ? x - spacedW(t, w, s, sp) : x;
    for (const ch of t) { c.fillText(ch, cx, y); cx += c.measureText(ch).width + sp; }
  };
  const fitSize = (t: string, maxW: number, w: number, s: number, min: number) => { while (s > min) { c.font = F(w, s); if (c.measureText(t).width <= maxW) break; s -= 1; } return s; };

  // Fond : photo en noir et blanc assombrie
  c.fillStyle = "#101010"; c.fillRect(0, 0, W, H);
  if (imgs.bg) {
    // recadrage centré : la photo est coupée de façon égale de chaque côté
    const k = Math.max(W / imgs.bg.width, H / imgs.bg.height), sw = W / k, sh = H / k;
    c.drawImage(imgs.bg, (imgs.bg.width - sw) / 2, (imgs.bg.height - sh) / 2, sw, sh, 0, 0, W, H);
    c.globalCompositeOperation = "saturation"; c.fillStyle = "#000"; c.fillRect(0, 0, W, H); c.globalCompositeOperation = "source-over";
    c.fillStyle = "rgba(8,8,8,0.74)"; c.fillRect(0, 0, W, H);
  }

  const days = [...new Set(list.map(m => m.iso))];
  const t = titles(days.length ? days : [isoOf(new Date())]);
  c.textBaseline = "alphabetic";
  c.fillStyle = "#fff"; spaced("FRL - VOLLEY BALL DOMPIERRE SUR HELPE", 48, 63, 800, 18, 4.5);
  c.fillStyle = GREEN; c.fillRect(980, 54, 52, 4);
  c.fillRect(48, 93, 984, 47); c.fillStyle = "#fff"; spaced(t.banner, 66, 124, 800, 19, 4.5);
  c.fillStyle = "#fff"; c.textAlign = "left"; c.font = F(900, fitSize(t.title, 984, 900, 58, 30)); c.fillText(t.title, 48, 205);
  if (days.length) { const lab = dateLabel(days); c.font = F(700, fitSize(lab, 984, 700, 23, 14)); c.fillText(lab, 48, 244); }

  // Mise en page : on mesure d'abord, puis on réduit tout si le contenu dépasse
  const story = H > 1500, ROW = 88, GAP = story ? 40 : 12, DAY = 54, DGAP = story ? 50 : 14, top0 = story ? 420 : 350, avail = H - 200 - top0;
  const need = days.reduce((s, iso, i) => s + DAY + list.filter(m => m.iso === iso).length * (ROW + GAP) + (i ? DGAP : 0), 0);
  const f = Math.min(1, avail / Math.max(need, 1));
  c.save(); c.translate(W * (1 - f) / 2, top0); c.scale(f, f);
  let y = 0;
  days.forEach((iso, di) => {
    const dl = sortMatches(list.filter(m => m.iso === iso));
    if (di) y += DGAP;
    c.fillStyle = "rgba(0,0,0,0.5)"; c.fillRect(48, y, 984, 40);
    const label = longDay(toDate(iso)).toUpperCase() + dayTag(dl);
    c.fillStyle = GREEN; spaced(label, 60, y + 26, 800, 15, 3.2);
    c.fillStyle = "rgba(255,255,255,0.28)"; c.fillRect(60 + spacedW(label, 800, 15, 3.2) + 16, y + 19, 1020 - (60 + spacedW(label, 800, 15, 3.2) + 16), 2);
    y += DAY;
    for (const m of dl) {
      const home = isHome(m), tour = isTournoi(m), time = tour ? "" : fmtTime(m.heure); // pas d'horaire pour les tournois
      c.fillStyle = "rgba(22,22,22,0.82)"; c.fillRect(48, y, 984, ROW);
      c.fillStyle = home ? GREEN : GREY; c.fillRect(48, y, 4, ROW);
      // pastille domicile / extérieur
      if (home) { c.fillStyle = GREEN; c.fillRect(73, y + 20, 144, 48); } else { c.strokeStyle = "#fff"; c.lineWidth = 2; c.strokeRect(74, y + 21, 142, 46); }
      c.fillStyle = "#fff"; const bt = home ? "DOMICILE" : "EXTÉRIEUR"; spaced(bt, 145 - spacedW(bt, 800, 19, 2) / 2, y + 50, 800, 19, 2);
      // ligne du haut
      const topTxt = (tour ? (m.matchs || [m.lieu, m.equipe].filter(Boolean).join(" — ")) : (m.matchs || m.equipe)).toUpperCase();
      c.fillStyle = "rgba(255,255,255,0.82)";
      let ts = 15; while (ts > 10 && spacedW(topTxt, 700, ts, 2.2) > (time ? 640 : 740)) ts -= 1;
      spaced(topTxt, 239, y + 32, 700, ts, 2.2);
      // ligne principale : « Dompierre contre X » / « Dompierre à X » / « Tournoi à X »
      const segs: [string, string][] = tour ? (m.lieu ? [["Tournoi ", "#fff"], ["à", GREEN], [" " + m.lieu, "#fff"]] : [["Tournoi", "#fff"]])
        : [["Dompierre ", "#fff"], [home ? "contre" : "à", GREEN], [" " + m.adversaire, "#fff"]];
      const full = segs.map(s => s[0]).join(""), maxW = time ? 640 : 740;
      const sz = fitSize(full, maxW, 800, 31, 16); c.font = F(800, sz); c.textAlign = "left";
      let x = 239; for (const [txt, col] of segs) { c.fillStyle = col; c.fillText(txt, x, y + 66); x += c.measureText(txt).width; }
      if (time) { c.fillStyle = "#fff"; c.font = F(800, 31); c.textAlign = "right"; c.fillText(time, 1006, y + 59); c.textAlign = "left"; }
      y += ROW + GAP;
    }
  });
  c.restore();

  // Pied de page
  c.fillStyle = "rgba(255,255,255,0.28)"; c.fillRect(48, H - 178, 984, 2);
  if (showLive) { c.fillStyle = "#fff"; c.textAlign = "left"; c.font = F(800, 21); c.fillText("Chaînes YouTube de nos équipes — liens dans le post.", 48, H - 92); }
  if (imgs.logo) { const lw = 110, lh = lw * imgs.logo.height / imgs.logo.width; c.drawImage(imgs.logo, 1032 - lw, H - 60 - lh, lw, lh); }
}

// Règles du bureau : une seule salle (deux matchs à domicile ne peuvent pas avoir la même heure) ; « 10h » est inhabituel
export function conflicts(list: M[]) {
  const errors: string[] = [], warnings: string[] = [], seen = new Map<string, M>();
  for (const m of list) {
    const t = fmtTime(m.heure);
    if (t === "10H") warnings.push(`${m.equipe} – ${m.adversaire} : horaire « 10h » inhabituel (10h30 ?)`);
    if (!t || isTournoi(m) || !isHome(m)) continue;
    const k = m.iso + "|" + t, o = seen.get(k);
    if (o) errors.push(`${cap(longDay(toDate(m.iso)))} à ${t} : ${o.equipe} et ${m.equipe} jouent à domicile en même temps (une seule salle)`); else seen.set(k, m);
  }
  return { errors, warnings };
}
