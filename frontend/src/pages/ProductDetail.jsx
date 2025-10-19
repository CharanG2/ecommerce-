import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import ProductDetail from '../components/products/ProductDetail';
import '../styles/pages/ProductDetail.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await productAPI.getById(id);
      setProduct(response.data.data);
    } catch (error) {
      setError('Product not found');
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (error && !loading) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="error-state">
            <i className="fas fa-exclamation-triangle"></i>
            <h2>Product Not Found</h2>
            <p>The product you're looking for doesn't exist or has been removed.</p>
            <button 
              onClick={() => navigate('/products')}
              className="btn btn-primary"
            >
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        <ProductDetail 
          product={product}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default ProductDetailPage;