/**
 * Плейсхолдер изображения товара: градиент + эмодзи.
 * Так витрина не зависит от внешних картинок и работает офлайн.
 */
export default function ProductImage({ product, className = '', emojiSize = 56 }) {
  return (
    <div
      className={`product-image ${className}`.trim()}
      style={{ backgroundImage: `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})` }}
      aria-hidden="true"
    >
      <span className="product-image__emoji" style={{ fontSize: `${emojiSize}px` }}>
        {product.emoji}
      </span>
    </div>
  )
}
