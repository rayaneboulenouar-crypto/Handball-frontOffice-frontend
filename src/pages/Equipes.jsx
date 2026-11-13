import { Link } from "react-router-dom";
import { TEAMS, TEAM_DETAILS } from "../data.js";
import { Counter, Reveal, useParallax } from "../hooks/reveal.jsx";
import { CtaBand, PageHero } from "../components/Shared.jsx";
import ExpandingStrip from "../components/ExpandingStrip.jsx";

export const slug = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Team({ t, i }) {
  const px = useParallax(0.09);
  return (
    <section className={`team ${i % 2 ? "is-r" : ""}`} id={slug(t.title)}>
      <Reveal kind="plain" className="team__media">
        <div className="clip" style={{ backgroundColor: t.tint }}>
          <div className="px" ref={px}><i style={{ backgroundImage: `url(${t.image})` }} /></div>
          <span className="team__num" aria-hidden="true">0{i + 1}</span>
        </div>
      </Reveal>
      <div className="team__txt">
        <Reveal as="small" className="sh__label">{t.league}</Reveal>
        <Reveal as="h2" delay={80}>{t.title}</Reveal>
        <Reveal as="p" delay={160}>{t.text}</Reveal>
        <Reveal as="dl" delay={240} className="team__facts">
          <div><dt>Joueurs</dt><dd><Counter value={t.players} /></dd></div>
          <div><dt>Âges</dt><dd>{t.ages}</dd></div>
          <div><dt>Entraîneur</dt><dd>{t.coach}</dd></div>
        </Reveal>
        <Reveal delay={320} className="team__sched">
          <h4>Entraînements</h4>
          <ul>{t.schedule.map((s) => <li key={s}>{s}</li>)}</ul>
        </Reveal>
        <Reveal delay={400}><Link to="/rejoindre" className="seeall">Faire une séance d’essai</Link></Reveal>
      </div>
    </section>
  );
}

export default function Equipes() {
  return (
    <div className="pg">
      <PageHero
        crumb="Équipes"
        lines={["Cinq équipes,", "un seul maillot."]}
        intro="Des premiers dribbles de l’école de hand jusqu’à la division nationale : chaque catégorie a son entraîneur, ses créneaux et ses objectifs."
        meta={`${TEAM_DETAILS.reduce((s, t) => s + t.players, 0)} joueurs et joueuses`}
      />
      <ExpandingStrip panels={TEAMS} defaultActive={0} />
      <div className="wrap teams">
        {TEAM_DETAILS.map((t, i) => <Team key={t.title} t={t} i={i} />)}
      </div>
      <CtaBand title="Trouvez votre équipe." text="Venez essayer gratuitement une séance dans la catégorie de votre âge." cta="Réserver un essai" />
    </div>
  );
}
