import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice, plural } from '../utils/format.js'
import ProductImage from '../components/ProductImage.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import OrderSummary from '../components/OrderSummary.jsx'

export default function CartPage() {
  const { items, count, setQty, removeItem, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty empty--page">
          <p className="empty__emoji" aria-hidden="true">
            🛒
          </p>
          <p className="empty__title">Корзина пуста</p>
          <p className="empty__text">Добавьте товары из каталога — они сохранятся в этом браузере.</p>
          <Link to="/" className="btn btn--primary">
            Перейти в каталог
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <header className="page-head">
        <div>
          <h1 className="page-title">Корзина</h1>
          <p className="page-subtitle">
            {count} {plural(count, ['товар', 'товара', 'товаров'])}
          </p>
        </div>
        <button type="button" className="link-button" onClick={clearCart}>
          Очистить корзину
        </button>
      </header>

      <div className="cart-layout">
        <ul className="cart-list">
          {items.map(({ product, qty }) => (
            <li key={product.id} className="cart-item">
              <Link to={`/product/${product.id}`} className="cart-item__media">
                <ProductImage product={product} className="product-image--thumb" emojiSize={36} />
              </Link>

              <div className="cart-item__info">
                <span className="card__category">{product.category}</span>
                <Link to={`/product/${product.id}`} className="cart-item__title">
                  {product.title}
                </Link>
                <span className="cart-item__unit">{formatPrice(product.price)} / шт.</span>
              </div>

              <QuantityStepper value={qty} onChange={(next) => setQty(product.id, next)} />

              <div className="cart-item__price">{formatPrice(product.price * qty)}</div>

              <button
                type="button"
                className="cart-item__remove"
                onClick={() => removeItem(product.id)}
                aria-label={`Удалить ${product.title}`}
                title="Удалить"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <OrderSummary withPromo>
          <Link to="/checkout" className="btn btn--primary btn--block">
            Оформить заказ
          </Link>
        </OrderSummary>
      </div>
    </div>
  )
}
