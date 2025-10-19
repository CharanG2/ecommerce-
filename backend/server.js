const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

// Load environment variables
dotenv.config();

const app = express();

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
const productsDir = path.join(uploadsDir, 'products');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
if (!fs.existsSync(productsDir)) {
  fs.mkdirSync(productsDir, { recursive: true });
}

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// ✅ Step 3: Debug all requests
app.use((req, res, next) => {
  console.log(`📍 ${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  console.log('📦 Body:', req.body);
  next();
});

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Debug: Check if route files exist
console.log('🔍 Checking for route files...');
const routesDir = path.join(__dirname, 'routes');
try {
  const routeFiles = fs.readdirSync(routesDir);
  console.log('✅ Route files found:', routeFiles);
} catch (error) {
  console.error('❌ Routes directory not found:', error.message);
}

// API Routes with error handling
console.log('🔄 Loading API routes...');

try {
  console.log('Loading auth routes...');
  const authRoutes = require('./routes/auth');
  app.use('/api/auth', authRoutes);
  console.log('✅ Auth routes loaded');
} catch (error) {
  console.error('❌ Failed to load auth routes:', error.message);
}

try {
  console.log('Loading product routes...');
  const productRoutes = require('./routes/products');
  app.use('/api/products', productRoutes);
  console.log('✅ Product routes loaded');
} catch (error) {
  console.error('❌ Failed to load product routes:', error.message);
}

try {
  console.log('Loading cart routes...');
  const cartRoutes = require('./routes/cart');
  app.use('/api/cart', cartRoutes);
  console.log('✅ Cart routes loaded');
} catch (error) {
  console.error('❌ Failed to load cart routes:', error.message);
}

try {
  console.log('Loading order routes...');
  const orderRoutes = require('./routes/orders');
  app.use('/api/orders', orderRoutes);
  console.log('✅ Order routes loaded');
} catch (error) {
  console.error('❌ Failed to load order routes:', error.message);
}

try {
  console.log('Loading user routes...');
  const userRoutes = require('./routes/users');
  app.use('/api/users', userRoutes);
  console.log('✅ User routes loaded');
} catch (error) {
  console.error('❌ Failed to load user routes:', error.message);
}

// Test route to verify API is working
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'API is working! Routes are loaded correctly.',
    timestamp: new Date().toISOString()
  });
});

// Simple admin login test route (for debugging)
app.post('/api/auth/test-login', (req, res) => {
  const { email, password } = req.body;
  
  console.log('Test login attempt:', email);
  
  // Hardcoded admin credentials for testing
  if (email === 'admin@shopeasy.com' && password === 'password123') {
    res.json({
      success: true,
      message: 'Admin login successful (test route)',
      data: {
        user: {
          id: 1,
          name: 'Admin User',
          email: 'admin@shopeasy.com',
          role: 'admin'
        },
        token: 'test-jwt-token-' + Date.now()
      }
    });
  } else {
    res.status(401).json({
      success: false,
      message: 'Invalid credentials'
    });
  }
});

// Error handling middleware
try {
  app.use(require('./middleware/errorHandler'));
  console.log('✅ Error handler loaded');
} catch (error) {
  console.error('❌ Failed to load error handler:', error.message);
}

// Handle 404 - This should only trigger if no routes match
app.use('*', (req, res) => {
  console.log(`❌ 404 - Route not found: ${req.originalUrl}`);
  res.status(404).json({
    success: false,
    message: 'Route not found',
    requestedUrl: req.originalUrl
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📁 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API URL: http://localhost:${PORT}/api`);
  console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🧪 Test route: http://localhost:${PORT}/api/test`);
  console.log(`🔐 Test login: POST http://localhost:${PORT}/api/auth/test-login`);
  console.log('══════════════════════════════════════════════════');
});
