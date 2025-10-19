import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import CheckoutSteps from '../components/checkout/CheckoutSteps';
import AddressForm from '../components/checkout/AddressForm';
import CartSummary from '../components/cart/CartSummary';
import LoadingSpinner from '../components/common/LoadingSpinner';
import '../styles/pages/Checkout.css';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [shippingAddress, setShippingAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAddressSubmit = (address) => {
    setShippingAddress(address);
  };

  const handlePlaceOrder = async () => {
    if (!shippingAddress) {
      setError('Please provide a shipping address');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const orderData = {
        shipping_address: shippingAddress
      };

      const response = await orderAPI.create(orderData);
      
      // Clear cart and redirect to order confirmation
      await clearCart();
      navigate(`/orders/${response.data.data.id}`);
      
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to place order');
      console.error('Error placing order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="empty-cart">
            <i className="fas fa-shopping-cart"></i>
            <h2>Your Cart is Empty</h2>
            <p>Add some items to your cart before checking out.</p>
            <button 
              onClick={() => navigate('/products')}
              className="btn btn-primary"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <CheckoutSteps />
        
        <div className="checkout-header">
          <h1>Checkout</h1>
          <p>Complete your purchase</p>
        </div>

        <div className="checkout-layout">
          {/* Checkout Form */}
          <div className="checkout-form-section">
            {!shippingAddress ? (
              <AddressForm onAddressSubmit={handleAddressSubmit} />
            ) : (
              <div className="address-confirmed">
                <div className="confirmed-header">
                  <i className="fas fa-check-circle"></i>
                  <h3>Shipping Address Confirmed</h3>
                </div>
                
                <div className="address-details">
                  <p><strong>{user?.name}</strong></p>
                  <p>{shippingAddress.street}</p>
                  <p>
                    {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
                  </p>
                  <p>{shippingAddress.country}</p>
                  {shippingAddress.phone && <p>Phone: {shippingAddress.phone}</p>}
                </div>

                <button 
                  onClick={() => setShippingAddress(null)}
                  className="edit-address-btn"
                >
                  <i className="fas fa-edit"></i>
                  Change Address
                </button>
              </div>
            )}

            {/* Payment Method (Simplified) */}
            <div className="payment-section">
              <h3>Payment Method</h3>
              <div className="payment-methods">
                <div className="payment-method selected">
                  <i className="fab fa-cc-stripe"></i>
                  <span>Credit/Debit Card</span>
                </div>
                <div className="payment-method">
                  <i className="fab fa-paypal"></i>
                  <span>PayPal</span>
                </div>
              </div>
              
              <div className="payment-note">
                <i className="fas fa-info-circle"></i>
                <p>This is a demo store. No real payments will be processed.</p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary-section">
            <CartSummary />
            
            {shippingAddress && (
              <button 
                onClick={handlePlaceOrder}
                disabled={loading}
                className="place-order-btn"
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Processing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-lock"></i>
                    Place Order
                  </>
                )}
              </button>
            )}

            {error && (
              <div className="error-message">
                <i className="fas fa-exclamation-circle"></i>
                {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;