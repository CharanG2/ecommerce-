import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Effect to log user state changes
  useEffect(() => {
    console.log('🎯 AuthContext: User state updated - user:', user, 'isAuthenticated:', !!user);
  }, [user]);

  // Main authentication check
  useEffect(() => {
    console.log('🔄 AuthContext: useEffect running - checking auth');
    checkAuth();
  }, []);

  const checkAuth = async () => {
    console.log('🔍 AuthContext: checkAuth started');
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    console.log('📦 LocalStorage - Token:', token ? 'Exists' : 'Missing');
    console.log('📦 LocalStorage - User:', savedUser ? 'Exists' : 'Missing');

    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        console.log('📦 LocalStorage - User Data:', parsedUser);
      } catch (e) {
        console.log('📦 LocalStorage - User: Invalid JSON');
      }
    }

    if (token && savedUser) {
      try {
        console.log('✅ AuthContext: Token found, verifying...');
        const userData = JSON.parse(savedUser);
        
        // Set user immediately from localStorage for better UX
        setUser(userData);
        console.log('👤 AuthContext: User set from localStorage:', userData);
        
        // Verify token is still valid with backend
        const response = await authAPI.getProfile();
        console.log('🔐 AuthContext: Token verification response:', response.data);
        
        if (response.data.data.user) {
          const freshUserData = response.data.data.user;
          console.log('🔄 AuthContext: Updating user with fresh data:', freshUserData);
          
          // Ensure role is set
          const userWithRole = {
            ...freshUserData,
            role: freshUserData.role || 'customer'
          };
          
          setUser(userWithRole);
          localStorage.setItem('user', JSON.stringify(userWithRole));
        }
      } catch (error) {
        console.error('❌ AuthContext: Token verification failed:', error);
        // Clear invalid authentication data
        logout();
      }
    } else {
      console.log('❌ AuthContext: No token or user in localStorage');
      // Ensure clean state for unauthenticated users
      setUser(null);
    }
    
    setLoading(false);
    console.log('🏁 AuthContext: checkAuth completed, loading set to false');
  };

  const login = async (credentials) => {
    try {
      console.log('🔑 AuthContext: login started with:', credentials.email);
      setError('');
      setLoading(true);
      
      const response = await authAPI.login(credentials);
      const { user, token } = response.data.data;

      console.log('📨 AuthContext: Login API response - User:', user, 'Token:', token ? 'Received' : 'Missing');

      // Ensure user object has role field
      const userWithRole = {
        ...user,
        role: user.role || 'customer'
      };

      // Store authentication data
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userWithRole));
      setUser(userWithRole);
      setLoading(false);

      console.log('✅ AuthContext: Login successful, user set:', userWithRole);
      console.log('💾 AuthContext: localStorage updated');

      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      console.error('❌ AuthContext: Login failed:', message);
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const register = async (userData) => {
    try {
      setError('');
      setLoading(true);
      const response = await authAPI.register(userData);
      const { user, token } = response.data.data;

      const userWithRole = {
        ...user,
        role: user.role || 'customer'
      };

      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userWithRole));
      setUser(userWithRole);
      setLoading(false);

      console.log('✅ AuthContext: Registration successful, user set:', userWithRole);

      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      setError(message);
      setLoading(false);
      return { success: false, message };
    }
  };

  const logout = () => {
    console.log('🚪 AuthContext: Logging out');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setError('');
    setLoading(false);
  };

  const updateUser = (userData) => {
    console.log('🔄 AuthContext: updateUser called with:', userData);
    const userWithRole = {
      ...userData,
      role: userData.role || user?.role || 'customer'
    };
    setUser(userWithRole);
    localStorage.setItem('user', JSON.stringify(userWithRole));
  };

  const clearError = () => {
    setError('');
  };

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateUser,
    clearError,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    isCustomer: user?.role === 'customer'
  };

  console.log('🎯 AuthContext: Rendering with state - user:', user, 'isAuthenticated:', !!user, 'loading:', loading);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;