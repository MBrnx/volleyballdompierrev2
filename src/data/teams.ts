export const SENIORS = [
  { slug: "SeniorA", team: "Dompierre A", title: "Sénior A", tag: "Hommes", img: "hommes_seniorA.webp", horaires: "Jeudi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorB", team: "Dompierre B", title: "Sénior B", tag: "Hommes", img: "hommes_seniorB.webp", horaires: "Jeudi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorC", team: "Dompierre C", title: "Sénior C", tag: "Hommes", img: "hommes_seniorC.webp", horaires: "Mardi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorD", team: "Dompierre D", title: "Sénior D", tag: "Hommes", img: "hommes_seniorD.webp", horaires: "Mardi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorFemmesA", team: "Dompierre A Féminine", title: "Sénior Féminines A", tag: "Femmes", img: "femmes_senior.webp", horaires: "Mercredi 18h30 – 20h", players: "Joueuses" },
  { slug: "SeniorFemmesB", team: "Dompierre B Féminine", title: "Sénior Féminines B", tag: "Femmes", img: "femmes_seniorB.webp", horaires: "Vendredi 19h30 – 21h", players: "Joueuses" },
];

export const JEUNES = [
  { title: "Cadets / Juniors", img: "cadets.webp", horaires: "Mardi 18h30 – 20h" },
  { title: "Cadettes / Juniors", img: "cadettes-minimes.webp", horaires: "Jeudi 18h30 – 20h" },
  { title: "Minimes Garçons", img: "minimes.webp", horaires: "Mardi 18h30 – 20h" },
  { title: "Minimes Filles", img: "minimes_filles.webp", horaires: "Jeudi 18h30 – 20h" },
  { title: "Benjamins", img: "benjamins.webp", horaires: "Mercredi 17h – 18h30" },
  { title: "Poussins", img: "LogoDompierre.png", horaires: "Mercredi 17h – 18h30" },
  { title: "Baby Volley", img: "LogoDompierre.png", horaires: "Mercredi 17h30 – 18h30" },
];

export const BUREAU = [
  ["M. Philippe Henry", "Président de l'association"],
  ["M. Marc Lippert", "Vice-président"],
  ["Mme Marie-Daniele Henry", "Trésorière"],
  ["Mme Peggy Collignon", "Trésorière adjointe"],
  ["M. Louis Lescut", "Secrétaire"],
  ["M. Quentin Duquesne", "Secrétaire adjoint"],
];

// [slug du flux agenda, nom EXACT dans le Google Sheet, libellé]
export const CAL_TEAMS = [
  ["senior-a", "Dompierre A", "Sénior A"], ["senior-b", "Dompierre B", "Sénior B"],
  ["senior-c", "Dompierre C", "Sénior C"], ["senior-d", "Dompierre D", "Sénior D"],
  ["femmes-a", "Dompierre A Féminine", "Sénior Féminines A"], ["femmes-b", "Dompierre B Féminine", "Sénior Féminines B"],
  ["cadets-juniors", "Cadets-Juniors", "Cadets-Juniors"], ["cadettes-juniors", "Cadettes-Juniors", "Cadettes-Juniors"],
  ["benjamins-minimes", "Benjamins-Minimes", "Benjamins-Minimes"],
] as const;

// Chaînes YouTube des équipes (post Facebook) : actif = true seulement pour les équipes qui font des lives
export const LIVE_TEAMS = [
  { team: "Dompierre A", label: "Masculines A", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeA", actif: true },
  { team: "Dompierre B", label: "Masculines B", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeB", actif: true },
  { team: "Dompierre C", label: "Masculines C", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeC", actif: true },
  { team: "Dompierre D", label: "Masculines D", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeD", actif: false },
  { team: "Dompierre A Féminine", label: "Féminines A", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeFeA", actif: true },
  { team: "Dompierre B Féminine", label: "Féminines B", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeFeB", actif: false },
];
