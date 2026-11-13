import { useEffect, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Passe à true (une seule fois) quand l'élément entre dans l'écran. */
export function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold, rootMargin: "0px 0px -6% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on];
}

/** Reveal : kind="up" (fondu + montée) ou "plain" (déclenche seulement les enfants .clip / .rise). delay en ms. */
export function Reveal({ as: T = "div", kind = "up", delay = 0, className = "", children, ...rest }) {
  const [ref, on] = useInView();
  return (
    <T ref={ref} className={`rv rv--${kind} ${on ? "is-in" : ""} ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </T>
  );
}

/** Parallaxe : renvoie une ref à poser sur un élément absolu à l'intérieur d'un conteneur overflow:hidden. */
export function useParallax(speed = 0.08) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf = 0;
    const upd = () => {
      raf = 0;
      const r = el.parentElement.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      el.style.transform = `translate3d(0,${(r.top + r.height / 2 - vh / 2) * -speed}px,0) scale(1.2)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [speed]);
  return ref;
}

/** Titre animé au chargement : chaque ligne monte depuis un masque. */
export function Lines({ as: T = "h1", lines, className = "", start = 0.1, step = 0.13 }) {
  return (
    <T className={className}>
      {lines.map((l, i) => <span className="bl-line" key={i}><span style={{ animationDelay: `${start + i * step}s` }}>{l}</span></span>)}
    </T>
  );
}

/** Texte révélé mot par mot au scroll. */
export function RevealWords({ as: T = "p", text, className = "", step = 28 }) {
  const [ref, on] = useInView(0.3);
  return (
    <T ref={ref} className={`rw ${on ? "is-in" : ""} ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i}><span className="rw__w" aria-hidden="true"><span style={{ transitionDelay: `${i * step}ms` }}>{w}</span></span>{" "}</span>
      ))}
    </T>
  );
}

/** Compteur qui monte de 0 à value quand il entre dans l'écran. */
export function Counter({ value, suffix = "", duration = 1600 }) {
  const [ref, on] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (reduced()) { setN(value); return; }
    let raf, t0;
    const tick = (t) => {
      t0 ??= t;
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on, value, duration]);
  return <span ref={ref}>{n.toLocaleString("fr-FR")}{suffix}</span>;
}

/**
 * Progression de scroll d'un élément : écrit --p (0 → 1) pendant qu'il traverse l'écran.
 * Le CSS s'en sert pour les effets liés au scroll (zoom, glissement, remplissage).
 */
export function useScrollVar() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { el.style.setProperty("--p", 1); return; }
    let raf = 0;
    const upd = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return ref;
}

/** Barre de progression de lecture, en haut de l'écran. */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // la page a pu changer entre-temps (navigation juste après un envoi de formulaire)
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return <div className="sp" ref={ref} aria-hidden="true" />;
}
