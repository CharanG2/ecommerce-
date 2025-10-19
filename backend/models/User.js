const db = require('../config/database');
const bcrypt = require('bcryptjs');

const User = {
    create: (userData) => {
        return new Promise(async (resolve, reject) => {
            try {
                const hashedPassword = await bcrypt.hash(userData.password, 10);
                
                const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
                db.query(sql, [userData.name, userData.email, hashedPassword], (err, result) => {
                    if (err) {
                        console.error('❌ User.create Database error:', err);
                        reject(err);
                        return;
                    }
                    
                    // Return user without password
                    const newUser = {
                        id: result.insertId,
                        name: userData.name,
                        email: userData.email,
                        role: 'customer',
                        created_at: new Date()
                    };
                    resolve(newUser);
                });
            } catch (error) {
                console.error('❌ User.create Error:', error);
                reject(error);
            }
        });
    },

    findByEmail: (email) => {
        return new Promise((resolve, reject) => {
            const sql = 'SELECT * FROM users WHERE email = ?';
            db.query(sql, [email], (err, results) => {
                if (err) {
                    console.error('❌ User.findByEmail Database error:', err);
                    reject(err);
                    return;
                }
                resolve(results[0]); // Returns undefined if no user found
            });
        });
    },

    findById: (id) => {
        return new Promise((resolve, reject) => {
            const sql = 'SELECT id, name, email, role, created_at FROM users WHERE id = ?';
            db.query(sql, [id], (err, results) => {
                if (err) {
                    console.error('❌ User.findById Database error:', err);
                    reject(err);
                    return;
                }
                resolve(results[0]); // Returns undefined if no user found
            });
        });
    }
};

module.exports = User;