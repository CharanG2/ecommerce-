import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI } from '../services/api';
import ProductList from '../components/products/ProductList';
import ProductFilter from '../components/products/ProductFilter';
import { useApp } from '../context/AppContext';
import '../styles/pages/Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  
  const {
    searchTerm,
    categoryFilter,
    sortBy,
    priceRange
  } = useApp();

  useEffect(() => {
    loadProducts();
  }, [searchTerm, categoryFilter, sortBy, priceRange]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const filters = {
        search: searchTerm,
        category: categoryFilter,
        sortBy,
        minPrice: priceRange.min,
        maxPrice: priceRange.max
      };

      // Remove empty filters
      Object.keys(filters).forEach(key => {
        if (!filters[key]) delete filters[key];
      });

      const response = await productAPI.getAll(filters);
      setProducts(response.data.data);
    } catch (error) {
      setError('Failed to load products');
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>Our Products</h1>
          <p>Discover our wide range of quality products</p>
        </div>

        <div className="products-layout">
          {/* Sidebar Filters */}
          <aside className="filters-sidebar">
            <ProductFilter />
          </aside>

          {/* Main Content */}
          <main className="products-main">
            <div className="products-header">
              <div className="results-info">
                <p>Showing {products.length} products</p>
                {searchTerm && (
                  <span className="search-term">
                    for "{searchTerm}"
                  </span>
                )}
              </div>
              
              <div className="view-controls">
                <button className="view-btn active">
                  <i className="fas fa-th"></i>
                </button>
                <button className="view-btn">
                  <i className="fas fa-list"></i>
                </button>
              </div>
            </div>

            <ProductList 
              products={products}
              loading={loading}
              error={error}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;