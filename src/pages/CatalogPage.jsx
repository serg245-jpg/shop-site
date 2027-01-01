import { useMemo, useState } from 'react'
import { categories, products } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import { plural } from '../utils/format.js'

const SORT_OPTIONS = [
  { value: 'popular', label: 'Сначала популярные' },
  { value: 'rating', label: 'По рейтингу' },
  { value: 'price-asc', label: 'Сначала дешёвые' },
  { value: 'price-desc', label: 'Сначала дорогие' },
]

const ALL_CATEGORIES = 'Все'

export default function CatalogPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(ALL_CATEGORIES)
  const [sort, setSort] = useState('popular')
  const [onlySale, setOnlySale] = useState(false)

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    const filtered = products.filter((product) => {
      const haystack = `${product.title} ${product.short} ${product.category}`.toLowerCase()
      const matchesQuery = normalizedQuery ? haystack.includes(normalizedQuery) : true
      const matchesCategory = category === ALL_CATEGORIES || product.category === category
      const matchesSale = onlySale ? Boolean(product.oldPrice) : true
      return matchesQuery && matchesCategory && matchesSale
    })

    const sorted = [...filtered]
    switch (sort) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      default:
        sorted.sort((a, b) => b.reviews - a.reviews)
    }
    return sorted
  }, [query, category, sort, onlySale])

  const resetFilters = () => {
    setQuery('')
    setCategory(ALL_CATEGORIES)
    setSort('popular')
    setOnlySale(false)
  }

  return (
    <div className="container">
      <section className="hero">
        <div className="hero__content">
          <span className="hero__label">Бесплатная доставка от 5 000 ₽</span>
          <h1 className="hero__title">Полезные вещи для дома, работы и спорта</h1>
          <p className="hero__text">
            12 отобранных товаров, честные отзывы и возврат в течение 30 дней. Соберите заказ за пару
            минут — оформление занимает меньше времени, чем заваривание кофе.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#catalog">
              Смотреть каталог
            </a>
            <a className="btn btn--ghost" href="#how-it-works">
              Как это работает
            </a>
          </div>
        </div>
        <ul className="hero__stats">
          <li>
            <strong>12</strong>
            <span>товаров в наличии</span>
          </li>
          <li>
            <strong>4.5</strong>
            <span>средний рейтинг</span>
          </li>
          <li>
            <strong>30 дней</strong>
            <span>на возврат</span>
          </li>
        </ul>
      </section>

      <section className="catalog" id="catalog">
        <div className="catalog__head">
          <h2 className="section-title">Каталог</h2>
          <p className="catalog__count">
            {visibleProducts.length} {plural(visibleProducts.length, ['товар', 'товара', 'товаров'])}
          </p>
        </div>

        <div className="toolbar">
          <label className="field field--search">
            <span className="field__label">Поиск</span>
            <input
              type="search"
              className="input"
              placeholder="Наушники, лампа, рюкзак…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <label className="field">
            <span className="field__label">Сортировка</span>
            <select className="input" value={sort} onChange={(event) => setSort(event.target.value)}>
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="checkbox">
            <input
              type="checkbox"
              checked={onlySale}
              onChange={(event) => setOnlySale(event.target.checked)}
            />
            <span>Только со скидкой</span>
          </label>
        </div>

        <div className="chips" role="group" aria-label="Категории">
          {[ALL_CATEGORIES, ...categories].map((item) => (
            <button
              key={item}
              type="button"
              className={`chip${category === item ? ' chip--active' : ''}`}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>

        {visibleProducts.length > 0 ? (
          <div className="grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p className="empty__emoji" aria-hidden="true">
              🔍
            </p>
            <p className="empty__title">Ничего не нашлось</p>
            <p className="empty__text">Попробуйте изменить запрос или сбросить фильтры.</p>
            <button type="button" className="btn btn--primary" onClick={resetFilters}>
              Сбросить фильтры
            </button>
          </div>
        )}

      </section>

      <section className="steps" id="how-it-works">
        <h2 className="section-title">Как это работает</h2>
        <ol className="steps__list">
          <li className="step">
            <span className="step__num">1</span>
            <h3 className="step__title">Выберите товар</h3>
            <p className="step__text">
              Поиск, категории и сортировка помогают найти нужную вещь за пару секунд.
            </p>
          </li>
          <li className="step">
            <span className="step__num">2</span>
            <h3 className="step__title">Добавьте в корзину</h3>
            <p className="step__text">
              Корзина хранится в браузере, поэтому заказ не потеряется после перезагрузки страницы.
            </p>
          </li>
          <li className="step">
            <span className="step__num">3</span>
            <h3 className="step__title">Оформите заказ</h3>
            <p className="step__text">
              Заполните форму доставки и получите номер заказа. Доставка бесплатна от 5 000 ₽.
            </p>
          </li>
        </ol>
      </section>

    </div>
  )
}
