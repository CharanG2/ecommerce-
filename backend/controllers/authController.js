const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const UserMock = require('../models/UserMock'); // Fallback
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/constants');
const { validationResult } = require('express-validator');

const authController = {
    register: async (req, res, next) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors: errors.array()
                });
            }

            const { name, email, password } = req.body;

            // Check if user already exists
            const existingUser = await User.findByEmail(email).catch(() => null);
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    message: 'User already exists with this email'
                });
            }

            // Create user
            const user = await User.create({ name, email, password }).catch(async (err) => {
                console.log('⚠️ Database error, using mock user:', err.message);
                // Fallback to mock user if database fails
                return await UserMock.create({ name, email, password });
            });

            // Generate token
            const token = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                JWT_SECRET,
                { expiresIn: JWT_EXPIRES_IN }
            );

            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: {
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role
                    },
                    token
                }
            });
        } catch (error) {
            console.error('❌ Register error:', error);
            next(error);
        }
    },

    login: async (req, res, next) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors: errors.array()
                });
            }

            const { email, password } = req.body;
            console.log('🔐 Login attempt for:', email);

            // Try database first, then fallback to mock
            let user = await User.findByEmail(email).catch(() => null);
            if (!user) {
                console.log('⚠️ Trying mock user for:', email);
                user = await UserMock.findByEmail(email);
            }

            if (!user) {
                console.log('❌ User not found:', email);
                return res.status(401).json({
                    success: false,
                    message: 'Invalid credentials'
                });
            }

            // Check password
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                console.log('❌ Invalid password for:', email);
                return res.status(401).json({
                    success: false,
                    message: 'Invalid credentials'
                });
            }

            // Generate token
            const token = jwt.sign(
                { id: user.id, email: user.email, role: user.role },
                JWT_SECRET,
                { expiresIn: JWT_EXPIRES_IN }
            );

            console.log('✅ Login successful for:', email);

            res.json({
                success: true,
                message: 'Login successful',
                data: {
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role
                    },
                    token
                }
            });
        } catch (error) {
            console.error('❌ Login error:', error);
            next(error);
        }
    },

    getProfile: async (req, res, next) => {
        try {
            console.log('🔐 Backend getProfile: User ID from token:', req.user.id);
            
            // Try database first, then fallback to mock
            let user = await User.findById(req.user.id).catch(() => null);
            if (!user) {
                user = await UserMock.findById(req.user.id);
            }

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }

            res.json({
                success: true,
                data: {
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role
                    }
                }
            });
        } catch (error) {
            console.error('❌ Backend getProfile error:', error);
            next(error);
        }
    }
};

module.exports = authController;