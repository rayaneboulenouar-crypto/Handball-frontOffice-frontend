import { useState } from "react";
import { club, US } from "../content.js";

/**
 * Blason d'un club : logo (public/logos/…) si le fichier existe, sinon ses initiales.
 * Ajouter un logo = déposer le fichier au chemin indiqué dans CLUBS (content.js), sans toucher au code.
 */
export default function Crest({ team, className = "" }) {
  const info = club(team);
  const [failed, setFailed] = useState(false);
  const showLogo = info.logo && !failed;

  return (
    <i className={`crest ${showLogo ? "crest--logo" : ""} ${team === US ? "crest--us" : ""} ${className}`} title={team}>
      {showLogo
        ? <img src={info.logo} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
        : info.abbr}
    </i>
  );
}
