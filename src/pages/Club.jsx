import { HISTORY, VALUES, STAFF, PARTNERS } from "../data.js";
import { Counter, Reveal, RevealWords, useScrollVar } from "../hooks/reveal.jsx";
import { CtaBand, PageHero, ScrollImage, SectionHead } from "../components/Shared.jsx";

const NUMBERS = [
  { value: 48, label: "saisons d’existence" },
  { value: 450, label: "licenciés" },
  { value: 8, label: "équipes engagées" },
  { value: 12, label: "titres remportés" },
];

function Timeline() {
  const ref = useScrollVar();
  return (
    <div className="tl" ref={ref}>
      <div className="tl__rail" aria-hidden="true"><i /></div>
      {HISTORY.map((h, i) => (
        <Reveal key={h.year} className={`tl__item ${i % 2 ? "is-r" : ""}`}>
          <span className="tl__dot" aria-hidden="true" />
          <b className="tl__year">{h.year}</b>
          <h3>{h.title}</h3>
          <p>{h.text}</p>
        </Reveal>
      ))}
    </div>
  );
}

export default function Club() {
  return (
    <div className="pg">
      <PageHero
        crumb="Le club"
        lines={["Le club,", "depuis 1978."]}
        intro="Né dans un gymnase de lycée à Salé, l’ASS Handball est devenu l’un des clubs formateurs du pays. Voici notre histoire, nos valeurs et ceux qui la font vivre."
        meta="Association Sportive de Salé"
      />

      <ScrollImage tint="#6b1210" image="/images/club-hero.jpg" caption="La salle Al Massira, un soir de match." />

      <section className="wrap statement">
        <RevealWords as="p" className="statement__txt" text="Un club, c’est d’abord des gens. Des enfants qui touchent leur premier ballon, des seniors qui jouent le titre, des parents qui tiennent la buvette et des bénévoles qui ouvrent la salle chaque soir." />
      </section>

      <section className="wrap nums">
        {NUMBERS.map((n, i) => (
          <Reveal key={n.label} delay={i * 100} className="nums__item">
            <b><Counter value={n.value} /></b>
            <span>{n.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="light sec">
        <div className="wrap">
          <SectionHead label="Nos valeurs" title="Ce qui nous rassemble." />
          <div className="vals">
            {VALUES.map((v, i) => (
              <Reveal key={v.n} delay={i * 110} className="vals__item lift">
                <small>{v.n}</small>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="histoire">
        <div className="wrap">
          <SectionHead label="Histoire" title="Près de cinquante ans de handball." />
          <Timeline />
        </div>
      </section>

      <section className="sec sec--dark" id="staff">
        <div className="wrap">
          <SectionHead label="Staff et dirigeants" title="Ceux qui font tourner le club." />
          <div className="staff">
            {STAFF.map((s, i) => (
              <Reveal key={s.name} kind="plain" delay={i * 110} className="staff__item">
                <div className="clip" style={{ backgroundColor: s.tint }}>
                  <span className="staff__ini" aria-hidden="true">{s.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  <i style={{ backgroundImage: `url(${s.image})` }} />
                </div>
                <div className="rise">
                  <h3>{s.name}</h3>
                  <p>{s.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="partenaires">
        <div className="wrap">
          <SectionHead label="Partenaires" title="Ils soutiennent le club." />
          <div className="partners">
            {PARTNERS.map((p, i) => <Reveal key={p} delay={i * 70} className="partners__item">{p}</Reveal>)}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
