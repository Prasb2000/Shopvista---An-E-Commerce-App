import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { removeFromCart, updateQty } from '../store/cartSlice';
import '../styles/checkout.css';

const STEPS = ['Bag', 'Shipping', 'Payment', 'Confirmation'];

function StepIndicator({ current }) {
  return (
    <div className="step-indicator">
      {STEPS.map((s, i) => (
        <div key={s} className="step-wrap">
          <div className={`step-dot ${i < current ? 'done' : i === current ? 'active' : ''}`}>
            {i < current ? '✓' : i + 1}
          </div>
          <span className={`step-label ${i === current ? 'active' : ''}`}>{s}</span>
          {i < STEPS.length - 1 && <div className={`step-line ${i < current ? 'done' : ''}`} />}
        </div>
      ))}
    </div>
  );
}

function BagStep({ items, onNext, dispatch }) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  if (items.length === 0) return (
    <div className="empty-bag">
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛍️</div>
      <h3>Your bag is empty</h3>
      <Link to="/" className="co-btn">Continue Shopping</Link>
    </div>
  );
  return (
    <div className="step-content">
      <h2 className="step-title">Your Bag <span>({items.reduce((s,i)=>s+i.qty,0)} items)</span></h2>
      <div className="bag-items">
        {items.map(item => (
          <div key={item.id} className="bag-item">
            <div className="bag-item-img"><img src={item.image} alt={item.title} /></div>
            <div className="bag-item-info">
              <p className="bag-item-name">{item.title}</p>
              <p className="bag-item-price">${(item.price * item.qty).toFixed(2)}</p>
              <div className="bag-item-actions">
                <button className="qty-ctrl" onClick={() => item.qty > 1 ? dispatch(updateQty({ id: item.id, qty: item.qty - 1 })) : dispatch(removeFromCart(item.id))}>−</button>
                <span>{item.qty}</span>
                <button className="qty-ctrl" onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}>+</button>
                <button className="remove-item" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
              </div>
            </div>
            <div className="bag-item-unit">${item.price.toFixed(2)} each</div>
          </div>
        ))}
      </div>
      <div className="step-footer">
        <div className="subtotal-row"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div>
        <button className="co-btn" onClick={onNext}>Proceed to Shipping →</button>
        <Link to="/" className="co-back-link">← Continue Shopping</Link>
      </div>
    </div>
  );
}

function ShippingStep({ data, setData, onNext, onBack }) {
  const [touched, setTouched] = useState({});

  const validate = () => ({
    fullName: !data.fullName.trim() ? 'Full name is required' : '',
    email: !data.email ? 'Email is required' : !/\S+@\S+\.\S+/.test(data.email) ? 'Invalid email' : '',
    phone: !data.phone ? 'Phone is required' : !/^\d{10}$/.test(data.phone.replace(/\s/g, '')) ? 'Enter valid 10-digit number' : '',
    address: !data.address.trim() ? 'Address is required' : '',
    city: !data.city.trim() ? 'City is required' : '',
    state: !data.state.trim() ? 'State is required' : '',
    pincode: !data.pincode ? 'Pincode is required' : !/^\d{6}$/.test(data.pincode) ? 'Enter valid 6-digit pincode' : '',
  });

  const errors = validate();
  const isValid = !Object.values(errors).some(Boolean);

  const handleChange = e => setData({ ...data, [e.target.name]: e.target.value });
  const handleBlur = e => setTouched({ ...touched, [e.target.name]: true });

  const handleNext = () => {
    setTouched(Object.fromEntries(Object.keys(errors).map(k => [k, true])));
    if (isValid) onNext();
  };

  const field = (name, label, placeholder, type = 'text') => (
    <div className={`co-field ${touched[name] && errors[name] ? 'error' : touched[name] && !errors[name] ? 'success' : ''}`}>
      <label>{label}</label>
      <input type={type} name={name} placeholder={placeholder}
        value={data[name]} onChange={handleChange} onBlur={handleBlur} />
      {touched[name] && errors[name] && <span className="co-field-error">{errors[name]}</span>}
    </div>
  );

  return (
    <div className="step-content">
      <h2 className="step-title">Shipping Address</h2>
      <div className="shipping-form">
        <div className="form-row">{field('fullName', 'Full Name', 'Prasanna Badgandi')}{field('email', 'Email', 'you@example.com', 'email')}</div>
        {field('phone', 'Phone Number', '9876543210', 'tel')}
        {field('address', 'Street Address', '123 MG Road, Apt 4B')}
        <div className="form-row">{field('city', 'City', 'Bangalore')}{field('state', 'State', 'Karnataka')}</div>
        <div className="form-row">{field('pincode', 'Pincode', '560001')}{field('country', 'Country', 'India')}</div>

        <div className="shipping-options">
          <p className="shipping-options-title">Delivery Method</p>
          {[
            { id: 'standard', label: 'Standard Delivery', sub: '5–7 business days', price: 'FREE' },
            { id: 'express', label: 'Express Delivery', sub: '2–3 business days', price: '₹99' },
            { id: 'overnight', label: 'Overnight Delivery', sub: 'Next business day', price: '₹249' },
          ].map(opt => (
            <label key={opt.id} className={`shipping-opt ${data.shipping === opt.id ? 'selected' : ''}`}>
              <input type="radio" name="shipping" value={opt.id}
                checked={data.shipping === opt.id}
                onChange={handleChange} />
              <div className="shipping-opt-info">
                <strong>{opt.label}</strong>
                <span>{opt.sub}</span>
              </div>
              <span className="shipping-opt-price">{opt.price}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="step-footer">
        <button className="co-btn" onClick={handleNext}>Continue to Payment →</button>
        <button className="co-back-link" onClick={onBack}>← Back to Bag</button>
      </div>
    </div>
  );
}

function PaymentStep({ shipping, items, onNext, onBack }) {
  const [method, setMethod] = useState('card');
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [touched, setTouched] = useState({});
  const [placing, setPlacing] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shippingCost = { standard: 0, express: 99, overnight: 249 }[shipping.shipping] || 0;
  const tax = subtotal * 0.18;
  const total = subtotal + shippingCost + tax;

  const formatCard = v => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = v => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length >= 2 ? d.slice(0,2) + '/' + d.slice(2) : d; };

  const validateCard = () => ({
    number: card.number.replace(/\s/g, '').length < 16 ? 'Enter valid 16-digit card number' : '',
    name: !card.name.trim() ? 'Cardholder name is required' : '',
    expiry: card.expiry.length < 5 ? 'Enter valid expiry (MM/YY)' : '',
    cvv: card.cvv.length < 3 ? 'Enter valid CVV' : '',
  });

  const cardErrors = validateCard();
  const cardValid = !Object.values(cardErrors).some(Boolean);

  const handlePlace = () => {
    if (method === 'card') {
      setTouched({ number: true, name: true, expiry: true, cvv: true });
      if (!cardValid) return;
    }
    setPlacing(true);
    setTimeout(() => { setPlacing(false); onNext(); }, 1800);
  };

  return (
    <div className="step-content payment-step">
      <div className="payment-left">
        <h2 className="step-title">Payment</h2>

        <div className="payment-methods">
          {[
            { id: 'card', icon: '💳', label: 'Credit / Debit Card' },
            { id: 'upi', icon: '📱', label: 'UPI' },
            { id: 'cod', icon: '💵', label: 'Cash on Delivery' },
          ].map(m => (
            <button key={m.id} className={`pay-method-btn ${method === m.id ? 'active' : ''}`} onClick={() => setMethod(m.id)}>
              <span>{m.icon}</span> {m.label}
            </button>
          ))}
        </div>

        {method === 'card' && (
          <div className="card-form">
            <div className={`co-field ${touched.number && cardErrors.number ? 'error' : touched.number && !cardErrors.number ? 'success' : ''}`}>
              <label>Card Number</label>
              <input placeholder="1234 5678 9012 3456" value={card.number}
                onChange={e => setCard({ ...card, number: formatCard(e.target.value) })}
                onBlur={() => setTouched({ ...touched, number: true })} />
              {touched.number && cardErrors.number && <span className="co-field-error">{cardErrors.number}</span>}
            </div>
            <div className={`co-field ${touched.name && cardErrors.name ? 'error' : touched.name && !cardErrors.name ? 'success' : ''}`}>
              <label>Cardholder Name</label>
              <input placeholder="PRASANNA BADGANDI" value={card.name}
                onChange={e => setCard({ ...card, name: e.target.value.toUpperCase() })}
                onBlur={() => setTouched({ ...touched, name: true })} />
              {touched.name && cardErrors.name && <span className="co-field-error">{cardErrors.name}</span>}
            </div>
            <div className="form-row">
              <div className={`co-field ${touched.expiry && cardErrors.expiry ? 'error' : touched.expiry && !cardErrors.expiry ? 'success' : ''}`}>
                <label>Expiry</label>
                <input placeholder="MM/YY" value={card.expiry}
                  onChange={e => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                  onBlur={() => setTouched({ ...touched, expiry: true })} />
                {touched.expiry && cardErrors.expiry && <span className="co-field-error">{cardErrors.expiry}</span>}
              </div>
              <div className={`co-field ${touched.cvv && cardErrors.cvv ? 'error' : touched.cvv && !cardErrors.cvv ? 'success' : ''}`}>
                <label>CVV</label>
                <input placeholder="•••" maxLength={4} value={card.cvv}
                  onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g,'') })}
                  onBlur={() => setTouched({ ...touched, cvv: true })} />
                {touched.cvv && cardErrors.cvv && <span className="co-field-error">{cardErrors.cvv}</span>}
              </div>
            </div>
          </div>
        )}
        {method === 'upi' && (
          <div className="upi-form">
            <div className="co-field">
              <label>UPI ID</label>
              <input placeholder="yourname@upi" />
            </div>
            <p className="upi-note">📲 A payment request will be sent to your UPI app</p>
          </div>
        )}
        {method === 'cod' && (
          <div className="cod-note">
            <span>💵</span>
            <div>
              <strong>Cash on Delivery</strong>
              <p>Pay when your order arrives. ₹25 COD convenience fee applies.</p>
            </div>
          </div>
        )}

        <div className="step-footer">
          <button className="co-btn" onClick={handlePlace} disabled={placing}>
            {placing ? <span className="placing-spinner">⏳ Placing Order...</span> : `Place Order • $${total.toFixed(2)}`}
          </button>
          <button className="co-back-link" onClick={onBack}>← Back to Shipping</button>
        </div>
      </div>

      <div className="order-summary">
        <h3>Order Summary</h3>
        <div className="summary-items">
          {items.map(item => (
            <div key={item.id} className="summary-item">
              <img src={item.image} alt={item.title} />
              <div className="summary-item-info">
                <p>{item.title}</p>
                <span>Qty: {item.qty}</span>
              </div>
              <strong>${(item.price * item.qty).toFixed(2)}</strong>
            </div>
          ))}
        </div>
        <div className="summary-address">
          <p className="summary-section-label">📍 Delivering to</p>
          <p>{shipping.fullName}</p>
          <p>{shipping.address}, {shipping.city}</p>
          <p>{shipping.state} - {shipping.pincode}</p>
        </div>
        <div className="summary-totals">
          <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}</span></div>
          <div className="summary-row"><span>GST (18%)</span><span>${tax.toFixed(2)}</span></div>
          <div className="summary-row total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
        </div>
      </div>
    </div>
  );
}

function ConfirmationStep({ shipping, items }) {
  const navigate = useNavigate();
  const orderId = '#ORD-' + Math.floor(1000 + Math.random() * 9000);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="confirmation">
      <div className="confirm-icon">✅</div>
      <h2>Order Placed!</h2>
      <p className="confirm-sub">Thank you, <strong>{shipping.fullName.split(' ')[0]}</strong>! Your order has been confirmed.</p>
      <div className="confirm-id">Order ID: <strong>{orderId}</strong></div>
      <p className="confirm-email">A confirmation has been sent to <strong>{shipping.email}</strong></p>

      <div className="confirm-items">
        {items.map(item => (
          <div key={item.id} className="confirm-item">
            <img src={item.image} alt={item.title} />
            <span>{item.title} × {item.qty}</span>
            <strong>${(item.price * item.qty).toFixed(2)}</strong>
          </div>
        ))}
        <div className="confirm-total">
          <span>Total Paid</span>
          <strong>${(subtotal * 1.18).toFixed(2)}</strong>
        </div>
      </div>

      <div className="confirm-address">
        <p>📦 Delivering to: {shipping.address}, {shipping.city}, {shipping.state} - {shipping.pincode}</p>
        <p>🚚 Estimated delivery: <strong>5–7 business days</strong></p>
      </div>

      <div className="confirm-actions">
        <button className="co-btn" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
        <button className="co-btn secondary" onClick={() => navigate('/')}>Continue Shopping</button>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector(s => s.auth);
  const items = useSelector(s => s.cart.items);

  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({
    fullName: '', email: '', phone: '', address: '',
    city: '', state: '', pincode: '', country: 'India', shipping: 'standard'
  });

  if (!isAuthenticated) { navigate('/login'); return null; }

  // On confirmation, clear cart
  const handlePaymentNext = () => {
    items.forEach(item => dispatch(removeFromCart(item.id)));
    setStep(3);
  };

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <Link to="/" className="co-logo">Shop<span>Vista</span></Link>
        <StepIndicator current={step} />
        <div style={{ width: 120 }} />
      </div>

      <div className="checkout-body">
        {step === 0 && <BagStep items={items} onNext={() => setStep(1)} dispatch={dispatch} />}
        {step === 1 && <ShippingStep data={shipping} setData={setShipping} onNext={() => setStep(2)} onBack={() => setStep(0)} />}
        {step === 2 && <PaymentStep shipping={shipping} items={items} onNext={handlePaymentNext} onBack={() => setStep(1)} />}
        {step === 3 && <ConfirmationStep shipping={shipping} items={items} />}
      </div>
    </div>
  );
}
