import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findProduct, products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import ProductImage from '../components/ProductImage.jsx'
import ProductCard from '../components/ProductCard.jsx'
import Rating from '../components/Rating.jsx'
import QuantityStepper from '../components/QuantityStepper.jsx'
import NotFoundPage from './NotFoundPage.jsx'

export default function ProductPage() {
  const { productId } = useParams()
  const product = findProduct(productId)
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  // Сбрасываем подпись «Добавлено», когда меняется количество или товар.
  useEffect(() => {
    setAdded(false)
  }, [qty, productId])

  const related = useMemo(() => {
    if (!product) return []
    return products
      .filter((item) => item.category === product.category && item.id !== product.id)
      .slice(0, 3)
  }, [product])

  if (!product) {
    return <NotFoundPage title="Товар не найден" text="Возможно, он больше не продаётся." />
  }

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  const handleAdd = () => {
    addItem(product.id, qty)
    setAdded(true)
  }

  return (
    <div className="container">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Каталог</Link>
        <span aria-hidden="true">/</span>
        <span>{product.category}</span>
        <span aria-hidden="true">/</span>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <section className="product">
        <div className="product__media">
          <ProductImage product={product} className="product-image--hero" emojiSize={120} />
          {discount > 0 && <span className="badge badge--sale">−{discount}%</span>}
        </div>

        <div className="product__info">
          <span className="card__category">{product.category}</span>
          <h1 className="product__title">{product.title}</h1>
          <Rating value={product.rating} reviews={product.reviews} />

          <div className="product__price">
            <span className="price__current price__current--lg">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="price__old">{formatPrice(product.oldPrice)}</span>}
            {discount > 0 && <span className="badge badge--soft">Выгода {discount}%</span>}
          </div>

          <p className="product__description">{product.description}</p>

          <ul className="features">
            {product.features.map((feature) => (
              <li key={feature} className="features__item">
                <span className="features__check" aria-hidden="true">
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="product__buy">
            <QuantityStepper value={qty} onChange={setQty} />
            <button type="button" className={`btn btn--primary${added ? ' btn--success' : ''}`} onClick={handleAdd}>
              {added ? 'Добавлено в корзину ✓' : `В корзину · ${formatPrice(product.price * qty)}`}
            </button>
            <Link to="/cart" className="btn btn--ghost">
              Перейти в корзину
            </Link>
          </div>

          <ul className="perks">
            <li className="perks__item">
              <span aria-hidden="true">🚚</span> Доставка завтра, бесплатно от 5 000 ₽
            </li>
            <li className="perks__item">
              <span aria-hidden="true">↩️</span> Возврат 30 дней без объяснения причин
            </li>
            <li className="perks__item">
              <span aria-hidden="true">🛡️</span> Гарантия производителя 2 года
            </li>
          </ul>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related">
          <h2 className="section-title">Похожие товары</h2>
          <div className="grid grid--three">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
