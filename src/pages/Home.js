import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('Все');

  useEffect(() => {
    axios.get('http://localhost:3001/products')
      .then(res => setItems(res.data))
      .catch(error => console.error('Ошибка загрузки:', error))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['Все', ...new Set(items.map(item => item.category))];

  const filteredItems = category === 'Все'
    ? items
    : items.filter(item => item.category === category);

  return (
    <div className="site">
      <header className="header">
        <a href="/" className="logo">BAGÉ<span>.</span></a>
        <nav>
          <a href="#home">Главная</a>
          <a href="#catalog">Каталог</a>
          <a href="#about">О нас</a>
        </nav>
        <span className="header-note">YOUR STYLE, YOUR BAG</span>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">NEW COLLECTION 2026</p>
          <h1>Elegance in<br />every detail.</h1>
          <p>Сумки, которые рассказывают твою историю.</p>
          <a href="#catalog" className="hero-button">Смотреть коллекцию →</a>
        </div>
      </section>

      <main className="catalog" id="catalog">
        <div className="section-heading">
          <p className="eyebrow">OUR COLLECTION</p>
          <h2>Найди свою идеальную сумку</h2>
          <p>Стиль начинается с деталей.</p>
        </div>

        <div className="filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={category === cat ? 'filter active' : 'filter'}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="loading">Загрузка...</p>
        ) : filteredItems.length === 0 ? (
          <p>Товары не найдены.</p>
        ) : (
          <div className="products-grid">
            {filteredItems.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <footer id="about">
        <h2>BAGÉ.</h2>
        <p>The art of everyday style.</p>
        <p>© 2026 BAGÉ. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
