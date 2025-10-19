// backend/config/constants.js
module.exports = {
    JWT_SECRET: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production-2023',
    JWT_EXPIRES_IN: '7d',

    ROLES: {
        CUSTOMER: 'customer',
        ADMIN: 'admin'
    },

    ORDER_STATUS: {
        PENDING: 'pending',
        CONFIRMED: 'confirmed',
        SHIPPED: 'shipped',
        DELIVERED: 'delivered',
        CANCELLED: 'cancelled'
    }
};
