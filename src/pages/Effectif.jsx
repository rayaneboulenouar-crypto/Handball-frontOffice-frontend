import { PLAYERS, PLAYER_FILTERS, STAFF } from "../data.js";
import { Counter, Reveal } from "../hooks/reveal.jsx";
import { CtaBand, PageHero, SectionHead } from "../components/Shared.jsx";
import TeamRoster from "../components/TeamRoster.jsx";

const SCORERS = [
  { name: "Omar Tazi", team: "Seniors hommes", goals: 54 },
  { name: "Salma Idrissi", team: "Seniors femmes", goals: 47 },
  { name: "Reda Alaoui", team: "Seniors hommes", goals: 41 },
  { name: "Hajar Berrada", team: "Seniors femmes", goals: 36 },
  { name: "Ayman Chraibi", team: "U18", goals: 33 },
];

const KEEPERS = [
  { name: "Youssef Benali", team: "Seniors hommes", value: 38, unit: "%" },
  { name: "Nada Lahlou", team: "Seniors femmes", value: 35, unit: "%" },
];

export default function Effectif() {
  const max = Math.max(...SCORERS.map((s) => s.goals));
  return (
    <div className="pg">
      <PageHero
        crumb="Effectif"
        lines={["L’effectif", "2026-2027."]}
        intro="Gardiens, arrières, ailiers et pivots : découvrez les joueurs et joueuses qui portent le maillot rouge et noir cette saison. Cliquez sur une carte pour lire la fiche."
        meta={`${PLAYERS.length} joueurs à la une`}
      />

      <div className="light"><TeamRoster athletes={PLAYERS} filters={PLAYER_FILTERS} /></div>

      <section className="sec">
        <div className="wrap">
          <SectionHead label="Statistiques" title="Les meilleurs buteurs." />
          <ol className="lead">
            {SCORERS.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 90} className="lead__row">
                <span className="lead__rank">{i + 1}</span>
                <div className="lead__who"><strong>{s.name}</strong><small>{s.team}</small></div>
                <div className="lead__bar" aria-hidden="true"><i style={{ "--w": s.goals / max }} /></div>
                <b className="lead__val"><Counter value={s.goals} /> <small>buts</small></b>
              </Reveal>
            ))}
          </ol>

          <div className="keepers">
            {KEEPERS.map((k, i) => (
              <Reveal key={k.name} delay={i * 120} className="keepers__item">
                <small>Arrêts réussis</small>
                <b><Counter value={k.value} suffix={k.unit} /></b>
                <strong>{k.name}</strong>
                <span>{k.team}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec--dark">
        <div className="wrap">
          <SectionHead label="Encadrement" title="Le staff technique." />
          <ul className="stafflist">
            {STAFF.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 80}>
                <strong>{s.name}</strong><span>{s.role}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Votre place est ici." text="Le club recrute dans toutes les catégories, filles et garçons." />
    </div>
  );
}
