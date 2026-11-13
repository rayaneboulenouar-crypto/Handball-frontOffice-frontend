import { useEffect, useState } from "react";
import { media } from "../api.js";

/* Dessins vectoriels des articles (affichés quand il n'y a pas de photo) */
const SHAPES = {
  jersey: (ink, fill) => (
    <>
      <path d="M72 34 L46 44 L20 70 L38 96 L56 84 L56 172 L144 172 L144 84 L162 96 L180 70 L154 44 L128 34 Q100 58 72 34 Z" fill={fill} />
      <path d="M72 34 L46 44 L20 70 L28 82 L56 60 Z M128 34 L154 44 L180 70 L172 82 L144 60 Z" fill={ink} opacity=".9" />
      <path d="M86 38 L100 56 L114 38" fill="none" stroke={ink} strokeWidth="4" />
      <text x="100" y="134" textAnchor="middle" fontSize="44" fontWeight="700" fill={ink} fontFamily="Inter,Arial,sans-serif">10</text>
    </>
  ),
  tee: (ink, fill) => (
    <>
      <path d="M74 36 L48 46 L28 74 L46 88 L58 76 L58 170 L142 170 L142 76 L154 88 L172 74 L152 46 L126 36 Q100 54 74 36 Z" fill={fill} />
      <circle cx="100" cy="104" r="16" fill="none" stroke={ink} strokeWidth="4" />
      <path d="M93 104 L107 104 M100 97 L100 111" stroke={ink} strokeWidth="4" />
    </>
  ),
  shorts: (ink, fill) => (
    <>
      <path d="M52 48 H148 L162 152 H112 L100 98 L88 152 H38 Z" fill={fill} />
      <rect x="52" y="48" width="96" height="12" fill={ink} />
      <path d="M44 100 L40 150 M156 100 L160 150" stroke={ink} strokeWidth="6" />
    </>
  ),
  hoodie: (ink, fill) => (
    <>
      <path d="M76 42 Q100 18 124 42 L158 56 L180 154 L158 160 L144 98 L144 172 L56 172 L56 98 L42 160 L20 154 L42 56 Z" fill={fill} />
      <path d="M78 44 Q100 66 122 44" fill="none" stroke={ink} strokeWidth="4" />
      <path d="M100 58 V172" stroke={ink} strokeWidth="3" strokeDasharray="5 4" />
      <rect x="70" y="128" width="60" height="22" rx="6" fill="none" stroke={ink} strokeWidth="3" />
    </>
  ),
  socks: (ink, fill) => (
    <>
      <path d="M70 26 H108 V122 L132 146 Q142 160 128 172 H84 Q66 172 66 154 L70 120 Z" fill={fill} />
      <rect x="70" y="40" width="38" height="8" fill={ink} /><rect x="70" y="56" width="38" height="8" fill={ink} />
    </>
  ),
  scarf: (ink, fill) => (
    <g transform="rotate(-28 100 100)">
      <rect x="30" y="80" width="140" height="40" fill={fill} />
      {[44, 72, 100, 128, 156].map((x) => <rect key={x} x={x - 6} y="80" width="12" height="40" fill={ink} />)}
      {[34, 44, 54, 146, 156, 166].map((x) => <line key={x} x1={x} y1="120" x2={x} y2="134" stroke={fill} strokeWidth="3" />)}
    </g>
  ),
  cap: (ink, fill) => (
    <>
      <path d="M38 126 Q38 62 100 62 Q162 62 162 126 Z" fill={fill} />
      <path d="M100 126 H186 Q182 142 150 142 H100 Z" fill={fill} opacity=".85" />
      <path d="M100 62 V126" stroke={ink} strokeWidth="3" />
      <circle cx="100" cy="62" r="5" fill={ink} />
      <circle cx="74" cy="100" r="11" fill={ink} />
    </>
  ),
  ball: (ink, fill) => (
    <>
      <circle cx="100" cy="100" r="64" fill={fill} />
      <path d="M44 72 Q100 100 156 72 M44 128 Q100 100 156 128 M100 36 Q76 100 100 164" fill="none" stroke={ink} strokeWidth="5" />
    </>
  ),
  bag: (ink, fill) => (
    <>
      <path d="M70 72 Q70 44 100 44 Q130 44 130 72" fill="none" stroke={fill} strokeWidth="8" />
      <rect x="30" y="72" width="140" height="82" rx="18" fill={fill} />
      <rect x="30" y="104" width="140" height="10" fill={ink} />
      <circle cx="100" cy="134" r="8" fill={ink} />
    </>
  ),
  bottle: (ink, fill) => (
    <>
      <rect x="86" y="24" width="28" height="18" rx="4" fill={ink} />
      <path d="M80 42 H120 Q130 52 130 70 V166 Q130 176 120 176 H80 Q70 176 70 166 V70 Q70 52 80 42 Z" fill={fill} />
      <rect x="70" y="96" width="60" height="30" fill={ink} />
    </>
  ),
};

/**
 * Photo du produit (telle qu'enregistrée dans le back-office, sans recadrage) ;
 * à défaut, ou si elle ne se charge pas, le dessin de l'article sur la couleur du produit.
 */
export default function ProductArt({ p, className = "" }) {
  const src = media(p.image);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  if (src && !failed) {
    return (
      <div className={`pa pa--photo ${className}`}>
        <img className="pa__img" src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
      </div>
    );
  }

  const light = isLight(p.tint || "#e10600");
  const fill = light ? "rgba(0,0,0,.82)" : "rgba(255,255,255,.92)";
  const shape = SHAPES[p.kind] || SHAPES.tee;
  // couleur des détails : celle du produit, sauf si elle se confond avec le dessin (alors rouge club)
  const accent = isLight(p.ink || "#ffffff") === !light ? "#e10600" : p.ink;
  return (
    <div className={`pa ${className}`} style={{ backgroundColor: p.tint }}>
      <svg className="pa__svg" viewBox="0 0 200 200" aria-hidden="true">{shape(accent, fill)}</svg>
    </div>
  );
}

function isLight(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 160;
}
