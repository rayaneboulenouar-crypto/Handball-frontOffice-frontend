import { Link } from "react-router-dom";
import { Lines, Reveal, ScrollProgress, useScrollVar } from "../hooks/reveal.jsx";

/** En-tête commun des pages : fil d'Ariane, grand titre animé, intro. */
export function PageHero({ crumb, lines, intro, meta, children }) {
  return (
    <header className="ph">
      <ScrollProgress />
      <nav className="ph__crumb" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span>/</span>{crumb}</nav>
      <div className="bl-hero ph__row">
        <Lines className="bl-title" lines={lines} />
        <div className="bl-intro">
          <p>{intro}</p>
          {meta && <small>{meta}</small>}
          {children}
        </div>
      </div>
    </header>
  );
}

/** Titre de section : petit label + titre, qui montent à l'entrée. */
export function SectionHead({ label, title, children, id }) {
  return (
    <Reveal className="sh" id={id}>
      {label && <small className="sh__label">{label}</small>}
      <h2>{title}</h2>
      {children}
    </Reveal>
  );
}

/** Grande image qui s'élargit et dézoome pendant le scroll. */
export function ScrollImage({ tint = "#8a0f0b", image, caption }) {
  const ref = useScrollVar();
  return (
    <figure className="si" ref={ref}>
      <div className="si__frame" style={{ backgroundColor: tint }}>
        <i style={{ backgroundImage: image ? `url(${image})` : "none" }} />
        <span className="si__word" aria-hidden="true">ASS</span>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Bandeau d'appel à l'action en bas des pages : le texte glisse avec le scroll. */
export function CtaBand({ title = "Rejoignez l’esprit collectif.", text = "Séance d’essai gratuite dans toutes les catégories, de 6 ans aux seniors.", to = "/rejoindre", cta = "S’inscrire" }) {
  const ref = useScrollVar();
  return (
    <section className="cta" ref={ref}>
      <div className="cta__track" aria-hidden="true"><span>Esprit collectif · Esprit collectif · Esprit collectif · </span></div>
      <Reveal className="cta__in">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link to={to} className="cta__btn">{cta}
          <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
        </Link>
      </Reveal>
    </section>
  );
}
