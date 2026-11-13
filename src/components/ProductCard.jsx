import { Link } from "react-router-dom";
import { Reveal } from "../hooks/reveal.jsx";
import { priceRange, visual } from "../shop.js";
import { useCart } from "../cart.jsx";
import ProductArt from "./ProductArt.jsx";

/* "Size: M / Color: Red" → "M / Red" (boutons d'ajout rapide) */
const short = (v) => Object.values(v.options || {}).join(" / ") || "Unique";

/** Carte produit : image révélée au scroll, variantes en ajout rapide au survol. */
export default function ProductCard({ p, i = 0, cols = 3 }) {
  const cart = useCart();
  const variants = (p.variants || []).filter((v) => v.in_stock);
  const quick = (v) => { cart.add(p, v); cart.setOpen(true); };
  const to = `/boutique/${p.slug}`;
  const badge = !p.in_stock ? "Épuisé" : null;

  return (
    <Reveal as="article" kind="plain" delay={(i % cols) * 90} className="pc">
      <div className="pc__media">
        <Link to={to} className="clip pc__img" aria-label={p.name}>
          <ProductArt p={visual(p)} />
        </Link>
        {badge && <span className="pc__badge">{badge}</span>}
        {variants.length > 0 && variants.length <= 8 && (
          <div className="pc__quick">
            <small>Ajout rapide</small>
            <div>
              {variants.map((v) => <button key={v.id} onClick={() => quick(v)} aria-label={`Ajouter ${p.name}, ${short(v)}`}>{short(v)}</button>)}
            </div>
          </div>
        )}
      </div>
      <div className="rise pc__txt">
        <small>{p.category?.name || "Boutique"}</small>
        <h3><Link to={to}>{p.name}</Link></h3>
        <span>{priceRange(p)}</span>
      </div>
    </Reveal>
  );
}
