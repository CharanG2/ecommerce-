import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useApp } from '../../context/AppContext';
import '../../styles/components/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated, isAdmin ,loading} = useAuth();
  const { getCartItemsCount } = useCart();
  const { searchTerm, setSearchTerm } = useApp();
  const navigate = useNavigate();

  // Debug effect to check auth status
useEffect(() => {
  if (!loading) {  // 👈 only log after auth check is complete
    console.log('🔄 Header Auth Status:');
    console.log('User:', user);
    console.log('Is Authenticated:', isAuthenticated);
    console.log('Is Admin:', isAdmin);
    console.log('User Role:', user?.role);

    const storedUser = localStorage.getItem('user');
    console.log('Stored User:', storedUser ? JSON.parse(storedUser) : 'No user in storage');
  }
}, [user, isAuthenticated, isAdmin, loading]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  // Force admin check for debugging
  const forceAdminCheck = user?.email === 'admin@shopeasy.com';

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <i className="fas fa-shopping-bag"></i>
            ShopEasy
          </Link>

          {/* Search Bar */}
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit">
              <i className="fas fa-search"></i>
            </button>
          </form>

          {/* Debug Info - Remove after testing */}
          {isAuthenticated && (
            <div style={{ 
              fontSize: '12px', 
              color: '#666', 
              position: 'absolute', 
              top: '100%', 
              left: 0, 
              right: 0, 
              background: '#fff3cd', 
              padding: '5px', 
              border: '1px solid #ffeaa7',
              display: isMenuOpen ? 'block' : 'none'
            }}>
              Debug: Auth: {isAuthenticated.toString()} | Admin: {isAdmin.toString()} | Role: {user?.role} | Email: {user?.email}
            </div>
          )}

          {/* Navigation */}
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link to="/products" className="nav-link">
              <i className="fas fa-store"></i>
              Products
            </Link>

            <Link to="/cart" className="nav-link cart-link">
              <i className="fas fa-shopping-cart"></i>
              Cart
              {getCartItemsCount() > 0 && (
                <span className="cart-count">{getCartItemsCount()}</span>
              )}
            </Link>

            {/* ADMIN LINKS - Show for admin users OR force for admin email */}
            {(isAdmin || forceAdminCheck) && (
              <>
                <Link to="/admin/products" className="nav-link admin-link" style={{color: 'red', fontWeight: 'bold'}}>
                  <i className="fas fa-cog"></i>
                  Manage Products {forceAdminCheck && '(FORCED)'}
                </Link>
                <Link to="/admin/orders" className="nav-link admin-link" style={{color: 'red', fontWeight: 'bold'}}>
                  <i className="fas fa-list"></i>
                  Manage Orders {forceAdminCheck && '(FORCED)'}
                </Link>
              </>
            )}

            {isAuthenticated ? (
              <div className="user-menu">
                <button className="user-btn">
                  <i className="fas fa-user"></i>
                  {user?.name} 
                  {(isAdmin || forceAdminCheck) && (
                    <span style={{color: 'red', marginLeft: '5px'}}>
                      (Admin{forceAdminCheck && ' - FORCED'})
                    </span>
                  )}
                </button>
                <div className="dropdown-menu">
                  <Link to="/profile" className="dropdown-item">
                    <i className="fas fa-user-edit"></i>
                    Profile
                  </Link>
                  <Link to="/orders" className="dropdown-item">
                    <i className="fas fa-receipt"></i>
                    Orders
                  </Link>
                  
                  {/* ADMIN DROPDOWN ITEMS */}
                  {(isAdmin || forceAdminCheck) && (
                    <>
                      <div className="dropdown-divider"></div>
                      <Link to="/admin/dashboard" className="dropdown-item" style={{color: 'red', fontWeight: 'bold'}}>
                        <i className="fas fa-tachometer-alt"></i>
                        Admin Dashboard {forceAdminCheck && '(FORCED)'}
                      </Link>
                      <Link to="/admin/products" className="dropdown-item" style={{color: 'red', fontWeight: 'bold'}}>
                        <i className="fas fa-box"></i>
                        Manage Products {forceAdminCheck && '(FORCED)'}
                      </Link>
                      <Link to="/admin/orders" className="dropdown-item" style={{color: 'red', fontWeight: 'bold'}}>
                        <i className="fas fa-shopping-bag"></i>
                        Manage Orders {forceAdminCheck && '(FORCED)'}
                      </Link>
                    </>
                  )}
                  
                  <button onClick={handleLogout} className="dropdown-item">
                    <i className="fas fa-sign-out-alt"></i>
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="auth-links">
                <Link to="/login" className="nav-link">
                  <i className="fas fa-sign-in-alt"></i>
                  Login
                </Link>
                <Link to="/register" className="nav-link register">
                  <i className="fas fa-user-plus"></i>
                  Register
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;