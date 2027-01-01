import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/format.js'
import OrderSummary from '../components/OrderSummary.jsx'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  city: '',
  address: '',
  comment: '',
  payment: 'card',
}

function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Укажите имя (минимум 2 символа)'
  if (form.phone.replace(/\D/g, '').length < 10) errors.phone = 'Укажите телефон (минимум 10 цифр)'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Проверьте адрес почты'
  if (form.city.trim().length < 2) errors.city = 'Укажите город'
  if (form.address.trim().length < 5) errors.address = 'Укажите улицу, дом и квартиру'
  return errors
}

function Field({ label, name, value, onChange, error, type = 'text', placeholder, autoComplete }) {
  return (
    <label className={`field${error ? ' field--error' : ''}`}>
      <span className="field__label">{label}</span>
      <input
        className="input"
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
      />
      {error && <span className="field__error">{error}</span>}
    </label>
  )
}

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setOrder({
      number: `CS-${Math.floor(100000 + Math.random() * 900000)}`,
      total,
      email: form.email.trim(),
    })
    clearCart()
  }

  if (order) {
    return (
      <div className="container">
        <div className="success">
          <p className="success__emoji" aria-hidden="true">
            🎉
          </p>
          <h1 className="success__title">Заказ оформлен</h1>
          <p className="success__text">
            Номер заказа <strong>{order.number}</strong>. Мы отправили подтверждение на{' '}
            <strong>{order.email}</strong> — курьер позвонит за час до доставки.
          </p>
          <p className="success__total">Сумма заказа: {formatPrice(order.total)}</p>
          <div className="success__actions">
            <Link to="/" className="btn btn--primary">
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty empty--page">
          <p className="empty__emoji" aria-hidden="true">
            🧾
          </p>
          <p className="empty__title">Нечего оформлять</p>
          <p className="empty__text">Сначала добавьте товары в корзину.</p>
          <Link to="/" className="btn btn--primary">
            В каталог
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <header className="page-head">
        <div>
          <h1 className="page-title">Оформление заказа</h1>
          <p className="page-subtitle">Заполните контактные данные и адрес доставки</p>
        </div>
        <Link to="/cart" className="link-button">
          Вернуться в корзину
        </Link>
      </header>

      <div className="checkout-layout">
        <form className="form" onSubmit={handleSubmit} noValidate>
          <fieldset className="form__group">
            <legend className="form__legend">Получатель</legend>
            <Field
              label="Имя и фамилия"
              name="name"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="Анна Иванова"
              autoComplete="name"
            />
            <Field
              label="Телефон"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              error={errors.phone}
              placeholder="+7 900 000-00-00"
              autoComplete="tel"
            />
            <Field
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="anna@example.com"
              autoComplete="email"
            />
          </fieldset>

          <fieldset className="form__group">
            <legend className="form__legend">Доставка</legend>
            <Field
              label="Город"
              name="city"
              value={form.city}
              onChange={handleChange}
              error={errors.city}
              placeholder="Москва"
              autoComplete="address-level2"
            />
            <Field
              label="Адрес"
              name="address"
              value={form.address}
              onChange={handleChange}
              error={errors.address}
              placeholder="ул. Тверская, 1, кв. 10"
              autoComplete="street-address"
            />
            <label className="field">
              <span className="field__label">Комментарий курьеру (необязательно)</span>
              <textarea
                className="input input--textarea"
                name="comment"
                value={form.comment}
                onChange={handleChange}
                rows={3}
                placeholder="Позвонить за 30 минут"
              />
            </label>
          </fieldset>

          <fieldset className="form__group">
            <legend className="form__legend">Оплата</legend>
            <div className="radio-group">
              <label className="radio">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={form.payment === 'card'}
                  onChange={handleChange}
                />
                <span>Картой при получении</span>
              </label>
              <label className="radio">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={form.payment === 'cash'}
                  onChange={handleChange}
                />
                <span>Наличными курьеру</span>
              </label>
            </div>
          </fieldset>

          <button type="submit" className="btn btn--primary btn--block">
            Подтвердить заказ
          </button>

        </form>

        <OrderSummary>
          <p className="summary__hint">
            В заказе {items.length} {items.length === 1 ? 'позиция' : 'позиции'} на {formatPrice(total)}
          </p>
        </OrderSummary>
      </div>
    </div>
  )
}
