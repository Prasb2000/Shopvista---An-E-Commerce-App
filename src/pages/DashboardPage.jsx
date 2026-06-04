import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { logout } from '../store/authSlice';
import { toggleCart } from '../store/cartSlice';
import '../styles/dashboard.css';

const STATS = [
  { icon: '🛍️', label: 'Orders Placed', value: '12' },
  { icon: '❤️', label: 'Wishlist Items', value: '5' },
  { icon: '⭐', label: 'Reviews Given', value: '8' },
  { icon: '🎁', label: 'Reward Points', value: '340' },
];

const RECENT_ORDERS = [
  { id: '#ORD-1041', item: 'Fjallraven Backpack', date: 'May 28, 2026', status: 'Delivered', amount: '$109.95' },
  { id: '#ORD-1038', item: 'Mens Cotton Jacket', date: 'May 15, 2026', status: 'Delivered', amount: '$55.99' },
  { id: '#ORD-1034', item: 'Samsung Galaxy A21s', date: 'Apr 30, 2025', status: 'Returned', amount: '$695.00' },
];

const STATUS_COLORS = {
  Delivered: { bg: '#e6f4ea', color: '#2d7d46' },
  Shipped: { bg: '#e8f0fe', color: '#1a6bad' },
  Pending: { bg: '#fff8e1', color: '#f9a825' },
  Returned: { bg: '#fce8e6', color: '#c62828' },
};

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);
  const cartItems = useSelector(s => s.cart.items);
  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const getInitials = name => name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">Shop<span>Vista</span></div>
        <div className="sidebar-avatar">
          <div className="avatar-circle">{getInitials(user.name)}</div>
          <div className="avatar-info">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <a className="nav-item active">🏠 Dashboard</a>
          <Link to="/" className="nav-item">🛒 Browse Shop</Link>
          <a className="nav-item">📦 My Orders</a>
          <a className="nav-item">❤️ Wishlist</a>
          <a className="nav-item">👤 Profile</a>
          <a className="nav-item">⚙️ Settings</a>
        </nav>
        <button className="sidebar-logout" onClick={handleLogout}>← Sign Out</button>
      </aside>

      {/* Main */}
      <main className="dash-main">
        {/* Top bar */}
        <header className="dash-topbar">
          <div>
            <p className="dash-greeting">{greeting()},</p>
            <h1 className="dash-username">{user.name.split(' ')[0]} 👋</h1>
          </div>
          <div className="dash-topbar-actions">
            <button className="dash-cart-btn" onClick={() => { navigate('/'); dispatch(toggleCart()); }}>
              🛒 Cart
              {cartItems.length > 0 && <span className="dash-cart-badge">{cartItems.reduce((s,i) => s+i.qty, 0)}</span>}
            </button>
          </div>
        </header>

        {/* Stats */}
        <section className="dash-stats">
          {STATS.map(s => (
            <div key={s.label} className="stat-card">
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </section>

        {/* Cart summary + CTA */}
        {cartItems.length > 0 && (
          <section className="cart-summary-banner">
            <div>
              <strong>You have {cartItems.reduce((s,i)=>s+i.qty,0)} item(s) in your cart</strong>
              <span> — Total: ${cartTotal.toFixed(2)}</span>
            </div>
            <Link to="/" className="view-cart-btn">View Cart →</Link>
          </section>
        )}

        <div className="dash-grid">
          {/* Recent Orders */}
          <section className="dash-card orders-card">
            <div className="dash-card-header">
              <h2>Recent Orders</h2>
              <a className="see-all">See all</a>
            </div>
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Item</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_ORDERS.map(o => (
                  <tr key={o.id}>
                    <td className="order-id">{o.id}</td>
                    <td>{o.item}</td>
                    <td className="order-date">{o.date}</td>
                    <td>
                      <span className="order-status" style={STATUS_COLORS[o.status]}>
                        {o.status}
                      </span>
                    </td>
                    <td className="order-amount">{o.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Quick Actions */}
          <section className="dash-card quick-card">
            <div className="dash-card-header"><h2>Quick Actions</h2></div>
            <div className="quick-actions">
              <Link to="/" className="quick-action-btn">🛍️ Browse Products</Link>
              <a className="quick-action-btn">📦 Track Order</a>
              <a className="quick-action-btn">↩️ Return Item</a>
              <a className="quick-action-btn">💬 Get Support</a>
            </div>

            <div className="dash-card-header" style={{ marginTop: '2rem' }}><h2>Account Details</h2></div>
            <div className="account-details">
              <div className="account-row"><span>Name</span><strong>{user.name}</strong></div>
              <div className="account-row"><span>Email</span><strong>{user.email}</strong></div>
              <div className="account-row"><span>Member Since</span><strong>{user.joined}</strong></div>
              <div className="account-row"><span>Account Type</span><strong>Standard</strong></div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
