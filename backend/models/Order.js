const db = require('../config/database');

const Order = {
    create: (orderData) => {
        return new Promise((resolve, reject) => {
            const sql = `INSERT INTO orders (user_id, total_amount, shipping_address, status) 
                         VALUES (?, ?, ?, ?)`;
            db.query(sql, [
                orderData.user_id,
                orderData.total_amount,
                JSON.stringify(orderData.shipping_address), // store as JSON string
                orderData.status || 'pending'
            ], (err, result) => {
                if (err) return reject(err);
                resolve(result.insertId);
            });
        });
    },

    createOrderItems: (orderId, items) => {
        return new Promise((resolve, reject) => {
            const sql = `INSERT INTO order_items (order_id, product_id, quantity, price) 
                         VALUES ?`;
            const values = items.map(item => [orderId, item.product_id, item.quantity, item.price]);

            db.query(sql, [values], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    },

    getByUserId: (userId) => {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT 
                    o.*, 
                    JSON_ARRAYAGG(
                        JSON_OBJECT(
                            'product_id', oi.product_id,
                            'name', p.name,
                            'quantity', oi.quantity,
                            'price', oi.price,
                            'image_url', p.image_url
                        )
                    ) AS items
                FROM orders o
                JOIN order_items oi ON o.id = oi.order_id
                JOIN products p ON oi.product_id = p.id
                WHERE o.user_id = ?
                GROUP BY o.id
                ORDER BY o.created_at DESC
            `;
            db.query(sql, [userId], (err, results) => {
                if (err) return reject(err);

                results.forEach(order => {
                    // Safely parse only if it's a string
                    if (typeof order.items === 'string') {
                        try {
                            order.items = JSON.parse(order.items);
                        } catch (e) {
                            console.warn('Failed to parse order.items:', e.message);
                        }
                    }

                    if (typeof order.shipping_address === 'string') {
                        try {
                            order.shipping_address = JSON.parse(order.shipping_address);
                        } catch (e) {
                            console.warn('Failed to parse shipping_address:', e.message);
                        }
                    }
                });

                resolve(results);
            });
        });
    },

    getById: (orderId) => {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT 
                    o.*, 
                    JSON_ARRAYAGG(
                        JSON_OBJECT(
                            'product_id', oi.product_id,
                            'name', p.name,
                            'quantity', oi.quantity,
                            'price', oi.price,
                            'image_url', p.image_url
                        )
                    ) AS items
                FROM orders o
                JOIN order_items oi ON o.id = oi.order_id
                JOIN products p ON oi.product_id = p.id
                WHERE o.id = ?
                GROUP BY o.id
            `;
            db.query(sql, [orderId], (err, results) => {
                if (err) return reject(err);

                if (results.length > 0) {
                    const order = results[0];

                    if (typeof order.items === 'string') {
                        try {
                            order.items = JSON.parse(order.items);
                        } catch (e) {
                            console.warn('Failed to parse order.items:', e.message);
                        }
                    }

                    if (typeof order.shipping_address === 'string') {
                        try {
                            order.shipping_address = JSON.parse(order.shipping_address);
                        } catch (e) {
                            console.warn('Failed to parse shipping_address:', e.message);
                        }
                    }

                    resolve(order);
                } else {
                    resolve(null);
                }
            });
        });
    },

    updateStatus: (orderId, status) => {
        return new Promise((resolve, reject) => {
            const sql = 'UPDATE orders SET status = ? WHERE id = ?';
            db.query(sql, [status, orderId], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    },

    // NEW: Get all orders with user information (for admin)
    getAll: () => {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT 
                    o.*,
                    u.name as user_name,
                    u.email as user_email,
                    JSON_ARRAYAGG(
                        JSON_OBJECT(
                            'product_id', oi.product_id,
                            'name', p.name,
                            'quantity', oi.quantity,
                            'price', oi.price,
                            'image_url', p.image_url
                        )
                    ) AS items
                FROM orders o
                JOIN users u ON o.user_id = u.id
                JOIN order_items oi ON o.id = oi.order_id
                JOIN products p ON oi.product_id = p.id
                GROUP BY o.id
                ORDER BY o.created_at DESC
            `;
            db.query(sql, (err, results) => {
                if (err) return reject(err);

                results.forEach(order => {
                    // Parse JSON strings
                    if (typeof order.items === 'string') {
                        try {
                            order.items = JSON.parse(order.items);
                        } catch (e) {
                            console.warn('Failed to parse order.items:', e.message);
                        }
                    }

                    if (typeof order.shipping_address === 'string') {
                        try {
                            order.shipping_address = JSON.parse(order.shipping_address);
                        } catch (e) {
                            console.warn('Failed to parse shipping_address:', e.message);
                        }
                    }
                });

                resolve(results);
            });
        });
    }
};

module.exports = Order;