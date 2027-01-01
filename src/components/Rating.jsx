/** Звёздный рейтинг + число отзывов. */
export default function Rating({ value, reviews, className = '' }) {
  return (
    <div className={`rating ${className}`.trim()}>
      <span className="rating__stars" aria-hidden="true">
        ★
      </span>
      <span className="rating__value">{value.toFixed(1)}</span>
      {typeof reviews === 'number' && <span className="rating__reviews">({reviews} отз.)</span>}
    </div>
  )
}
