import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate, Link } from 'react-router-dom';

const AdminDashboard = () => {
  const { user, isAdmin } = useAuth();

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user?.name}!</p>
        </div>

        <div className="admin-stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-box"></i>
            </div>
            <div className="stat-info">
              <h3>Products</h3>
              <p>Manage your product catalog</p>
            </div>
            <Link to="/admin/products" className="btn btn-primary">
              Manage Products
            </Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-shopping-bag"></i>
            </div>
            <div className="stat-info">
              <h3>Orders</h3>
              <p>Process customer orders</p>
            </div>
            <Link to="/admin/orders" className="btn btn-primary">
              Manage Orders
            </Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-users"></i>
            </div>
            <div className="stat-info">
              <h3>Users</h3>
              <p>Manage user accounts</p>
            </div>
            <button className="btn btn-primary" disabled>
              Coming Soon
            </button>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-chart-bar"></i>
            </div>
            <div className="stat-info">
              <h3>Analytics</h3>
              <p>View sales reports</p>
            </div>
            <button className="btn btn-primary" disabled>
              Coming Soon
            </button>
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <Link to="/admin/products" className="btn btn-outline">
              <i className="fas fa-plus"></i>
              Add New Product
            </Link>
            <Link to="/products" className="btn btn-outline">
              <i className="fas fa-store"></i>
              View Store
            </Link>
            <Link to="/" className="btn btn-outline">
              <i className="fas fa-home"></i>
              Go to Homepage
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;