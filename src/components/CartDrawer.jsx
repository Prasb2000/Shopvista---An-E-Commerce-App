import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { closeCart, removeFromCart, updateQty } from '../store/cartSlice';

export default function CartDrawer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, isOpen } = useSelector(s => s.cart);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  if (!isOpen) return null;

  const handleCheckout = () => {
    dispatch(closeCart());
    navigate('/checkout');
  };

  return (
    <>
      <div className="cart-overlay" onClick={() => dispatch(closeCart())} />
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>Your Bag ({items.reduce((s,i) => s+i.qty, 0)})</h2>
          <button className="close-btn" onClick={() => dispatch(closeCart())}>✕</button>
        </div>
        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛍️</div>
              <p>Your bag is empty</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.title}</div>
                  <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                  <div className="cart-item-actions">
                    <button className="qty-btn" onClick={() => item.qty > 1 ? dispatch(updateQty({ id: item.id, qty: item.qty - 1 })) : dispatch(removeFromCart(item.id))}>−</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}>+</button>
                    <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id))}>🗑</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <strong>${total.toFixed(2)}</strong>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
