import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:3001/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(error => console.error(error))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="loading">Загрузка...</p>;

  if (!product) return <h2>Товар не найден</h2>;

  return (
    <div className="details-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Назад в каталог
      </button>

      <div className="details-card">
        <img src={product.image} alt={product.title} />
        <div className="details-info">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.title}</h1>
          <p>Цвет: {product.color}</p>
          <p>Рейтинг: ★ {product.rating}</p>
          <h2>{product.price.toLocaleString('ru-RU')} сом</h2>
          <p>{product.description}</p>
          <p style={{ color: product.inStock ? 'green' : 'red' }}>
            {product.inStock ? 'В наличии' : 'Нет в наличии'}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
