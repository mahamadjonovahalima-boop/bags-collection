import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <Link to="/">Вернуться в каталог</Link>
    </div>
  );
}

export default NotFound;
