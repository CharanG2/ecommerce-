import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import '../../styles/components/CartSummary.css';

const CartSummary = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const subtotal = getCartTotal();
  const shipping = subtotal > 0 ? 5.99 : 0; // Flat rate shipping
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  if (cartItems.length === 0) {
    return null;
  }

  return (
    <div className="cart-summary">
      <h3>Order Summary</h3>
      
      <div className="summary-line">
        <span>Subtotal ({cartItems.length} items):</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      <div className="summary-line">
        <span>Shipping:</span>
        <span>{shipping > 0 ? formatPrice(shipping) : 'Free'}</span>
      </div>

      <div className="summary-line">
        <span>Tax:</span>
        <span>{formatPrice(tax)}</span>
      </div>

      <div className="summary-line total">
        <span>Total:</span>
        <span>{formatPrice(total)}</span>
      </div>

      <div className="cart-actions">
        {isAuthenticated ? (
          <Link to="/checkout" className="checkout-btn">
            <i className="fas fa-lock"></i>
            Proceed to Checkout
          </Link>
        ) : (
          <Link to="/login" className="checkout-btn">
            <i className="fas fa-sign-in-alt"></i>
            Login to Checkout
          </Link>
        )}
        
        <button 
          className="clear-cart-btn"
          onClick={clearCart}
        >
          <i className="fas fa-trash"></i>
          Clear Cart
        </button>
      </div>
    </div>
  );
};

export default CartSummary;