/** Champ de formulaire dans le style du site, avec message d'erreur de l'API. */
export function Field({ label, error, hint, wide, children }) {
  return (
    <label className={`field ${wide ? "field--wide" : ""} ${error ? "has-err" : ""}`}>
      <span>{label}</span>
      {children}
      {error ? <em className="field__err">{error}</em> : hint && <small className="field__hint">{hint}</small>}
    </label>
  );
}

/* Règles de mot de passe de l'API : 8 caractères, majuscule et minuscule, chiffre, symbole */
const RULES = [
  ["8 caractères", (p) => p.length >= 8],
  ["Majuscule et minuscule", (p) => /[a-z]/.test(p) && /[A-Z]/.test(p)],
  ["Un chiffre", (p) => /\d/.test(p)],
  ["Un symbole", (p) => /[^A-Za-z0-9]/.test(p)],
];
export const strongPassword = (p) => RULES.every(([, t]) => t(p));

export function PasswordRules({ password }) {
  return (
    <ul className="pw-rules field--wide" aria-label="Règles du mot de passe">
      {RULES.map(([l, t]) => <li key={l} className={t(password) ? "ok" : ""}>{l}</li>)}
    </ul>
  );
}
