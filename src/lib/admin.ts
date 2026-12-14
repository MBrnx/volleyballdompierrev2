// Espace administrateur : connexion par code personnel auprès du Worker, puis jeton de session (12 h)
export const WORKER = "https://ytb-vbd.wild-rice-d0a1.workers.dev";
const KEY = "vbd-admin-token";

export async function api(path: string): Promise<any> {
  const r = await fetch(WORKER + path, { headers: { Authorization: "Bearer " + (sessionStorage.getItem(KEY) || "") } });
  if (r.status === 401) { sessionStorage.removeItem(KEY); throw new Error("auth"); }
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}

async function login(pin: string): Promise<string> {
  const r = await fetch(WORKER + "/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pin }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Erreur de connexion");
  sessionStorage.setItem(KEY, d.token);
  return d.name;
}

// Affiche le formulaire (#gate) tant qu'on n'est pas connecté, puis appelle start()
export function gate(start: () => Promise<void> | void) {
  const $ = (id: string) => document.getElementById(id)!;
  const showGate = (m = "") => { $("app").classList.add("hidden"); $("gate").classList.remove("hidden"); $("gate-msg").textContent = m; };
  const run = async () => {
    $("gate").classList.add("hidden"); $("app").classList.remove("hidden");
    try { await start(); } catch (e: any) { if (e.message === "auth") showGate("Session expirée : reconnectez-vous."); else $("who").textContent = "Erreur de chargement : " + e.message; }
  };
  $("gate-form").addEventListener("submit", async ev => {
    ev.preventDefault(); $("gate-msg").textContent = "Connexion…";
    try { const n = await login(($("gate-pin") as HTMLInputElement).value.trim()); $("who").textContent = "Connecté : " + n; run(); }
    catch (e: any) { $("gate-msg").textContent = e.message; }
  });
  if (sessionStorage.getItem(KEY)) run(); else showGate();
}
