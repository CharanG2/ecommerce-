const User = require('../models/User');
const { validationResult } = require('express-validator');

const userController = {
    updateProfile: async (req, res, next) => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    success: false,
                    message: 'Validation failed',
                    errors: errors.array()
                });
            }

            const { name, email } = req.body;
            await User.updateProfile(req.user.id, { name, email });

            const updatedUser = await User.findById(req.user.id);
            res.json({
                success: true,
                message: 'Profile updated successfully',
                data: { user: updatedUser }
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = userController;