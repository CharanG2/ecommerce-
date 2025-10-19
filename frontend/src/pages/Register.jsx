import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import RegisterForm from '../components/auth/RegisterForm';
import '../styles/pages/Auth.css';

const Register = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-hero">
            <h1>Join ShopEasy Today!</h1>
            <p>Create an account to enjoy these benefits:</p>
            <div className="auth-features">
              <div className="feature">
                <i className="fas fa-truck"></i>
                <span>Fast & Free Shipping</span>
              </div>
              <div className="feature">
                <i className="fas fa-percentage"></i>
                <span>Exclusive Deals</span>
              </div>
              <div className="feature">
                <i className="fas fa-history"></i>
                <span>Order History</span>
              </div>
              <div className="feature">
                <i className="fas fa-heart"></i>
                <span>Wishlist Feature</span>
              </div>
            </div>
          </div>
          <div className="auth-form-wrapper">
            <RegisterForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;