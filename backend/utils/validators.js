const validators = {
    isStrongPassword: (password) => {
        const minLength = 6;
        if (password.length < minLength) {
            return `Password must be at least ${minLength} characters long`;
        }
        return null;
    },

    isValidPhone: (phone) => {
        const phoneRegex = /^\+?[\d\s-()]{10,}$/;
        if (!phoneRegex.test(phone)) {
            return 'Please enter a valid phone number';
        }
        return null;
    },

    isValidZipCode: (zipCode) => {
        const zipRegex = /^\d{5}(-\d{4})?$/;
        if (!zipRegex.test(zipCode)) {
            return 'Please enter a valid ZIP code';
        }
        return null;
    }
};

module.exports = validators;