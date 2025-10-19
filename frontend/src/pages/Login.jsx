import React from 'react';
import { useAuth } from '../context/AuthContext';
import LoginForm from '../components/auth/LoginForm';
import '../styles/pages/Auth.css';

const Login = () => {
  const { isAuthenticated, user, loading } = useAuth();

  console.log('🔍 Login Page - Auth Status:', {
    isAuthenticated,
    user,
    loading,
    localStorageUser: localStorage.getItem('user'),
    localStorageToken: localStorage.getItem('token')
  });

  // TEMPORARILY COMMENT OUT - Remove after debugging
  // if (isAuthenticated) {
  //   console.log('🔄 Login Page: Redirecting to home');
  //   return <Navigate to="/" replace />;
  // }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container">
          <div className="auth-hero">
            <h1>Welcome Back!</h1>
            <p>Sign in to access your account and continue shopping.</p>
            <div className="auth-features">
              <div className="feature">
                <i className="fas fa-shopping-cart"></i>
                <span>Track your orders</span>
              </div>
              <div className="feature">
                <i className="fas fa-heart"></i>
                <span>Save your favorites</span>
              </div>
              <div className="feature">
                <i className="fas fa-bolt"></i>
                <span>Faster checkout</span>
              </div>
            </div>
          </div>
          <div className="auth-form-wrapper">
            <LoginForm />
            
            {/* Debug Info */}
            {isAuthenticated && (
              <div style={{
                background: '#d4edda',
                border: '1px solid #c3e6cb',
                borderRadius: '5px',
                padding: '15px',
                marginTop: '20px'
              }}>
                <h3>✅ Debug: Login Successful!</h3>
                <p><strong>User:</strong> {user?.name}</p>
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Role:</strong> {user?.role}</p>
                <p><strong>isAuthenticated:</strong> {isAuthenticated.toString()}</p>
                <button 
                  onClick={() => window.location.href = '/'}
                  style={{
                    background: '#28a745',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Go to Homepage
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;