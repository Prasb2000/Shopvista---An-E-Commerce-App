import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { toggleCart } from '../store/cartSlice';
import { logout } from '../store/authSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(s => s.cart.items);
  const { user, isAuthenticated } = useSelector(s => s.auth);
  const totalQty = items.reduce((s, i) => s + i.qty, 0);

  const handleLogout = () => { dispatch(logout()); navigate('/login'); };
  const getInitials = name => name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to={isAuthenticated ? '/dashboard' : '/login'} className="navbar-logo">
          Shop<span>Vista</span>
        </Link>
        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <button className="cart-btn" onClick={() => dispatch(toggleCart())}>
                🛒 Cart
                {totalQty > 0 && <span className="cart-count">{totalQty}</span>}
              </button>
              <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 500, color: 'var(--mid)' }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'var(--accent)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>
                  {getInitials(user.name)}
                </div>
                {user.name.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} style={{ fontSize: '0.82rem', color: 'var(--muted)', fontFamily: 'var(--font-body)', cursor: 'pointer' }}>Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--mid)' }}>Sign In</Link>
              <Link to="/signup" className="cart-btn">Create Account</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
