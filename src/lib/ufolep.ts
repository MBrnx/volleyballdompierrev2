import { getSheet, type Row } from "./sheets";

const UFOLEP_COMP: Record<string, string> = {
  Classement_Excellence: "EXM",
  Classement_Excellence_F: "EXF",
  Classement_Prom_Excellence: "PEXM",
  Classement_Honneur: "HONM",
  Classement_Honneur_F: "DHF",
};

// Parse uniquement le tableau officiel (s'arrête avant toute mention "non validé" / "provisoire")
function parseOfficialTable(html: string): Row[] {
  const cut = html.split(/non\s*valid[ée]|provisoire/i)[0] || html;
  const rows: Row[] = [];
  const trs = [...cut.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
  for (const tr of trs) {
    const cells = [...tr[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)]
      .map(c => c[1].replace(/<[^>]+>/g, " ").replace(/ /g, " ").replace(/\s+/g, " ").trim());
    if (cells.length >= 6 && /^\d+$/.test(cells[0])) {
      rows.push({
        Rang: cells[0],
        Equipe: cells[1],
        Pts: cells[2],
        MJ: cells[3],
        MG: cells[4],
        MP: cells[5],
      });
    }
  }
  return rows;
}

export async function getClassement(sheetKey: string): Promise<Row[]> {
  const comp = UFOLEP_COMP[sheetKey];
  if (comp) {
    try {
      // Endpoint AJAX WordPress de site.volley-ufolep59.org (action à confirmer via F12 > Réseau si le plugin évolue)
      const body = new URLSearchParams({ action: "get_classement", competition: comp });
      const r = await fetch("https://site.volley-ufolep59.org/wp-admin/admin-ajax.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (r.ok) {
        const html = await r.text();
        const parsed = parseOfficialTable(html);
        if (parsed.length > 0) return parsed.sort((a, b) => Number(a.Rang) - Number(b.Rang));
      }
    } catch (e) {
      console.warn(`[ufolep] Repli sur Google Sheet pour ${sheetKey}:`, (e as Error).message);
    }
  }
  return (await getSheet(sheetKey)).sort((a, b) => Number(a.Rang) - Number(b.Rang));
}