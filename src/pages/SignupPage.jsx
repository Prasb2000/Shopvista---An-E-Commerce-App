import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { signup, clearError } from '../store/authSlice';
import '../styles/auth.css';

export default function SignupPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, isAuthenticated } = useSelector(s => s.auth);

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
    return () => dispatch(clearError());
  }, [isAuthenticated]);

  const validate = () => ({
    name: !form.name.trim() ? 'Full name is required' : form.name.trim().length < 2 ? 'Name too short' : '',
    email: !form.email ? 'Email is required' : !/\S+@\S+\.\S+/.test(form.email) ? 'Invalid email address' : '',
    password: !form.password ? 'Password is required' : form.password.length < 6 ? 'Min 6 characters' : '',
    confirm: !form.confirm ? 'Please confirm your password' : form.confirm !== form.password ? 'Passwords do not match' : '',
  });

  const errors = validate();
  const isValid = !Object.values(errors).some(Boolean);

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6) s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][strength];
  const strengthColor = ['', '#e53935', '#fb8c00', '#fdd835', '#43a047', '#00897b'][strength];

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    dispatch(clearError());
  };
  const handleBlur = e => setTouched({ ...touched, [e.target.name]: true });

  const handleSubmit = e => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true, confirm: true });
    if (isValid) dispatch(signup({ name: form.name.trim(), email: form.email, password: form.password }));
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">Shop<span>Vista</span></div>
        <h1>Join the<br />community.</h1>
        <p>Create your account and start exploring curated collections today.</p>
        <div className="auth-feature-list">
          <div className="auth-feature">✦ Free account, always</div>
          <div className="auth-feature">✦ Personalized recommendations</div>
          <div className="auth-feature">✦ Early access to new arrivals</div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-header">
            <h2>Create Account</h2>
            <p>Already have an account? <Link to="/login" className="auth-link">Sign in</Link></p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className={`form-group ${touched.name && errors.name ? 'has-error' : touched.name && !errors.name ? 'has-success' : ''}`}>
              <label>Full Name</label>
              <div className="input-wrap">
                <span className="input-icon">👤</span>
                <input
                  type="text" name="name"
                  placeholder="Prasanna Badgandi"
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="name"
                />
                {touched.name && !errors.name && <span className="input-check">✓</span>}
              </div>
              {touched.name && errors.name && <span className="field-error">{errors.name}</span>}
            </div>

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
                  placeholder="Min 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="new-password"
                />
                <button type="button" className="toggle-pass" onClick={() => setShowPass(!showPass)}>
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
              {form.password && (
                <div className="strength-bar">
                  <div className="strength-track">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className="strength-seg" style={{ background: i <= strength ? strengthColor : '#e8e8e3' }} />
                    ))}
                  </div>
                  <span className="strength-label" style={{ color: strengthColor }}>{strengthLabel}</span>
                </div>
              )}
              {touched.password && errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            <div className={`form-group ${touched.confirm && errors.confirm ? 'has-error' : touched.confirm && !errors.confirm ? 'has-success' : ''}`}>
              <label>Confirm Password</label>
              <div className="input-wrap">
                <span className="input-icon">🔒</span>
                <input
                  type={showPass ? 'text' : 'password'} name="confirm"
                  placeholder="Repeat your password"
                  value={form.confirm}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="new-password"
                />
                {touched.confirm && !errors.confirm && <span className="input-check">✓</span>}
              </div>
              {touched.confirm && errors.confirm && <span className="field-error">{errors.confirm}</span>}
            </div>

            {error && <div className="auth-error">⚠ {error}</div>}

            <button type="submit" className="auth-submit-btn">Create Account →</button>
          </form>
        </div>
      </div>
    </div>
  );
}
