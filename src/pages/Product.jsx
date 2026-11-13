import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { shopApi } from "../api.js";
import useApi from "../hooks/useApi.js";
import { price, visual } from "../shop.js";
import { Lines, ScrollProgress } from "../hooks/reveal.jsx";
import { useCart } from "../cart.jsx";
import { SectionHead } from "../components/Shared.jsx";
import { Loading, Problem } from "../components/Status.jsx";
import ProductArt from "../components/ProductArt.jsx";
import ProductCard from "../components/ProductCard.jsx";

// key = slug : options, quantité et animations repartent de zéro quand on passe à un autre produit
export default function ProductPage() {
  const { slug } = useParams();
  const { data: p, loading, error, reload } = useApi(() => shopApi.product(slug), [slug]);

  if (loading) return <div className="pg pd"><Loading /></div>;
  if (error?.status === 404 || (!loading && !error && !p)) return (
    <div className="po-head"><h1 className="po-title">Produit introuvable.</h1><Link className="po-back" to="/boutique">Retour à la boutique</Link></div>
  );
  if (error) return <div className="pg pd"><Problem error={error} onRetry={reload} /></div>;
  return <Product key={p.slug} p={p} />;
}

function Product({ p }) {
  const cart = useCart();
  const options = p.options || [];
  const variants = p.variants || [];
  // Choix initial : la première variante en stock (sinon la première)
  const first = variants.find((v) => v.in_stock) || variants[0];
  const [chosen, setChosen] = useState(() => ({ ...(first?.options || {}) }));
  const [qty, setQty] = useState(1);
  const [image, setImage] = useState(0);
  const [openInfo, setOpenInfo] = useState(0);

  const related = useApi(() => shopApi.products({ category: p.category?.slug, per_page: 5, in_stock: 1 }), [p.slug], { enabled: !!p.category });

  // Variante correspondant aux options choisies
  const variant = variants.find((v) => options.every((o) => v.options?.[o.name] === chosen[o.name])) || (options.length ? null : variants[0]);
  const max = variant?.available_quantity || 0;
  const count = Math.min(qty, Math.max(1, max));

  // Une valeur est disponible si une variante en stock la contient avec les autres choix actuels
  const valueState = (name, value) => {
    const match = variants.find((v) => v.options?.[name] === value && options.every((o) => o.name === name || v.options?.[o.name] === chosen[o.name]));
    return match ? (match.in_stock ? "ok" : "out") : "none";
  };

  const add = () => {
    if (!variant || !variant.in_stock) return;
    cart.add(p, variant, count);
    cart.setOpen(true);
  };

  const images = p.images?.length ? p.images : [{ id: 0, url: p.primary_image }];
  const art = { ...visual(p), image: images[image]?.url || "" };
  const unit = Number(variant?.price ?? p.price_range?.min ?? p.base_price);

  const infos = [
    ["Description", <div className="rich" dangerouslySetInnerHTML={{ __html: p.description || "<p>Article officiel de l’ASS Handball.</p>" }} />],
    ["Livraison et retrait", <p>Retrait gratuit à la salle Al Massira les soirs d’entraînement, ou livraison à domicile. Paiement en espèces à la réception : aucun paiement en ligne.</p>],
    ["Suivi de commande", <p>Après votre commande, vous recevez un numéro. Suivez-la à tout moment avec ce numéro et votre téléphone, ou depuis votre compte.</p>],
  ];

  return (
    <div className="pg pd">
      <ScrollProgress />
      <nav className="ph__crumb wrap" aria-label="Fil d’Ariane">
        <Link to="/">Accueil</Link><span>/</span><Link to="/boutique">Boutique</Link>
        {p.category && <><span>/</span><Link to={`/boutique?cat=${p.category.slug}`}>{p.category.name}</Link></>}
      </nav>

      <div className="wrap pd__grid">
        <div className="pd__media">
          <div className="pd__main"><ProductArt p={art} />{!p.in_stock && <span className="pc__badge">Épuisé</span>}</div>
          {images.length > 1 && (
            <div className="pd__thumbs">
              {images.map((im, i) => (
                <button key={im.id} className={i === image ? "is-on" : ""} onClick={() => setImage(i)} aria-label={`Image ${i + 1}`}>
                  <ProductArt p={{ ...visual(p), image: im.url }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pd__info">
          <small className="sh__label pd__fade" style={{ "--d": ".05s" }}>{p.category?.name || "Boutique"}</small>
          <Lines className="pd__title" lines={[p.name]} start={0.12} />
          <b className="pd__price pd__fade" style={{ "--d": ".3s" }}>{price(unit)}</b>

          {options.map((o, oi) => (
            <div className="pd__fade" style={{ "--d": `${0.38 + oi * 0.08}s` }} key={o.name}>
              <div className="pd__label"><span>{o.name}</span><span>{chosen[o.name]}</span></div>
              <div className="sizes">
                {o.values.map((val) => {
                  const st = valueState(o.name, val);
                  return (
                    <button
                      key={val}
                      className={`${chosen[o.name] === val ? "is-on" : ""} ${st !== "ok" ? "is-out" : ""}`}
                      aria-pressed={chosen[o.name] === val}
                      title={st === "out" ? "Épuisé" : st === "none" ? "Indisponible avec ce choix" : undefined}
                      onClick={() => { setChosen((c) => ({ ...c, [o.name]: val })); setQty(1); }}
                    >{val}</button>
                  );
                })}
              </div>
            </div>
          ))}

          <p className="pd__stock pd__fade" style={{ "--d": ".5s" }} role="status">
            {!variant ? "Cette combinaison n’est pas disponible." : !variant.in_stock ? "Épuisé pour le moment." : max < 10 ? `Plus que ${max} en stock.` : "En stock."}
          </p>

          <div className="pd__buy pd__fade" style={{ "--d": ".54s" }}>
            <div className="qty qty--lg">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Moins">−</button>
              <span>{count}</span>
              <button onClick={() => setQty((q) => Math.min(max || 1, q + 1))} aria-label="Plus" disabled={count >= max}>+</button>
            </div>
            <button className="btn-add" onClick={add} disabled={!variant || !variant.in_stock}>
              {variant?.in_stock ? `Ajouter au panier · ${price(unit * count)}` : "Indisponible"}
            </button>
          </div>

          <div className="acc pd__fade" style={{ "--d": ".62s" }}>
            {infos.map(([t, c], i) => (
              <div key={t} className={`acc__item ${openInfo === i ? "is-open" : ""}`}>
                <button onClick={() => setOpenInfo(openInfo === i ? -1 : i)} aria-expanded={openInfo === i}>{t}<span aria-hidden="true">+</span></button>
                <div className="acc__body"><div>{c}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {(related.data?.data || []).filter((r) => r.id !== p.id).length > 0 && (
        <section className="sec sec--dark">
          <div className="wrap">
            <SectionHead label="Boutique" title="Vous aimerez aussi.">
              <Link to="/boutique" className="seeall">Toute la boutique</Link>
            </SectionHead>
            <div className="pgrid pgrid--4">
              {related.data.data.filter((r) => r.id !== p.id).slice(0, 4).map((r, i) => <ProductCard key={r.id} p={r} i={i} cols={4} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
