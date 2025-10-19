import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import '../../styles/components/ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  // Fix: Only add backend URL to uploaded images, not public images
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return null;
    
    // If it's a backend upload path (starts with /uploads/)
    if (imageUrl.startsWith('/uploads/')) {
      return `http://localhost:5000${imageUrl}`;
    }
    
    // If it's a public image path, use as-is
    return imageUrl;
  };

  const imageUrl = getImageUrl(product.image_url);

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-link">
        <div className="product-image">
          {imageUrl ? (
            <img src={imageUrl} alt={product.name} />
          ) : (
            <div className="no-image">
              <i className="fas fa-image"></i>
            </div>
          )}
          {product.stock_quantity === 0 && (
            <div className="out-of-stock">Out of Stock</div>
          )}
        </div>

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          
          <div className="product-meta">
            <span className="product-category">{product.category}</span>
            <span className="product-stock">
              {product.stock_quantity > 0 
                ? `${product.stock_quantity} in stock` 
                : 'Out of stock'
              }
            </span>
          </div>

          <div className="product-footer">
            <span className="product-price">{formatPrice(product.price)}</span>
            <button 
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={product.stock_quantity === 0}
            >
              <i className="fas fa-cart-plus"></i>
              Add to Cart
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;