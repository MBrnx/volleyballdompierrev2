export const SENIORS = [
  { slug: "SeniorA", team: "Dompierre A", title: "Masculine A", tag: "Hommes", img: "hommes_seniorA.webp", horaires: "Jeudi 20h – 22h30", players: "Joueurs" },
  { slug: "SeniorFemmesA", team: "Dompierre A Féminine", title: "Féminine A", tag: "Femmes", img: "femmes_senior.webp", horaires: "Mercredi 18h45 – 20h30", players: "Joueuses" },
  { slug: "SeniorB", team: "Dompierre B", title: "Masculine B", tag: "Hommes", img: "hommes_seniorB.webp", horaires: "Jeudi 20h – 22h30", players: "Joueurs" },
  { slug: "SeniorC", team: "Dompierre C", title: "Masculine C", tag: "Hommes", img: "hommes_seniorC.webp", horaires: "Mardi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorD", team: "Dompierre D", title: "Masculine D", tag: "Hommes", img: "hommes_seniorD.webp", horaires: "Mardi 20h – 22h", players: "Joueurs" },
  { slug: "SeniorFemmesB", team: "Dompierre B Féminine", title: "Féminine B", tag: "Femmes", img: "femmes_seniorB.webp", horaires: "Vendredi 19h30 – 21h", players: "Joueuses" },
];

export const JEUNES = [
  { title: "Cadets / Juniors", img: "cadets.webp", horaires: "Mardi 18h30 – 20h" },
  { title: "Cadettes / Juniors", img: "cadettes-minimes.webp", horaires: "Jeudi 18h30 – 20h" },
  { title: "Minimes Garçons", img: "minimes.webp", horaires: "Mardi 18h30 – 20h" },
  { title: "Minimes Filles", img: "minimes_filles.webp", horaires: "Jeudi 18h30 – 20h" },
  { title: "Benjamins", img: "benjamins.webp", horaires: "Mercredi 17h15 – 18h30" },
  { title: "Poussins", img: "LogoDompierre.png", horaires: "Mercredi 17h15 – 18h30" },
  { title: "Baby Volley", img: "LogoDompierre.png", horaires: "Mercredi 17h30 – 18h30" },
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
  ["senior-a", "Dompierre A", "Masculine A"], ["senior-b", "Dompierre B", "Masculine B"],
  ["senior-c", "Dompierre C", "Masculine C"], ["senior-d", "Dompierre D", "Masculine D"],
  ["femmes-a", "Dompierre A Féminine", "Féminine A"], ["femmes-b", "Dompierre B Féminine", "Féminine B"],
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
