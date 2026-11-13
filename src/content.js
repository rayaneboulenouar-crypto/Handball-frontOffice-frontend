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
  { name: "Leïla Amrani", role: "Entraîneure seniors femmes", tint: "#e10600", image: "/images/staff3.jpg" },
  { name: "Hicham Ouazzani", role: "Responsable formation", tint: "#4a4a4c", image: "/images/staff4.jpg" },
];

export const PARTNERS = ["Ville de Salé", "Atlas Sport", "Banque du Littoral", "Clinique Al Amal", "Radio Bouregreg", "Café Massira"];

// ---- Équipes ----
export const TEAM_DETAILS = [
  { title: "Seniors hommes", league: "Division nationale", coach: "Mehdi Bennani", players: 18, ages: "18 ans et +", schedule: ["Lundi 19:30 – 21:30", "Mercredi 19:30 – 21:30", "Vendredi 19:00 – 21:00"], tint: "#8a0f0b", image: "/images/seniors-h.jpg", text: "L’équipe fanion du club, en tête du championnat après sept journées. Un groupe mêlant cadres expérimentés et jeunes issus de la formation." },
  { title: "Seniors femmes", league: "Division nationale", coach: "Leïla Amrani", players: 16, ages: "18 ans et +", schedule: ["Mardi 19:30 – 21:30", "Jeudi 19:30 – 21:30"], tint: "#e10600", image: "/images/seniors-f.jpg", text: "Finalistes de la coupe la saison passée, les Salémies visent le podium avec une défense parmi les meilleures du pays." },
  { title: "U18", league: "Championnat régional", coach: "Hicham Ouazzani", players: 20, ages: "16 – 17 ans", schedule: ["Mardi 18:00 – 19:30", "Jeudi 18:00 – 19:30", "Samedi 10:00"], tint: "#2b2b2d", image: "/images/u18.jpg", text: "L’antichambre des seniors. Plusieurs joueurs s’entraînent déjà le week-end avec l’équipe première." },
  { title: "U15", league: "Championnat régional", coach: "Sara Tahiri", players: 22, ages: "13 – 14 ans", schedule: ["Lundi 17:30 – 19:00", "Mercredi 17:30 – 19:00"], tint: "#b3322c", image: "/images/u15.jpg", text: "Championnes régionales chez les filles, les U15 apprennent les bases tactiques et le jeu collectif." },
  { title: "École de handball", league: "Plateaux loisirs", coach: "Youssef Kettani", players: 120, ages: "6 – 11 ans", schedule: ["Mercredi 14:00 – 15:30", "Samedi 09:00 – 10:30"], tint: "#4a4a4c", image: "/images/ecole.jpg", text: "Jeux, motricité et premières passes : on découvre le handball en s’amusant, sans pression du résultat." },
];

// ---- Rencontres ----
export const FIXTURES = [
  { date: "Sam. 23 nov.", time: "18:00", home: "ASS Handball", away: "Raja Agadir", comp: "Championnat · J9", place: "Salle Al Massira", upcoming: true, iso: "2026-11-23T18:00:00" },
  { date: "Sam. 16 nov.", time: "16:30", home: "FUS Rabat", away: "ASS Handball", comp: "Championnat · J8", place: "Complexe Moulay Abdellah", upcoming: true, iso: "2026-11-16T16:30:00" },
  { date: "Sam. 09 nov.", time: "18:00", home: "ASS Handball", away: "Wydad AC", comp: "Championnat · J7", place: "Salle Al Massira", score: [29, 25] },
  { date: "Mer. 30 oct.", time: "19:00", home: "ASS Handball", away: "CODM Meknès", comp: "Coupe du Trône · 1/8", place: "Salle Al Massira", score: [33, 30] },
  { date: "Sam. 26 oct.", time: "18:00", home: "ASS Handball", away: "Kénitra HB", comp: "Championnat · J6", place: "Salle Al Massira", score: [31, 27] },
  { date: "Sam. 19 oct.", time: "17:00", home: "Tanger HB", away: "ASS Handball", comp: "Championnat · J5", place: "Tanger", score: [28, 30] },
  { date: "Sam. 12 oct.", time: "18:00", home: "ASS Handball", away: "Mouloudia Oujda", comp: "Championnat · J4", place: "Salle Al Massira", score: [26, 26] },
  { date: "Sam. 05 oct.", time: "16:00", home: "Raja Agadir", away: "ASS Handball", comp: "Championnat · J3", place: "Agadir", score: [27, 24] },
];

export const STANDINGS = [
  { team: "ASS Handball", p: 7, w: 5, d: 1, l: 1, gd: 21, pts: 18, us: true },
  { team: "FUS Rabat", p: 7, w: 5, d: 0, l: 2, gd: 17, pts: 17 },
  { team: "Wydad AC", p: 7, w: 4, d: 1, l: 2, gd: 9, pts: 16 },
  { team: "Raja Agadir", p: 7, w: 4, d: 0, l: 3, gd: 6, pts: 15 },
  { team: "Kénitra HB", p: 7, w: 3, d: 1, l: 3, gd: -2, pts: 14 },
  { team: "Tanger HB", p: 7, w: 2, d: 1, l: 4, gd: -8, pts: 12 },
  { team: "Mouloudia Oujda", p: 7, w: 1, d: 2, l: 4, gd: -15, pts: 11 },
  { team: "CODM Meknès", p: 7, w: 1, d: 0, l: 6, gd: -28, pts: 9 },
];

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
