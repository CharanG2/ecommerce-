const db = require('../config/database');

const Product = {
    getAll: (filters = {}) => {
        return new Promise((resolve, reject) => {
            let sql = 'SELECT * FROM products WHERE 1=1';
            const params = [];

            if (filters.category) {
                sql += ' AND category = ?';
                params.push(filters.category);
            }

            if (filters.minPrice) {
                sql += ' AND price >= ?';
                params.push(filters.minPrice);
            }

            if (filters.maxPrice) {
                sql += ' AND price <= ?';
                params.push(filters.maxPrice);
            }

            if (filters.search) {
                sql += ' AND (name LIKE ? OR description LIKE ?)';
                const searchTerm = `%${filters.search}%`;
                params.push(searchTerm, searchTerm);
            }

            sql += ' ORDER BY created_at DESC';

            db.query(sql, params, (err, results) => {
                if (err) reject(err);
                resolve(results);
            });
        });
    },

    getById: (id) => {
        return new Promise((resolve, reject) => {
            const sql = 'SELECT * FROM products WHERE id = ?';
            db.query(sql, [id], (err, results) => {
                if (err) reject(err);
                resolve(results[0]);
            });
        });
    },

    create: (productData) => {
        return new Promise((resolve, reject) => {
            const sql = `INSERT INTO products (name, description, price, category, image_url, stock_quantity) 
                         VALUES (?, ?, ?, ?, ?, ?)`;
            db.query(sql, [
                productData.name,
                productData.description,
                productData.price,
                productData.category,
                productData.image_url,
                productData.stock_quantity
            ], (err, result) => {
                if (err) reject(err);
                resolve({ id: result.insertId, ...productData });
            });
        });
    },

    update: (id, productData) => {
        return new Promise((resolve, reject) => {
            const sql = `UPDATE products SET name = ?, description = ?, price = ?, 
                         category = ?, image_url = ?, stock_quantity = ? WHERE id = ?`;
            db.query(sql, [
                productData.name,
                productData.description,
                productData.price,
                productData.category,
                productData.image_url,
                productData.stock_quantity,
                id
            ], (err, result) => {
                if (err) reject(err);
                resolve(result);
            });
        });
    },

    delete: (id) => {
        return new Promise((resolve, reject) => {
            const sql = 'DELETE FROM products WHERE id = ?';
            db.query(sql, [id], (err, result) => {
                if (err) reject(err);
                resolve(result);
            });
        });
    },

    updateStock: (id, quantity) => {
        return new Promise((resolve, reject) => {
            const sql = 'UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ? AND stock_quantity >= ?';
            db.query(sql, [quantity, id, quantity], (err, result) => {
                if (err) reject(err);
                resolve(result);
            });
        });
    }
};

module.exports = Product;