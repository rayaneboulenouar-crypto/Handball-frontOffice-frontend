import { useState } from "react";

/**
 * Logo du club : écusson public/logo.png + nom du club.
 * Si l'image manque, monogramme "ASS" rouge à la place de l'écusson.
 * tone="light" pour un fond sombre.
 */
export default function Brand({ tone = "dark" }) {
  const [img, setImg] = useState(true);
  return (
    <span className={`brand brand--${tone}`}>
      {img
        ? <img src="/logo.png" alt="" className="brand__img" onError={() => setImg(false)} />
        : <span className="brand__mark" aria-hidden="true">ASS</span>}
      <span className="brand__word">{img ? "ASS Handball" : "Handball"}<small>Association Sportive de Salé</small></span>
      <span className="sr">A.S.S. Handball</span>
    </span>
  );
}
