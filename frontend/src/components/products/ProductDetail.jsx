import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import LoadingSpinner from '../common/LoadingSpinner';
import '../../styles/components/ProductDetail.css';

const ProductDetail = ({ product, loading }) => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (loading) {
    return <LoadingSpinner text="Loading product..." />;
  }

  if (!product) {
    return (
      <div className="error-state">
        <i className="fas fa-exclamation-triangle"></i>
        <h3>Product not found</h3>
        <p>The product you're looking for doesn't exist.</p>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock_quantity) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="product-detail">
      <div className="product-detail-content">
        {/* Product Image */}
        <div className="product-image-section">
          {product.image_url ? (
            <img 
              src={`http://localhost:5000${product.image_url}`} 
              alt={product.name}
              className="product-image"
            />
          ) : (
            <div className="no-image-large">
              <i className="fas fa-image"></i>
              <p>No image available</p>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="product-info-section">
          <h1 className="product-title">{product.name}</h1>
          <p className="product-category">Category: {product.category}</p>
          
          <div className="product-price">
            {formatPrice(product.price)}
          </div>

          <div className="product-stock">
            {product.stock_quantity > 0 ? (
              <span className="in-stock">
                <i className="fas fa-check"></i>
                {product.stock_quantity} in stock
              </span>
            ) : (
              <span className="out-of-stock">
                <i className="fas fa-times"></i>
                Out of stock
              </span>
            )}
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          {/* Add to Cart Section */}
          {product.stock_quantity > 0 && (
            <div className="add-to-cart-section">
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock_quantity}
                  >
                    +
                  </button>
                </div>
              </div>

              <button 
                className="add-to-cart-btn large"
                onClick={handleAddToCart}
              >
                <i className="fas fa-cart-plus"></i>
                Add to Cart - {formatPrice(product.price * quantity)}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;