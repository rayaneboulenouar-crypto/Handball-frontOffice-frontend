/* Outils du blog : temps de lecture, couleur de repli des visuels, date. */
import { dateFr } from "./shop.js";

const TINTS = ["#8a0f0b", "#2b2b2d", "#e10600", "#4a4a4c", "#6b1210", "#b3322c"];
export const tint = (a) => TINTS[(a?.id || 0) % TINTS.length];

export const readTime = (a) => {
  const words = String(a?.content ? a.content.replace(/<[^>]+>/g, " ") : a?.excerpt || "").split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 180))} min de lecture`;
};

export const published = (a) => dateFr(a?.published_at);
export const author = (a) => [a?.author?.first_name, a?.author?.last_name].filter(Boolean).join(" ") || "La rédaction";

/* Tris proposés par l'API (/articles?sort=…) */
export const SORTS = { newest: "Récents", popular: "Les plus lus", most_liked: "Les plus aimés", most_commented: "Les plus commentés", oldest: "Anciens" };

/* "Il y a 3 heures", "Hier", puis la date */
export const ago = (a) => {
  const t = new Date(a?.published_at).getTime();
  if (!t) return "";
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return "À l’instant";
  if (m < 60) return `Il y a ${m} min`;
  const h = Math.round(m / 60);
  if (h < 24) return `Il y a ${h} heure${h > 1 ? "s" : ""}`;
  if (h < 48) return "Hier";
  return published(a);
};
