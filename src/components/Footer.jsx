import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand">Cline Store</p>
          <p className="footer__text">
            Демо-магазин на React + Vite. Товары и заказы вымышленные, оплата не подключена.
          </p>
        </div>

        <div className="footer__columns">
          <div>
            <p className="footer__title">Покупателям</p>
            <Link to="/" className="footer__link">
              Каталог
            </Link>
            <Link to="/cart" className="footer__link">
              Корзина
            </Link>
            <Link to="/checkout" className="footer__link">
              Оформление заказа
            </Link>
          </div>
          <div>
            <p className="footer__title">Доставка</p>
            <p className="footer__text">Бесплатно от 5 000 ₽</p>
            <p className="footer__text">По Москве — завтра</p>
            <p className="footer__text">По России — 2–5 дней</p>
          </div>
          <div>
            <p className="footer__title">Контакты</p>
            <p className="footer__text">8 800 000-00-00</p>
            <p className="footer__text">hello@cline.store</p>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Cline Store</span>
        <span>Сделано в учебных целях</span>
      </div>
    </footer>
  )
}
