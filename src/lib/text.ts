export const esc = (v: unknown) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// Échappe puis transforme les URL en liens (sûr avec set:html)
export const linkify = (t: string) =>
  esc(t).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer" class="text-club underline break-all">${u}</a>`);

// « 10:30:00 » → « 10:30 » (on retire les secondes)
export const cleanTime = (h?: string) => (h || "").trim().replace(/^(\d{1,2}[:hH]\d{2}):\d{2}$/, "$1");

export const safeUrl = (u: string) => (/^(https?:\/\/|\/|images\/)/i.test(u.trim()) ? u.trim() : "");

export function parseImages(field?: string) {
  return (field || "").split(/[,;\n\r]+/).map(s => s.trim()).filter(Boolean)
    .map(s => { const [u, f] = s.split("|").map(x => x.trim()); return { url: safeUrl(u), full: f === "full" }; })
    .filter(i => i.url);
}

// Lien « ajouter à l'agenda » (.ics) pour un match
export function icsHref(m: { equipe: string; adversaire: string; lieu?: string; heure?: string }, d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  const ymd = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
  const t = /(\d{1,2})\s*[h:]\s*(\d{2})?/i.exec(m.heure || "");
  const when = t
    ? `DTSTART:${ymd}T${p(+t[1])}${p(+(t[2] || 0))}00\r\nDTEND:${ymd}T${p(Math.min(+t[1] + 2, 23))}${p(+(t[2] || 0))}00`
    : `DTSTART;VALUE=DATE:${ymd}`;
  const uid = `${ymd}-${m.equipe}-${m.adversaire}`.replace(/[^a-zA-Z0-9]/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const txt = (s: string) => s.replace(/[\\;,]/g, c => "\\" + c);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//FRL - Volley Ball Dompierre//FR", "BEGIN:VEVENT", `UID:${uid}@volleyballdompierre.fr`, `DTSTAMP:${stamp}`, `SUMMARY:${txt(`${m.equipe} – ${m.adversaire}`)}`, `LOCATION:${txt(m.lieu || "")}`, when, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  return "data:text/calendar;charset=utf8," + encodeURIComponent(ics);
}
