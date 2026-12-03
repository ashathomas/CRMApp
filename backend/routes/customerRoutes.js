
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    validateCustomer
} = require('../middleware/validateMiddleware');

const {
    createCustomer,
    getCustomers,
    updateCustomer,
    deleteCustomer
} = require('../controllers/customerController');

// Protect all customer routes
router.use(protect);

// Create customer
router.post('/', validateCustomer, createCustomer);

// Get all customers
router.get('/', getCustomers);

// Update customer
router.put('/:id', validateCustomer, updateCustomer);

// Delete customer
router.delete('/:id', deleteCustomer);

module.exports = router;
