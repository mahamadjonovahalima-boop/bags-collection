import { Link } from 'react-router-dom';
import './ProductCard.css';

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
        {!product.inStock && <span className="sold-out">Нет в наличии</span>}
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.title}</h3>
        <p className="product-color">Цвет: {product.color}</p>
        <p className="product-rating"
          style={{ color: product.rating > 4.5 ? 'green' : 'orange' }}>
          ★ {product.rating}
        </p>
        <p className="product-price">{product.price.toLocaleString('ru-RU')} сом</p>
      </div>
    </Link>
  );
}

export default ProductCard;
