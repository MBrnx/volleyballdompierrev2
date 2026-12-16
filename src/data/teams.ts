// Ordre aligné sur Linktree / niveau de championnat
export const SENIORS = [
  { slug: "SeniorA", team: "Dompierre A", title: "Senior A", tag: "Hommes · Excellence", img: "hommes_seniorA.webp", horaires: "Jeudi 20h – 22h30", players: "Joueurs" },
  { slug: "SeniorFemmesA", team: "Dompierre A Féminine", title: "Senior Féminines A", tag: "Femmes · Excellence", img: "femmes_senior.webp", horaires: "Mercredi 18h45 – 20h30", players: "Joueuses" },
  { slug: "SeniorB", team: "Dompierre B", title: "Senior B", tag: "Hommes · Promotion Excellence", img: "hommes_seniorB.webp", horaires: "Jeudi 20h – 22h30", players: "Joueurs" },
  { slug: "SeniorC", team: "Dompierre C", title: "Senior C", tag: "Hommes · Honneur", img: "hommes_seniorC.webp", horaires: "Mardi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorD", team: "Dompierre D", title: "Senior D", tag: "Hommes · Avesnois", img: "hommes_seniorD.webp", horaires: "Mardi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorFemmesB", team: "Dompierre B Féminine", title: "Senior Féminines B", tag: "Femmes · Honneur", img: "femmes_seniorB.webp", horaires: "Vendredi 19h30 – 21h", players: "Joueuses" },
];

export const JEUNES = [
  { title: "Cadets / Juniors", img: "cadets.webp", horaires: "Mardi 18h30 – 20h" },
  { title: "Cadettes / Juniors", img: "cadettes-minimes.webp", horaires: "Jeudi 18h30 – 20h" },
  { title: "Minimes Garçons", img: "minimes.webp", horaires: "Mardi 18h30 – 20h" },
  { title: "Minimes Filles", img: "minimes_filles.webp", horaires: "Jeudi 18h30 – 20h" },
  { title: "Benjamins", img: "benjamins.webp", horaires: "Mercredi 17h15 – 18h30" },
  { title: "Poussins", img: "Logo_Couleur_FondClair_V1_25-11-26.svg", horaires: "Mercredi 17h15 – 18h30" },
  { title: "Baby Volley", img: "Logo_Couleur_FondClair_V1_25-11-26.svg", horaires: "Mercredi 17h30 – 18h30" },
];

export const BUREAU = [
  ["M. Philippe Henry", "Président de l'association"],
  ["M. Marc Lippert", "Vice-président"],
  ["Mme Marie-Danièle Henry", "Trésorière"],
  ["Mme Peggy Collignon", "Trésorière adjointe"],
  ["M. Louis Lescut", "Secrétaire"],
  ["M. Quentin Duquesne", "Secrétaire adjoint"],
];

export const CAL_TEAMS = [
  ["senior-a", "Dompierre A", "Senior A"],
  ["femmes-a", "Dompierre A Féminine", "Senior Féminines A"],
  ["senior-b", "Dompierre B", "Senior B"],
  ["senior-c", "Dompierre C", "Senior C"],
  ["senior-d", "Dompierre D", "Senior D"],
  ["femmes-b", "Dompierre B Féminine", "Senior Féminines B"],
  ["cadets-juniors", "Cadets-Juniors", "Cadets / Juniors"],
  ["cadettes-juniors", "Cadettes-Juniors", "Cadettes / Juniors"],
  ["minimes-garcons", "Minimes Garçons", "Minimes Garçons"],
  ["minimes-filles", "Minimes Filles", "Minimes Filles"],
  ["benjamins", "Benjamins", "Benjamins"],
] as const;

export const LIVE_TEAMS = [
  { team: "Dompierre A", label: "Masculines A", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeA", actif: true },
  { team: "Dompierre A Féminine", label: "Féminines A", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeFeA", actif: true },
  { team: "Dompierre B", label: "Masculines B", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeB", actif: true },
  { team: "Dompierre C", label: "Masculines C", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeC", actif: true },
  { team: "Dompierre D", label: "Masculines D", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeD", actif: false },
  { team: "Dompierre B Féminine", label: "Féminines B", url: "https://www.youtube.com/@VolleyBallDompierresurHelpeFeB", actif: false },
];