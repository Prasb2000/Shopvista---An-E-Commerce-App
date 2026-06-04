import { useState, useMemo } from 'react';
import { useProducts, useCategories } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';

function SkeletonGrid() {
  return (
    <div className="loading-grid">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton sk-img" />
          <div className="skeleton sk-line" style={{ marginTop: '1rem' }} />
          <div className="skeleton sk-line short" />
          <div className="skeleton sk-line price" />
          <div style={{ height: '1.5rem' }} />
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const { products, loading, error } = useProducts(activeCategory);
  const categories = useCategories();

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(q));
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    return list;
  }, [products, search, sort]);

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-inner">
          <p className="hero-eyebrow">New Season — Summer 2025</p>
          <h1>Crafted for the<br />Discerning Few</h1>
          <p>Curated collections of electronics, fashion & home goods — all in one beautifully simple shop.</p>
          <a href="#products" className="hero-cta">Explore Collection ↓</a>
        </div>
      </section>

      {/* PRODUCTS */}
      <div className="container" id="products">
        {/* Category Filters */}
        <div className="filters-bar">
          <span className="filter-label">Filter:</span>
          <button className={`filter-btn ${activeCategory === '' ? 'active' : ''}`} onClick={() => setActiveCategory('')}>All</button>
          {categories.map(cat => (
            <button key={cat} className={`filter-btn ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>

        {/* Search + Sort Toolbar */}
        <div className="toolbar">
          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {!loading && <span className="results-count">{filtered.length} products</span>}
            <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {loading ? <SkeletonGrid /> : error ? (
          <p style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>Failed to load products. Please try again.</p>
        ) : (
          <div className="product-grid">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div>
              <div className="footer-brand">Shop<span>Vista</span></div>
              <p className="footer-note">A modern e-commerce UI built with React, Redux, and the FakeStore API. Showcasing component architecture, API integration, and responsive design.</p>
            </div>
            <div className="footer-links">
              <h4>Tech Stack</h4>
              <ul>
                <li>React 18 + Vite</li>
                <li>Redux Toolkit</li>
                <li>React Router</li>
                <li>Axios + REST API</li>
                <li>CSS3 + Custom Properties</li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Features</h4>
              <ul>
                <li>Dynamic Category Filtering</li>
                <li>Live Search</li>
                <li>Sort by Price / Rating</li>
                <li>Cart with Persistence</li>
                <li>Responsive Design</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            © 2025 ShopVista — Built by Prasanna S Badgandi
          </div>
        </div>
      </footer>
    </main>
  );
}
