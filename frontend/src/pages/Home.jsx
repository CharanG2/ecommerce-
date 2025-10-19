import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import ProductCard from '../components/common/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import '../styles/pages/Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll({ limit: 8 });
      setFeaturedProducts(response.data.data);
    } catch (error) {
      setError('Failed to load featured products');
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to ShopEasy</h1>
            <p>Discover amazing products at great prices. Shop with confidence and convenience.</p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                Shop Now
              </Link>
              <Link to="/products?category=Electronics" className="btn btn-secondary">
                Browse Electronics
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <i className="fas fa-shopping-bag"></i>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Check out our most popular items</p>
            <Link to="/products" className="view-all">
              View All Products <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner text="Loading featured products..." />
          ) : error ? (
            <div className="error-state">
              <i className="fas fa-exclamation-triangle"></i>
              <p>{error}</p>
              <button onClick={loadFeaturedProducts} className="btn btn-primary">
                Try Again
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature">
              <i className="fas fa-shipping-fast"></i>
              <h3>Free Shipping</h3>
              <p>Free shipping on orders over $50</p>
            </div>
            <div className="feature">
              <i className="fas fa-shield-alt"></i>
              <h3>Secure Payment</h3>
              <p>Your payment information is safe with us</p>
            </div>
            <div className="feature">
              <i className="fas fa-undo"></i>
              <h3>Easy Returns</h3>
              <p>30-day return policy on all items</p>
            </div>
            <div className="feature">
              <i className="fas fa-headset"></i>
              <h3>24/7 Support</h3>
              <p>We're here to help you anytime</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;