const express = require('express');
const { body } = require('express-validator');
const orderController = require('../controllers/orderController');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(auth);

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/', [
    body('shipping_address').isObject().withMessage('Shipping address is required'),
    body('shipping_address.street').notEmpty().withMessage('Street is required'),
    body('shipping_address.city').notEmpty().withMessage('City is required'),
    body('shipping_address.state').notEmpty().withMessage('State is required'),
    body('shipping_address.zipCode').notEmpty().withMessage('Zip code is required'),
    body('shipping_address.country').notEmpty().withMessage('Country is required')
], orderController.createOrder);

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get('/', orderController.getOrders);

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', orderController.getOrderById);

// ================= ADMIN ROUTES =================
// @route   GET /api/orders/admin/all
// @desc    Get all orders (Admin only)
// @access  Private/Admin
router.get('/admin/all', adminAuth, orderController.getAllOrders);

// @route   PUT /api/orders/admin/:id/status
// @desc    Update order status (Admin only)
// @access  Private/Admin
router.put('/admin/:id/status', [
    adminAuth,
    body('status').isIn(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']).withMessage('Invalid status')
], orderController.updateOrderStatus);

module.exports = router;