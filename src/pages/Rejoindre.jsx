import { useState } from "react";
import { CONTACT, FAQ, FEES, STEPS, price } from "../data.js";
import { Reveal } from "../hooks/reveal.jsx";
import { PageHero, SectionHead } from "../components/Shared.jsx";
import ProcessList from "../components/ProcessList.jsx";

const CATS = ["École de hand (6 – 11 ans)", "U15 (13 – 14 ans)", "U18 (16 – 17 ans)", "Seniors hommes", "Seniors femmes", "Bénévole / parent"];

export function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="acc acc--faq">
      {items.map((f, i) => (
        <Reveal key={f.q} delay={i * 70} className={`acc__item ${open === i ? "is-open" : ""}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{f.q}<span aria-hidden="true">+</span></button>
          <div className="acc__body"><div><p>{f.a}</p></div></div>
        </Reveal>
      ))}
    </div>
  );
}

/** Formulaire envoyé via la messagerie de l'utilisateur (pas de serveur). */
export function MailForm({ subject, fields, submit = "Envoyer" }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [...data.entries()].map(([k, v]) => `${k} : ${v}`).join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="form" onSubmit={onSubmit}>
      {fields.map((f, i) => (
        <Reveal as="label" key={f.name} delay={i * 60} className={`field ${f.wide ? "field--wide" : ""}`}>
          <span>{f.label}</span>
          {f.options ? (
            <select name={f.label} required defaultValue=""><option value="" disabled>Choisir…</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
          ) : f.area ? (
            <textarea name={f.label} rows={4} placeholder={f.placeholder} />
          ) : (
            <input name={f.label} type={f.type || "text"} required={!f.optional} placeholder={f.placeholder} />
          )}
        </Reveal>
      ))}
      <Reveal className="field--wide form__end">
        <button type="submit" className="btn-add">{submit}</button>
        {sent && <p role="status">Votre messagerie s’ouvre avec le message prêt à envoyer. Sinon, écrivez-nous à {CONTACT.email}.</p>}
      </Reveal>
    </form>
  );
}

export default function Rejoindre() {
  return (
    <div className="pg">
      <PageHero
        crumb="Rejoindre"
        lines={["Rejoindre", "le club."]}
        intro="Débutant ou confirmé, de 6 ans aux seniors : il y a une place pour vous. La première séance est gratuite et sans engagement."
        meta="Inscriptions ouvertes · saison 2026-2027"
      />

      <div className="light"><ProcessList title="En quatre étapes." label="Comment ça marche" steps={STEPS} /></div>

      <section className="sec">
        <div className="wrap">
          <SectionHead label="Cotisations" title="Des tarifs pour chaque âge." />
          <div className="fees">
            {FEES.map((f, i) => (
              <Reveal key={f.title} delay={i * 120} className={`fees__item lift ${f.highlight ? "is-hl" : ""}`}>
                {f.highlight && <span className="fees__tag">Le plus demandé</span>}
                <h3>{f.title}</h3>
                <small>{f.ages}</small>
                <b>{price(f.price)}<span> / saison</span></b>
                <ul>{f.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" className="fees__note">Paiement possible en trois fois. −10 % à partir du deuxième enfant inscrit.</Reveal>
        </div>
      </section>

      <section className="sec sec--dark" id="inscription">
        <div className="wrap split">
          <SectionHead label="Pré-inscription" title="Réservez votre séance d’essai.">
            <p className="sh__text">Remplissez le formulaire : on vous recontacte sous deux jours avec l’horaire de votre catégorie.</p>
          </SectionHead>
          <MailForm
            subject="Pré-inscription ASS Handball"
            submit="Envoyer ma demande"
            fields={[
              { name: "nom", label: "Nom et prénom", placeholder: "Ex. Sara Bennani" },
              { name: "age", label: "Âge", type: "number", placeholder: "12" },
              { name: "cat", label: "Catégorie", options: CATS },
              { name: "tel", label: "Téléphone", type: "tel", placeholder: "06 00 00 00 00" },
              { name: "mail", label: "E-mail", type: "email", placeholder: "vous@exemple.ma", wide: true },
              { name: "msg", label: "Message (facultatif)", area: true, wide: true, placeholder: "Expérience, questions…" },
            ]}
          />
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <SectionHead label="FAQ" title="Questions fréquentes." />
          <Faq items={FAQ} />
        </div>
      </section>
    </div>
  );
}
