import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { shopApi } from "../api.js";
import useApi from "../hooks/useApi.js";
import { useAuth } from "../auth.jsx";
import { useCart } from "../cart.jsx";
import Brand from "./Brand.jsx";

/* Liens principaux, affichés dans la barre (grand écran) */
const NAV = [
  ["Actualités", "/blog"],
  ["Équipes", "/equipes"],
  ["Effectif", "/effectif"],
  ["Rencontres", "/rencontres"],
];

/* Contenu du menu latéral "MENU" */
const MENU = [
  ["Accueil", "/"],
  ["Le club", "/club"],
  ["Équipes", "/equipes"],
  ["Effectif", "/effectif"],
  ["Rencontres", "/rencontres"],
  ["Actualités", "/blog"],
  ["Boutique", "/boutique"],
  ["Rejoindre le club", "/rejoindre"],
  ["Contact", "/contact"],
];

const Chevron = () => <svg className="chev-r" viewBox="0 0 8 12" aria-hidden="true"><polyline points="2 1 7 6 2 11" /></svg>;

/**
 * En-tête : barre sombre fixe. Sur l'accueil, elle est transparente au-dessus du hero
 * et devient opaque au défilement. Le bouton MENU ouvre un panneau latéral.
 */
export default function Header() {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const cart = useCart();
  const { user } = useAuth();
  const cats = useApi(() => shopApi.categories(), [], { initial: [] });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { setMenu(false); }, [pathname]);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", k);
    document.body.style.overflow = menu ? "hidden" : "";
    return () => window.removeEventListener("keydown", k);
  }, [menu]);

  const over = home && !scrolled;

  return (
    <>
      <header className={`hd ${over ? "is-over" : ""}`}>
        <button className="hd__menu" onClick={() => setMenu(true)} aria-label="Ouvrir le menu" aria-expanded={menu}>
          <span className="hd__bars" aria-hidden="true"><i /><i /><i /></span>
          <small>Menu</small>
        </button>

        <Link to="/" className="hd__logo" aria-label="Accueil"><Brand tone="light" /></Link>

        <nav className="hd__nav" aria-label="Navigation principale">
          {NAV.map(([l, h]) => <NavLink key={h} to={h} className={({ isActive }) => (isActive ? "is-current" : "")}>{l}</NavLink>)}
        </nav>

        <div className="hd__right">
          <Link to={user ? "/compte" : "/connexion"} className="hd__link hd__acct">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
            <span>{user ? (user.first_name || "Mon compte") : "Se connecter"}</span>
          </Link>
          <NavLink to="/boutique" className={({ isActive }) => `hd__link hd__shop ${isActive ? "is-current" : ""}`}>Boutique</NavLink>
          <button className="hd__cart" onClick={() => cart.setOpen(true)} aria-label={`Panier, ${cart.count} article${cart.count > 1 ? "s" : ""}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
            {cart.count > 0 && <b key={cart.bump}>{cart.count}</b>}
          </button>
          <Link to="/rejoindre" className="hd__join">Rejoindre</Link>
        </div>
      </header>
      {!home && <div className="hd-space" aria-hidden="true" />}

      <div className={`dw-bd ${menu ? "is-on" : ""}`} onClick={() => setMenu(false)} aria-hidden="true" />
      <aside className={`dw ${menu ? "is-open" : ""}`} aria-hidden={!menu} aria-label="Menu">
        <div className="dw__top">
          <button className="dw__x" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
            Fermer
          </button>
          <Brand />
        </div>
        <nav className="dw__main">
          {MENU.map(([l, h], i) => (
            <NavLink key={h} to={h} end={h === "/"} style={{ "--i": i }} tabIndex={menu ? 0 : -1} className={({ isActive }) => (isActive ? "is-current" : "")}>
              {l}<Chevron />
            </NavLink>
          ))}
        </nav>
        <div className="dw__sub">
          <div>
            <h4>Boutique</h4>
            <Link to="/boutique" tabIndex={menu ? 0 : -1}>Toute la boutique</Link>
            {cats.data.map((c) => <Link key={c.id} to={`/boutique?cat=${c.slug}`} tabIndex={menu ? 0 : -1}>{c.name}</Link>)}
            <Link to="/suivi-commande" tabIndex={menu ? 0 : -1}>Suivre une commande</Link>
          </div>
          <div>
            <h4>Mon espace</h4>
            {user ? (
              <>
                <Link to="/compte" tabIndex={menu ? 0 : -1}>Mon compte</Link>
                <Link to="/compte/commandes" tabIndex={menu ? 0 : -1}>Mes commandes</Link>
                <Link to="/compte/activite" tabIndex={menu ? 0 : -1}>Mon activité</Link>
              </>
            ) : (
              <>
                <Link to="/connexion" tabIndex={menu ? 0 : -1}>Se connecter</Link>
                <Link to="/inscription" tabIndex={menu ? 0 : -1}>Créer un compte</Link>
              </>
            )}
          </div>
        </div>
        <Link to="/rejoindre" className="btn-red dw__cta" tabIndex={menu ? 0 : -1}>Séance d’essai gratuite <Chevron /></Link>
      </aside>
    </>
  );
}
