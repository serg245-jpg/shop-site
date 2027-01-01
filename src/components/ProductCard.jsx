import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import ProductImage from './ProductImage.jsx'
import Rating from './Rating.jsx'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const handleAdd = () => {
    addItem(product.id, 1)
    setAdded(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setAdded(false), 1400)
  }

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  return (
    <article className="card">
      <Link to={`/product/${product.id}`} className="card__media" aria-label={product.title}>
        <ProductImage product={product} className="product-image--card" />
        {discount > 0 && <span className="badge badge--sale">−{discount}%</span>}
      </Link>

      <div className="card__body">
        <span className="card__category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="card__title">
          {product.title}
        </Link>
        <p className="card__short">{product.short}</p>

        <Rating value={product.rating} reviews={product.reviews} />

        <div className="card__footer">
          <div className="price">
            <span className="price__current">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="price__old">{formatPrice(product.oldPrice)}</span>}
          </div>
          <button
            type="button"
            className={`btn btn--primary btn--sm${added ? ' btn--success' : ''}`}
            onClick={handleAdd}
          >
            {added ? 'Добавлено ✓' : 'В корзину'}
          </button>
        </div>
      </div>
    </article>
  )
}
