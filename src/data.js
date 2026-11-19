// Tout le contenu du site est ici : modifie les textes, noms et images facilement.
// Le contenu des autres pages (club, boutique, rencontres…) est dans content.js.
export * from "./content.js";
export const TEAMS = [
  { title: "Seniors", subtitle: "Seniors hommes · Nationale", image: "/images/seniors-h.jpg", tint: "#8a0f0b" },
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

// Joueurs seniors hommes 2026-2027 (photos du club).
// À COMPLÉTER : remplacer "Joueur n°X" par le nom, et "Joueur de champ" par le poste (Arrière, Ailier, Pivot…).
// Le numéro affiché sur la carte est lu dans `discipline` ("… · n°89").
export const PLAYERS = [
  { name: "Joueur n°89", discipline: "Joueur de champ · n°89", group: "Joueurs de champ", tint: "#b8400e", image: "/images/p1.jpg", bio: "" },
  { name: "Gardien n°12", discipline: "Gardien de but · n°12", group: "Gardiens", tint: "#3b1f6b", image: "/images/p5.jpg", bio: "" },
  { name: "Joueur n°13", discipline: "Joueur de champ · n°13", group: "Joueurs de champ", tint: "#b8400e", image: "/images/p2.jpg", bio: "" },
  { name: "Gardien n°95", discipline: "Gardien de but · n°95", group: "Gardiens", tint: "#3b1f6b", image: "/images/p6.jpg", bio: "" },
  { name: "Joueur n°14", discipline: "Joueur de champ · n°14", group: "Joueurs de champ", tint: "#b8400e", image: "/images/p3.jpg", bio: "" },
  { name: "Joueur n°8", discipline: "Joueur de champ · n°8", group: "Joueurs de champ", tint: "#b8400e", image: "/images/p7.jpg", bio: "" },
  { name: "Joueur n°33", discipline: "Joueur de champ · n°33", group: "Joueurs de champ", tint: "#b8400e", image: "/images/p4.jpg", bio: "" },
];
export const PLAYER_FILTERS = ["Gardiens", "Joueurs de champ", "Tous"];

export const STEPS = [
  { title: "Contactez-nous.", text: "Un message avec le nom, l’âge et la catégorie souhaitée. On répond sous deux jours.", image: "/images/s1.jpg", tint: "#8a0f0b" },
  { title: "Séance d’essai.", text: "Venez essayer gratuitement une séance avec l’équipe de votre catégorie.", image: "/images/s2.jpg", tint: "#e10600" },
  { title: "Licence et équipement.", text: "Dossier d’inscription, certificat médical et remise du maillot.", image: "/images/s3.jpg", tint: "#2b2b2d" },
  { title: "Premier match.", text: "Vous entrez dans le groupe et jouez dès la prochaine journée.", image: "/images/s4.jpg", tint: "#b3322c" },
];

