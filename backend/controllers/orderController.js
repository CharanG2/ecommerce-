const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const orderController = {
    createOrder: async (req, res, next) => {
        try {
            const { shipping_address } = req.body;
            const userId = req.user.id;

            // Get user's cart items
            const cartItems = await Cart.getCart(userId);
            if (cartItems.length === 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Cart is empty'
                });
            }

            // Calculate total amount
            const total_amount = cartItems.reduce((total, item) => {
                return total + (item.price * item.quantity);
            }, 0);

            // Check stock availability
            for (const item of cartItems) {
                if (item.stock_quantity < item.quantity) {
                    return res.status(400).json({
                        success: false,
                        message: `Insufficient stock for ${item.name}`
                    });
                }
            }

            // Create order
            const orderId = await Order.create({
                user_id: userId,
                total_amount,
                shipping_address
            });

            // Create order items
            const orderItems = cartItems.map(item => ({
                product_id: item.product_id,
                quantity: item.quantity,
                price: item.price
            }));
            await Order.createOrderItems(orderId, orderItems);

            // Update product stock
            for (const item of cartItems) {
                await Product.updateStock(item.product_id, item.quantity);
            }

            // Clear cart
            await Cart.clearCart(userId);

            // Get created order
            const order = await Order.getById(orderId);

            res.status(201).json({
                success: true,
                message: 'Order created successfully',
                data: order
            });
        } catch (error) {
            next(error);
        }
    },

    getOrders: async (req, res, next) => {
        try {
            const orders = await Order.getByUserId(req.user.id);
            res.json({
                success: true,
                data: orders
            });
        } catch (error) {
            next(error);
        }
    },

    getOrderById: async (req, res, next) => {
        try {
            const order = await Order.getById(req.params.id);
            if (!order) {
                return res.status(404).json({
                    success: false,
                    message: 'Order not found'
                });
            }

            // Check if order belongs to user (unless admin)
            if (order.user_id !== req.user.id && req.user.role !== 'admin') {
                return res.status(403).json({
                    success: false,
                    message: 'Access denied'
                });
            }

            res.json({
                success: true,
                data: order
            });
        } catch (error) {
            next(error);
        }
    },

    // NEW: Get all orders for admin
    getAllOrders: async (req, res, next) => {
        try {
            console.log('👑 Admin: Fetching all orders');
            const orders = await Order.getAll();
            res.json({
                success: true,
                data: orders
            });
        } catch (error) {
            next(error);
        }
    },

    // NEW: Update order status (admin only)
    updateOrderStatus: async (req, res, next) => {
        try {
            const { status } = req.body;
            const orderId = req.params.id;

            console.log(`👑 Admin: Updating order ${orderId} status to ${status}`);

            await Order.updateStatus(orderId, status);

            // Get updated order
            const order = await Order.getById(orderId);

            res.json({
                success: true,
                message: `Order status updated to ${status}`,
                data: order
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = orderController;