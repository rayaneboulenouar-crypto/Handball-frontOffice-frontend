import { useEffect, useState } from "react";
import { club, COMPETITION, FIXTURES, STANDINGS, US } from "../data.js";
import Crest from "../components/Crest.jsx";
import { Reveal } from "../hooks/reveal.jsx";
import { CtaBand, PageHero, SectionHead } from "../components/Shared.jsx";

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
        intro="Tous les matchs des seniors hommes en Division 1, groupe Nord : prochaines rencontres, scores, et le classement mis à jour après chaque journée."
        meta={played.length
          ? `${wins} victoire${wins > 1 ? "s" : ""} en ${played.length} match${played.length > 1 ? "s" : ""}`
          : `Coup d’envoi le ${FIXTURES[FIXTURES.length - 1].date}`}
      />

      {next && (
        <section className="wrap">
          <Reveal className="nx">
            <div className="nx__top"><small>Prochain match · {next.comp}</small><small>{next.date} · {next.time ?? "Horaire à préciser"} · {next.place}</small></div>
            <div className="nx__teams">
              <strong><Crest team={next.home} />{club(next.home).short}</strong><em>vs</em><strong>{club(next.away).short}<Crest team={next.away} /></strong>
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
          {list.length === 0 && <p className="fx__empty">Aucun résultat pour le moment : la saison commence le {FIXTURES[FIXTURES.length - 1].date}</p>}
          <ul className="fx" key={tab}>
            {list.map((m, i) => {
              const [letter, cls] = m.score ? outcome(m) : [];
              return (
                <Reveal as="li" key={m.round} delay={i * 60} className={m.upcoming ? "is-up" : ""}>
                  <div className="fx__when"><b>{m.date}</b><small>{m.time ?? "Horaire à préciser"}</small></div>
                  <div className="fx__match">
                    <small>{m.comp}</small>
                    <strong className={m.home === US ? "us" : ""}><Crest team={m.home} />{m.home}</strong>
                    <strong className={m.away === US ? "us" : ""}><Crest team={m.away} />{m.away}</strong>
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
          <SectionHead label={COMPETITION} title="Le classement." />
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>#</th><th>Équipe</th><th>J</th><th>V</th><th>N</th><th>D</th><th>Diff.</th><th>Pts</th></tr></thead>
              <tbody>
                {STANDINGS.map((r, i) => (
                  <Reveal as="tr" key={r.team} delay={i * 60} className={r.us ? "is-us" : ""}>
                    <td>{i + 1}</td><td><span className="tbl__team"><Crest team={r.team} />{r.team}</span></td><td>{r.p}</td><td>{r.w}</td><td>{r.d}</td><td>{r.l}</td>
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
