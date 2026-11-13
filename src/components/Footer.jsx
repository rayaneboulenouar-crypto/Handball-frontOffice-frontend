import { Link } from "react-router-dom";
import { PARTNERS } from "../data.js";

const COLS = [
  ["ASS Handball", [["Actualités", "/blog"], ["Le club", "/club"], ["Équipes", "/equipes"], ["Effectif", "/effectif"], ["Rencontres", "/rencontres"]]],
  ["Services", [["Mon compte", "/compte"], ["Boutique", "/boutique"], ["Suivre une commande", "/suivi-commande"], ["Mes commandes", "/compte/commandes"]]],
  ["Rejoindre", [["Inscription", "/rejoindre"], ["Séance d’essai", "/rejoindre#inscription"], ["Tarifs", "/rejoindre"], ["Contact", "/contact"]]],
];

const SOCIAL = [
  ["Facebook", <path key="f" d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8Z" />],
  ["Instagram", <g key="i"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" /></g>],
  ["YouTube", <g key="y"><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3V9Z" /></g>],
  ["TikTok", <path key="t" d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.8 2.3 4.5 5 4.8" />],
  ["X", <path key="x" d="M4 4l16 16M20 4 4 20" />],
];

/** Pied de page : réseaux, partenaires, bandeau sombre avec liens et grand nom du club. */
export default function Footer() {
  return (
    <footer className="fo" id="contact">
      <div className="fo__partners">
        <div className="fo__in">
          {PARTNERS.map((p) => <span key={p}>{p}</span>)}
        </div>
      </div>

      <div className="fo__social">
        {SOCIAL.map(([n, icon]) => (
          <a key={n} href="#" aria-label={n} title={n}><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></a>
        ))}
      </div>

      <div className="fo__dark">
        <div className="fo__in fo__grid">
          {COLS.map(([t, links]) => (
            <div key={t}>
              <h3>{t}</h3>
              <ul>{links.map(([l, h]) => <li key={l}><Link to={h}>{l}</Link></li>)}</ul>
            </div>
          ))}
          <div className="fo__club">
            <h3>Salle Al Massira</h3>
            <p>Avenue Al Massira, Salé.<br />Entraînements du lundi au samedi, matchs à domicile le samedi.</p>
            <Link to="/rejoindre" className="btn-red">Séance d’essai gratuite</Link>
          </div>
          <img src="/logo.png" alt="" className="fo__crest" aria-hidden="true" onError={(e) => (e.currentTarget.style.display = "none")} />
        </div>

        <div className="fo__in fo__word" aria-hidden="true">
          <span className="fo__w1">L’esprit</span><span className="fo__w2">collectif</span>
        </div>

        <div className="fo__in fo__bar">
          <span>© 2026 A.S.S. Handball</span>
          <a href="#">Mentions légales</a>
          <a href="#">Données personnelles</a>
          <a href="#">Conditions de vente</a>
          <a href="#top" className="fo__top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Haut de page ↑</a>
        </div>
      </div>
    </footer>
  );
}
