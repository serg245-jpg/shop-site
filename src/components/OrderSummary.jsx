import { useState } from 'react'
import { FREE_DELIVERY_FROM, useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'

/** Блок итогов заказа — используется и в корзине, и на странице оформления. */
export default function OrderSummary({ withPromo = false, children }) {
  const {
    subtotal,
    discount,
    delivery,
    total,
    promoCode,
    promoPercent,
    applyPromo,
    clearPromo,
  } = useCart()

  const [code, setCode] = useState('')
  const [message, setMessage] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = applyPromo(code)
    setMessage({ type: result.ok ? 'success' : 'error', text: result.message })
    if (result.ok) setCode('')
  }

  const untilFreeDelivery = Math.max(0, FREE_DELIVERY_FROM - (subtotal - discount))

  return (
    <aside className="summary">
      <h2 className="summary__title">Итого</h2>

      {withPromo && (
        <div className="promo">
          {promoCode ? (
            <div className="promo__applied">
              <span>
                Промокод <strong>{promoCode}</strong> · −{promoPercent}%
              </span>
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  clearPromo()
                  setMessage(null)
                }}
              >
                Убрать
              </button>
            </div>
          ) : (
            <form className="promo__form" onSubmit={handleSubmit}>
              <input
                className="input"
                type="text"
                placeholder="Промокод"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                aria-label="Промокод"
              />
              <button type="submit" className="btn btn--ghost btn--sm">
                Применить
              </button>
            </form>
          )}
          {message && <p className={`promo__message promo__message--${message.type}`}>{message.text}</p>}
          {!promoCode && <p className="summary__hint">Попробуйте промокод CLINE10 — скидка 10%</p>}
        </div>
      )}

      <dl className="summary__rows">
        <div className="summary__row">
          <dt>Товары</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="summary__row summary__row--accent">
            <dt>Скидка</dt>
            <dd>−{formatPrice(discount)}</dd>
          </div>
        )}
        <div className="summary__row">
          <dt>Доставка</dt>
          <dd>{delivery === 0 ? 'Бесплатно' : formatPrice(delivery)}</dd>
        </div>
        <div className="summary__row summary__row--total">
          <dt>К оплате</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>

      {untilFreeDelivery > 0 && (
        <p className="summary__hint">
          До бесплатной доставки не хватает {formatPrice(untilFreeDelivery)}
        </p>
      )}

      {children}

      <p className="summary__note">Оплата не подключена — это демонстрационный магазин.</p>
    </aside>
  )
}
