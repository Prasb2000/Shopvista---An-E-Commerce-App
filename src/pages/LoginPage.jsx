import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { login, clearError } from '../store/authSlice';
import '../styles/auth.css';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, isAuthenticated } = useSelector(s => s.auth);

  const [form, setForm] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
    return () => dispatch(clearError());
  }, [isAuthenticated]);

  const validate = () => ({
    email: !form.email ? 'Email is required' : !/\S+@\S+\.\S+/.test(form.email) ? 'Invalid email address' : '',
    password: !form.password ? 'Password is required' : form.password.length < 6 ? 'Min 6 characters' : '',
  });

  const errors = validate();
  const isValid = !Object.values(errors).some(Boolean);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    dispatch(clearError());
  };

  const handleBlur = e => setTouched({ ...touched, [e.target.name]: true });

  const handleSubmit = e => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (isValid) dispatch(login(form));
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">Shop<span>Vista</span></div>
        <h1>Welcome<br />back.</h1>
        <p>Your curated collection awaits. Sign in to continue shopping.</p>
        <div className="auth-feature-list">
          <div className="auth-feature">✦ Personalized dashboard</div>
          <div className="auth-feature">✦ Order history & tracking</div>
          <div className="auth-feature">✦ Saved cart across sessions</div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-header">
            <h2>Sign In</h2>
            <p>Don't have an account? <Link to="/signup" className="auth-link">Create one</Link></p>
          </div>

          {/* Demo hint */}
          <div className="demo-hint">
            <span>🔑</span>
            <span>Demo: <strong>prasanna@demo.com</strong> / <strong>demo123</strong></span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className={`form-group ${touched.email && errors.email ? 'has-error' : touched.email && !errors.email ? 'has-success' : ''}`}>
              <label>Email Address</label>
              <div className="input-wrap">
                <span className="input-icon">✉</span>
                <input
                  type="email" name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="email"
                />
                {touched.email && !errors.email && <span className="input-check">✓</span>}
              </div>
              {touched.email && errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className={`form-group ${touched.password && errors.password ? 'has-error' : touched.password && !errors.password ? 'has-success' : ''}`}>
              <label>Password</label>
              <div className="input-wrap">
                <span className="input-icon">🔒</span>
                <input
                  type={showPass ? 'text' : 'password'} name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="current-password"
                />
                <button type="button" className="toggle-pass" onClick={() => setShowPass(!showPass)}>
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
              {touched.password && errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            {error && <div className="auth-error">⚠ {error}</div>}

            <button type="submit" className="auth-submit-btn">
              Sign In →
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
