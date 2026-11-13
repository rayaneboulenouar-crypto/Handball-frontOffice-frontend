import { Link } from "react-router-dom";
import { Lines } from "../hooks/reveal.jsx";

export default function NotFound() {
  return (
    <div className="pg nf">
      <Lines className="bl-title" lines={["404.", "Hors du terrain."]} />
      <p className="bl-intro">Cette page n’existe pas ou a été déplacée.</p>
      <Link to="/" className="btn-add">Retour à l’accueil</Link>
    </div>
  );
}
