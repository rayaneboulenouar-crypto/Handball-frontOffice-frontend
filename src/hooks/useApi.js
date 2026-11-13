import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Charge des données de l'API et les recharge quand `deps` change.
 * const { data, loading, error, reload, setData } = useApi(() => shopApi.product(slug), [slug]);
 * Les réponses arrivées trop tard (ancienne recherche…) sont ignorées.
 */
export default function useApi(fetcher, deps = [], { enabled = true, initial = null } = {}) {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState(null);
  const [n, setN] = useState(0);
  const ref = useRef(fetcher);
  ref.current = fetcher;

  useEffect(() => {
    if (!enabled) { setLoading(false); return; }
    let alive = true;
    setLoading(true);
    setError(null);
    ref.current()
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(e))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [...deps, n, enabled]); // eslint-disable-line react-hooks/exhaustive-deps

  const reload = useCallback(() => setN((x) => x + 1), []);
  return { data, loading, error, reload, setData };
}

/** Valeur retardée (recherche pendant la frappe) */
export function useDebounced(value, ms = 350) {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}
