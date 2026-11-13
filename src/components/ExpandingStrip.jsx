import { useState } from "react";

/**
 * ExpandingStrip — bandes verticales : la bande survolée s'élargit, les autres
 * affichent leur titre à la verticale.
 * Props : panels [{ title, subtitle, image, tint }], height
 */

const PANELS = [
  { title: "Pace", subtitle: "Running", image: "/images/pace.jpg", tint: "#c2692f" },
  { title: "Climb", subtitle: "Cycling", image: "/images/climb.jpg", tint: "#c9a074" },
  { title: "Strike", subtitle: "Tennis", image: "/images/strike.jpg", tint: "#1c3f9a" },
  { title: "Descent", subtitle: "Alpine", image: "/images/descent.jpg", tint: "#8fb4c4" },
  { title: "Touch", subtitle: "Football", image: "/images/touch.jpg", tint: "#4a4a4c" },
];

export default function ExpandingStrip({ panels = PANELS, height = "100vh", defaultActive = 2 }) {
  const [active, setActive] = useState(defaultActive);

  return (
    <section className="es" style={{ height }} onMouseLeave={() => setActive(defaultActive)}>
      <style>{css}</style>
      {panels.map((p, i) => (
        <article
          key={p.title}
          className={`es__panel ${i === active ? "is-active" : ""}`}
          onMouseEnter={() => setActive(i)}
          onClick={() => setActive(i)}
          style={{ backgroundColor: p.tint }}
        >
          <div className="es__img" style={{ backgroundImage: `url(${p.image})` }} />
          <div className="es__shade" />

          <span className="es__vertical">{p.title}</span>

          <div className="es__caption">
            <h3>{p.title}</h3>
            <p>{p.subtitle}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

const css = `
.es {
  display: flex; width: 100%; min-height: 420px; overflow: hidden;
  background: var(--bg, #f6f5f2);
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
}
.es__panel {
  position: relative; flex: 1 1 0; min-width: 0; overflow: hidden; cursor: pointer;
  transition: flex-grow 0.8s cubic-bezier(0.65, 0, 0.35, 1);
}
.es__panel.is-active { flex-grow: 5; }
.es__img {
  position: absolute; inset: 0;
  background-size: cover; background-position: center;
  transform: scale(1.12);
  filter: saturate(0.85) brightness(0.8);
  transition: transform 1s cubic-bezier(0.2, 0.7, 0.2, 1), filter 0.6s ease;
}
.es__panel.is-active .es__img { transform: scale(1); filter: none; }
.es__shade {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.5), transparent 40%);
}

/* titre vertical (bandes repliées) */
.es__vertical {
  position: absolute; left: 50%; bottom: 20px;
  transform: translateX(-50%) rotate(180deg);
  writing-mode: vertical-rl;
  font-size: 13px; color: #fff; letter-spacing: 0.02em;
  transition: opacity 0.3s ease;
}
.es__panel.is-active .es__vertical { opacity: 0; }

/* légende (bande ouverte) */
.es__caption {
  position: absolute; left: 24px; bottom: 22px; color: #fff;
  opacity: 0; transform: translateY(12px);
  transition: opacity 0.35s ease, transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  white-space: nowrap;
}
.es__panel.is-active .es__caption { opacity: 1; transform: none; transition-delay: 0.3s; }
.es__caption h3 { margin: 0; font-size: clamp(22px, 2vw, 30px); font-weight: 500; letter-spacing: -0.02em; }
.es__caption p { margin: 4px 0 0; font-size: 12px; opacity: 0.7; }

@media (max-width: 720px) {
  .es { flex-direction: column; height: auto !important; }
  .es__panel { flex: 0 0 64px; }
  .es__panel.is-active { flex: 0 0 320px; }
  .es__vertical { writing-mode: horizontal-tb; transform: none; left: 16px; bottom: 50%; margin-bottom: -8px; }
}
`;