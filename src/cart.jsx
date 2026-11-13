import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { shopApi } from "./api.js";
import { visual } from "./shop.js";

/*
  Panier de la boutique, gardé dans le navigateur (localStorage).
  Une ligne = une variante (taille, couleur…) : { variantId, qty, item }
  "item" est une copie du produit pour l'affichage immédiat ; les prix et le stock qui font foi
  viennent de l'API (POST /cart/quote), recalculés à chaque changement du panier.
*/
const Ctx = createContext(null);
const KEY = "ass-cart-v2";

const load = () => {
  try {
    const lines = JSON.parse(localStorage.getItem(KEY)) || [];
    return Array.isArray(lines) ? lines.filter((l) => l.variantId && l.qty > 0) : [];
  } catch { return []; }
};

/* Copie minimale d'un produit + variante pour l'affichage */
export const cartItem = (product, variant) => ({
  slug: product.slug,
  name: product.name,
  label: variant.label,
  price: Number(variant.price),
  ...visual(product),
});

export function CartProvider({ children }) {
  const [lines, setLines] = useState(load);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);
  const [quote, setQuote] = useState(null);       // réponse de /cart/quote
  const [quoting, setQuoting] = useState(false);
  const [quoteError, setQuoteError] = useState(null);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch { /* stockage indisponible */ } }, [lines]);

  // Prix et disponibilités à jour, un instant après la dernière modification
  const key = lines.map((l) => `${l.variantId}x${l.qty}`).join(",");
  useEffect(() => {
    if (!lines.length) { setQuote(null); setQuoteError(null); return; }
    let alive = true;
    setQuoting(true);
    const t = setTimeout(() => {
      shopApi.quote(lines.map((l) => ({ variant_id: l.variantId, quantity: l.qty })))
        .then((q) => { if (alive) { setQuote(q); setQuoteError(null); } })
        .catch((e) => alive && setQuoteError(e))
        .finally(() => alive && setQuoting(false));
    }, 300);
    return () => { alive = false; clearTimeout(t); };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const api = useMemo(() => {
    const byId = Object.fromEntries((quote?.items || []).map((q) => [q.variant_id, q]));
    const items = lines.map((l) => {
      const q = byId[l.variantId];
      const unit = q?.unit_price != null ? Number(q.unit_price) : l.item.price;
      return {
        ...l,
        unit,
        total: unit * l.qty,
        available: q ? q.available : true,
        message: q?.available === false ? (q.available_quantity > 0 ? `Plus que ${q.available_quantity} disponible(s).` : "Plus disponible.") : null,
        maxQty: q ? Math.max(q.available_quantity, 0) : 10,
      };
    });
    return {
      items,
      open,
      bump,
      quoting,
      quoteError,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: quote && !quoting ? Number(quote.total) : items.filter((i) => i.available).reduce((s, i) => s + i.total, 0),
      canCheckout: lines.length > 0 && !quoting && !quoteError && (quote ? quote.can_checkout : false),
      setOpen,
      /** Ajoute une variante : add(product, variant, qty) */
      add: (product, variant, qty = 1) => {
        setLines((ls) => {
          const i = ls.findIndex((l) => l.variantId === variant.id);
          if (i < 0) return [...ls, { variantId: variant.id, qty, item: cartItem(product, variant) }];
          return ls.map((l, j) => (j === i ? { ...l, qty: Math.min(100, l.qty + qty) } : l));
        });
        setBump((b) => b + 1);
      },
      setQty: (variantId, qty) => setLines((ls) => ls.flatMap((l) => (l.variantId === variantId ? (qty > 0 ? [{ ...l, qty: Math.min(100, qty) }] : []) : [l]))),
      clear: () => setLines([]),
    };
  }, [lines, open, bump, quote, quoting, quoteError]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
