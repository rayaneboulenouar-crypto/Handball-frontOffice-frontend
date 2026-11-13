import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { blogApi, shopApi } from "../api.js";
import useApi from "../hooks/useApi.js";
import { ago, author, tint } from "../blog.js";
import { priceRange, visual } from "../shop.js";
import { FIXTURES, PLAYERS, STATS, TEAMS } from "../data.js";
import ProductArt from "./ProductArt.jsx";

export const Chevron = () => <svg className="chev-r" viewBox="0 0 8 12" aria-hidden="true"><polyline points="2 1 7 6 2 11" /></svg>;
const hide = (e) => (e.currentTarget.style.display = "none");
const US = "ASS Handball";
const short = (t) => (t === US ? "Salé" : t.replace(/ (HB|AC)$/, ""));
const crest = (t) => (t === US ? "ASS" : t.split(/\s+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase());

/** Titre de section : "ACTUALITÉ / VOIR TOUT >" */
export function Head({ title, to, more = "Voir tout", children }) {
  return (
    <div className="hs-head">
      <h2>{title}</h2>
      {to && <><span className="hs-head__sep">/</span><Link to={to} className="hs-more">{more}<Chevron /></Link></>}
      {children}
    </div>
  );
}

/** Rail horizontal défilant + barre de progression (calendrier, effectif). */
export function Rail({ children, start = 0, className = "" }) {
  const ref = useRef(null);
  const [p, setP] = useState({ x: 0, w: 1 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (start) el.scrollLeft = (el.firstElementChild?.offsetWidth || 0) * start;
    const on = () => setP({ x: el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth), w: el.clientWidth / el.scrollWidth });
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { el.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [start]);
  const by = (d) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className={`rail ${className}`}>
      <div className="rail__track" ref={ref}>{children}</div>
      <div className="rail__foot">
        <button onClick={() => by(-1)} aria-label="Précédent" disabled={p.x <= 0.01}><svg viewBox="0 0 8 12"><polyline points="6 1 1 6 6 11" /></svg></button>
        <div className="rail__bar"><i style={{ width: `${Math.min(100, p.w * 100)}%`, left: `${p.x * (100 - Math.min(100, p.w * 100))}%` }} /></div>
        <button onClick={() => by(1)} aria-label="Suivant" disabled={p.x >= 0.99}><svg viewBox="0 0 8 12"><polyline points="2 1 7 6 2 11" /></svg></button>
      </div>
    </div>
  );
}

/* ---------- Hero (seule section sombre de l'accueil, avec le calendrier) ---------- */
export function HomeHero() {
  return (
    <section className="hh" id="accueil">
      <img src="/hero-background.png" alt="" className="hh__bg" onError={hide} />
      <div className="hh__art" aria-hidden="true">
        <span className="hh__ghost">ASS</span>
        <i className="hh__slash" />
      </div>
      <img src="/athlte.png" alt="" className="hh__player" onError={hide} />
      <div className="hh__in">
        <small className="hh__kicker">Saison 2026-2027 · Inscriptions ouvertes</small>
        <h1>Tous derrière l’ASS&nbsp;!<br />L’esprit collectif.</h1>
        <div className="hh__links">
          <Link to="/rencontres" className="hh__lire">Le calendrier<Chevron /></Link>
          <Link to="/rejoindre" className="hh__lire">Séance d’essai gratuite<Chevron /></Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Calendrier : cartes de matchs sur fond sombre ---------- */
export function Calendar() {
  const list = [...FIXTURES].reverse();                     // du plus ancien au plus récent
  const next = Math.max(0, list.findIndex((m) => m.upcoming) - 1);
  return (
    <section className="cal" id="rencontres">
      <div className="wrap2">
        <div className="hs-head hs-head--dark">
          <h2>Calendrier</h2>
          <Link to="/rencontres" className="btn-dark">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
            Tous les résultats
          </Link>
        </div>
      </div>
      <Rail start={next} className="rail--dark">
        {list.map((m, i) => {
          const res = m.score && (m.home === US ? m.score[0] - m.score[1] : m.score[1] - m.score[0]);
          return (
            <article key={i} className={`mc cut ${m.upcoming ? "is-up" : ""}`}>
              <header>
                <b className="tag">{m.comp.split(" · ")[0].replace("Championnat", "Champ.")}</b>
                <span>{m.date} {m.time}</span>
              </header>
              {[m.home, m.away].map((t, k) => (
                <div key={t} className={`mc__team ${t === US ? "is-us" : ""}`}>
                  <i className="crest">{crest(t)}</i>
                  <strong>{short(t)}</strong>
                  {m.score && <em className={(k === 0 ? m.score[0] > m.score[1] : m.score[1] > m.score[0]) ? "is-w" : ""}>{m.score[k]}</em>}
                </div>
              ))}
              <footer>
                {m.upcoming
                  ? <Link to="/rencontres">{m.place}<Chevron /></Link>
                  : <Link to="/rencontres"><span className={`res ${res > 0 ? "res--w" : res < 0 ? "res--l" : "res--d"}`}>{res > 0 ? "V" : res < 0 ? "D" : "N"}</span>Calendrier & résultats<Chevron /></Link>}
              </footer>
            </article>
          );
        })}
      </Rail>
    </section>
  );
}

/* ---------- Actualité : un grand article + grille 2×2 ---------- */
function Cover({ a, className = "" }) {
  return (
    <div className={`cover ${className}`} style={{ backgroundColor: tint(a) }}>
      {a.cover_image ? <i style={{ backgroundImage: `url(${a.cover_image})` }} /> : <span className="cover__mono" aria-hidden="true">ASS</span>}
    </div>
  );
}

export function News() {
  const { data } = useApi(() => blogApi.articles({ per_page: 5 }), []);
  const list = data?.data || [];
  if (!list.length) return null;
  const [big, ...rest] = list;
  return (
    <section className="wrap2 sec2" id="actualites">
      <Head title="Actualité" to="/blog" />
      <div className="news">
        <Link to={`/blog/${big.slug}`} className="news__big">
          <Cover a={big} />
          <div className="news__over">
            <small className="cat cat--light">Le club · {author(big)}</small>
            <h3>{big.title}</h3>
            <span>{ago(big)}</span>
          </div>
        </Link>
        <div className="news__grid">
          {rest.map((a) => (
            <Link key={a.id} to={`/blog/${a.slug}`} className="card">
              <Cover a={a} className="card__img" />
              <small className="cat">Actualité</small>
              <h3>{a.title}</h3>
              <span className="card__time">{ago(a)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Deux bannières : boutique et inscriptions ---------- */
export function Promos() {
  const { data } = useApi(() => shopApi.products({ per_page: 1, in_stock: 1 }), []);
  const p = data?.data?.[0];
  return (
    <section className="wrap2 promos">
      <Link to={p ? `/boutique/${p.slug}` : "/boutique"} className="promo promo--dark">
        <div className="promo__txt">
          <small>Boutique officielle</small>
          <h3>{p ? p.name : "Collection 2026-2027"}</h3>
          <p>{p ? priceRange(p) : "Maillots, tenues et articles supporters"}</p>
          <span className="btn-red">Acheter ici</span>
        </div>
        <div className="promo__img">{p && <ProductArt p={visual(p)} />}</div>
      </Link>
      <Link to="/rejoindre" className="promo promo--red">
        <div className="promo__txt">
          <small>Saison 2026-2027</small>
          <h3>Inscriptions ouvertes</h3>
          <p>Séance d’essai gratuite, de 6 ans aux seniors.</p>
          <span className="btn-white">Je m’inscris</span>
        </div>
        <span className="promo__ghost" aria-hidden="true">2026</span>
      </Link>
    </section>
  );
}

/* ---------- Boutique : bandeau + 4 produits ---------- */
export function ShopRow() {
  const { data } = useApi(() => shopApi.products({ per_page: 4, in_stock: 1 }), []);
  const list = data?.data || [];
  if (!list.length) return null;
  return (
    <section className="wrap2 sec2" id="boutique">
      <div className="shop-hd">
        <div>
          <h2>Découvrez la boutique ASS</h2>
          <p>Pour toute la famille de supporters</p>
        </div>
        <Link to="/boutique" className="btn-red">Découvrir<Chevron /></Link>
      </div>
      <div className="prow">
        {list.map((p) => (
          <Link key={p.id} to={`/boutique/${p.slug}`} className="pcard">
            <div className="pcard__img cut"><ProductArt p={visual(p)} /></div>
            <small className="cat">{p.category?.name || "Boutique"}</small>
            <h3>{p.name}</h3>
            <span>{priceRange(p)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- Nos équipes : tuiles avec titre en surimpression ---------- */
const slug = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");
const TEAM_LINK = { "Seniors": "seniors-hommes", "Séniors F": "seniors-femmes", "École": "ecole-de-handball" };
export function TeamTiles() {
  return (
    <section className="wrap2 sec2" id="equipes">
      <Head title="Nos équipes" to="/equipes" />
      <div className="tiles">
        {TEAMS.map((t, i) => (
          <Link key={t.title} to={`/equipes#${TEAM_LINK[t.title] || slug(t.title)}`} className={`tile cut ${i === 0 ? "tile--tall" : ""}`} style={{ backgroundColor: t.tint }}>
            <i style={{ backgroundImage: `url(${t.image})` }} />
            <span className="tile__ghost" aria-hidden="true">{t.title}</span>
            <div className="tile__txt"><h3>{t.title}</h3><small>{t.subtitle}</small></div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- L'effectif : rail de cartes joueurs ---------- */
export function SquadRow() {
  return (
    <section className="sec2" id="effectif">
      <div className="wrap2"><Head title="L’effectif" to="/effectif" /></div>
      <Rail>
        {PLAYERS.map((p) => {
          const num = (p.discipline.match(/n°(\d+)/) || [])[1];
          return (
            <Link key={p.name} to="/effectif" className="card pl">
              <div className="pl__img" style={{ backgroundColor: p.tint }}>
                <i style={{ backgroundImage: `url(${p.image})` }} />
                <span className="pl__num" aria-hidden="true">{num}</span>
                <b className="pl__tag">{p.group}</b>
              </div>
              <small className="cat">{p.discipline.split(" · ")[0]}</small>
              <h3>{p.name}</h3>
            </Link>
          );
        })}
      </Rail>
    </section>
  );
}

/* ---------- Chiffres de la saison ---------- */
export function StatsBand() {
  return (
    <section className="wrap2 sec2">
      <Head title="La saison en chiffres" />
      <div className="stats">
        {STATS.map((s) => (
          <div key={s.label} className="stats__item">
            <strong>{s.value}{s.unit || ""}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Grande bannière d'inscription ---------- */
export function JoinBanner() {
  return (
    <section className="wrap2 sec2">
      <div className="join cut">
        <span className="join__ghost" aria-hidden="true">Rejoins</span>
        <i className="join__slash" aria-hidden="true" />
        <div className="join__txt">
          <h2>Rejoins l’ASS et entre dans le collectif</h2>
          <p>Contacte-nous, viens à une séance d’essai, reçois ton maillot : tu joues dès la prochaine journée.</p>
          <Link to="/rejoindre" className="btn-red">S’inscrire<Chevron /></Link>
        </div>
      </div>
    </section>
  );
}
