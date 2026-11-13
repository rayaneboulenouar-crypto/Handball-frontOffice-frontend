import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../cart.jsx";
import { price } from "../shop.js";
import ProductArt from "./ProductArt.jsx";

/** Panier latéral. Prix et stock vérifiés par l'API ; la commande se termine sur /commande (paiement à la réception). */
export default function CartDrawer() {
  const cart = useCart();
  const navigate = useNavigate();
  const { open, setOpen, items, total } = cart;

  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [setOpen]);

  const checkout = () => { setOpen(false); navigate("/commande"); };

  return (
    <>
      <div className={`cd-bd ${open ? "is-on" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`cd ${open ? "is-open" : ""}`} aria-label="Panier" aria-hidden={!open}>
        <header className="cd__head">
          <h2>Panier <span>{cart.count}</span></h2>
          <button className="cd__x" onClick={() => setOpen(false)} aria-label="Fermer le panier">×</button>
        </header>

        {items.length === 0 ? (
          <div className="cd__empty">
            <p>Votre panier est vide.</p>
            <Link to="/boutique" className="seeall" onClick={() => setOpen(false)}>Voir la boutique</Link>
          </div>
        ) : (
          <>
            <ul className="cd__list">
              {items.map((l, i) => (
                <li key={l.variantId} style={{ "--i": i }} className={l.available ? "" : "is-out"}>
                  <Link to={`/boutique/${l.item.slug}`} onClick={() => setOpen(false)} className="cd__img"><ProductArt p={l.item} /></Link>
                  <div className="cd__info">
                    <strong>{l.item.name}</strong>
                    {l.item.label && <small>{l.item.label}</small>}
                    {l.message && <small className="cd__warn">{l.message}</small>}
                    <div className="qty">
                      <button onClick={() => cart.setQty(l.variantId, l.qty - 1)} aria-label="Retirer un">−</button>
                      <span>{l.qty}</span>
                      <button onClick={() => cart.setQty(l.variantId, l.qty + 1)} aria-label="Ajouter un" disabled={l.qty >= l.maxQty}>+</button>
                    </div>
                  </div>
                  <div className="cd__price">
                    <b>{price(l.total)}</b>
                    <button onClick={() => cart.setQty(l.variantId, 0)}>Retirer</button>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="cd__foot">
              <div className="cd__total"><span>Total</span><b>{cart.quoting ? "…" : price(total)}</b></div>
              {cart.quoteError
                ? <p className="cd__warn">{cart.quoteError.message}</p>
                : !cart.quoting && !cart.canCheckout
                  ? <p className="cd__warn">Certains articles ne sont plus disponibles : ajustez votre panier.</p>
                  : <p>Retrait gratuit à la salle Al Massira ou livraison. Paiement en espèces à la réception.</p>}
              <button className="cd__order" onClick={checkout} disabled={!cart.canCheckout}>Passer la commande</button>
              <button className="cd__clear" onClick={cart.clear}>Vider le panier</button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
