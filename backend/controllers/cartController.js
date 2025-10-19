const Cart = require('../models/Cart');

const cartController = {
    getCart: async (req, res, next) => {
        try {
            const cartItems = await Cart.getCart(req.user.id);
            res.json({
                success: true,
                data: cartItems
            });
        } catch (error) {
            next(error);
        }
    },

    addToCart: async (req, res, next) => {
        try {
            const { productId, quantity } = req.body;
            await Cart.addToCart(req.user.id, productId, quantity || 1);

            const cartItems = await Cart.getCart(req.user.id);
            res.json({
                success: true,
                message: 'Product added to cart',
                data: cartItems
            });
        } catch (error) {
            next(error);
        }
    },

    updateCartItem: async (req, res, next) => {
        try {
            const { productId } = req.params;
            const { quantity } = req.body;

            await Cart.updateCartItem(req.user.id, productId, quantity);
            const cartItems = await Cart.getCart(req.user.id);

            res.json({
                success: true,
                message: 'Cart updated successfully',
                data: cartItems
            });
        } catch (error) {
            next(error);
        }
    },

    removeFromCart: async (req, res, next) => {
        try {
            const { productId } = req.params;
            await Cart.removeFromCart(req.user.id, productId);

            const cartItems = await Cart.getCart(req.user.id);
            res.json({
                success: true,
                message: 'Product removed from cart',
                data: cartItems
            });
        } catch (error) {
            next(error);
        }
    },

    clearCart: async (req, res, next) => {
        try {
            await Cart.clearCart(req.user.id);
            res.json({
                success: true,
                message: 'Cart cleared successfully',
                data: []
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = cartController;