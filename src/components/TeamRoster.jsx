import { useRef, useState } from "react";

/**
 * TeamRoster — filtres + carrousel de cartes portrait ; clic = fiche bio floutée.
 * Props : athletes [{ name, discipline, group, bio, image, tint }], filters
 */

const ATHLETES = [
  { name: "Amara Osei", discipline: "Marathon", group: "Road", tint: "#173c4a", image: "/images/amara.jpg", bio: "Negative split in all four of her majors. Says the race only starts at thirty kilometres." },
  { name: "Tobias Lang", discipline: "Half marathon", group: "Road", tint: "#c0703f", image: "/images/tobias.jpg", bio: "Paces the front group for a living and wins when they let him. Has run under sixty-five minutes eleven times." },
  { name: "Yuki Tanaka", discipline: "10k road", group: "Road", tint: "#b4724a", image: "/images/yuki.jpg", bio: "Quiet on the start line, loud on the last lap. Two national road titles." },
  { name: "Noa Feldman", discipline: "1500m", group: "Track", tint: "#c46a3a", image: "/images/noa.jpg", bio: "A tactician who counts every stride. Never been boxed in twice." },
  { name: "Jonas Weber", discipline: "5000m", group: "Track", tint: "#b8794f", image: "/images/jonas.jpg", bio: "Trains at altitude eight months a year and still hates the cold." },
  { name: "Elias Mensah", discipline: "400m hurdles", group: "Track", tint: "#d9602a", image: "/images/elias.jpg", bio: "Came to the hurdles from the long jump at twenty-two. Still counts fifteen strides to the first barrier and has never changed it." },
  { name: "Ines Marlow", discipline: "800m", group: "Track", tint: "#3a2418", image: "/images/ines.jpg", bio: "Front-runner by temperament. Holds the stadium record in three cities." },
  { name: "Lena Auer", discipline: "Ultra trail", group: "Trail", tint: "#4a3322", image: "/images/lena.jpg", bio: "Holds the course record on the Tatra traverse. Prefers a night start and eats nothing she has not made herself." },
  { name: "Sofia Reyes", discipline: "Skyrunning", group: "Trail", tint: "#1f4db0", image: "/images/sofia.jpg", bio: "Learned to run on scree. Descends faster than most people climb." },
  { name: "Mateo Duarte", discipline: "Vertical K", group: "Trail", tint: "#3f5a3a", image: "/images/mateo.jpg", bio: "One kilometre, one thousand metres of climbing. Usually finishes in under thirty-five minutes." },
];

const FILTERS = ["Track", "Trail", "Road", "Tous"];

export default function TeamRoster({ athletes = ATHLETES, filters = FILTERS }) {
  const [filter, setFilter] = useState("Tous");
  const [openName, setOpenName] = useState(null);
  const scroller = useRef(null);

  const list = filter === "Tous" ? athletes : athletes.filter((a) => a.group === filter);

  const scrollBy = (dir) => {
    const el = scroller.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.6), behavior: "smooth" });
  };
  const pick = (f) => {
    setFilter(f);
    setOpenName(null);
    scroller.current?.scrollTo({ left: 0 });
  };

  return (
    <section className="tr">
      <style>{css}</style>

      <aside className="tr__rail">
        <div className="tr__filters">
          {filters.map((f) => (
            <button key={f} className={f === filter ? "is-on" : ""} onClick={() => pick(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="tr__arrows">
          <button aria-label="Previous" onClick={() => scrollBy(-1)}>‹</button>
          <button aria-label="Next" onClick={() => scrollBy(1)}>›</button>
        </div>
      </aside>

      {/* key = filtre : les cartes rejouent leur animation d'entrée à chaque changement */}
      <div className="tr__scroller" ref={scroller}>
        <div className="tr__track" key={filter}>
          {list.map((a, i) => (
            <article
              className={`tr__card ${openName === a.name ? "is-open" : ""}`}
              key={a.name}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div
                className="tr__photo"
                style={{ backgroundColor: a.tint }}
                onClick={() => setOpenName(openName === a.name ? null : a.name)}
              >
                <div className="tr__img" style={{ backgroundImage: `url(${a.image})` }} />
                <div className="tr__bio">
                  <button
                    className="tr__close"
                    aria-label="Close"
                    onClick={(e) => { e.stopPropagation(); setOpenName(null); }}
                  >
                    ×
                  </button>
                  <h4>{a.name}</h4>
                  <small>{a.discipline}</small>
                  <p>{a.bio}</p>
                </div>
              </div>
              <footer>
                <div>
                  <strong>{a.name}</strong>
                  <span>{a.discipline}</span>
                </div>
                <div className="tr__social">
                  <a href="#" aria-label="LinkedIn">in</a>
                  <a href="#" aria-label="X">𝕏</a>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
.tr {
  display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 0;
  min-height: 560px; padding: 40px 0 40px 32px;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
  color: #111;
}
.tr__rail { display: flex; flex-direction: column; justify-content: space-between; }
.tr__filters { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.tr__filters button {
  padding: 4px 11px; border-radius: 999px;
  border: 1px solid rgba(0,0,0,0.12); background: transparent; color: #666;
  font: inherit; font-size: 13px; cursor: pointer;
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
}
.tr__filters button:hover { border-color: rgba(0,0,0,0.4); color: #000; }
.tr__filters button:active { transform: scale(0.95); }
.tr__filters button.is-on { background: #000; border-color: #000; color: #fff; }
.tr__arrows { display: flex; gap: 6px; }
.tr__arrows button {
  width: 26px; height: 26px; border-radius: 50%;
  border: 0; background: rgba(0,0,0,0.07); cursor: pointer; font-size: 15px; line-height: 1;
  transition: background 0.2s ease;
}
.tr__arrows button:hover { background: rgba(0,0,0,0.15); }

.tr__scroller { overflow-x: auto; scrollbar-width: none; scroll-snap-type: x proximity; }
.tr__scroller::-webkit-scrollbar { display: none; }
.tr__track { display: flex; gap: 8px; width: max-content; padding-right: 32px; }

.tr__card {
  width: clamp(240px, 23vw, 340px); flex: none; scroll-snap-align: start;
  padding: 6px 6px 0; border-radius: 4px; background: #f3f3f1;
  animation: tr-in 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
@keyframes tr-in { from { opacity: 0; transform: translateY(24px) scale(0.97); } to { opacity: 1; transform: none; } }

.tr__photo { position: relative; aspect-ratio: 4 / 5; border-radius: 2px; overflow: hidden; cursor: pointer; }
.tr__img {
  position: absolute; inset: 0; background-size: cover; background-position: center;
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1), filter 0.6s ease;
}
.tr__photo:hover .tr__img { transform: scale(1.04); }
.tr__card.is-open .tr__img { filter: blur(22px) brightness(0.55); transform: scale(1.15); }

.tr__bio {
  position: absolute; inset: 0; padding: 16px; display: flex; flex-direction: column; justify-content: flex-end;
  color: #fff; opacity: 0; pointer-events: none;
  transition: opacity 0.4s ease;
}
.tr__card.is-open .tr__bio { opacity: 1; pointer-events: auto; }
.tr__bio h4 { margin: 0; font-size: 13px; font-weight: 500; }
.tr__bio small { display: block; margin: 2px 0 10px; font-size: 12px; opacity: 0.6; }
.tr__bio p { margin: 0; font-size: 12px; line-height: 1.55; opacity: 0.85; }
.tr__close {
  position: absolute; top: 10px; right: 10px; width: 20px; height: 20px; border-radius: 50%;
  border: 0; background: rgba(255,255,255,0.18); color: #fff; cursor: pointer; font-size: 14px; line-height: 1;
}

.tr__card footer { display: flex; justify-content: space-between; align-items: center; padding: 10px 6px 12px; }
.tr__card footer strong { display: block; font-size: 12px; font-weight: 500; }
.tr__card footer span { font-size: 12px; color: #888; }
.tr__social { display: flex; gap: 10px; }
.tr__social a { font-size: 12px; font-weight: 600; color: #222; text-decoration: none; opacity: 0.8; }
.tr__social a:hover { opacity: 1; }

@media (max-width: 720px) {
  .tr { grid-template-columns: 1fr; padding: 24px 0 24px 16px; gap: 16px; }
  .tr__rail { flex-direction: row; align-items: center; }
  .tr__filters { flex-direction: row; flex-wrap: wrap; }
  .tr__card { width: 72vw; }
}
`;