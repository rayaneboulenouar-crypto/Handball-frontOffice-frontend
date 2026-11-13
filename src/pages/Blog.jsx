import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { blogApi } from "../api.js";
import useApi, { useDebounced } from "../hooks/useApi.js";
import { SORTS, author, published, readTime, tint } from "../blog.js";
import { Reveal, ScrollProgress, useParallax } from "../hooks/reveal.jsx";
import { Loading, Problem } from "../components/Status.jsx";
import BlogCard from "../components/BlogCard.jsx";

const PER_PAGE = 9;

function Featured({ a }) {
  const px = useParallax(0.08);
  return (
    <Reveal as={Link} to={`/blog/${a.slug}`} kind="plain" className="bl-feat">
      <div className="clip" style={{ backgroundColor: tint(a) }}>
        <div className="px" ref={px}><i style={{ backgroundImage: a.cover_image ? `url(${a.cover_image})` : "none" }} /></div>
      </div>
      <div className="rise bl-feat__txt">
        <small><b>{author(a)}</b> · {published(a)}</small>
        <h2>{a.title}</h2>
        <p>{a.excerpt}</p>
        <span className="bl-feat__cta">Lire l’article · {readTime(a)}</span>
      </div>
    </Reveal>
  );
}

export default function Blog() {
  const [sp, setSp] = useSearchParams();
  const sort = SORTS[sp.get("tri")] ? sp.get("tri") : "newest";   // /blog?tri=popular (lien du menu)
  const [query, setQuery] = useState("");
  const search = useDebounced(query);
  const [paging, setPaging] = useState({ sig: "", page: 1 });
  const [list, setList] = useState([]);

  // La page est liée aux filtres : un nouveau tri ou une nouvelle recherche repart de la page 1
  const sig = `${sort}|${search}`;
  const page = paging.sig === sig ? paging.page : 1;

  const res = useApi(() => blogApi.articles({ sort, search, page, per_page: PER_PAGE }), [sort, search, page]);
  useEffect(() => {
    if (!res.data) return;
    setList((l) => (res.data.meta.current_page === 1 ? res.data.data : [...l, ...res.data.data.filter((a) => !l.some((x) => x.id === a.id))]));
  }, [res.data]);

  const meta = res.data?.meta;
  const [first, ...rest] = list;
  const firstLoad = res.loading && page === 1;

  return (
    <div className="bl">
      <ScrollProgress />
      <header className="bl-hero">
        <h1 className="bl-title">
          <span className="bl-line"><span style={{ animationDelay: ".1s" }}>Le blog</span></span>
          <span className="bl-line"><span style={{ animationDelay: ".24s" }}>du club.</span></span>
        </h1>
        <div className="bl-intro">
          <p>Résultats, coulisses, portraits et vie du club : tous les articles de l’ASS Handball au même endroit.</p>
          <small>{meta ? `${meta.total} article${meta.total > 1 ? "s" : ""}` : " "}</small>
        </div>
      </header>

      <div className="bl-bar">
        <div className="bl-filters" role="tablist" aria-label="Trier les articles">
          {Object.entries(SORTS).map(([k, label]) => (
            <button key={k} role="tab" aria-selected={k === sort} className={k === sort ? "is-on" : ""} onClick={() => setSp(k === "newest" ? {} : { tri: k })}>{label}</button>
          ))}
        </div>
        <label className="shop-search">
          <span className="sr">Rechercher un article</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un article…" />
        </label>
      </div>

      {res.error && <Problem error={res.error} onRetry={res.reload} />}
      {!res.error && firstLoad && <Loading />}
      {!res.error && !firstLoad && list.length === 0 && <p className="wrap empty-note">Aucun article ne correspond à votre recherche.</p>}

      {/* key = tri + recherche : les animations d'entrée rejouent à chaque filtre */}
      {!firstLoad && (
        <div key={sig}>
          {first && <Featured a={first} />}
          <div className="bl-grid">{rest.map((a, i) => <BlogCard key={a.id} a={a} i={i} />)}</div>
        </div>
      )}

      {meta && meta.current_page < meta.last_page && (
        <div className="wrap more-row">
          <button className="btn-ghost" onClick={() => setPaging({ sig, page: page + 1 })} disabled={res.loading}>
            {res.loading ? "Chargement…" : `Afficher plus d’articles (${meta.total - list.length})`}
          </button>
        </div>
      )}
    </div>
  );
}
