
const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser,
    getUser
} = require('../controllers/authController');

const protect = require('../middleware/authMiddleware');

const {
    validateRegister,
    validateLogin
} = require('../middleware/validateMiddleware');

// Register
router.post('/register', validateRegister, registerUser);

// Login
router.post('/login', validateLogin, loginUser);

// Get logged-in user
router.get('/me', protect, getUser);

module.exports = router;
