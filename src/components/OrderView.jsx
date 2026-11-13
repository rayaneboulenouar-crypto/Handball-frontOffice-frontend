import { FULFILLMENT, ORDER_STATUS, ORDER_STEPS, PAYMENT_STATUS, dateFr, price } from "../shop.js";

/** Détail d'une commande (confirmation, suivi, compte) : avancement, articles, remise et total. */
export default function OrderView({ order }) {
  const step = ORDER_STEPS.indexOf(order.status);
  const cancelled = order.status === "cancelled";

  return (
    <div className="ov">
      <div className="ov__head">
        <div>
          <small>Commande</small>
          <strong className="ov__num">{order.order_number}</strong>
          <span>Passée le {dateFr(order.created_at, true)}</span>
        </div>
        <span className={`ov__badge ov__badge--${order.status}`}>{ORDER_STATUS[order.status] || order.status}</span>
      </div>

      {cancelled ? (
        <p className="ov__cancel">Cette commande a été annulée. Pour toute question, contactez le club.</p>
      ) : (
        <ol className="ov__steps" aria-label="Avancement de la commande">
          {ORDER_STEPS.filter((s) => order.fulfillment === "delivery" || s !== "shipped").map((s) => {
            const i = ORDER_STEPS.indexOf(s);
            return (
              <li key={s} className={i < step ? "is-done" : i === step ? "is-now" : ""}>
                <i aria-hidden="true" />
                <span>{s === "delivered" && order.fulfillment === "pickup" ? "Retirée" : ORDER_STATUS[s].replace(" de confirmation", "")}</span>
              </li>
            );
          })}
        </ol>
      )}

      {order.items && (
        <ul className="ov__items">
          {order.items.map((it, i) => (
            <li key={`${it.sku}-${i}`}>
              <span className="ov__qty">{it.quantity}×</span>
              <span className="ov__name">{it.product_name}{it.variant_label && <small>{it.variant_label}</small>}</span>
              <b>{price(it.line_total)}</b>
            </li>
          ))}
        </ul>
      )}

      <dl className="ov__facts">
        <div><dt>Total</dt><dd><b>{price(order.total)}</b></dd></div>
        <div><dt>Paiement</dt><dd>{PAYMENT_STATUS[order.payment_status] || order.payment_status} · espèces</dd></div>
        <div><dt>Remise</dt><dd>{FULFILLMENT[order.fulfillment]}{order.fulfillment === "pickup" ? " · salle Al Massira" : ""}</dd></div>
        {order.shipping_address && <div><dt>Adresse</dt><dd>{order.shipping_address}</dd></div>}
        <div><dt>Contact</dt><dd>{order.customer_name} · {order.customer_phone}{order.customer_email ? ` · ${order.customer_email}` : ""}</dd></div>
        {order.notes && <div><dt>Notes</dt><dd>{order.notes}</dd></div>}
      </dl>
    </div>
  );
}
