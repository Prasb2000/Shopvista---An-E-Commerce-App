import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

function Stars({ rating }) {
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ opacity: i <= Math.round(rating) ? 1 : 0.25 }}>★</span>
      ))}
    </span>
  );
}

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    dispatch(addToCart({ id: product.id, title: product.title, price: product.price, image: product.image }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const isNew = product.id % 5 === 0;

  return (
    <div className="product-card">
      <div className="product-img-wrap">
        {isNew && <span className="product-badge">New</span>}
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <div className="product-name">{product.title}</div>
        {product.rating && (
          <div className="product-rating">
            <Stars rating={product.rating.rate} />
            <span className="rating-count">({product.rating.count})</span>
          </div>
        )}
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button className={`add-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
            {added ? '✓ Added' : '+ Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
