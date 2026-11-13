import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { authApi } from "../api.js";
import { useAuth } from "../auth.jsx";
import { PHONE_RE, cleanPhone } from "../shop.js";
import { PageHero } from "../components/Shared.jsx";
import { Field, PasswordRules, strongPassword } from "../components/Form.jsx";

/* Mise en page commune : grand titre + formulaire étroit */
function AuthPage({ crumb, lines, intro, children }) {
  return (
    <div className="pg">
      <PageHero crumb={crumb} lines={lines} intro={intro} />
      <section className="wrap narrow">{children}</section>
    </div>
  );
}

/* ---------- Connexion ---------- */
export function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try { await login(email.trim(), password); } // la redirection est faite par <GuestOnly>
    catch (e2) { setErr(e2.message); setBusy(false); }
  };

  return (
    <AuthPage crumb="Connexion" lines={["Bon", "retour."]} intro="Connectez-vous pour suivre vos commandes, aimer et commenter les articles du blog.">
      <form className="form" onSubmit={submit}>
        {err && <p className="form__alert field--wide" role="alert">{err}</p>}
        <Field label="E-mail" wide><input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus /></Field>
        <Field label="Mot de passe" wide><input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
        <div className="field--wide form__end">
          <button className="btn-add" type="submit" disabled={busy}>{busy ? "Connexion…" : "Se connecter"}</button>
          <p><Link to="/mot-de-passe-oublie" className="seeall">Mot de passe oublié ?</Link></p>
          <p>Pas encore de compte ? <Link to="/inscription" state={location.state} className="seeall">Créer un compte</Link></p>
        </div>
      </form>
    </AuthPage>
  );
}

/* ---------- Inscription ---------- */
export function Register() {
  const { register } = useAuth();
  const fileRef = useRef(null);
  const [v, setV] = useState({ first_name: "", last_name: "", phone_number: "", email: "", password: "", password_confirmation: "" });
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => { setV((x) => ({ ...x, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: null })); };

  const submit = async (e) => {
    e.preventDefault();
    setAlert("");
    const errs = {};
    if (!v.first_name.trim()) errs.first_name = "Indiquez votre prénom.";
    if (!v.last_name.trim()) errs.last_name = "Indiquez votre nom.";
    if (!PHONE_RE.test(cleanPhone(v.phone_number))) errs.phone_number = "Numéro marocain attendu, ex. 0612345678.";
    if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errs.email = "Adresse e-mail invalide.";
    if (!strongPassword(v.password)) errs.password = "Le mot de passe ne respecte pas les règles.";
    else if (v.password !== v.password_confirmation) errs.password_confirmation = "Les mots de passe ne correspondent pas.";
    if (photo && photo.size > 2 * 1024 * 1024) errs.profile_image = "La photo dépasse 2 Mo.";
    if (Object.keys(errs).length) return setErrors(errs);

    setBusy(true);
    try {
      await register({
        ...v,
        first_name: v.first_name.trim(),
        last_name: v.last_name.trim(),
        email: v.email.trim().toLowerCase(),
        phone_number: cleanPhone(v.phone_number),
        profile_image: photo || undefined,
      });
    } catch (e2) {
      setErrors(e2.errors || {});
      setAlert(e2.message);
      setBusy(false);
    }
  };

  return (
    <AuthPage crumb="Inscription" lines={["Créer", "un compte."]} intro="Un compte gratuit pour retrouver vos commandes et participer au blog. Un e-mail de confirmation vous sera envoyé.">
      <form className="form" onSubmit={submit} noValidate>
        {alert && <p className="form__alert field--wide" role="alert">{alert}</p>}
        <Field label="Prénom" error={errors.first_name}><input value={v.first_name} onChange={set("first_name")} autoComplete="given-name" /></Field>
        <Field label="Nom" error={errors.last_name}><input value={v.last_name} onChange={set("last_name")} autoComplete="family-name" /></Field>
        <Field label="E-mail" error={errors.email}><input type="email" value={v.email} onChange={set("email")} autoComplete="email" /></Field>
        <Field label="Téléphone" error={errors.phone_number}><input type="tel" value={v.phone_number} onChange={set("phone_number")} autoComplete="tel" placeholder="0612345678" /></Field>
        <Field label="Mot de passe" error={errors.password}><input type="password" value={v.password} onChange={set("password")} autoComplete="new-password" /></Field>
        <Field label="Confirmation" error={errors.password_confirmation}><input type="password" value={v.password_confirmation} onChange={set("password_confirmation")} autoComplete="new-password" /></Field>
        <PasswordRules password={v.password} />
        <Field label="Photo de profil (facultatif, JPG ou PNG, 2 Mo max)" error={errors.profile_image} wide>
          <input ref={fileRef} type="file" accept="image/jpeg,image/png" onChange={(e) => { setPhoto(e.target.files?.[0] || null); setErrors((er) => ({ ...er, profile_image: null })); }} />
        </Field>
        <div className="field--wide form__end">
          <button className="btn-add" type="submit" disabled={busy}>{busy ? "Création…" : "Créer mon compte"}</button>
          <p>Déjà inscrit ? <Link to="/connexion" className="seeall">Se connecter</Link></p>
        </div>
      </form>
    </AuthPage>
  );
}

/* ---------- Mot de passe oublié ---------- */
export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try { await authApi.forgot(email.trim()); setSent(true); } catch (e2) { setErr(e2.message); } finally { setBusy(false); }
  };

  return (
    <AuthPage crumb="Mot de passe oublié" lines={["Mot de passe", "oublié ?"]} intro="Saisissez votre e-mail : nous vous envoyons un lien pour choisir un nouveau mot de passe, valable 60 minutes.">
      {sent ? (
        <div className="done-box" role="status">
          <h2>E-mail envoyé.</h2>
          <p>Un lien de réinitialisation a été envoyé à <b>{email}</b>. Pensez à vérifier vos courriers indésirables.</p>
          <Link to="/connexion" className="seeall">Retour à la connexion</Link>
        </div>
      ) : (
        <form className="form" onSubmit={submit}>
          {err && <p className="form__alert field--wide" role="alert">{err}</p>}
          <Field label="E-mail" wide><input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus /></Field>
          <div className="field--wide form__end">
            <button className="btn-add" type="submit" disabled={busy}>{busy ? "Envoi…" : "Envoyer le lien"}</button>
            <p><Link to="/connexion" className="seeall">Retour à la connexion</Link></p>
          </div>
        </form>
      )}
    </AuthPage>
  );
}

/* ---------- Nouveau mot de passe (lien de l'e-mail : /password-reset/:token/:email) ---------- */
export function ResetPassword() {
  const { token, email } = useParams();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!strongPassword(password)) return setErr("Le mot de passe ne respecte pas les règles.");
    if (password !== confirm) return setErr("Les mots de passe ne correspondent pas.");
    setBusy(true);
    setErr("");
    try { await authApi.reset({ token, email, password, password_confirmation: confirm }); setDone(true); }
    catch (e2) { setErr(e2.message); }
    finally { setBusy(false); }
  };

  return (
    <AuthPage crumb="Nouveau mot de passe" lines={["Nouveau", "mot de passe."]} intro={`Pour le compte ${email}. Choisissez un mot de passe que vous n’utilisez pas ailleurs.`}>
      {done ? (
        <div className="done-box" role="status">
          <h2>Mot de passe modifié.</h2>
          <p>Vous pouvez maintenant vous connecter. Par sécurité, vos autres appareils ont été déconnectés.</p>
          <Link to="/connexion" className="btn-add">Se connecter</Link>
        </div>
      ) : (
        <form className="form" onSubmit={submit}>
          {err && <p className="form__alert field--wide" role="alert">{err}</p>}
          <Field label="Nouveau mot de passe"><input type="password" required autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field>
          <Field label="Confirmation"><input type="password" required autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></Field>
          <PasswordRules password={password} />
          <div className="field--wide form__end">
            <button className="btn-add" type="submit" disabled={busy}>{busy ? "Enregistrement…" : "Enregistrer"}</button>
            <p><Link to="/mot-de-passe-oublie" className="seeall">Demander un nouveau lien</Link></p>
          </div>
        </form>
      )}
    </AuthPage>
  );
}

/* ---------- Vérification de l'e-mail (lien : /verify-email/:id/:hash?expires=…&signature=…) ---------- */
export function VerifyEmail() {
  const { id, hash } = useParams();
  const { search: raw } = useLocation();
  // Un lien copié depuis un e-mail HTML (ou storage/logs/laravel.log avec MAIL_MAILER=log)
  // garde "&amp;" à la place de "&" : la signature devient invalide. On ne renvoie à l'API
  // que les deux paramètres signés, dans leur ordre d'origine.
  const q = new URLSearchParams(raw.replace(/&amp;/gi, "&"));
  const search = `?${new URLSearchParams({ expires: q.get("expires") || "", signature: q.get("signature") || "" })}`;
  const { refresh } = useAuth();
  const navigate = useNavigate();
  const [state, setState] = useState("loading");
  const [err, setErr] = useState("");

  useEffect(() => {
    let alive = true;
    authApi.verify(id, hash, search)
      .then(() => { if (alive) { setState("ok"); refresh().catch(() => {}); } })
      .catch((e) => { if (alive) { setState("error"); setErr(e.status === 403 ? "Ce lien est invalide, expiré ou appartient à un autre compte." : e.message); } });
    return () => { alive = false; };
  }, [id, hash, search, refresh]);

  return (
    <AuthPage crumb="Vérification" lines={["Adresse", "e-mail."]} intro="Confirmation de votre adresse e-mail.">
      <div className="done-box" role="status">
        {state === "loading" && <h2>Vérification…</h2>}
        {state === "ok" && <><h2>Adresse confirmée.</h2><p>Vous pouvez maintenant aimer et commenter les articles du blog.</p><button className="btn-add" onClick={() => navigate("/blog")}>Aller au blog</button></>}
        {state === "error" && <><h2>Lien non valable.</h2><p>{err} Vous pouvez demander un nouveau lien depuis votre compte.</p><Link to="/compte" className="seeall">Mon compte</Link></>}
      </div>
    </AuthPage>
  );
}
