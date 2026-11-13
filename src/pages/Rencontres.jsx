import { useEffect, useState } from "react";
import { FIXTURES, STANDINGS } from "../data.js";
import { Reveal } from "../hooks/reveal.jsx";
import { CtaBand, PageHero, SectionHead } from "../components/Shared.jsx";

const US = "ASS Handball";
const outcome = (m) => {
  const [h, a] = m.score;
  const ours = m.home === US ? h - a : a - h;
  return ours > 0 ? ["V", "win"] : ours < 0 ? ["D", "loss"] : ["N", "draw"];
};

/** Compte à rebours jusqu'au prochain match (date de la rencontre « upcoming » la plus proche). */
function Countdown({ iso }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const ms = Math.max(0, new Date(iso).getTime() - now);
  const parts = [["jours", 864e5], ["h", 36e5], ["min", 6e4], ["s", 1e3]].map(([l, d], i, arr) => [l, Math.floor((i ? ms % arr[i - 1][1] : ms) / d)]);
  return (
    <div className="cdn" aria-label="Temps avant le coup d’envoi">
      {parts.map(([l, v]) => <div key={l}><b>{String(v).padStart(2, "0")}</b><small>{l}</small></div>)}
    </div>
  );
}

const TABS = ["Tout", "À venir", "Résultats"];

export default function Rencontres() {
  const [tab, setTab] = useState("Tout");
  const next = [...FIXTURES].reverse().find((m) => m.upcoming);
  const played = FIXTURES.filter((m) => m.score);
  const wins = played.filter((m) => outcome(m)[0] === "V").length;
  const list = tab === "À venir" ? FIXTURES.filter((m) => m.upcoming) : tab === "Résultats" ? played : FIXTURES;

  return (
    <div className="pg">
      <PageHero
        crumb="Rencontres"
        lines={["Calendrier", "et résultats."]}
        intro="Tous les matchs des seniors hommes : prochaines rencontres, scores, et le classement du championnat mis à jour après chaque journée."
        meta={`${wins} victoires en ${played.length} matchs`}
      />

      {next && (
        <section className="wrap">
          <Reveal className="nx">
            <div className="nx__top"><small>Prochain match · {next.comp}</small><small>{next.date} · {next.time} · {next.place}</small></div>
            <div className="nx__teams">
              <strong>{next.home}</strong><em>vs</em><strong>{next.away}</strong>
            </div>
            {next.iso && <Countdown iso={next.iso} />}
          </Reveal>
        </section>
      )}

      <section className="sec">
        <div className="wrap">
          <SectionHead label="Saison 2026-2027" title="Le calendrier." />
          <div className="bl-filters tabs" role="tablist" aria-label="Filtrer les matchs">
            {TABS.map((t) => <button key={t} role="tab" aria-selected={t === tab} className={t === tab ? "is-on" : ""} onClick={() => setTab(t)}>{t}</button>)}
          </div>
          <ul className="fx" key={tab}>
            {list.map((m, i) => {
              const [letter, cls] = m.score ? outcome(m) : [];
              return (
                <Reveal as="li" key={m.date + m.away} delay={i * 60} className={m.upcoming ? "is-up" : ""}>
                  <div className="fx__when"><b>{m.date}</b><small>{m.time}</small></div>
                  <div className="fx__match">
                    <small>{m.comp}</small>
                    <strong className={m.home === US ? "us" : ""}>{m.home}</strong>
                    <strong className={m.away === US ? "us" : ""}>{m.away}</strong>
                  </div>
                  <span className="fx__place">{m.place}</span>
                  {m.score
                    ? <div className="fx__score"><b>{m.score[0]} – {m.score[1]}</b><span className={`pill pill--${cls}`}>{letter}</span></div>
                    : <div className="fx__score"><span className="pill pill--up">À venir</span></div>}
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="sec sec--dark">
        <div className="wrap">
          <SectionHead label="Division nationale" title="Le classement." />
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>#</th><th>Équipe</th><th>J</th><th>V</th><th>N</th><th>D</th><th>Diff.</th><th>Pts</th></tr></thead>
              <tbody>
                {STANDINGS.map((r, i) => (
                  <Reveal as="tr" key={r.team} delay={i * 60} className={r.us ? "is-us" : ""}>
                    <td>{i + 1}</td><td>{r.team}</td><td>{r.p}</td><td>{r.w}</td><td>{r.d}</td><td>{r.l}</td>
                    <td>{r.gd > 0 ? `+${r.gd}` : r.gd}</td><td><b>{r.pts}</b></td>
                  </Reveal>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand title="Venez nous soutenir." text="Entrée libre à la salle Al Massira pour tous les matchs à domicile." to="/boutique" cta="Les couleurs du club" />
    </div>
  );
}
