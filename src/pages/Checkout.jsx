import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { shopApi } from "../api.js";
import { useAuth, fullName } from "../auth.jsx";
import { useCart } from "../cart.jsx";
import { PHONE_RE, cleanPhone, price } from "../shop.js";
import { PageHero } from "../components/Shared.jsx";
import { Field } from "../components/Form.jsx";
import ProductArt from "../components/ProductArt.jsx";

/** Validation de la commande (POST /orders) : paiement en espèces à la réception, sans compte obligatoire. */
export default function Checkout() {
  const cart = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [v, setV] = useState(() => ({
    customer_name: fullName(user),
    customer_phone: user?.phone_number || "",
    customer_email: user?.email || "",
    fulfillment: "pickup",
    shipping_address: "",
    notes: "",
  }));
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");
  const [sending, setSending] = useState(false);

  if (!cart.items.length && !sending) return <Navigate to="/boutique" replace />;

  const set = (k) => (e) => { setV((x) => ({ ...x, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: null })); };

  const submit = async (e) => {
    e.preventDefault();
    setAlert("");
    const errs = {};
    if (!v.customer_name.trim()) errs.customer_name = "Indiquez votre nom.";
    if (!PHONE_RE.test(cleanPhone(v.customer_phone))) errs.customer_phone = "Numéro marocain attendu, ex. 0612345678.";
    if (v.customer_email && !/^\S+@\S+\.\S+$/.test(v.customer_email.trim())) errs.customer_email = "Adresse e-mail invalide.";
    if (v.fulfillment === "delivery" && !v.shipping_address.trim()) errs.shipping_address = "Indiquez l’adresse de livraison.";
    if (Object.keys(errs).length) return setErrors(errs);

    setSending(true);
    try {
      const order = await shopApi.placeOrder({
        customer_name: v.customer_name.trim(),
        customer_phone: cleanPhone(v.customer_phone),
        customer_email: v.customer_email.trim() || null,
        fulfillment: v.fulfillment,
        shipping_address: v.fulfillment === "delivery" ? v.shipping_address.trim() : null,
        notes: v.notes.trim() || null,
        items: cart.items.map((l) => ({ variant_id: l.variantId, quantity: l.qty })),
      });
      cart.clear();
      navigate(`/commande/confirmee/${order.order_number}`, { replace: true, state: { order } });
    } catch (err) {
      const fieldErrs = Object.fromEntries(Object.entries(err.errors || {}).filter(([k]) => !k.startsWith("items")));
      setErrors(fieldErrs);
      setAlert(Object.keys(err.errors || {}).some((k) => k.startsWith("items"))
        ? "Le stock a changé pendant votre commande : vérifiez votre panier."
        : err.message);
      setSending(false);
    }
  };

  return (
    <div className="pg">
      <PageHero crumb="Commande" lines={["Votre", "commande."]} intro="Paiement en espèces à la réception : au retrait à la salle Al Massira ou à la livraison." meta={user ? `Connecté en tant que ${user.email}` : "Sans compte — ou connectez-vous pour retrouver vos commandes."}>
        {!user && <Link to="/connexion" state={{ from: { pathname: "/commande" } }} className="seeall">Se connecter</Link>}
      </PageHero>

      <section className="wrap co">
        <form className="form" onSubmit={submit} noValidate>
          {alert && <p className="form__alert field--wide" role="alert">{alert}</p>}
          <Field label="Nom complet" error={errors.customer_name}><input value={v.customer_name} onChange={set("customer_name")} autoComplete="name" /></Field>
          <Field label="Téléphone" error={errors.customer_phone}><input type="tel" value={v.customer_phone} onChange={set("customer_phone")} autoComplete="tel" placeholder="0612345678" /></Field>
          <Field label="E-mail (facultatif)" error={errors.customer_email} wide><input type="email" value={v.customer_email} onChange={set("customer_email")} autoComplete="email" /></Field>

          <fieldset className="field field--wide choice">
            <legend>Mode de remise</legend>
            {[["pickup", "Retrait au club", "Gratuit · salle Al Massira, les soirs d’entraînement"], ["delivery", "Livraison", "À l’adresse de votre choix"]].map(([k, t, d]) => (
              <label key={k} className={v.fulfillment === k ? "is-on" : ""}>
                <input type="radio" name="fulfillment" value={k} checked={v.fulfillment === k} onChange={set("fulfillment")} />
                <b>{t}</b><small>{d}</small>
              </label>
            ))}
          </fieldset>

          {v.fulfillment === "delivery" && (
            <Field label="Adresse de livraison" error={errors.shipping_address} wide><textarea rows={2} value={v.shipping_address} onChange={set("shipping_address")} autoComplete="street-address" /></Field>
          )}
          <Field label="Notes (facultatif)" error={errors.notes} wide><textarea rows={2} value={v.notes} onChange={set("notes")} placeholder="Flocage, horaire de retrait…" /></Field>

          <div className="field--wide form__end">
            <button type="submit" className="btn-add" disabled={sending || !cart.canCheckout}>
              {sending ? "Envoi…" : `Confirmer la commande · ${price(cart.total)}`}
            </button>
            <p>Aucun paiement en ligne. Le club vous contacte pour confirmer la commande.</p>
          </div>
        </form>

        <aside className="co__sum">
          <h2>Récapitulatif</h2>
          <ul>
            {cart.items.map((l) => (
              <li key={l.variantId} className={l.available ? "" : "is-out"}>
                <span className="co__img"><ProductArt p={l.item} /></span>
                <span className="co__name">{l.qty} × {l.item.name}{l.item.label && <small>{l.item.label}</small>}{l.message && <small className="cd__warn">{l.message}</small>}</span>
                <b>{price(l.total)}</b>
              </li>
            ))}
          </ul>
          <div className="co__total"><span>Total</span><b>{cart.quoting ? "…" : price(cart.total)}</b></div>
          <button type="button" className="seeall" onClick={() => cart.setOpen(true)}>Modifier le panier</button>
        </aside>
      </section>
    </div>
  );
}
