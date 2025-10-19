import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import '../../styles/components/CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(item.product_id);
    } else {
      updateQuantity(item.product_id, newQuantity);
    }
  };

  const totalPrice = item.price * item.quantity;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <Link to={`/products/${item.product_id}`}>
          {item.image_url ? (
            <img src={`http://localhost:5000${item.image_url}`} alt={item.name} />
          ) : (
            <div className="no-image-small">
              <i className="fas fa-image"></i>
            </div>
          )}
        </Link>
      </div>

      <div className="cart-item-details">
        <Link to={`/products/${item.product_id}`} className="cart-item-name">
          {item.name}
        </Link>
        <p className="cart-item-category">{item.category}</p>
        <p className="cart-item-price">{formatPrice(item.price)} each</p>
      </div>

      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button 
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="quantity">{item.quantity}</span>
          <button 
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={item.quantity >= item.stock_quantity}
          >
            +
          </button>
        </div>

        <div className="cart-item-total">
          {formatPrice(totalPrice)}
        </div>

        <button 
          className="remove-btn"
          onClick={() => removeFromCart(item.product_id)}
          title="Remove item"
        >
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default CartItem;