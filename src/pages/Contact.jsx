import { CONTACT } from "../data.js";
import { Reveal } from "../hooks/reveal.jsx";
import { PageHero, SectionHead } from "../components/Shared.jsx";
import { MailForm } from "./Rejoindre.jsx";

export default function Contact() {
  const cards = [
    ["Adresse", CONTACT.address, `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`],
    ["E-mail", CONTACT.email, `mailto:${CONTACT.email}`],
    ["Téléphone", CONTACT.phone, `tel:${CONTACT.phone.replace(/\s/g, "")}`],
  ];
  return (
    <div className="pg">
      <PageHero
        crumb="Contact"
        lines={["Parlons", "handball."]}
        intro="Une question sur les inscriptions, un partenariat, un article de la boutique ou un match ? Écrivez-nous, on répond sous deux jours."
        meta="Secrétariat ouvert les soirs d’entraînement"
      />

      <section className="wrap ccards">
        {cards.map(([t, v, href], i) => (
          <Reveal as="a" href={href} key={t} delay={i * 100} className="ccards__item" target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            <small>{t}</small>
            <strong>{v}</strong>
            <span aria-hidden="true">→</span>
          </Reveal>
        ))}
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <SectionHead label="Écrivez-nous" title="Envoyer un message." />
            <Reveal className="hours">
              <h4>Horaires du secrétariat</h4>
              <dl>{CONTACT.hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl>
            </Reveal>
          </div>
          <MailForm
            subject="Message depuis le site ASS Handball"
            fields={[
              { name: "nom", label: "Nom", placeholder: "Votre nom" },
              { name: "mail", label: "E-mail", type: "email", placeholder: "vous@exemple.ma" },
              { name: "sujet", label: "Sujet", options: ["Inscription", "Boutique", "Partenariat", "Presse", "Autre"], wide: true },
              { name: "msg", label: "Message", area: true, wide: true, placeholder: "Votre message…" },
            ]}
          />
        </div>
      </section>

      <Reveal kind="plain" className="map">
        <div className="clip">
          <iframe title="Plan d’accès à la salle Al Massira" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent("Salé, Maroc")}&output=embed`} />
        </div>
      </Reveal>
    </div>
  );
}
