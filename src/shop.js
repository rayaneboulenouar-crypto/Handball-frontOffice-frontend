/*
  Outils de la boutique : prix, visuels des produits de l'API, libellés des commandes.
*/

/* Les montants arrivent de Laravel en texte ("349.00") ou en nombre */
export const price = (n) => `${Number(n || 0).toLocaleString("fr-FR", { maximumFractionDigits: 2 })} MAD`;

/* Fourchette de prix d'un produit (variantes à des prix différents) */
export const priceRange = (p) => {
  const { min, max } = p.price_range || { min: p.base_price, max: p.base_price };
  return Number(min) === Number(max) ? price(min) : `Dès ${price(min)}`;
};

/*
  ProductArt dessine l'article (maillot, ballon…) sur une couleur tant que la photo n'est pas chargée.
  L'API ne fournit ni la forme ni la couleur : on les déduit du nom et de la catégorie.
*/
const KINDS = [
  [/jersey|maillot/i, "jersey"],
  [/t-?shirt|tee/i, "tee"],
  [/short/i, "shorts"],
  [/hoodie|sweat|veste|jacket|tracksuit|survêtement|survetement/i, "hoodie"],
  [/sock|chaussette/i, "socks"],
  [/scarf|écharpe|echarpe|flag|drapeau/i, "scarf"],
  [/cap|casquette/i, "cap"],
  [/ball|ballon/i, "ball"],
  [/bag|sac/i, "bag"],
  [/bottle|gourde|mug|tasse/i, "bottle"],
];
const TINTS = [["#e10600", "#ffffff"], ["#151515", "#e10600"], ["#8a0f0b", "#ffffff"], ["#2b2b2d", "#e10600"], ["#b3322c", "#ffffff"], ["#4a4a4c", "#ffffff"], ["#e9e7e2", "#e10600"]];

export function visual(p) {
  const text = `${p.name ?? p.product_name ?? ""} ${p.category?.name ?? ""}`;
  const kind = KINDS.find(([re]) => re.test(text))?.[1] || "tee";
  const seed = [...String(p.slug ?? p.name ?? p.product_name ?? "")].reduce((s, c) => s + c.charCodeAt(0), 0);
  const [tint, ink] = TINTS[seed % TINTS.length];
  return { kind, tint, ink, image: p.primary_image ?? p.image ?? "" };
}

/* Texte simple d'une description HTML (déjà nettoyée par le back-office) */
export const plain = (html) => {
  const d = document.createElement("div");
  d.innerHTML = html || "";
  return (d.textContent || "").replace(/\s+/g, " ").trim();
};

/* ---------- Commandes ---------- */
export const ORDER_STATUS = {
  pending: "En attente de confirmation",
  confirmed: "Confirmée",
  shipped: "Expédiée",
  delivered: "Livrée",
  cancelled: "Annulée",
};
export const ORDER_STEPS = ["pending", "confirmed", "shipped", "delivered"];
export const PAYMENT_STATUS = { unpaid: "À payer à la réception", paid: "Payée" };
export const FULFILLMENT = { delivery: "Livraison", pickup: "Retrait au club" };

/* Numéro marocain accepté par l'API : 06…, 07…, 05…, +212…, 00212… */
export const PHONE_RE = /^(?:(?:\+|00)212|0)[5-7]\d{8}$/;
export const cleanPhone = (v) => String(v || "").replace(/[\s.-]/g, "");

export const dateFr = (v, withTime = false) => (v
  ? new Date(String(v).replace(/^(\d{4}-\d{2}-\d{2}) /, "$1T")).toLocaleDateString("fr-FR", withTime
    ? { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }
    : { day: "numeric", month: "long", year: "numeric" })
  : "");
