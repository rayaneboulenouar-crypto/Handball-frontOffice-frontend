import { useEffect, useState } from "react";

/**
 * ProcessList — liste d'étapes ; l'étape active s'accentue, l'image se révèle en balayage vertical.
 * Autoplay (pause au survol). Props : title, label, steps [{ title, text, image, tint }], interval
 */

const STEPS = [
  { title: "Send us the squad.", text: "Names, numbers and sizes in one email. We reply within two working days with a fitting date.", image: "/images/knot.jpg", tint: "#dfe8df" },
  { title: "One fitting.", text: "We come to your club for a morning and fit every player, boots and kit, in one go.", image: "/images/fitting.jpg", tint: "#2c6b6b" },
  { title: "Built by hand.", text: "Cut, sewn and lasted in Porto. Six to eight weeks, and you sign off every sample.", image: "/images/boot.jpg", tint: "#2a54d6" },
  { title: "Match day.", text: "Boxed per player, name and number on every shirt.", image: "/images/basket.jpg", tint: "#3f7fe0" },
];

export default function ProcessList({
  title = "Made to order.",
  label = "Process",
  steps = STEPS,
  interval = 3800,
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !interval) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), interval);
    return () => clearInterval(id);
  }, [paused, interval, steps.length]);

  return (
    <section className="pl">
      <style>{css}</style>
      <header className="pl__head">
        <h2>{title}</h2>
        <span>{label}</span>
      </header>

      <div className="pl__body">
        <ol className="pl__list" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={i === active ? "is-active" : ""}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <div className="pl__row">
                <small>{String(i + 1).padStart(2, "0")}</small>
                <h3>{s.title}</h3>
              </div>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="pl__media">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className={`pl__img ${i === active ? "is-active" : ""} ${i < active ? "is-past" : ""}`}
              style={{ backgroundColor: s.tint, zIndex: i === active ? 2 : 1 }}
            >
              <div style={{ backgroundImage: `url(${s.image})` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
.pl {
  max-width: 1100px; margin: 0 auto; padding: 72px 32px;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
  color: #111;
}
.pl__head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 36px; }
.pl__head h2 { margin: 0; font-size: clamp(26px, 3vw, 40px); font-weight: 500; letter-spacing: -0.04em; }
.pl__head span { font-size: 12px; color: #888; }

.pl__body { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 380px); gap: 48px; align-items: start; }

.pl__list { list-style: none; margin: 0; padding: 0; }
.pl__list li {
  position: relative; cursor: pointer; padding: 12px 0 12px 24px;
  opacity: 0.35; transform: translateX(0);
  transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.pl__list li::before {
  content: ""; position: absolute; left: 0; top: 10px; bottom: 10px; width: 1.5px; background: #111;
  transform: scaleY(0); transform-origin: top;
  transition: transform 0.5s cubic-bezier(0.65, 0, 0.35, 1);
}
.pl__list li.is-active { opacity: 1; transform: translateX(10px); }
.pl__list li.is-active::before { transform: scaleY(1); }
.pl__row { display: flex; align-items: baseline; gap: 14px; }
.pl__row small { font-size: 12px; color: #888; }
.pl__row h3 { margin: 0; font-size: clamp(16px, 1.6vw, 22px); font-weight: 400; letter-spacing: -0.02em; }
.pl__list p { margin: 6px 0 0 29px; max-width: 46ch; font-size: 13px; line-height: 1.55; color: #666; }

.pl__media { position: relative; aspect-ratio: 4 / 5; border-radius: 2px; overflow: hidden; }
.pl__img {
  position: absolute; inset: 0;
  clip-path: inset(100% 0 0 0);
  transition: clip-path 0.9s cubic-bezier(0.65, 0, 0.35, 1);
}
.pl__img div {
  position: absolute; inset: 0; background-size: cover; background-position: center;
  transform: scale(1.15); transition: transform 1.2s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.pl__img.is-active { clip-path: inset(0 0 0 0); }
.pl__img.is-active div { transform: scale(1); }
.pl__img.is-past { clip-path: inset(0 0 0 0); }

@media (max-width: 720px) {
  .pl { padding: 48px 16px; }
  .pl__body { grid-template-columns: 1fr; gap: 28px; }
}
`;