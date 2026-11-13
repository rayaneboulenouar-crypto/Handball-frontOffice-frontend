import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import { accountApi, authApi } from "../api.js";
import useApi from "../hooks/useApi.js";
import { useAuth, fullName, initials } from "../auth.jsx";
import { ORDER_STATUS, PHONE_RE, cleanPhone, dateFr, price } from "../shop.js";
import { PageHero } from "../components/Shared.jsx";
import { Field, PasswordRules, strongPassword } from "../components/Form.jsx";
import { Loading, Problem } from "../components/Status.jsx";
import OrderView from "../components/OrderView.jsx";

const TABS = [["", "Profil"], ["commandes", "Commandes"], ["activite", "Activité sur le blog"], ["securite", "Mot de passe"]];

/** /compte, /compte/commandes, /compte/commandes/:number, /compte/activite, /compte/securite */
export default function Account() {
  const { tab = "", number } = useParams();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="pg">
      <PageHero crumb="Mon compte" lines={["Bonjour,", `${user.first_name}.`]} intro={`Membre depuis le ${dateFr(user.created_at)}.`} meta={user.email}>
        <button className="seeall" onClick={async () => { await logout(); navigate("/"); }}>Se déconnecter</button>
      </PageHero>

      <section className="wrap acct">
        {!user.email_verified && <VerifyBanner />}
        <nav className="bl-filters acct__tabs" aria-label="Mon compte">
          {TABS.map(([k, l]) => <NavLink key={k} to={k ? `/compte/${k}` : "/compte"} end className={({ isActive }) => (isActive || (k === "commandes" && number) ? "is-on" : "")}>{l}</NavLink>)}
        </nav>
        <div className="acct__body">
          {tab === "" && <Profile />}
          {tab === "commandes" && (number ? <OrderDetail number={number} /> : <MyOrders />)}
          {tab === "activite" && <Activity />}
          {tab === "securite" && <Password />}
        </div>
      </section>
    </div>
  );
}

function VerifyBanner() {
  const [state, setState] = useState("");
  const send = async () => {
    setState("sending");
    try { await authApi.resendVerification(); setState("sent"); } catch (e) { setState(e.message); }
  };
  return (
    <div className="acct__banner" role="status">
      <p>Confirmez votre adresse e-mail pour aimer et commenter les articles. Le lien a été envoyé à l’inscription.</p>
      {state === "sent" ? <b>Nouveau lien envoyé.</b> : <button className="seeall" onClick={send} disabled={state === "sending"}>{state === "sending" ? "Envoi…" : "Renvoyer le lien"}</button>}
      {state && !["sent", "sending"].includes(state) && <em>{state}</em>}
    </div>
  );
}

/* ---------- Profil ---------- */
function Profile() {
  const { user, setUser } = useAuth();
  const [v, setV] = useState({ first_name: user.first_name, last_name: user.last_name, phone_number: user.phone_number, email: user.email });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => { setV((x) => ({ ...x, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: null })); setMsg(""); };

  useEffect(() => {
    if (!photo) { setPreview(null); return; }
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const save = async (values) => {
    setBusy(true);
    setMsg("");
    try {
      const res = await accountApi.update(values);
      setUser(res.user);
      setPhoto(null);
      setMsg(values.email ? "Profil enregistré. Confirmez votre nouvelle adresse grâce au lien envoyé par e-mail." : "Profil enregistré.");
    } catch (e) {
      setErrors(e.errors || {});
      setMsg(e.message);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!v.first_name.trim()) errs.first_name = "Indiquez votre prénom.";
    if (!v.last_name.trim()) errs.last_name = "Indiquez votre nom.";
    if (!PHONE_RE.test(cleanPhone(v.phone_number))) errs.phone_number = "Numéro marocain attendu, ex. 0612345678.";
    if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errs.email = "Adresse e-mail invalide.";
    if (photo && photo.size > 2 * 1024 * 1024) errs.profile_image = "La photo dépasse 2 Mo.";
    if (Object.keys(errs).length) return setErrors(errs);
    // Seuls les champs modifiés sont envoyés
    const next = { first_name: v.first_name.trim(), last_name: v.last_name.trim(), phone_number: cleanPhone(v.phone_number), email: v.email.trim().toLowerCase() };
    const changes = Object.fromEntries(Object.entries(next).filter(([k, val]) => val !== user[k]));
    if (photo) changes.profile_image = photo;
    if (!Object.keys(changes).length) return setMsg("Aucune modification.");
    save(changes);
  };

  const avatar = preview || user.profile_image;
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field--wide acct__photo">
        <span className="cm-av cm-av--lg">{avatar ? <img src={avatar} alt="" /> : initials(user)}</span>
        <div>
          <b>{fullName(user)}</b>
          <label className="seeall acct__file">Changer la photo<input type="file" accept="image/jpeg,image/png" hidden onChange={(e) => { setPhoto(e.target.files?.[0] || null); setMsg(""); }} /></label>
          {user.profile_image && !photo && <button type="button" className="seeall" onClick={() => save({ remove_profile_image: true })} disabled={busy}>Retirer la photo</button>}
          {photo && <button type="button" className="seeall" onClick={() => setPhoto(null)}>Annuler</button>}
          {errors.profile_image && <em className="field__err">{errors.profile_image}</em>}
        </div>
      </div>
      <Field label="Prénom" error={errors.first_name}><input value={v.first_name} onChange={set("first_name")} /></Field>
      <Field label="Nom" error={errors.last_name}><input value={v.last_name} onChange={set("last_name")} /></Field>
      <Field label="E-mail" error={errors.email} hint={user.email_verified ? "Adresse confirmée." : "Adresse non confirmée."}><input type="email" value={v.email} onChange={set("email")} /></Field>
      <Field label="Téléphone" error={errors.phone_number}><input type="tel" value={v.phone_number} onChange={set("phone_number")} /></Field>
      <div className="field--wide form__end">
        <button className="btn-add" type="submit" disabled={busy}>{busy ? "Enregistrement…" : "Enregistrer"}</button>
        {msg && <p role="status">{msg}</p>}
      </div>
    </form>
  );
}

/* ---------- Mot de passe ---------- */
function Password() {
  const [v, setV] = useState({ current_password: "", password: "", password_confirmation: "" });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => { setV((x) => ({ ...x, [k]: e.target.value })); setErrors({}); setMsg(""); };

  const submit = async (e) => {
    e.preventDefault();
    if (!strongPassword(v.password)) return setErrors({ password: "Le mot de passe ne respecte pas les règles." });
    if (v.password !== v.password_confirmation) return setErrors({ password_confirmation: "Les mots de passe ne correspondent pas." });
    setBusy(true);
    try {
      await accountApi.password(v);
      setV({ current_password: "", password: "", password_confirmation: "" });
      setMsg("Mot de passe modifié. Vos autres appareils ont été déconnectés.");
    } catch (e2) {
      setErrors(e2.errors || {});
      setMsg(e2.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field label="Mot de passe actuel" error={errors.current_password} wide><input type="password" autoComplete="current-password" value={v.current_password} onChange={set("current_password")} /></Field>
      <Field label="Nouveau mot de passe" error={errors.password}><input type="password" autoComplete="new-password" value={v.password} onChange={set("password")} /></Field>
      <Field label="Confirmation" error={errors.password_confirmation}><input type="password" autoComplete="new-password" value={v.password_confirmation} onChange={set("password_confirmation")} /></Field>
      <PasswordRules password={v.password} />
      <div className="field--wide form__end">
        <button className="btn-add" type="submit" disabled={busy}>{busy ? "Enregistrement…" : "Modifier le mot de passe"}</button>
        {msg && <p role="status">{msg}</p>}
      </div>
    </form>
  );
}

/* ---------- Commandes ---------- */
function MyOrders() {
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useApi(() => accountApi.orders(page), [page]);
  if (loading && !data) return <Loading />;
  if (error) return <Problem error={error} onRetry={reload} />;
  const orders = data?.data || [];
  if (!orders.length) return <p className="empty-note">Aucune commande pour le moment. <Link to="/boutique" className="seeall">Voir la boutique</Link></p>;
  return (
    <>
      <ul className="acct__orders">
        {orders.map((o) => (
          <li key={o.order_number}>
            <Link to={`/compte/commandes/${o.order_number}`}>
              <span><b>{o.order_number}</b><small>{dateFr(o.created_at)} · {o.items_count} article{o.items_count > 1 ? "s" : ""}</small></span>
              <span className={`ov__badge ov__badge--${o.status}`}>{ORDER_STATUS[o.status]}</span>
              <b>{price(o.total)}</b>
            </Link>
          </li>
        ))}
      </ul>
      <Pager meta={data.meta} onPage={setPage} />
    </>
  );
}

function OrderDetail({ number }) {
  const { data, loading, error, reload } = useApi(() => accountApi.order(number), [number]);
  return (
    <>
      <Link to="/compte/commandes" className="po-back">← Mes commandes</Link>
      {loading && <Loading />}
      {error && (error.status === 404 ? <p className="empty-note">Commande introuvable.</p> : <Problem error={error} onRetry={reload} />)}
      {data && <div className="mt"><OrderView order={data} /></div>}
    </>
  );
}

/* ---------- Activité sur le blog ---------- */
function Activity() {
  const [cPage, setCPage] = useState(1);
  const [iPage, setIPage] = useState(1);
  const [type, setType] = useState("");
  const comments = useApi(() => accountApi.comments(cPage), [cPage]);
  const reactions = useApi(() => accountApi.interactions(iPage, type || undefined), [iPage, type]);

  return (
    <div className="acct__grid">
      <div>
        <h3 className="acct__h">Mes commentaires <span>{comments.data?.meta?.total ?? ""}</span></h3>
        {comments.error && <Problem error={comments.error} onRetry={comments.reload} />}
        <ul className="acct__list">
          {(comments.data?.data || []).map((c) => (
            <li key={c.id}>
              <p>« {c.content} »</p>
              <small>{dateFr(c.created_at)} · sur <Link to={`/blog/${c.article?.slug}#commentaires`}>{c.article?.title}</Link></small>
            </li>
          ))}
          {comments.data && !comments.data.data.length && <li className="empty-note">Aucun commentaire.</li>}
        </ul>
        <Pager meta={comments.data?.meta} onPage={setCPage} />
      </div>
      <div>
        <h3 className="acct__h">Mes réactions <span>{reactions.data?.meta?.total ?? ""}</span></h3>
        <div className="bl-filters acct__mini">
          {[["", "Toutes"], ["like", "J’aime"], ["dislike", "Je n’aime pas"]].map(([k, l]) => (
            <button key={k} className={type === k ? "is-on" : ""} onClick={() => { setType(k); setIPage(1); }}>{l}</button>
          ))}
        </div>
        {reactions.error && <Problem error={reactions.error} onRetry={reactions.reload} />}
        <ul className="acct__list">
          {(reactions.data?.data || []).map((r) => (
            <li key={r.id}>
              <p><b>{r.type === "like" ? "J’aime" : "Je n’aime pas"}</b> · <Link to={`/blog/${r.article?.slug}`}>{r.article?.title}</Link></p>
              <small>{dateFr(r.date)}</small>
            </li>
          ))}
          {reactions.data && !reactions.data.data.length && <li className="empty-note">Aucune réaction.</li>}
        </ul>
        <Pager meta={reactions.data?.meta} onPage={setIPage} />
      </div>
    </div>
  );
}

function Pager({ meta, onPage }) {
  if (!meta || meta.last_page <= 1) return null;
  return (
    <div className="pager">
      <button onClick={() => onPage(meta.current_page - 1)} disabled={meta.current_page <= 1}>← Précédent</button>
      <span>{meta.current_page} / {meta.last_page}</span>
      <button onClick={() => onPage(meta.current_page + 1)} disabled={meta.current_page >= meta.last_page}>Suivant →</button>
    </div>
  );
}
