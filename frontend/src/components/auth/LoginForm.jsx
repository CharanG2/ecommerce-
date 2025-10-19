import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/components/AuthForms.css';

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: 'admin@shopeasy.com', // Pre-fill for testing
    password: 'password' // Pre-fill for testing
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
    if (error) {
      setError('');
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      console.log('🔄 LoginForm: Attempting login with:', formData.email);
      console.log('📤 LoginForm: Sending data to backend...');

      const result = await login(formData);
      
      console.log('📝 LoginForm: Login result:', result);

      if (result.success) {
        console.log('✅ LoginForm: Login successful! Redirecting to home...');
        navigate('/');
      } else {
        console.log('❌ LoginForm: Login failed with message:', result.message);
        setError(result.message || 'Login failed');
      }
    } catch (error) {
      console.error('❌ LoginForm: Unexpected error:', error);
      setError('Login failed. Please check if server is running.');
    } finally {
      setLoading(false);
    }
  };

  // Quick test function
  const testDirectAPI = async () => {
    console.log('🧪 Testing direct API call...');
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'admin@shopeasy.com',
          password: 'password'
        })
      });
      const data = await response.json();
      console.log('🧪 Direct API response:', data);
    } catch (error) {
      console.error('🧪 Direct API error:', error);
    }
  };

  return (
    <div className="auth-form-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p>Please sign in to your account</p>

        {error && (
          <div className="error-message general-error">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="Enter your email"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? 'error' : ''}
            placeholder="Enter your password"
          />
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        <button 
          type="submit" 
          className="submit-btn"
          disabled={loading}
        >
          {loading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              Signing In...
            </>
          ) : (
            'Sign In'
          )}
        </button>

        {/* Test button */}
        <button 
          type="button" 
          className="test-btn"
          onClick={testDirectAPI}
          style={{marginTop: '10px', background: '#666'}}
        >
          Test Direct API Call
        </button>

        <div className="test-credentials">
          <p><strong>Test Credentials (pre-filled):</strong></p>
          <p>Email: <code>admin@shopeasy.com</code></p>
          <p>Password: <code>password</code></p>
        </div>

        <div className="auth-link">
          Don't have an account? <Link to="/register">Sign up here</Link>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;