import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const navClass = ({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`

export default function Header() {
  const { count } = useCart()

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="brand" aria-label="Cline Store — на главную">
          <span className="brand__mark" aria-hidden="true">
            C
          </span>
          <span className="brand__text">
            Cline<span className="brand__accent">Store</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          <NavLink to="/" end className={navClass}>
            Каталог
          </NavLink>
          <NavLink to="/cart" className={navClass}>
            Корзина
          </NavLink>
        </nav>

        <Link to="/cart" className="cart-button" aria-label={`Корзина, товаров: ${count}`}>
          <span aria-hidden="true">🛒</span>
          <span className="cart-button__label">Корзина</span>
          {count > 0 && <span className="cart-button__badge">{count}</span>}
        </Link>
      </div>
    </header>
  )
}
