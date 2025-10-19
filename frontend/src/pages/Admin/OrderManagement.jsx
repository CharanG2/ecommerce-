import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { orderAPI } from '../../services/api';

const OrderManagement = () => {
  const { isAdmin } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('👑 Loading all orders for admin...');
      
      // Use the NEW admin endpoint to get ALL orders
      const response = await orderAPI.admin.getAllOrders();
      console.log('✅ Admin orders loaded:', response.data.data);
      
      setOrders(response.data.data || []);
    } catch (error) {
      console.error('❌ Error loading orders:', error);
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      console.log(`🔄 Updating order ${orderId} to ${newStatus}`);
      
      // Use the NEW admin endpoint to update order status
      await orderAPI.admin.updateOrderStatus(orderId, newStatus);
      
      // Update local state
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
      
      console.log('✅ Order status updated successfully');
    } catch (error) {
      console.error('❌ Error updating order:', error);
      alert('Failed to update order status. Please try again.');
    }
  };

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'confirmed': return 'status-confirmed';
      case 'shipped': return 'status-shipped';
      case 'delivered': return 'status-delivered';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-pending';
    }
  };

  // Inline styles
  const styles = {
    adminPage: {
      padding: '2rem 0',
      minHeight: '80vh',
      backgroundColor: '#f8f9fa'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1rem'
    },
    pageHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '2rem'
    },
    pageTitle: {
      color: '#333',
      margin: 0
    },
    ordersTableContainer: {
      background: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      overflow: 'hidden'
    },
    tableResponsive: {
      overflowX: 'auto'
    },
    ordersTable: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    tableHeader: {
      background: '#f8f9fa',
      padding: '1rem',
      textAlign: 'left',
      fontWeight: '600',
      color: '#555',
      borderBottom: '2px solid #dee2e6'
    },
    tableCell: {
      padding: '1rem',
      borderBottom: '1px solid #eee'
    },
    orderRow: {
      ':hover': {
        background: '#f8f9fa'
      }
    },
    customerInfo: {
      minWidth: '150px'
    },
    customerName: {
      fontWeight: '600',
      color: '#333'
    },
    customerEmail: {
      fontSize: '0.875rem',
      color: '#666'
    },
    orderItems: {
      maxWidth: '200px'
    },
    itemPreview: {
      fontSize: '0.875rem',
      marginBottom: '0.25rem'
    },
    moreItems: {
      fontSize: '0.75rem',
      color: '#666',
      fontStyle: 'italic'
    },
    statusBadge: {
      padding: '0.25rem 0.75rem',
      borderRadius: '20px',
      fontSize: '0.75rem',
      fontWeight: '600',
      textTransform: 'capitalize',
      display: 'inline-block'
    },
    statusPending: {
      background: '#fff3cd',
      color: '#856404'
    },
    statusConfirmed: {
      background: '#d1ecf1',
      color: '#0c5460'
    },
    statusShipped: {
      background: '#d1e7ff',
      color: '#004085'
    },
    statusDelivered: {
      background: '#d4edda',
      color: '#155724'
    },
    statusCancelled: {
      background: '#f8d7da',
      color: '#721c24'
    },
    orderActions: {
      display: 'flex',
      gap: '0.5rem',
      alignItems: 'center'
    },
    statusSelect: {
      padding: '0.375rem',
      border: '1px solid #ddd',
      borderRadius: '4px',
      background: 'white',
      fontSize: '0.875rem'
    },
    viewBtn: {
      padding: '0.375rem 0.75rem'
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem',
      color: '#666'
    },
    emptyIcon: {
      fontSize: '3rem',
      marginBottom: '1rem',
      color: '#ccc'
    },
    loading: {
      textAlign: 'center',
      padding: '2rem',
      color: '#666'
    },
    errorMessage: {
      background: '#f8d7da',
      color: '#721c24',
      padding: '1rem',
      borderRadius: '4px',
      marginBottom: '1rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    btn: {
      padding: '0.5rem 1rem',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '0.875rem',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      textDecoration: 'none'
    },
    btnPrimary: {
      background: '#007bff',
      color: 'white'
    },
    btnOutline: {
      background: 'transparent',
      border: '1px solid #ddd',
      color: '#666'
    },
    btnSm: {
      padding: '0.375rem 0.75rem',
      fontSize: '0.75rem'
    }
  };

  return (
    <div style={styles.adminPage}>
      <div style={styles.container}>
        <div style={styles.pageHeader}>
          <h1 style={styles.pageTitle}>Order Management</h1>
          <button 
            onClick={loadOrders} 
            style={{...styles.btn, ...styles.btnPrimary}}
          >
            <i className="fas fa-sync-alt"></i>
            Refresh
          </button>
        </div>
        
        {error && (
          <div style={styles.errorMessage}>
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}
        
        {loading ? (
          <div style={styles.loading}>
            <i className="fas fa-spinner fa-spin"></i>
            Loading orders...
          </div>
        ) : (
          <div style={styles.ordersTableContainer}>
            {orders.length === 0 ? (
              <div style={styles.emptyState}>
                <i className="fas fa-shopping-bag" style={styles.emptyIcon}></i>
                <h3>No Orders Yet</h3>
                <p>Orders will appear here when customers place them.</p>
              </div>
            ) : (
              <div style={styles.tableResponsive}>
                <table style={styles.ordersTable}>
                  <thead>
                    <tr>
                      <th style={styles.tableHeader}>Order ID</th>
                      <th style={styles.tableHeader}>Customer</th>
                      <th style={styles.tableHeader}>Items</th>
                      <th style={styles.tableHeader}>Total</th>
                      <th style={styles.tableHeader}>Status</th>
                      <th style={styles.tableHeader}>Date</th>
                      <th style={styles.tableHeader}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id} style={{...styles.orderRow, backgroundColor: 'white'}}>
                        <td style={styles.tableCell} className="order-id">#{order.id}</td>
                        <td style={styles.tableCell} className="customer-info">
                          <div style={styles.customerName}>{order.user_name}</div>
                          <div style={styles.customerEmail}>{order.user_email}</div>
                        </td>
                        <td style={styles.tableCell} className="order-items">
                          {order.items && order.items.slice(0, 2).map((item, index) => (
                            <div key={index} style={styles.itemPreview}>
                              {item.name} (x{item.quantity})
                            </div>
                          ))}
                          {order.items && order.items.length > 2 && (
                            <div style={styles.moreItems}>+{order.items.length - 2} more</div>
                          )}
                        </td>
                        <td style={styles.tableCell} className="order-total">
                          {formatPrice(order.total_amount)}
                        </td>
                        <td style={styles.tableCell} className="order-status">
                          <span 
                            style={{
                              ...styles.statusBadge,
                              ...styles[getStatusBadgeClass(order.status)]
                            }}
                          >
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </span>
                        </td>
                        <td style={styles.tableCell} className="order-date">
                          {formatDate(order.created_at)}
                        </td>
                        <td style={styles.tableCell} className="order-actions">
                          <select 
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                            style={styles.statusSelect}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <button 
                            style={{...styles.btn, ...styles.btnOutline, ...styles.btnSm, ...styles.viewBtn}}
                            onClick={() => console.log('View order details:', order.id)}
                          >
                            <i className="fas fa-eye"></i>
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderManagement;