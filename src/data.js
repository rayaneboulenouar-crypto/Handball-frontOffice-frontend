// Tout le contenu du site est ici : modifie les textes, noms et images facilement.
// Le contenu des autres pages (club, boutique, rencontres…) est dans content.js.
export * from "./content.js";
export const TEAMS = [
  { title: "Seniors", subtitle: "Seniors hommes · Nationale", image: "/images/seniors-h.jpg", tint: "#8a0f0b" },
  { title: "Séniors F", subtitle: "Seniors femmes · Nationale", image: "/images/seniors-f.jpg", tint: "#e10600" },
  { title: "U18", subtitle: "Moins de 18 ans", image: "/images/u18.jpg", tint: "#2b2b2d" },
  { title: "U15", subtitle: "Moins de 15 ans", image: "/images/u15.jpg", tint: "#b3322c" },
  { title: "École", subtitle: "École de handball · 6 à 11 ans", image: "/images/ecole.jpg", tint: "#4a4a4c" },
];

export const STATS = [
  { value: 24, label: "Victoires cette saison", col: 2, row: 1 },
  { value: 450, label: "Licenciés au club", col: 4, row: 1 },
  { value: 8, label: "Équipes engagées", col: 1, row: 2 },
  { value: 12, label: "Titres remportés", col: 3, row: 2 },
  { value: 92, label: "Taux de présence aux matchs", unit: "%", col: 4, row: 2, dark: true },
];

export const PLAYERS = [
  { name: "Youssef Benali", discipline: "Gardien · n°1", group: "Seniors G", tint: "#8a0f0b", image: "/images/p1.jpg", bio: "Capitaine depuis trois saisons. Arrête un penalty sur deux et parle à toute la défense pendant les 60 minutes." },
  { name: "Omar Tazi", discipline: "Arrière gauche · n°9", group: "Seniors G", tint: "#2b2b2d", image: "/images/p2.jpg", bio: "Tir de loin redoutable, meilleur buteur du club deux années de suite." },
  { name: "Reda Alaoui", discipline: "Ailier droit · n°11", group: "Seniors G", tint: "#b3322c", image: "/images/p3.jpg", bio: "Le plus rapide de l’effectif. Marque la moitié de ses buts en contre-attaque." },
  { name: "Salma Idrissi", discipline: "Pivot · n°7", group: "Seniors F", tint: "#e10600", image: "/images/p4.jpg", bio: "Occupe l’axe de la défense adverse et ne recule jamais. Élue joueuse du mois quatre fois." },
  { name: "Hajar Berrada", discipline: "Demi-centre · n°10", group: "Seniors F", tint: "#4a4a4c", image: "/images/p5.jpg", bio: "Chef d’orchestre de l’équipe : elle voit la passe avant tout le monde." },
  { name: "Nada Lahlou", discipline: "Gardienne · n°16", group: "Seniors F", tint: "#6b1210", image: "/images/p6.jpg", bio: "Arrivée des jeunes du club, elle est titulaire depuis deux saisons." },
  { name: "Ayman Chraibi", discipline: "Arrière · n°8", group: "Jeunes", tint: "#c0392b", image: "/images/p7.jpg", bio: "Capitaine des U18, il s’entraîne déjà avec les seniors le week-end." },
  { name: "Rania Fassi", discipline: "Ailière · n°5", group: "Jeunes", tint: "#2b2b2d", image: "/images/p8.jpg", bio: "Championne régionale U15. Ne rate jamais une séance." },
];
export const PLAYER_FILTERS = ["Seniors G", "Seniors F", "Jeunes", "Tous"];

export const STEPS = [
  { title: "Contactez-nous.", text: "Un message avec le nom, l’âge et la catégorie souhaitée. On répond sous deux jours.", image: "/images/s1.jpg", tint: "#8a0f0b" },
  { title: "Séance d’essai.", text: "Venez essayer gratuitement une séance avec l’équipe de votre catégorie.", image: "/images/s2.jpg", tint: "#e10600" },
  { title: "Licence et équipement.", text: "Dossier d’inscription, certificat médical et remise du maillot.", image: "/images/s3.jpg", tint: "#2b2b2d" },
  { title: "Premier match.", text: "Vous entrez dans le groupe et jouez dès la prochaine journée.", image: "/images/s4.jpg", tint: "#b3322c" },
];

