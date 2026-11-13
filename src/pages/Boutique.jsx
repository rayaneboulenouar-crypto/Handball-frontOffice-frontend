import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { shopApi } from "../api.js";
import useApi, { useDebounced } from "../hooks/useApi.js";
import { plain, priceRange, visual } from "../shop.js";
import { Reveal, useParallax } from "../hooks/reveal.jsx";
import { PageHero } from "../components/Shared.jsx";
import { Loading, Problem } from "../components/Status.jsx";
import ProductArt from "../components/ProductArt.jsx";
import ProductCard from "../components/ProductCard.jsx";

/* Tris proposés par l'API (/products?sort=…) */
const SORTS = { newest: "Nouveautés", price_asc: "Prix croissant", price_desc: "Prix décroissant", name: "Nom (A → Z)" };
const PER_PAGE = 12;

const PERKS = [
  ["Retrait gratuit", "À la salle Al Massira, les soirs d’entraînement."],
  ["Paiement à la réception", "En espèces, au retrait ou à la livraison."],
  ["Suivi de commande", "Avec votre numéro de commande et votre téléphone."],
];

function Banner({ p }) {
  const px = useParallax(0.12);
  return (
    <Reveal as={Link} to={`/boutique/${p.slug}`} kind="plain" className="sb">
      <div className="clip sb__img"><div className="px" ref={px}><ProductArt p={visual(p)} /></div></div>
      <div className="rise sb__txt">
        <small>Nouveau · {p.category?.name || "Boutique"}</small>
        <h2>{p.name}.</h2>
        <p>{plain(p.description)}</p>
        <span className="sb__cta">{priceRange(p)} · Découvrir</span>
      </div>
    </Reveal>
  );
}

export default function Boutique() {
  const [sp, setSp] = useSearchParams();
  const cat = sp.get("cat") || "";                 // slug de la catégorie : /boutique?cat=jerseys
  const [sort, setSort] = useState("newest");
  const [query, setQuery] = useState("");
  const [inStock, setInStock] = useState(false);
  const [paging, setPaging] = useState({ sig: '', page: 1 });
  const [list, setList] = useState([]);
  const search = useDebounced(query);
  // La page est liée aux filtres : un nouveau filtre repart automatiquement de la page 1
  const sig = [cat, sort, search, inStock].join('|');
  const page = paging.sig === sig ? paging.page : 1;
  const nextPage = () => setPaging({ sig, page: page + 1 });

  const categories = useApi(() => shopApi.categories(), [], { initial: [] });
  const banner = useApi(() => shopApi.products({ per_page: 1, in_stock: 1 }), []);
  const res = useApi(
    () => shopApi.products({ category: cat, sort, search, in_stock: inStock ? 1 : undefined, page, per_page: PER_PAGE }),
    [cat, sort, search, inStock, page]
  );

  // Page 1 : on remplace la liste ; pages suivantes : on ajoute ("Afficher plus")
  useEffect(() => {
    if (!res.data) return;
    setList((l) => (res.data.meta.current_page === 1 ? res.data.data : [...l, ...res.data.data.filter((p) => !l.some((x) => x.id === p.id))]));
  }, [res.data]);

  const pick = (slug) => setSp(slug ? { cat: slug } : {});
  const total = categories.data.reduce((s, c) => s + (c.products_count || 0), 0);
  const meta = res.data?.meta;

  return (
    <div className="pg">
      <PageHero
        crumb="Boutique"
        lines={["La boutique", "du club."]}
        intro="Maillots officiels, tenues d’entraînement et articles supporters. Chaque achat aide à financer la formation des jeunes du club."
        meta={meta ? `${meta.total} article${meta.total > 1 ? "s" : ""}` : " "}
      >
        <Link to="/suivi-commande" className="seeall">Suivre une commande</Link>
      </PageHero>

      {banner.data?.data?.[0] && <Banner p={banner.data.data[0]} />}

      <div className="wrap shop-bar">
        <div className="bl-filters tabs" role="tablist" aria-label="Catégories">
          <button role="tab" aria-selected={!cat} className={!cat ? "is-on" : ""} onClick={() => pick("")}>
            Tout <span>{total}</span>
          </button>
          {categories.data.map((c) => (
            <button key={c.slug} role="tab" aria-selected={c.slug === cat} className={c.slug === cat ? "is-on" : ""} onClick={() => pick(c.slug)}>
              {c.name} <span>{c.products_count}</span>
            </button>
          ))}
        </div>
        <div className="shop-tools">
          <label className="shop-search">
            <span className="sr">Rechercher</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher…" />
          </label>
          <label className="shop-check"><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> En stock</label>
          <label className="sort">
            <span>Trier</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
        </div>
      </div>

      {res.error && <Problem error={res.error} onRetry={res.reload} />}
      {!res.error && res.loading && page === 1 && <Loading />}
      {!res.error && !(res.loading && page === 1) && list.length === 0 && (
        <p className="wrap empty-note">Aucun article ne correspond à votre recherche.</p>
      )}

      <div className="wrap pgrid" key={cat + sort + search + inStock}>
        {list.map((p, i) => <ProductCard key={p.id} p={p} i={i} cols={3} />)}
      </div>

      {meta && meta.current_page < meta.last_page && (
        <div className="wrap more-row">
          <button className="btn-ghost" onClick={nextPage} disabled={res.loading}>
            {res.loading ? "Chargement…" : `Afficher plus (${meta.total - list.length})`}
          </button>
        </div>
      )}

      <section className="perks">
        <div className="wrap perks__in">
          {PERKS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 110} className="perks__item">
              <b>0{i + 1}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
