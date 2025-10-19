const Product = require('../models/Product');
const { validationResult } = require('express-validator');

const productController = {
    getAllProducts: async (req, res, next) => {
        try {
            const { category, minPrice, maxPrice, search } = req.query;
            const filters = { category, minPrice, maxPrice, search };

            const products = await Product.getAll(filters);
            res.json({
                success: true,
                data: products,
                count: products.length
            });
        } catch (error) {
            next(error);
        }
    },

    getProductById: async (req, res, next) => {
        try {
            const product = await Product.getById(req.params.id);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: 'Product not found'
                });
            }

            res.json({
                success: true,
                data: product
            });
        } catch (error) {
            next(error);
        }
    },

    createProduct: async (req, res, next) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors: errors.array()
                });
            }

            const productData = {
                ...req.body,
                image_url: req.file ? `/uploads/products/${req.file.filename}` : null
            };

            const product = await Product.create(productData);
            res.status(201).json({
                success: true,
                message: 'Product created successfully',
                data: product
            });
        } catch (error) {
            next(error);
        }
    },

    updateProduct: async (req, res, next) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors: errors.array()
                });
            }

            const productId = req.params.id;
            const productData = {
                ...req.body,
                image_url: req.file ? `/uploads/products/${req.file.filename}` : req.body.image_url
            };

            await Product.update(productId, productData);
            const updatedProduct = await Product.getById(productId);

            res.json({
                success: true,
                message: 'Product updated successfully',
                data: updatedProduct
            });
        } catch (error) {
            next(error);
        }
    },

    deleteProduct: async (req, res, next) => {
        try {
            const productId = req.params.id;
            await Product.delete(productId);

            res.json({
                success: true,
                message: 'Product deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = productController;