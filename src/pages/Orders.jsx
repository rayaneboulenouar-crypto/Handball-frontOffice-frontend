import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { shopApi } from "../api.js";
import { useAuth } from "../auth.jsx";
import { PHONE_RE, cleanPhone } from "../shop.js";
import { PageHero } from "../components/Shared.jsx";
import { Field } from "../components/Form.jsx";
import OrderView from "../components/OrderView.jsx";

/** /commande/confirmee/:number — affichée juste après la commande. */
export function OrderConfirmed() {
  const { number } = useParams();
  const { state } = useLocation();
  const { user } = useAuth();
  const order = state?.order;

  return (
    <div className="pg">
      <PageHero crumb="Commande confirmée" lines={["Merci,", "c’est commandé."]} intro="Le club vous contacte pour confirmer la commande. Gardez votre numéro de commande pour la suivre." meta={`Commande ${number}`} />
      <section className="wrap narrow">
        {order ? <OrderView order={order} /> : <p className="empty-note">Votre commande {number} est enregistrée.</p>}
        <div className="row-links">
          <Link to="/boutique" className="seeall">Continuer mes achats</Link>
          {user ? <Link to="/compte/commandes" className="seeall">Mes commandes</Link> : <Link to={`/suivi-commande?numero=${number}`} className="seeall">Suivre cette commande</Link>}
        </div>
      </section>
    </div>
  );
}

/** /suivi-commande — suivi sans compte : numéro de commande + téléphone utilisé (GET /orders/track). */
export function TrackOrder() {
  const { search } = useLocation();
  const [number, setNumber] = useState(() => new URLSearchParams(search).get("numero") || "");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!number.trim()) errs.number = "Indiquez le numéro de commande.";
    if (!PHONE_RE.test(cleanPhone(phone))) errs.phone = "Le téléphone utilisé pour la commande, ex. 0612345678.";
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    setOrder(null);
    try {
      setOrder(await shopApi.track(number.trim(), cleanPhone(phone)));
      setErrors({});
    } catch (err) {
      setErrors({ _: err.status === 404 ? "Aucune commande ne correspond à ce numéro et à ce téléphone." : err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pg">
      <PageHero crumb="Suivi de commande" lines={["Suivre", "ma commande."]} intro="Saisissez le numéro reçu après votre commande (ex. ORD-20261113-AB12CD) et le téléphone indiqué lors de la commande." />
      <section className="wrap narrow">
        <form className="form" onSubmit={submit} noValidate>
          {errors._ && <p className="form__alert field--wide" role="alert">{errors._}</p>}
          <Field label="Numéro de commande" error={errors.number}><input value={number} onChange={(e) => setNumber(e.target.value.toUpperCase())} placeholder="ORD-…" /></Field>
          <Field label="Téléphone" error={errors.phone}><input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0612345678" /></Field>
          <div className="field--wide form__end">
            <button className="btn-add" type="submit" disabled={loading}>{loading ? "Recherche…" : "Voir ma commande"}</button>
          </div>
        </form>
        {order && <div className="mt"><OrderView order={order} /></div>}
      </section>
    </div>
  );
}
