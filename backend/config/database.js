const mysql = require('mysql2');
const dotenv = require('dotenv');

dotenv.config();

// Use connection pool instead of single connection
const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'water',
    database: process.env.DB_NAME || 'shopeasy',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test connection
db.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        console.log('💡 Please make sure:');
        console.log('   1. MySQL server is running');
        console.log('   2. Database "shopeasy" exists');
        console.log('   3. Check your database credentials');
        
        // Don't exit, just log error - app can still run with mock data
    } else {
        console.log('✅ Connected to MySQL database');
        connection.release();
    }
});

module.exports = db;