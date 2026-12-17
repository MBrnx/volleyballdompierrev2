import type { APIRoute } from "astro";
import { CAL_TEAMS } from "../../data/teams";
import { getSheet, parseDate } from "../../lib/sheets";

// Flux agenda par équipe : /calendrier/senior-a.ics (s'abonner via webcal://…)
export function getStaticPaths() {
  return CAL_TEAMS.map(([slug, name, label]) => ({ params: { slug }, props: { name, label } }));
}

const p2 = (n: number) => String(n).padStart(2, "0");
const esc = (s: string) => s.replace(/[\\;,]/g, m => "\\" + m).replace(/\r?\n/g, "\\n");

export const GET: APIRoute = async ({ props }) => {
  const { name, label } = props as { name: string; label: string };
  const key = name.toLowerCase();
  const rows = (await getSheet("matchs_avenir")).filter(r => r.equipe && r.adversaire && [r.equipe, r.adversaire].some(x => x.trim().toLowerCase() === key));
  const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";

  const events = rows.flatMap(r => {
    const d = parseDate(r.date);
    if (!d) return [];
    const ymd = `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}`;
    const t = /(\d{1,2})\s*[h:]\s*(\d{2})?/i.exec(r.heure || "");
    const when = t
      ? `DTSTART:${ymd}T${p2(+t[1])}${p2(+(t[2] || 0))}00\r\nDTEND:${ymd}T${p2(Math.min(+t[1] + 2, 23))}${p2(+(t[2] || 0))}00`
      : `DTSTART;VALUE=DATE:${ymd}`;
    const uid = `${ymd}-${r.equipe}-${r.adversaire}`.replace(/[^a-zA-Z0-9]/g, "");
    return [["BEGIN:VEVENT", `UID:${uid}@volleyballdompierre.fr`, `DTSTAMP:${stamp}`, when,
      `SUMMARY:${esc(`🏐 ${r.equipe} – ${r.adversaire}`)}`, `LOCATION:${esc(r.lieu || "")}`, "END:VEVENT"].join("\r\n")];
  });

  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//FRL - Volley Ball Dompierre//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:${esc(`Volley Dompierre – ${label}`)}`, "X-WR-TIMEZONE:Europe/Paris",
    "REFRESH-INTERVAL;VALUE=DURATION:PT1H", "X-PUBLISHED-TTL:PT1H", ...events, "END:VCALENDAR"].join("\r\n");

  return new Response(ics, { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
};
