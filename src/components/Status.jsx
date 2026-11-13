/** Petits états communs : chargement, erreur avec "Réessayer", message vide. */
export function Loading({ label = "Chargement…" }) {
  return <div className="wrap state state--load" role="status"><span className="state__dot" />{label}</div>;
}

export function Problem({ error, onRetry }) {
  return (
    <div className="wrap state state--err" role="alert">
      <p>{error?.message || "Une erreur est survenue."}</p>
      {onRetry && <button className="seeall" onClick={onRetry}>Réessayer</button>}
    </div>
  );
}
