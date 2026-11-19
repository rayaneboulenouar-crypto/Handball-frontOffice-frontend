// Contenu statique des pages du site (club, équipes, rencontres, inscription, contact).
// La boutique et le blog viennent de l'API (voir src/api.js).
// Modifie librement les textes, prix et images ici. Les images vont dans public/images.

// ---- Le club ----
export const HISTORY = [
  { year: "1978", title: "La fondation", text: "Une poignée d’enseignants d’EPS crée la section handball de l’Association Sportive de Salé, dans le gymnase du lycée." },
  { year: "1994", title: "Première montée", text: "Les seniors hommes accèdent à la division nationale après une saison invaincue à domicile." },
  { year: "2009", title: "L’école de hand", text: "Ouverture de l’école de handball pour les 6-11 ans. Elle compte aujourd’hui plus de 120 enfants." },
  { year: "2018", title: "La salle Al Massira", text: "Le club s’installe dans sa nouvelle salle de 1 500 places, devenue le cœur de la vie du club." },
  { year: "2026", title: "Une nouvelle ère", text: "Huit équipes engagées, 450 licenciés et un objectif clair : former, gagner, rassembler." },
];

export const VALUES = [
  { n: "01", title: "Collectif", text: "Personne ne gagne seul. Sur le terrain comme au club, chacun joue pour les autres." },
  { n: "02", title: "Exigence", text: "Des entraînements structurés, un suivi individuel et l’envie de progresser à chaque séance." },
  { n: "03", title: "Transmission", text: "Les seniors encadrent les jeunes, les anciens deviennent entraîneurs : le club se transmet." },
  { n: "04", title: "Ouverture", text: "Filles et garçons, débutants et confirmés : le handball est pour tout le monde, à tout âge." },
];

export const STAFF = [
  { name: "Karim El Fassi", role: "Président", tint: "#8a0f0b", image: "/images/staff1.jpg" },
  { name: "Mehdi Bennani", role: "Entraîneur seniors hommes", tint: "#2b2b2d", image: "/images/staff2.jpg" },
  { name: "Hicham Ouazzani", role: "Responsable formation", tint: "#4a4a4c", image: "/images/staff4.jpg" },
];

export const PARTNERS = ["Ville de Salé", "Atlas Sport", "Banque du Littoral", "Clinique Al Amal", "Radio Bouregreg", "Café Massira"];

// ---- Équipes ----
export const TEAM_DETAILS = [
  { title: "Seniors hommes", league: "Division nationale", coach: "Mehdi Bennani", players: 18, ages: "18 ans et +", schedule: ["Lundi 19:30 – 21:30", "Mercredi 19:30 – 21:30", "Vendredi 19:00 – 21:00"], tint: "#8a0f0b", image: "/images/seniors-h.jpg", text: "L’équipe fanion du club, en tête du championnat après sept journées. Un groupe mêlant cadres expérimentés et jeunes issus de la formation." },
  { title: "U18", league: "Championnat régional", coach: "Hicham Ouazzani", players: 20, ages: "16 – 17 ans", schedule: ["Mardi 18:00 – 19:30", "Jeudi 18:00 – 19:30", "Samedi 10:00"], tint: "#2b2b2d", image: "/images/u18.jpg", text: "L’antichambre des seniors. Plusieurs joueurs s’entraînent déjà le week-end avec l’équipe première." },
  { title: "U15", league: "Championnat régional", coach: "Sara Tahiri", players: 22, ages: "13 – 14 ans", schedule: ["Lundi 17:30 – 19:00", "Mercredi 17:30 – 19:00"], tint: "#b3322c", image: "/images/u15.jpg", text: "Championnes régionales chez les filles, les U15 apprennent les bases tactiques et le jeu collectif." },
  { title: "École de handball", league: "Plateaux loisirs", coach: "Youssef Kettani", players: 120, ages: "6 – 11 ans", schedule: ["Mercredi 14:00 – 15:30", "Samedi 09:00 – 10:30"], tint: "#4a4a4c", image: "/images/ecole.jpg", text: "Jeux, motricité et premières passes : on découvre le handball en s’amusant, sans pression du résultat." },
];

// ---- Rencontres ----
// Championnat national Division 1 masculine 2026-2027, groupe Nord (programme officiel FRMHB).
// 11 clubs : chaque journée, un club est exempt. Matchs aller : 21 nov. 2026 → 31 janv. 2027,
// retour : 13 févr. → 25 avr. 2027. Les horaires et salles ne sont pas encore publiés par la fédération.

export const US = "ASS Handball";
export const COMPETITION = "Division 1 · Groupe Nord";

/**
 * Clubs du groupe. `logo` : fichier à déposer dans public/logos/ (PNG transparent conseillé).
 * Tant que le fichier n'existe pas, le blason affiche les initiales `abbr`.
 */
export const CLUBS = {
  [US]: { short: "Salé", abbr: "ASS", ar: "الجمعية السلاوية", city: "Salé", logo: "/logo.png" },
  "USF Fès": { short: "USF Fès", abbr: "USF", ar: "الاتحاد الرياضي الفاسي", city: "Fès", logo: "/logos/usf-fes.png" },
  "Renaissance Sportive de Zaïo": { short: "RS Zaïo", abbr: "RSZ", ar: "النهضة الرياضية لزايو", city: "Zaïo", logo: "/logos/rs-zaio.png" },
  "Nojoum Yacoub El Mansour": { short: "Y. El Mansour", abbr: "NYM", ar: "نجوم يعقوب المنصور", city: "Rabat", logo: "/logos/yacoub-el-mansour.png" },
  "Jamaâ Hay Mohammadi": { short: "Hay Mohammadi", abbr: "JHM", ar: "جماعة الحي المحمدي", city: "Casablanca", logo: "/logos/hay-mohammadi.png" },
  "CODM Meknès": { short: "CODM Meknès", abbr: "CODM", ar: "النادي الرياضي المكناسي", city: "Meknès", logo: "/logos/codm-meknes.png" },
  "Amal Guercif": { short: "Amal Guercif", abbr: "AG", ar: "أمل جرسيف", city: "Guercif", logo: "/logos/amal-guercif.png" },
  "Chabab Riadi Ksar El Kébir": { short: "Ksar El Kébir", abbr: "CRK", ar: "الشباب الرياضي القصري", city: "Ksar El Kébir", logo: "/logos/chabab-ksar.png" },
  "Espérance Sportive de Ouezzane": { short: "ES Ouezzane", abbr: "ESHO", ar: "الترجي الرياضي الوزاني", city: "Ouezzane", logo: "/logos/es-ouezzane.png" },
  "CODER Errachidia": { short: "Errachidia", abbr: "CODER", ar: "نادي الرياضات الرشيدية", city: "Errachidia", logo: "/logos/coder-errachidia.png" },
  "Hassania Guercif": { short: "HG Guercif", abbr: "HG", ar: "حسنية جرسيف", city: "Guercif", logo: "/logos/hassania-guercif.png" },
};

export const club = (name) => CLUBS[name] ?? { short: name, abbr: name.split(/\s+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase() };

const HOME_VENUE = "Salle Al Massira";

/** [journée, week-end, samedi (ISO), domicile, extérieur]. L'équipe citée en premier reçoit. */
const SCHEDULE = [
  [1, "21–22 nov.", "2026-11-21", US, "USF Fès"],
  [2, "28–29 nov.", "2026-11-28", "Renaissance Sportive de Zaïo", US],
  // J3 (5–6 déc.) : AS Salé exempte
  [4, "12–13 déc.", "2026-12-12", "Nojoum Yacoub El Mansour", US],
  [5, "19–20 déc.", "2026-12-19", US, "Jamaâ Hay Mohammadi"],
  [6, "26–27 déc.", "2026-12-26", "CODM Meknès", US],
  [7, "2–3 janv.", "2027-01-02", US, "Amal Guercif"],
  [8, "9–10 janv.", "2027-01-09", "Chabab Riadi Ksar El Kébir", US],
  [9, "16–17 janv.", "2027-01-16", "Espérance Sportive de Ouezzane", US],
  [10, "23–24 janv.", "2027-01-23", US, "CODER Errachidia"],
  [11, "30–31 janv.", "2027-01-30", US, "Hassania Guercif"],
  [12, "13–14 févr.", "2027-02-13", "USF Fès", US],
  [13, "20–21 févr.", "2027-02-20", US, "Renaissance Sportive de Zaïo"],
  // J14 (27–28 févr.) : AS Salé exempte
  [15, "6–7 mars", "2027-03-06", US, "Nojoum Yacoub El Mansour"],
  [16, "13–14 mars", "2027-03-13", "Jamaâ Hay Mohammadi", US],
  [17, "20–21 mars", "2027-03-20", US, "CODM Meknès"],
  [18, "27–28 mars", "2027-03-27", "Amal Guercif", US],
  [19, "3–4 avr.", "2027-04-03", US, "Chabab Riadi Ksar El Kébir"],
  [20, "10–11 avr.", "2027-04-10", US, "Espérance Sportive de Ouezzane"],
  [21, "17–18 avr.", "2027-04-17", "CODER Errachidia", US],
  [22, "24–25 avr.", "2027-04-24", "Hassania Guercif", US],
];

/**
 * Matchs de l'ASS, du plus récent au plus ancien.
 * Pour saisir un résultat : ajouter `score: [buts domicile, buts extérieur]` au match.
 * Pour fixer un horaire : `time: "18:00"` (active aussi le compte à rebours).
 */
const RESULTS = {};   // ex. { 1: { score: [29, 25], time: "18:00" } }

export const FIXTURES = SCHEDULE.map(([round, date, day, home, away]) => ({
  round,
  date,
  day,
  home,
  away,
  comp: `Championnat · J${round}`,
  place: home === US ? HOME_VENUE : club(home).city,
  time: null,
  ...RESULTS[round],
}))
  .map((m) => ({ ...m, upcoming: !m.score, iso: m.time ? `${m.day}T${m.time}:00` : null }))
  .reverse();

/** Classement : à mettre à jour après chaque journée (p = joués, gd = différence de buts). */
export const STANDINGS = Object.keys(CLUBS)
  .map((team) => ({ team, p: 0, w: 0, d: 0, l: 0, gd: 0, pts: 0, us: team === US }))
  .sort((a, b) => b.pts - a.pts || b.gd - a.gd || Number(b.us) - Number(a.us) || club(a.team).short.localeCompare(club(b.team).short, "fr"));

// ---- Tarifs ----
export const price = (n) => `${n.toLocaleString("fr-FR")} MAD`;

// ---- Rejoindre ----
export const FEES = [
  { title: "École de hand", ages: "6 – 11 ans", price: 900, items: ["2 séances par semaine", "Assurance et licence", "T-shirt du club offert"] },
  { title: "Jeunes", ages: "12 – 17 ans", price: 1400, items: ["2 à 3 séances par semaine", "Licence compétition", "Maillot d’entraînement offert", "Suivi scolaire et sportif"], highlight: true },
  { title: "Seniors", ages: "18 ans et +", price: 1800, items: ["3 séances par semaine", "Licence compétition", "Pack équipement complet", "Préparation physique"] },
];

export const FAQ = [
  { q: "Faut-il avoir déjà joué au handball ?", a: "Non. Toutes les catégories accueillent des débutants, et les entraîneurs adaptent les exercices au niveau de chacun." },
  { q: "Comment se passe la séance d’essai ?", a: "Vous venez avec une tenue de sport et une bouteille d’eau à l’horaire de votre catégorie. La séance est gratuite et sans engagement." },
  { q: "Quels documents faut-il pour s’inscrire ?", a: "Une fiche d’inscription, un certificat médical de moins de trois mois, une photo d’identité et une copie de la carte d’identité ou de l’acte de naissance." },
  { q: "Peut-on payer la cotisation en plusieurs fois ?", a: "Oui, en trois versements : à l’inscription, en janvier et en avril. Une réduction de 10 % s’applique à partir du deuxième enfant." },
  { q: "Les parents peuvent-ils s’impliquer ?", a: "Avec plaisir ! Le club fonctionne grâce aux bénévoles : transport, buvette, tournois, communication… toutes les aides sont les bienvenues." },
];

// ---- Contact ----
export const CONTACT = {
  address: "Salle Al Massira, avenue Mohammed V, Salé",
  email: "contact@ass-handball.ma",
  phone: "+212 5 37 00 00 00",
  hours: [["Lundi – vendredi", "17:00 – 21:30"], ["Samedi", "09:00 – 19:00"], ["Dimanche", "Fermé (sauf match)"]],
};
