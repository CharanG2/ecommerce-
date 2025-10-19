const db = require('../config/database');

const Cart = {
    getCart: (userId) => {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT c.*, p.name, p.price, p.image_url, p.stock_quantity 
                FROM cart_items c 
                JOIN products p ON c.product_id = p.id 
                WHERE c.user_id = ?
            `;
            db.query(sql, [userId], (err, results) => {
                if (err) reject(err);
                resolve(results);
            });
        });
    },

    addToCart: (userId, productId, quantity = 1) => {
        return new Promise((resolve, reject) => {
            // Check if item already exists in cart
            const checkSql = 'SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?';
            db.query(checkSql, [userId, productId], (err, results) => {
                if (err) return reject(err);

                if (results.length > 0) {
                    // Update quantity
                    const updateSql = 'UPDATE cart_items SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?';
                    db.query(updateSql, [quantity, userId, productId], (err, result) => {
                        if (err) reject(err);
                        resolve(result);
                    });
                } else {
                    // Add new item
                    const insertSql = 'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)';
                    db.query(insertSql, [userId, productId, quantity], (err, result) => {
                        if (err) reject(err);
                        resolve(result);
                    });
                }
            });
        });
    },

    updateCartItem: (userId, productId, quantity) => {
        return new Promise((resolve, reject) => {
            if (quantity <= 0) {
                // Remove item if quantity is 0 or less
                const deleteSql = 'DELETE FROM cart_items WHERE user_id = ? AND product_id = ?';
                db.query(deleteSql, [userId, productId], (err, result) => {
                    if (err) reject(err);
                    resolve(result);
                });
            } else {
                // Update quantity
                const updateSql = 'UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?';
                db.query(updateSql, [quantity, userId, productId], (err, result) => {
                    if (err) reject(err);
                    resolve(result);
                });
            }
        });
    },

    removeFromCart: (userId, productId) => {
        return new Promise((resolve, reject) => {
            const sql = 'DELETE FROM cart_items WHERE user_id = ? AND product_id = ?';
            db.query(sql, [userId, productId], (err, result) => {
                if (err) reject(err);
                resolve(result);
            });
        });
    },

    clearCart: (userId) => {
        return new Promise((resolve, reject) => {
            const sql = 'DELETE FROM cart_items WHERE user_id = ?';
            db.query(sql, [userId], (err, result) => {
                if (err) reject(err);
                resolve(result);
            });
        });
    }
};

module.exports = Cart;