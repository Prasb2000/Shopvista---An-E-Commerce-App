import { useState, useEffect } from 'react';
import axios from 'axios';

export function useProducts(category = '') {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    const url = category
      ? `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`
      : 'https://fakestoreapi.com/products';
    axios.get(url)
      .then(res => { setProducts(res.data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, [category]);

  return { products, loading, error };
}

export function useCategories() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    axios.get('https://fakestoreapi.com/products/categories')
      .then(res => setCategories(res.data))
      .catch(() => {});
  }, []);
  return categories;
}
