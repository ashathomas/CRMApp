
const validateRegister = (req, res, next) => {
    const { name, email, password } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).json({
            message: 'Name is required'
        });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            message: 'Enter a valid email address'
        });
    }

    if (!password || password.length < 6) {
        return res.status(400).json({
            message: 'Password must contain at least 6 characters'
        });
    }

    next();
};


const validateLogin = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    next();
};


const validateCustomer = (req, res, next) => {
    const { name, email, phone, company, address } = req.body;

    if (
        !name?.trim() ||
        !email?.trim() ||
        !phone?.trim() ||
        !company?.trim() ||
        !address?.trim()
    ) {
        return res.status(400).json({
            message: 'All customer fields are required'
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            message: 'Enter a valid customer email'
        });
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone.trim())) {
        return res.status(400).json({
            message: 'Enter a valid phone number'
        });
    }

    next();
};


module.exports = {
    validateRegister,
    validateLogin,
    validateCustomer
};
