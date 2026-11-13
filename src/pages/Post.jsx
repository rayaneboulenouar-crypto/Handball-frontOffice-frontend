import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { blogApi } from "../api.js";
import useApi from "../hooks/useApi.js";
import { useAuth, fullName } from "../auth.jsx";
import { author, published, readTime, tint } from "../blog.js";
import { dateFr } from "../shop.js";
import { Reveal, ScrollProgress, useParallax } from "../hooks/reveal.jsx";
import { Loading, Problem } from "../components/Status.jsx";
import BlogCard from "../components/BlogCard.jsx";

const MAX = 255;   // longueur maximale d'un commentaire (API)

export default function PostPage() {
  const { slug } = useParams();
  const { status } = useAuth();
  // On attend de savoir si le visiteur est connecté : l'API renvoie alors sa réaction ("my_interaction")
  const { data: a, loading, error, reload } = useApi(() => blogApi.article(slug), [slug, status], { enabled: status !== "loading" });

  if (loading || status === "loading") return <div className="po"><Loading /></div>;
  if (error?.status === 404 || (!error && !a)) return (
    <div className="po-head"><h1 className="po-title">Article introuvable.</h1><Link className="po-back" to="/blog">Retour au blog</Link></div>
  );
  if (error) return <div className="po"><Problem error={error} onRetry={reload} /></div>;
  return <Post key={a.slug} a={a} />;
}

function Post({ a }) {
  const px = useParallax(0.1);
  const related = useApi(() => blogApi.articles({ sort: "popular", per_page: 4 }), [a.slug]);
  const others = (related.data?.data || []).filter((x) => x.id !== a.id).slice(0, 3);

  return (
    <article className="po">
      <ScrollProgress />
      <header className="po-head">
        <Link to="/blog" className="po-back">← Tous les articles</Link>
        <small className="po-meta"><b>{author(a)}</b> · {published(a)} · {readTime(a)} · {a.views_count} vue{a.views_count > 1 ? "s" : ""}</small>
        <h1 className="bl-line po-title"><span style={{ animationDelay: ".1s" }}>{a.title}</span></h1>
        <p className="po-lead">{a.excerpt}</p>
      </header>

      {a.cover_image && (
        <Reveal kind="plain" className="po-cover">
          <div className="clip" style={{ backgroundColor: tint(a) }}>
            <div className="px" ref={px}><i style={{ backgroundImage: `url(${a.cover_image})` }} /></div>
          </div>
        </Reveal>
      )}

      {/* Contenu HTML déjà nettoyé par le back-office (HTMLPurifier) */}
      <div className="po-body rich" dangerouslySetInnerHTML={{ __html: a.content }} />

      <Reactions a={a} />
      <Comments a={a} />

      {others.length > 0 && (
        <section className="po-more">
          <div className="block-head" style={{ maxWidth: 1200, margin: "0 auto 40px", padding: "0 32px" }}>
            <h2>À lire aussi.</h2><Link to="/blog" className="seeall">Voir tous les articles</Link>
          </div>
          <div className="bl-grid" style={{ marginTop: 0, paddingBottom: 0 }}>{others.map((r, i) => <BlogCard key={r.id} a={r} i={i} />)}</div>
        </section>
      )}
    </article>
  );
}

/** Message d'invitation quand il faut un compte (vérifié) pour interagir. */
function NeedAccount({ action }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <p className="po-note"><Link to="/connexion" state={{ from: location }}>Connectez-vous</Link> ou <Link to="/inscription" state={{ from: location }}>créez un compte</Link> pour {action}.</p>;
  if (!user.email_verified) return <p className="po-note">Confirmez votre adresse e-mail pour {action}. <Link to="/compte">Renvoyer le lien</Link></p>;
  return null;
}

/* ---------- J'aime / je n'aime pas ---------- */
function Reactions({ a }) {
  const { user } = useAuth();
  const [s, setS] = useState({ my: a.my_interaction, likes: a.likes_count, dislikes: a.dislikes_count });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const can = user?.email_verified;

  const click = async (type) => {
    if (!can || busy) return setMsg(user ? "" : "need");
    setBusy(true);
    setMsg("");
    try {
      const r = s.my === type ? await blogApi.unreact(a.slug) : await blogApi.react(a.slug, type);
      setS({ my: r.my_interaction, likes: r.likes_count, dislikes: r.dislikes_count });
    } catch (e) {
      setMsg(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="po-react">
      <p>Cet article vous a plu ?</p>
      <div>
        <button className={s.my === "like" ? "is-on" : ""} aria-pressed={s.my === "like"} onClick={() => click("like")} disabled={busy}>
          J’aime <b>{s.likes}</b>
        </button>
        <button className={s.my === "dislike" ? "is-on" : ""} aria-pressed={s.my === "dislike"} onClick={() => click("dislike")} disabled={busy}>
          Je n’aime pas <b>{s.dislikes}</b>
        </button>
      </div>
      {!can && <NeedAccount action="réagir aux articles" />}
      {msg && msg !== "need" && <p className="po-note is-err" role="alert">{msg}</p>}
    </section>
  );
}

/* ---------- Commentaires ---------- */
function Comments({ a }) {
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const [list, setList] = useState([]);
  const [total, setTotal] = useState(a.comments_count);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState("");
  const res = useApi(() => blogApi.comments(a.slug, page), [a.slug, page]);

  useEffect(() => {
    if (!res.data) return;
    setTotal(res.data.meta.total);
    setList((l) => (page === 1 ? res.data.data : [...l, ...res.data.data.filter((c) => !l.some((x) => x.id === c.id))]));
  }, [res.data]); // eslint-disable-line react-hooks/exhaustive-deps

  const post = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    setErr("");
    try {
      const c = await blogApi.comment(a.slug, text.trim());
      setList((l) => [c, ...l]);
      setTotal((t) => t + 1);
      setText("");
    } catch (e2) {
      setErr(e2.errors?.content || e2.message);
    } finally {
      setSending(false);
    }
  };

  const meta = res.data?.meta;
  return (
    <section className="po-comments" id="commentaires">
      <h2>Commentaires <span>{total}</span></h2>

      {user?.email_verified ? (
        <form className="cm-form" onSubmit={post}>
          <span className="cm-av" aria-hidden="true">{user.profile_image ? <img src={user.profile_image} alt="" /> : (user.first_name?.[0] || "?")}</span>
          <div>
            <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, MAX))} rows={3} placeholder={`Votre commentaire, ${user.first_name}…`} aria-label="Votre commentaire" />
            <div className="cm-form__end">
              <small>{text.length}/{MAX}</small>
              <button className="btn-add" type="submit" disabled={sending || !text.trim()}>{sending ? "Envoi…" : "Publier"}</button>
            </div>
            {err && <p className="po-note is-err" role="alert">{err}</p>}
          </div>
        </form>
      ) : <NeedAccount action="commenter" />}

      {res.error && <Problem error={res.error} onRetry={res.reload} />}
      <ul className="cm-list">
        {list.map((c) => (
          <Comment
            key={c.id}
            c={c}
            onChange={(next) => setList((l) => l.map((x) => (x.id === next.id ? next : x)))}
            onDelete={() => { setList((l) => l.filter((x) => x.id !== c.id)); setTotal((t) => t - 1); }}
          />
        ))}
        {!res.loading && list.length === 0 && <li className="cm-empty">Aucun commentaire pour le moment. Soyez le premier !</li>}
      </ul>
      {meta && meta.current_page < meta.last_page && (
        <button className="btn-ghost" onClick={() => setPage((p) => p + 1)} disabled={res.loading}>{res.loading ? "Chargement…" : "Plus de commentaires"}</button>
      )}
    </section>
  );
}

function Comment({ c, onChange, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(c.content);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const name = fullName(c.author) || "Membre du club";

  const save = async () => {
    if (!text.trim()) return;
    setBusy(true);
    setErr("");
    try { onChange(await blogApi.editComment(c.id, text.trim())); setEditing(false); } catch (e) { setErr(e.errors?.content || e.message); } finally { setBusy(false); }
  };
  const remove = async () => {
    if (!window.confirm("Supprimer ce commentaire ?")) return;
    setBusy(true);
    try { await blogApi.deleteComment(c.id); onDelete(); } catch (e) { setErr(e.message); setBusy(false); }
  };

  return (
    <li className="cm">
      <span className="cm-av" aria-hidden="true">{c.author?.profile_image ? <img src={c.author.profile_image} alt="" /> : name[0]}</span>
      <div>
        <p className="cm-meta"><b>{name}</b> · {dateFr(c.created_at, true)}{c.edited && " · modifié"}</p>
        {editing ? (
          <>
            <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, MAX))} rows={3} aria-label="Modifier le commentaire" />
            <div className="cm-actions">
              <button onClick={save} disabled={busy}>Enregistrer</button>
              <button onClick={() => { setEditing(false); setText(c.content); }}>Annuler</button>
            </div>
          </>
        ) : <p className="cm-text">{c.content}</p>}
        {c.is_mine && !editing && (
          <div className="cm-actions">
            <button onClick={() => setEditing(true)} disabled={busy}>Modifier</button>
            <button onClick={remove} disabled={busy}>Supprimer</button>
          </div>
        )}
        {err && <p className="po-note is-err" role="alert">{err}</p>}
      </div>
    </li>
  );
}
