import { Link } from 'react-router-dom'

export default function NotFoundPage({
  title = 'Страница не найдена',
  text = 'Возможно, ссылка устарела или в адресе есть опечатка.',
}) {
  return (
    <div className="container">
      <div className="empty empty--page">
        <p className="empty__emoji" aria-hidden="true">
          🧭
        </p>
        <p className="empty__title">{title}</p>
        <p className="empty__text">{text}</p>
        <Link to="/" className="btn btn--primary">
          На главную
        </Link>
      </div>
    </div>
  )
}
