export const SENIORS = [
  { slug: "SeniorA", team: "Dompierre A", title: "Senior A", tag: "Hommes", img: "hommes_seniorA.webp", horaires: "Jeudi 20h – 22h30", players: "Joueurs" },
  { slug: "SeniorFemmesA", team: "Dompierre A Féminine", title: "Senior Féminines A", tag: "Femmes", img: "femmes_senior.webp", horaires: "Mercredi 18h45 – 20h30", players: "Joueuses" },
  { slug: "SeniorB", team: "Dompierre B", title: "Senior B", tag: "Hommes", img: "hommes_seniorB.webp", horaires: "Jeudi 20h – 22h30", players: "Joueurs" },
  { slug: "SeniorC", team: "Dompierre C", title: "Senior C", tag: "Hommes", img: "hommes_seniorC.webp", horaires: "Mardi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorD", team: "Dompierre D", title: "Senior D", tag: "Hommes", img: "hommes_seniorD.webp", horaires: "Mardi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorFemmesB", team: "Dompierre B Féminine", title: "Senior Féminines B", tag: "Femmes", img: "femmes_seniorB.webp", horaires: "Vendredi 19h30 – 21h", players: "Joueuses" },
];

export const JEUNES: { title: string; img: string; horaires: string; note?: string }[] = [
  { title: "Cadets-Juniors", img: "cadets.webp", horaires: "Mardi 18h30 – 20h · Juniors aussi le mardi 20h – 22h avec les seniors C/D" },
  { title: "Cadettes-Juniors", img: "cadettes-minimes.webp", horaires: "Jeudi 18h30 – 20h · Juniors aussi le mercredi 18h45 – 20h30 avec les Féminines A, sur convocation de la coach" },
  { title: "Minimes Garçons", img: "minimes.webp", horaires: "Mardi 18h30 – 20h", note: "Calendrier et résultats : « Benjamins-Minimes »" },
  { title: "Minimes Filles", img: "minimes_filles.webp", horaires: "Jeudi 18h30 – 20h", note: "Calendrier et résultats : « Benjamins-Minimes »" },
  { title: "Benjamins", img: "benjamins.webp", horaires: "Mercredi 17h15 – 18h30", note: "Calendrier et résultats : « Benjamins-Minimes »" },
  { title: "Poussins", img: "logo/avatar-clair.png", horaires: "Mercredi 17h15 – 18h30" },
  { title: "Baby Volley", img: "logo/avatar-clair.png", horaires: "Mercredi 17h30 – 18h30" },
];

export const BUREAU = [
  ["M. Philippe Henry", "Président de l'association"],
  ["M. Marc Lippert", "Vice-président"],
  ["Mme Marie-Danièle Henry", "Trésorière"],
  ["Mme Peggy Collignon", "Trésorière adjointe"],
  ["M. Louis Lescut", "Secrétaire"],
  ["M. Quentin Duquesne", "Secrétaire adjoint"],
];

// [slug du flux agenda, nom EXACT dans le Google Sheet, libellé]
export const CAL_TEAMS = [
  ["senior-a", "Dompierre A", "Senior A"], ["senior-b", "Dompierre B", "Senior B"],
  ["senior-c", "Dompierre C", "Senior C"], ["senior-d", "Dompierre D", "Senior D"],
  ["femmes-a", "Dompierre A Féminine", "Senior Féminines A"], ["femmes-b", "Dompierre B Féminine", "Senior Féminines B"],
  ["cadets-juniors", "Cadets-Juniors", "Cadets-Juniors"], ["cadettes-juniors", "Cadettes-Juniors", "Cadettes-Juniors"],
  ["benjamins-minimes", "Benjamins-Minimes", "Benjamins-Minimes"],
] as const;

// Chaînes YouTube des équipes (post Facebook) : actif = true seulement pour les équipes qui font des lives
export const LIVE_TEAMS = [
  { team: "Dompierre A", label: "Senior A", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeA", actif: true },
  { team: "Dompierre B", label: "Senior B", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeB", actif: true },
  { team: "Dompierre C", label: "Senior C", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeC", actif: true },
  { team: "Dompierre D", label: "Senior D", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeD", actif: false },
  { team: "Dompierre A Féminine", label: "Senior Féminines A", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeFeA", actif: true },
  { team: "Dompierre B Féminine", label: "Senior Féminines B", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeFeB", actif: false },
];
